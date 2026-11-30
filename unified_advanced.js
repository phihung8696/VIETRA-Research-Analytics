'use strict';
const VietraUnifiedAdvanced=(()=>{
const node=typeof module!=='undefined';
const engines=node?[require('./advanced_pipeline'),require('./ipma'),require('./micom'),require('./predictive_plus'),require('./nca_plus'),require('./qca_plus'),require('./ann_plus')]:[VietraAdvancedPipeline,VietraIPMA,VietraMICOM,VietraPredictivePlus,VietraNCAPlus,VietraQCAPlus,VietraANNPlus];
const C=node?require('./compatibility'):VietraCompatibility;
const RPM=node?require('./reproducibility'):VietraRPM;
const names=['structural','ipma','micom','predictive','nca','qca','ann'];
async function run(rows,model,settings,progress=()=>{}){
 if(!Array.isArray(rows)||!rows.length||!model?.constructs||!Array.isArray(model.paths)||!settings?.modules||!Object.keys(settings.modules).length)throw Error('Dataset, model and explicit module settings required');
 if(Object.keys(settings.modules).some(k=>!names.includes(k)))throw Error('Unknown module');
 const preflight=C.validate(rows,model,settings);
 const fingerprints={data:await RPM.hash(rows),model:await RPM.hash(model),settings:await RPM.hash(settings)};
 if(!preflight.valid)return {version:'0.12.3.9',n:rows.length,model,settings,preflight,fingerprints,status:'FAIL',registry:names.map(name=>({name,status:settings.modules[name]===undefined?'SKIPPED':'BLOCKED'})),results:{},publicationReady:false};
 const headers=Object.keys(rows[0]), raw=rows.map(r=>headers.map(h=>r[h])), registry=[],results={};
 const tasks=[o=>engines[0].run(rows,model,o.controls||[],o,o.hypotheses||[]),o=>engines[1].run(rows,o.additiveOnly?{constructs:model.constructs,paths:model.paths}:model,o),o=>engines[2].run(rows,o.additiveOnly?{constructs:model.constructs,paths:model.paths}:model,o),o=>engines[3].run(rows,model,o),o=>engines[4].run(rows,o),o=>engines[5].run(rows,o),o=>engines[6].run(headers,raw,o.models,o)];
 for(let i=0;i<names.length;i++){let name=names[i],o=settings.modules[name];if(o===undefined){registry.push({name,status:'SKIPPED'});continue;}progress(name);try{let z=await tasks[i](o);results[name]=z;let warnings=[];if(o.additiveOnly&&["ipma","micom"].includes(name))warnings.push("Explicit additive-only model; interactions excluded");if(name==='structural'&&(z.status!=='PASS'||z.valid!==z.B))warnings.push('Incomplete bootstrap');if(name==='micom'&&!z.interpretationGate)warnings.push('Measurement invariance gate not established');if(name==='predictive')warnings.push('Descriptive loss comparison only');if(name==='nca'&&z.results.some(x=>x.p===null||x.status!=='ok'))warnings.push('Incomplete ceiling/permutation assessment');if(name==='qca'&&z.results.some(x=>!x.predictive.length||x.robustness.some(s=>s.status!=='ok')))warnings.push('Incomplete solution or robustness assessment');if(name==='ann')warnings.push('Supplied scores; no fold-specific PLS estimation');registry.push({name,status:warnings.length?'REVIEW':'PASS',warnings,evidence:`results.${name}`,engineVersion:z.version,limitations:z.limitations||[]});}catch(e){registry.push({name,status:'FAIL',error:String(e.message||e)});}}
 return {version:'0.12.3.9',preflight,fingerprints,publicationReady:false,n:rows.length,model,settings,status:registry.some(x=>x.status==='FAIL')?'FAIL':registry.some(x=>x.status==='REVIEW')?'REVIEW':'PASS',registry,results,limitations:['Execution registry, not independent numerical audit.','Modules may use different samples, scores and predictor sets. No automatic cross-method rank comparison.','Input dataset not embedded; retain original CSV and settings for replication.']};
}
return {run,names};})();if(typeof module!=='undefined')module.exports=VietraUnifiedAdvanced;
