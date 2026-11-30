'use strict';
// Conservative directional remainder rule: a remainder must be an easy
// counterfactual relative to at least one positive row covered by the term.
function advancedQCA(data,names,negative=false,freq=1,cut=.8,pri=.5,directions=[]){
 const base=(typeof module!=='undefined'?require('./qca.js').qca:qca)(data,names,negative,freq,cut,pri), k=names.length;
 if(directions.length!==k||directions.some(v=>!['+','-','?'].includes(v)))throw Error('Supply +, - or ? for every condition');
 const pos=base.truth.filter(r=>r[5]==='1').map(r=>r[0]), rem=base.truth.filter(r=>r[5]==='R').map(r=>r[0]), neg=base.truth.filter(r=>r[5]==='0').map(r=>r[0]);
 const covers=(t,b)=>[...t].every((v,j)=>v==='-'||v===b[j]);
 const easy=(p,r)=>[...p].every((v,j)=>v===r[j]||(directions[j]==='+'&&r[j]==='1')||(directions[j]==='-'&&r[j]==='0'));
 const y=data.map(r=>negative?1-r[k]:r[k]), sum=a=>a.reduce((s,v)=>s+v,0), div=(a,b)=>b? a/b:null;
 const membership=t=>data.map(r=>Math.min(1,...[...t].map((v,j)=>v==='-'?1:v==='1'?r[j]:1-r[j])));
 const union=xs=>y.map((_,i)=>Math.max(0,...xs.map(x=>x[i]))), overlap=x=>sum(x.map((v,i)=>Math.min(v,y[i])));
 const expression=t=>[...t].map((v,j)=>v==='-'?'':(v==='0'?'~':'')+names[j]).filter(Boolean).join('*')||'TRUE';
 function solve(mode){let candidates=[];function enumerate(t){if(t.length<k){for(const v of ['0','1','-'])enumerate(t+v);return;}let pp=pos.filter(b=>covers(t,b));if(!pp.length||neg.some(b=>covers(t,b)))return;let rr=rem.filter(b=>covers(t,b));if(mode==='complex'&&rr.length)return;if(mode==='intermediate'&&rr.some(r=>!pp.some(p=>easy(p,r))))return;candidates.push(t);}enumerate('');
 let primes=candidates.filter(t=>!candidates.some(s=>s!==t&&covers(s,t))), best=Infinity, solutions=new Map(), visits=0;
 function search(chosen,left){if(++visits>200000)throw Error('Exact cover limit exceeded');if(!left.length){if(chosen.length<best){best=chosen.length;solutions.clear();}if(chosen.length===best){let ts=[...chosen].sort();solutions.set(ts.join(','),ts);}return;}if(chosen.length>=best)return;for(const t of primes.filter(t=>covers(t,left[0])))search([...chosen,t],left.filter(b=>!covers(t,b)));}if(pos.length)search([],pos);
 return [...solutions.values()].map(ts=>{let xs=ts.map(membership),u=union(xs);return {terms:ts,expression:ts.map(expression).join(' + '),consistency:div(overlap(u),sum(u)),coverage:div(overlap(u),sum(y)),details:ts.map((t,i)=>({term:t,expression:expression(t),consistency:div(overlap(xs[i]),sum(xs[i])),raw:div(overlap(xs[i]),sum(y)),unique:div(overlap(u)-overlap(union(xs.filter((_,j)=>j!==i))),sum(y))}))};});}
 const complex=solve('complex'),parsimonious=solve('parsimonious'),intermediate=solve('intermediate');
 const configurations=[];intermediate.forEach((s,i)=>parsimonious.forEach((p,j)=>s.terms.forEach(t=>{let matches=p.terms.filter(v=>covers(v,t));configurations.push([i+1,j+1,expression(t),...Array.from(t,(v,h)=>v==='-'?'':!matches.length?'?':matches.every(m=>m[h]===v)?(v==='1'?'●':'⊗'):matches.every(m=>m[h]==='-')?(v==='1'?'•':'⊙'):'?')]);})));
 return {complex,parsimonious,intermediate,configurations};
}
if(typeof module!=='undefined')module.exports={advancedQCA};
