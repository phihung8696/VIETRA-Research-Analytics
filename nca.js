'use strict';
function ncaFit(x,y,method='CE-FDH'){
 if(x.length!==y.length||x.length<3||![...x,...y].every(Number.isFinite))throw Error('Need at least 3 complete numeric pairs');
 if(!['CE-FDH','CR-FDH'].includes(method))throw Error('Unknown ceiling');
 let xmin=Math.min(...x),xmax=Math.max(...x),ymin=Math.min(...y),ymax=Math.max(...y),scope=(xmax-xmin)*(ymax-ymin);if(!(scope>0))throw Error('Constant variable');
 let pairs=x.map((v,i)=>[v,y[i]]).sort((a,b)=>a[0]-b[0]||b[1]-a[1]),points=[],top=-Infinity;
 for(let [a,b] of pairs)if(b>top){points.push([a,b]);top=b;}
 let area=0, line=null;
 if(method==='CE-FDH'){for(let i=0;i<points.length;i++)area+=((points[i+1]?.[0]??xmax)-points[i][0])*(ymax-points[i][1]);}
 else{let mx=points.reduce((s,p)=>s+p[0],0)/points.length,my=points.reduce((s,p)=>s+p[1],0)/points.length,den=points.reduce((s,p)=>s+(p[0]-mx)**2,0);if(!den)throw Error('CR-FDH requires at least two frontier points');let b=points.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0)/den,a=my-b*mx;line={a,b};let cuts=[xmin,xmax,...[ymin,ymax].map(v=>(v-a)/b).filter(v=>v>xmin&&v<xmax)].sort((a,b)=>a-b);let gap=v=>ymax-Math.max(ymin,Math.min(ymax,a+b*v));for(let i=1;i<cuts.length;i++)area+=(cuts[i]-cuts[i-1])*(gap(cuts[i])+gap(cuts[i-1]))/2;}
 let bottleneck=Array.from({length:11},(_,i)=>{let pct=i*10,t=ymin+pct/100*(ymax-ymin),v=method==='CE-FDH'?points.find(p=>p[1]>=t)?.[0]:t<=line.a+line.b*xmin?xmin:line.b>0?(t-line.a)/line.b:Infinity;return [pct,t,v===undefined||v>xmax?null:v<=xmin?'NN':100*(v-xmin)/(xmax-xmin)];});
 let accuracy=100*pairs.filter(([a,b])=>method==='CE-FDH'||b<=line.a+line.b*a+1e-10).length/pairs.length;
 return {method,scope,area,d:area/scope,points,line,bottleneck,accuracy,xmin,xmax,ymin,ymax};
}
async function ncaPermutation(x,y,method,B=500,seed=123,progress=()=>{}){if(!Number.isInteger(B)||B<1||B>10000)throw Error('Permutations: 1–10000');let fit=ncaFit(x,y,method),hits=0,valid=0;let rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<B;i++){let z=y.slice();for(let j=z.length-1;j>0;j--){let k=Math.floor(rand()*(j+1));[z[j],z[k]]=[z[k],z[j]]}try{let d=ncaFit(x,z,method).d;valid++;if(d>=fit.d-1e-12)hits++}catch(e){}if(i%50===0){progress(i+1,B);await new Promise(r=>setTimeout(r,0))}}return {...fit,p:valid===B?(hits+1)/(B+1):null,valid,failed:B-valid,hits,attempted:B,pBounds:[(hits+1)/(B+1),(hits+B-valid+1)/(B+1)]};}
if(typeof module!=='undefined')module.exports={ncaFit,ncaPermutation};
