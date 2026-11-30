(function(root){
'use strict';
const clone=x=>JSON.parse(JSON.stringify(x));
const valid=x=>x!=null&&String(x).trim()!==''&&Number.isFinite(Number(x));
function scores(data,model,method='mean'){
 const names=Object.keys(model.constructs), cols=[...new Set(Object.values(model.constructs).flat())];
 if(!names.length||!cols.length||!['mean','pls'].includes(method))throw Error('Invalid scoring specification');
 const cases=data.map((r,i)=>({r,i})).filter(({r})=>cols.every(k=>valid(r[k])));
 if(cases.length<2)throw Error('Insufficient complete cases');
 const raw=cases.map(({r})=>Object.fromEntries(cols.map(k=>[k,Number(r[k])])));
 const fit=method==='pls'?(typeof module!=='undefined'?require('./pls'):root.fitPLS)(raw,model):null;
 const values=fit?fit.scores:raw.map(r=>names.map(k=>model.constructs[k].reduce((a,v)=>a+r[v],0)/model.constructs[k].length));
 const roles=Object.fromEntries(names.map(k=>[k,Object.entries(model.roles||{}).filter(([r,v])=>Array.isArray(v)&&v.includes(k)).map(([r])=>r)]));
 return {schema:1,method,names,roles,caseRows:cases.map(x=>x.i+1),n:cases.length,excluded:data.length-cases.length,values,weights:fit?.weights||null,model:clone(model),provenance:model.provenance||'Unverified',scope:'Full sample; not for leakage-free predictive validation'};
}
function create(){let records=[];return {add(kind,result,context={}){if(typeof kind!=='string'||!kind||!result||typeof result!=='object')throw Error('Invalid result');let record={id:records.length+1,kind,createdAt:new Date().toISOString(),context:clone(context),result:clone(result)};records.push(record);return clone(record)},list(){return clone(records)},clear(){records=[]},export(){return {schema:1,records:clone(records)}}}}
const api={scores,create};root.VietraRegistry=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
