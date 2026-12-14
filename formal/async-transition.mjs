import assert from 'node:assert/strict';
const initial={online:true,bound:0,decision:0,reply:0,replyId:0,everBound:0,everDecision:0};
const key=s=>JSON.stringify(s);
function explore(mut='none'){
  const q=[initial],seen=new Set([key(initial)]);let edges=0,retries=0,conflicts=0,ambiguous=0;
  for(let i=0;i<q.length;i++){
    const s=q[i];
    if(s.everBound!==s.bound)return {violation:'transaction identity changed'};
    if(s.everDecision!==s.decision)return {violation:'durable decision lost or changed'};
    if(s.reply&&(s.reply!==s.decision||s.replyId!==s.bound))return {violation:'unbound or premature receipt'};
    if(!s.online&&s.decision)ambiguous++;
    const add=f=>{const n=structuredClone(s);f(n);edges++;const k=key(n);if(!seen.has(k)){seen.add(k);q.push(n);}};
    if(!s.online){add(n=>{n.online=true;});continue;}
    add(n=>{n.online=false;n.reply=0;n.replyId=0;if(mut==='forget-decision')n.decision=0;});
    for(const id of [1,2]){
      if(!s.bound){add(n=>{n.bound=id;n.everBound=id;});continue;}
      if(id!==s.bound){conflicts++;if(mut==='rebind')add(n=>{n.bound=id;});continue;}
      retries++;
      if(!s.decision){for(const outcome of [1,2])add(n=>{n.decision=outcome;n.everDecision=outcome;});
        if(mut==='early-reply')add(n=>{n.reply=1;n.replyId=id;});}
      else add(n=>{n.reply=n.decision;n.replyId=id;});
    }
  }
  return {states:q.length,edges,retries,conflicts,ambiguous};
}
const baseline=explore();
assert.ok(!baseline.violation&&baseline.retries&&baseline.conflicts&&baseline.ambiguous);
const mutants=['rebind','forget-decision','early-reply'].map(m=>explore(m).violation);
assert.deepEqual(mutants,['transaction identity changed','durable decision lost or changed','unbound or premature receipt']);
console.log(JSON.stringify({baseline,mutants}));
