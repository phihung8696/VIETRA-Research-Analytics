'use strict';
function fitPLS(rows, model){
 const {constructs,paths}=model, names=Object.keys(constructs), k=names.length,n=rows.length;
 if(k<2||n<5||!Array.isArray(paths)||!paths.length)throw Error('Need at least two constructs, one path and five complete rows');
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
 function std(a){let m=avg(a),v=a.map(x=>x-m),s=Math.sqrt(dot(v,v)/n);if(!(s>1e-12))throw Error('Constant or degenerate variable');return v.map(x=>x/s)}
 const corr=(a,b)=>dot(a,b)/n;
 function solve(A,b){let M=A.map((r,i)=>[...r,b[i]]),p=b.length;for(let j=0;j<p;j++){let q=j;for(let i=j+1;i<p;i++)if(Math.abs(M[i][j])>Math.abs(M[q][j]))q=i;[M[j],M[q]]=[M[q],M[j]];let d=M[j][j];if(Math.abs(d)<1e-10)throw Error('Singular predictor matrix');M[j]=M[j].map(x=>x/d);for(let i=0;i<p;i++)if(i!==j){let f=M[i][j];M[i]=M[i].map((x,l)=>x-f*M[j][l])}}return M.map(r=>r[p])}
 const reg=(X,y)=>solve(X.map(a=>X.map(b=>corr(a,b))),X.map(a=>corr(a,y)));
 let used=new Set(), blocks=names.map(name=>{let a=constructs[name];if(!Array.isArray(a)||a.length<2)throw Error('Each reflective block needs at least two indicators');return a.map(h=>{if(used.has(h))throw Error('Duplicate indicator: '+h);used.add(h);return std(rows.map(r=>{if(r[h]===undefined||String(r[h]).trim()===''||!Number.isFinite(Number(r[h])))throw Error('Missing/non-numeric indicator: '+h);return Number(r[h])}))})});
 let pred=names.map(()=>[]),succ=names.map(()=>[]);for(let edge of paths){if(!Array.isArray(edge)||edge.length!==2)throw Error('Invalid path');let [a,b]=edge.map(x=>names.indexOf(x));if(a<0||b<0||a===b||pred[b].includes(a))throw Error('Invalid or duplicate path');pred[b].push(a);succ[a].push(b)}
 let visited=new Set(),active=new Set();function visit(i){if(active.has(i))throw Error('Cycles not supported');if(visited.has(i))return;active.add(i);succ[i].forEach(visit);active.delete(i);visited.add(i)}names.forEach((_,i)=>visit(i));if(names.some((_,i)=>!pred[i].length&&!succ[i].length))throw Error('Disconnected construct');
 const score=(B,w)=>std(Array.from({length:n},(_,i)=>B.reduce((s,a,j)=>s+a[i]*w[j],0)));
 let W=blocks.map(B=>B.map(()=>1/Math.sqrt(B.length))), S=blocks.map((B,i)=>score(B,W[i])), iter=0,delta=Infinity;
 for(;iter<300&&delta>1e-7;iter++){let next=blocks.map((B,i)=>{let incoming=pred[i],beta=incoming.length?reg(incoming.map(j=>S[j]),S[i]):[],z=Array(n).fill(0);incoming.forEach((j,l)=>S[j].forEach((x,t)=>z[t]+=beta[l]*x));succ[i].forEach(j=>{let c=corr(S[i],S[j]);S[j].forEach((x,t)=>z[t]+=c*x)});z=std(z);let w=B.map(a=>corr(a,z)),norm=Math.sqrt(dot(w,w));if(norm<1e-12)throw Error('Degenerate outer weights');w=w.map(x=>x/norm);if(dot(w,W[i])<0)w=w.map(x=>-x);return w});delta=Math.max(...next.flatMap((w,i)=>w.map((x,j)=>Math.abs(x-W[i][j]))));W=next;S=blocks.map((B,i)=>score(B,W[i]))}
 if(delta>1e-7)throw Error('PLS did not converge');
 S=S.map((s,i)=>{if(corr(s,blocks[i][0])<0){W[i]=W[i].map(x=>-x);return s.map(x=>-x)}return s});
 let loadings=[],reliability=[],coefficients=[],r2=[];
 blocks.forEach((B,i)=>{let l=B.map(a=>corr(a,S[i])),m=B.length,sum=l.reduce((s,x)=>s+x,0),err=l.reduce((s,x)=>s+1-x*x,0),total=B.reduce((s,a)=>s+B.reduce((t,b)=>t+corr(a,b),0),0);l.forEach((x,j)=>loadings.push([names[i],constructs[names[i]][j],x]));reliability.push([names[i],total>0?m/(m-1)*(1-m/total):null,sum*sum+err>0?sum*sum/(sum*sum+err):null,dot(l,l)/m]);if(pred[i].length){let X=pred[i].map(j=>S[j]),b=reg(X,S[i]);b.forEach((v,j)=>coefficients.push([names[pred[i][j]],names[i],v]));r2.push([names[i],b.reduce((s,v,j)=>s+v*corr(X[j],S[i]),0)])}});
 return {weights:W.flatMap((w,i)=>w.map((v,j)=>[names[i],constructs[names[i]][j],v])),iterations:iter,delta,loadings,reliability,coefficients,r2,scores:S[0].map((_,i)=>S.map(s=>s[i])),names};
}
if(typeof module!=='undefined')module.exports=fitPLS;
