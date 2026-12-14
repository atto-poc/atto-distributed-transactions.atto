// Host-only finite-state model, not native Atto qualification.
function verify(){
 const initial={votes:[0,0],decision:0,applied:[0,0],online:true,reply:0};
 const key=s=>JSON.stringify(s),copy=s=>JSON.parse(key(s)),require=(v,m)=>{if(!v)throw Error(m)};
 function steps(s,mut=0){
  const out=[];const add=f=>{const n=copy(s);f(n);out.push(n)};
  if(s.online){add(n=>{n.online=false;n.reply=0;if(mut===1)n.decision=0});
   for(let i=0;i<2;i++)for(const vote of [1,2])if(s.decision===0&&s.votes[i]===0)add(n=>{n.votes[i]=vote});
   if(s.decision===0){add(n=>{n.decision=2});if(s.votes.every(v=>v===1))add(n=>{n.decision=1})}
   if(s.decision!==0||mut===2)add(n=>{n.reply=n.decision||1});
  }else add(n=>{n.online=true});
  for(let i=0;i<2;i++)if(s.decision&&s.applied[i]===0)add(n=>{n.applied[i]=n.decision});
  return out
 }
 function explore(mut=0){
  const seen=new Set([key(initial)]),q=[initial];let edges=0,ambiguous=0;
  for(let i=0;i<q.length;i++){const s=q[i];
   if(s.decision===1&&!s.votes.every(v=>v===1))return {error:"commit without prepare"};
   if(s.applied.some(v=>v!==0&&v!==s.decision))return {error:"participant disagrees with durable decision"};
   if(s.reply&&s.reply!==s.decision)return {error:"reply before durable decision"};
   if(!s.online&&s.decision&&s.reply===0)ambiguous++;
   for(const n of steps(s,mut)){edges++;if(s.decision&&n.decision!==s.decision)return {error:"decision lost"};
    if(s.applied.some((v,j)=>v!==0&&n.applied[j]!==v))return {error:"non-idempotent application"};
    if(!seen.has(key(n))){seen.add(key(n));q.push(n)}
   }
  }
  return {states:q.length,edges,ambiguous}
 }
 const r=explore();require(!r.error&&r.ambiguous>0,"baseline");const mutations=[explore(1).error,explore(2).error];require(mutations.every(Boolean),"mutation controls");return {...r,mutations}
}
console.log(JSON.stringify(verify()));
