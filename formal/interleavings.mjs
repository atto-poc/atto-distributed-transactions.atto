import assert from 'node:assert/strict';
const initial={votes:[0,0],decision:0,applied:[0,0],count:[0,0],acks:0,online:true};
const key=s=>JSON.stringify(s);
function explore(mut='none'){
  const q=[initial],seen=new Set([key(initial)]);let edges=0,ambiguous=0,done=0,replays=0;
  for(let i=0;i<q.length;i++){
    const s=q[i];
    if(s.decision===1&&s.votes.some(x=>x!==1))return {violation:'commit without all prepared'};
    if(s.applied.some(x=>x&&x!==s.decision))return {violation:'participant decision disagreement'};
    if(s.count.some(x=>x>1))return {violation:'duplicate committed effect'};
    if(s.acks===3)done++;
    if(!s.online&&s.decision)ambiguous++;
    const add=(kind,f)=>{const n=structuredClone(s);f(n);edges++;if(kind==='replay')replays++;const k=key(n);if(!seen.has(k)){seen.add(k);q.push(n);}};
    if(s.online){
      add('crash',n=>{n.online=false;if(mut==='forget-decision')n.decision=0;});
      if(!s.decision){
        for(let p=0;p<2;p++)if(!s.votes[p])for(const v of [1,2])add('vote',n=>{n.votes[p]=v;});
        if(s.votes.every(x=>x===1)||mut==='early-commit')add('decide',n=>{n.decision=1;});
        if(s.votes.some(x=>x===2))add('decide',n=>{n.decision=2;});
      }
    }else add('restart',n=>{n.online=true;});
    if(s.decision)for(let p=0;p<2;p++){
      add(s.applied[p]?'replay':'apply',n=>{if(!n.applied[p]||mut==='repeat-effect'){n.applied[p]=n.decision;if(n.decision===1)n.count[p]++;}});
      if(s.applied[p])add('ack',n=>{n.acks|=1<<p;});
    }
  }
  return {states:q.length,edges,ambiguous,done,replays};
}
const baseline=explore();assert.ok(!baseline.violation&&baseline.ambiguous&&baseline.done&&baseline.replays);
const mutants=['early-commit','forget-decision','repeat-effect'].map(m=>explore(m).violation);
assert.deepEqual(mutants,['commit without all prepared','participant decision disagreement','duplicate committed effect']);
console.log(JSON.stringify({baseline,mutants}));
