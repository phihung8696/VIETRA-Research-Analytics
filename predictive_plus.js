'use strict';
const VietraPredictivePlus=(()=>{
const predict=typeof module!=='undefined'?require('./prediction'):predictCV;
const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
async function run(rows,model,opt={},progress=()=>{}){
 const {folds=5,repeats=2,seed=123}=opt;
 const z=await predict(rows,model,folds,repeats,seed,progress);
 const metrics=z.metrics.map(([construct,indicator,n,rmse,mae,lmRMSE,lmMAE,meanRMSE,q2])=>({construct,indicator,n,rmse,mae,lmRMSE,lmMAE,meanRMSE,q2,lowerRMSE:rmse<lmRMSE}));
 const comparisons=[];
 for(const target of [...new Set(metrics.map(x=>x.construct))])for(const benchmark of ['LM','Mean']){
 const a=z.predictions.filter(r=>r[3]===target),j=benchmark==='LM'?7:8;
 const differences=Array.from({length:repeats},(_,i)=>avg(a.filter(r=>r[0]===i+1).map(r=>(r[5]-r[6])**2-(r[5]-r[j])**2)));
 comparisons.push({target,benchmark,meanLossDifference:avg(differences),repeatDifferences:differences,lowerLoss:avg(differences)<0,p:null});
 }
 return {version:'0.12.3.4',settings:{folds,repeats,seed},n:rows.length,model,metrics,comparisons,predictionColumns:['repeat','fold','case','construct','indicator','actual','PLS','LM','mean'],predictions:z.predictions,limitations:['Exogenous-only recursive prediction; not validated against SmartPLS PLSpredict.','All scaling, weights and regression coefficients fitted within training folds.','CVPAT-oriented descriptive loss comparison only; no inferential CVPAT p-values. Repeated folds are dependent.','Complete numeric indicators required; independent case splits assumed.']};
}
return {run};})();
if(typeof module!=='undefined')module.exports=VietraPredictivePlus;
