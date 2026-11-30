'use strict';
// Exploratory fixed-score IPMA; theoretical common indicator bounds required.
function ipmaFixed(rows,model,r,target,lo,hi){
 if(!r.names.includes(target)||!Number.isFinite(lo)||!Number.isFinite(hi)||hi<=lo)throw Error('Invalid target or scale bounds');
 const st=typeof module!=='undefined'?require('./structural.js').structural(model,r):structural(model,r);
 return st.total.filter(x=>x[1]===target).map(([a,b,beta])=>{
 let w=r.weights.filter(x=>x[0]===a),sum=w.reduce((s,x)=>s+x[2],0);if(w.some(x=>x[2]<0)||sum<=0)throw Error('IPMA requires nonnegative weights and consistently oriented indicators');
 let perf=w.reduce((s,[k,h,v])=>{let z=rows.map(row=>Number(row[h]));if(z.some(x=>!Number.isFinite(x)||x<lo||x>hi))throw Error('Indicator outside theoretical scale: '+h);return s+v*z.reduce((t,x)=>t+(x-lo)/(hi-lo)*100,0)/z.length},0)/sum;
 return [a,b,beta,perf];});
}
// OLS interaction on fixed full-sample construct scores, not latent interaction PLS.
function moderationFixed(r,x,m,y){let ids=[x,m,y].map(k=>r.names.indexOf(k));if(ids.some(i=>i<0)||new Set(ids).size!==3)throw Error('Choose three distinct constructs');let data=r.scores.map(s=>[1,s[ids[0]],s[ids[1]],s[ids[0]]*s[ids[1]],s[ids[2]]]);let n=data.length;if(n<=4)throw Error('Insufficient sample');let A=Array.from({length:4},(_,i)=>Array.from({length:5},(_,j)=>data.reduce((s,z)=>s+z[i]*z[j],0)));for(let j=0;j<4;j++){let k=j;for(let i=j+1;i<4;i++)if(Math.abs(A[i][j])>Math.abs(A[k][j]))k=i;[A[j],A[k]]=[A[k],A[j]];let d=A[j][j];if(Math.abs(d)<1e-10)throw Error('Singular interaction model');A[j]=A[j].map(v=>v/d);for(let i=0;i<4;i++)if(i!==j){let f=A[i][j];A[i]=A[i].map((v,l)=>v-f*A[j][l])}}let b=A.map(z=>z[4]),mu=data.reduce((s,z)=>s+z[4],0)/n,sse=data.reduce((s,z)=>s+(z[4]-b.reduce((t,v,i)=>t+v*z[i],0))**2,0),sst=data.reduce((s,z)=>s+(z[4]-mu)**2,0);return {coefficients:['Intercept',x,m,x+' × '+m].map((k,i)=>[k,b[i]]),r2:1-sse/sst,slopes:[-1,0,1].map(v=>[v,b[1]+v*b[3]])};}
if(typeof module!=='undefined')module.exports={ipmaFixed,moderationFixed};
