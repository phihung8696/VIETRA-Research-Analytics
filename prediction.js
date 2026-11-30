'use strict';
// Experimental indicator prediction using exogenous composites only.
async function predictCV(rows,model,K=5,R=2,seed=123,progress=()=>{}){
 const fit=typeof module!=='undefined'?require('./pls.js'):fitPLS;
 const n=rows.length, names=Object.keys(model.constructs), paths=model.paths, incoming=k=>paths.filter(e=>e[1]===k).map(e=>e[0]), roots=names.filter(k=>!incoming(k).length), targets=names.filter(k=>incoming(k).length), inputs=roots.flatMap(k=>model.constructs[k]);
 if(!Number.isInteger(K)||K<2||K>10||!Number.isInteger(R)||R<1||R>20||n-Math.ceil(n/K)<5||!Number.isInteger(seed))throw Error('Invalid folds, repeats, seed or sample size');
 const avg=a=>a.reduce((s,x)=>s+x,0)/a.length, sd=a=>{let m=avg(a);return Math.sqrt(avg(a.map(x=>(x-m)**2)))}, dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(const h of Object.values(model.constructs).flat())for(const row of rows)if(row[h]==null||String(row[h]).trim()===''||!Number.isFinite(Number(row[h])))throw Error('Invalid indicator '+h);
 function ols(X,y){let q=[],U=[],m=X.length;for(let j=0;j<m;j++){let v=X[j].slice();U[j]=[];for(let i=0;i<j;i++){let c=dot(q[i],v);U[i][j]=c;v=v.map((x,k)=>x-c*q[i][k])}let d=Math.sqrt(dot(v,v));if(d<1e-9)throw Error('Singular LM benchmark');U[j][j]=d;q.push(v.map(x=>x/d))}let b=q.map(v=>dot(v,y));for(let i=m-1;i>=0;i--){for(let j=i+1;j<m;j++)b[i]-=U[i][j]*b[j];b[i]/=U[i][i]}return b}
 let predictions=[];
 for(let rep=0;rep<R;rep++){let ix=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=Math.floor(rand()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]]}for(let fold=0;fold<K;fold++){
 let test=ix.filter((_,i)=>i%K===fold),train=ix.filter((_,i)=>i%K!==fold).map(i=>rows[i]), f=fit(train,model), stats={};for(let h of Object.values(model.constructs).flat()){let a=train.map(r=>Number(r[h]));stats[h]=[avg(a),sd(a)]}
 const z=(r,h)=>(Number(r[h])-stats[h][0])/stats[h][1];let rootScore={};for(let k of roots){let w=f.weights.filter(a=>a[0]===k),score=r=>w.reduce((s,a)=>s+a[2]*z(r,a[1]),0), a=train.map(score),mu=avg(a),s=sd(a);rootScore[k]=r=>(score(r)-mu)/s}
 let lm={};for(let k of targets)for(let h of model.constructs[k])lm[h]=ols([train.map(()=>1),...inputs.map(j=>train.map(r=>z(r,j)))],train.map(r=>Number(r[h])));
 for(let i of test){let r=rows[i],scores={};function get(k){if(Object.hasOwn(scores,k))return scores[k];return scores[k]=roots.includes(k)?rootScore[k](r):f.coefficients.filter(a=>a[1]===k).reduce((s,a)=>s+a[2]*get(a[0]),0)}for(let k of targets)for(let h of model.constructs[k]){let l=f.loadings.find(a=>a[0]===k&&a[1]===h)[2], [mu,s]=stats[h];predictions.push([rep+1,fold+1,i+1,k,h,Number(r[h]),mu+s*l*get(k),dot(lm[h],[1,...inputs.map(j=>z(r,j))]),mu])}}
 progress(rep*K+fold+1,R*K);await new Promise(r=>setTimeout(r,0));}}
 let metrics=[];for(let k of targets)for(let h of model.constructs[k]){let a=predictions.filter(r=>r[4]===h), mse=j=>avg(a.map(r=>(r[5]-r[j])**2)),mae=j=>avg(a.map(r=>Math.abs(r[5]-r[j])));metrics.push([k,h,a.length,Math.sqrt(mse(6)),mae(6),Math.sqrt(mse(7)),mae(7),Math.sqrt(mse(8)),mse(8)>0?1-mse(6)/mse(8):null])}return {metrics,predictions};
}
if(typeof module!=='undefined')module.exports=predictCV;
