'use strict';
const VietraAdvancedPipeline=(()=>{
const engine=typeof module!=='undefined'?require('./structural_plus'):StructuralPlus;
async function run(rows,model,controls=[],settings={},hypotheses=[],progress=()=>{}){
 const {bootstrap=5000,seed=123}=settings;
 if(!Array.isArray(hypotheses)||new Set(hypotheses.map(h=>h.id)).size!==hypotheses.length||hypotheses.some(h=>!h.id||!h.effect||!['positive','negative','nonzero'].includes(h.direction)))throw Error('Invalid hypothesis registry');
 const z=await engine.run(rows,model,controls,bootstrap,seed,progress);
 const decisions=hypotheses.map(h=>{const t=z.table.find(t=>t.effect===h.effect);let decision='Not assessed';if(t&&t.lo!==null){const positive=t.lo>0,negative=t.hi<0;decision=h.direction==='positive'?(positive?'Supported':negative?'Opposite direction':'Not supported'):h.direction==='negative'?(negative?'Supported':positive?'Opposite direction':'Not supported'):(positive||negative?'Supported':'Not supported')}return {...h,decision,evidence:t||null}});
 return {...z,version:'0.12.3.1',settings:{bootstrap,seed},model,controls,hypotheses:decisions,status:z.table.every(t=>t.lo!==null)?'PASS':'REVIEW',limitations:['Two-stage PLS score regression; percentile intervals, not BCa.','Total effects evaluated at moderator zero; conditional paths involving multiple distinct moderators not reported.','Hypothesis decisions are interval-based, not causal identification.','Bootstrap replicates refit measurement scores; no external software equivalence established.']};
}
return {run};})();
if(typeof module!=='undefined')module.exports=VietraAdvancedPipeline;
