(function(root){
const dep=(file,name)=>typeof module!=='undefined'?require('./'+file):root[name];
async function run(data,model,opt={},progress=()=>{}){
 const {target,conditions,anchors={},frequency=3,consistency=.8,pri=.5,seed=123,bootstrap=100,permutations=100,epochs=150,folds=5,repeats=1,directions={},lowDirections={}}=opt;
 const names=Object.keys(model.constructs), indicators=[...new Set(Object.values(model.constructs).flat())];
 if(!names.includes(target)||!Array.isArray(conditions)||!conditions.length||conditions.length>8||new Set(conditions).size!==conditions.length||conditions.some(x=>!names.includes(x)||x===target))throw Error('Select valid target and 1–8 distinct conditions');
 if(!Number.isInteger(seed)||!Number.isInteger(bootstrap)||bootstrap<2||bootstrap>10000)throw Error('Invalid seed or bootstrap count');
 const valid=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v));
 const cases=data.map((r,i)=>({r,i})).filter(({r})=>indicators.every(k=>valid(r[k])));if(cases.length<20)throw Error('Need at least 20 complete cases');
 const raw=cases.map(({r})=>Object.fromEntries(indicators.map(k=>[k,Number(r[k])])));
 const scores=raw.map(r=>Object.fromEntries(names.map(k=>[k,model.constructs[k].reduce((s,v)=>s+r[v],0)/model.constructs[k].length])));
 const result={version:'0.10.2',createdAt:new Date().toISOString(),model,settings:opt,n:raw.length,excluded:data.length-raw.length,caseRows:cases.map(x=>x.i+1),scoreMethod:'Unweighted indicator means for NCA, fsQCA and ANN; PLS estimated separately',methods:{}};
 async function stage(name,fn){progress(name,'running');await new Promise(r=>setTimeout(r,0));try{result.methods[name]={status:'ok',result:await fn()};progress(name,'ok')}catch(e){result.methods[name]={status:'error',error:e.message};progress(name,'error')}}
 await stage('PLS-SEM',async()=>{let fit=dep('pls.js','fitPLS')(raw,model),m=dep('measurement.js','');let assessFn=typeof module!=='undefined'?m.assess:assess,boot=typeof module!=='undefined'?m.bootstrapPLS:bootstrapPLS;return {fit,measurement:assessFn(raw,model,fit),structural:(typeof module!=='undefined'?require('./structural').structural:structural)(model,fit),bootstrap:await boot(raw,model,fit,bootstrap,seed)}});
 await stage('NCA',async()=>{let fn=typeof module!=='undefined'?require('./nca').ncaPermutation:ncaPermutation;let out=[];for(let k of conditions)out.push({condition:k,...await fn(scores.map(r=>r[k]),scores.map(r=>r[target]),'CE-FDH',permutations,seed)});return out});
 await stage('fsQCA',()=>{let cal=typeof module!=='undefined'?require('./qca').calibrate:calibrate,fn=typeof module!=='undefined'?require('./qca_advanced').advancedQCA:advancedQCA,base=typeof module!=='undefined'?require('./qca').qca:qca;let cols=[...conditions,target];for(let k of cols)if(!Array.isArray(anchors[k])||anchors[k].length!==3)throw Error('Missing calibration anchors: '+k);let d=scores.map(r=>cols.map(k=>cal(r[k],...anchors[k])));return Object.fromEntries([false,true].map(neg=>[neg?'low':'high',{base:base(d,conditions,neg,frequency,consistency,pri),advanced:fn(d,conditions,neg,frequency,consistency,pri,conditions.map(k=>(neg?lowDirections:directions)[k]||'?'))}]))});
 await stage('ANN',()=>{let cv=dep('ann_cv.js','VietraANNCV');return cv.run(scores.map(r=>conditions.map(k=>r[k])),scores.map(r=>r[target]),{k:folds,repeats,seed,epochs,hidden:opt.hidden||[8,4],activation:opt.activation||'relu',lr:opt.lr||.001,permutations:30,tune:false})});
 return result;
}
root.VietraIntegrated={run};if(typeof module!=='undefined')module.exports=root.VietraIntegrated;
})(globalThis);
