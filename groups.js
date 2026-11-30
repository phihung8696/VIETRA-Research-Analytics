'use strict';
async function groupAnalysis(rows,model,column,A,B,N=500,seed=123,progress=()=>{}){
 if(A===B||!Number.isInteger(N)||N<30||N>10000)throw Error('Choose distinct groups and 30–10000 permutations');
 if(Object.values(model.constructs).flat().includes(column))throw Error('Group column cannot be an indicator');
 const a=rows.filter(r=>String(r[column])===A),b=rows.filter(r=>String(r[column])===B),pool=[...a,...b];if(Math.min(a.length,b.length)<10)throw Error('At least 10 rows per group required (not a power recommendation)');
 const fit=typeof module==='undefined'?fitPLS:require('./pls');
 const avg=x=>x.reduce((s,v)=>s+v,0)/x.length,variance=x=>{let m=avg(x);return avg(x.map(v=>(v-m)**2))},corr=(x,y)=>{let m=avg(x),n=avg(y);return avg(x.map((v,i)=>(v-m)*(y[i]-n)))/Math.sqrt(variance(x)*variance(y))};
 const ref=Object.fromEntries(Object.values(model.constructs).flat().map(h=>{let x=pool.map(r=>Number(r[h]));return [h,[avg(x),Math.sqrt(variance(x))]]}));
 function compare(x,y){let f=fit(x,model),g=fit(y,model);let metrics=f.names.map(k=>{function score(z){let w=z.weights.filter(t=>t[0]===k);let s=pool.map(r=>w.reduce((v,t)=>v+t[2]*(Number(r[t[1]])-ref[t[1]][0])/ref[t[1]][1],0));let sd=Math.sqrt(variance(s));return s.map(v=>v/sd)}let u=score(f),v=score(g),xx=x.map(r=>project(r,f,k)),yy=y.map(r=>project(r,g,k));return [corr(u,v),avg(xx)-avg(yy),variance(xx)-variance(yy)];});return {metrics,paths:f.coefficients.map((t,i)=>[t[0],t[1],t[2],g.coefficients[i][2],t[2]-g.coefficients[i][2]])}}
 function project(r,f,k){let w=f.weights.filter(t=>t[0]===k),s=q=>w.reduce((v,t)=>v+t[2]*(Number(q[t[1]])-ref[t[1]][0])/ref[t[1]][1],0);return s(r)/Math.sqrt(variance(pool.map(s)))}
 let observed=compare(a,b),sim=[],failed=0;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<N;i++){let p=pool.slice();for(let j=p.length-1;j>0;j--){let k=Math.floor(rand()*(j+1));[p[j],p[k]]=[p[k],p[j]]}try{sim.push(compare(p.slice(0,a.length),p.slice(a.length)))}catch(e){failed++}if(i%10===0){progress(i+1,N);await new Promise(r=>setTimeout(r,0))}}
 if(sim.length<.95*N)throw Error('More than 5% permutation fits failed');const q=(x,p)=>{x=x.slice().sort((a,b)=>a-b);let i=(x.length-1)*p,j=Math.floor(i);return x[j]+(x[Math.min(j+1,x.length-1)]-x[j])*(i-j)},pval=(x,v)=>(1+x.filter(t=>Math.abs(t)>=Math.abs(v)).length)/(x.length+1);
 return {sizes:[a.length,b.length],valid:sim.length,failed,micom:Object.keys(model.constructs).map((k,i)=>{let [c,m,v]=observed.metrics[i],d=[0,1,2].map(j=>sim.map(s=>s.metrics[i][j]));return [k,c,q(d[0],.05),(1+d[0].filter(t=>t<=c).length)/(sim.length+1),m,q(d[1],.025),q(d[1],.975),v,q(d[2],.025),q(d[2],.975)]}),mga:observed.paths.map((r,i)=>[...r,pval(sim.map(s=>s.paths[i][4]),r[4])])};
}
if(typeof module!=='undefined')module.exports=groupAnalysis;
