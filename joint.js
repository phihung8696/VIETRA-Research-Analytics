(function(root){
function build(r){
 const {target,conditions}=r.settings; const get=k=>r.methods[k]?.status==='ok'?r.methods[k].result:null;
 const p=get('PLS-SEM'),n=get('NCA'),q=get('fsQCA'),a=get('ANN');
 const configs=[];for(const side of ['high','low'])for(const row of q?.[side]?.advanced?.configurations||[])configs.push([side,...row]);
 const rows=conditions.map((k,i)=>{const b=p?.bootstrap?.table.find(x=>x[0]===k&&x[1]===target),t=p?.structural?.total.find(x=>x[0]===k&&x[1]===target),nc=n?.find(x=>x.condition===k),ai=a?.summary.find(x=>x[0]===i);return [k,b?.[2]??null,t?.[2]??null,b?.[5]??null,b?.[6]??null,nc?.d??null,nc?.p??null,...['high','low'].map(s=>q?.[s]?.base?.necessity.find(x=>x[0]===k)?.[1]??null),ai?.[1]??null,ai?.[2]??null,ai?.[3]??null]});
 return {target,n:r.n,headers:['Construct','Direct beta','Total effect','Direct CI lower','Direct CI upper','NCA d','NCA p','High necessity consistency','Low necessity consistency','ANN delta RMSE','ANN SD','ANN normalized importance (%)'],rows,configHeaders:['Outcome','Intermediate ID','Parsimonious ID','Term',...conditions],configs,notes:['Missing values are not zero. No direct path is not evidence of no effect.','PLS uses latent scores; other methods use indicator means.','Bootstrap intervals and NCA p-values depend on resampling counts.','Core/peripheral classification is experimental; alternative solution pairs retained.','ANN importance is predictive, not causal. IPMA not available in integrated result.']};
}
function csv(h,rows){return [h,...rows].map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n')}
root.VietraJoint={build,csv};if(typeof module!=='undefined')module.exports=root.VietraJoint;
})(globalThis);
