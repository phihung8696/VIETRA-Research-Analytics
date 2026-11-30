(function(root){
const J=root.VietraJoint||(typeof require==='function'?require('./joint'):null), A=root.VietraAgreement||(typeof require==='function'?require('./agreement'):null);
function build(raw,source='Imported JSON',provenance='Unverified user-supplied results'){
 if(!raw?.settings?.target||!Array.isArray(raw.settings.conditions)||!raw.methods)throw Error('Integrated result schema required');
 const j=J.build(raw), a=A.build(j), findings=[];
 const add=(type,text,rows,columns)=>findings.push({type,text,evidence:{source,rows,columns}});
 const cols=a.cols.map(c=>j.headers.indexOf(c));
 const complete=j.rows.filter(r=>cols.every(i=>Number.isFinite(r[i])));
 for(const r of j.rows){const id=r[0], ix=j.rows.indexOf(r)+1, profile=a.profiles.find(x=>x[0]===id);
 if(!profile){add('F5','Incomplete comparable rank evidence for '+id+'. Missing values are not zero.',[ix],a.cols);continue;}
 const ranks=profile.slice(1,5), range=Math.max(...ranks)-Math.min(...ranks);
 add(range===0?'F1':range>=2?'F3':'F2',id+': ranks '+ranks.join(', ')+' across signed total effect, NCA d, high-outcome necessity consistency and ANN delta RMSE. '+(range===0?'Identical descriptive ranks.':range>=2?'Descriptive rank divergence; not a contradiction or proof of nonlinearity.':'Rank variation across distinct analytical perspectives.'),[ix],a.cols);
 if(Number.isFinite(r[5])&&Number.isFinite(r[6]))add('F4',id+': NCA d = '+r[5].toFixed(4)+', permutation p = '+r[6].toFixed(4)+'. Necessity requires substantive and statistical assessment.',[ix],['NCA d','NCA p']);
 }
 if(a.W!==null)add('F2','Descriptive Kendall W = '+a.W.toFixed(4)+' across '+a.n+' complete constructs; different estimands and score methods limit interpretation.',complete.map(r=>j.rows.indexOf(r)+1),a.cols);
 return {version:'0.11.14.1',source,provenance,target:j.target,n:j.n,matrix:j,agreement:a,findings,limitations:[...j.notes,'Rank comparisons use complete constructs only; signed total effects, not absolute effects. F2 denotes differing perspectives, not demonstrated complementarity. IPMA unavailable; no imputation. No cross-file merging.']};
}
function markdown(r){return '# Multi-method evidence synthesis\n\nOutcome: '+r.target+'; N = '+r.n+'\n\nProvenance: '+r.provenance+'\n\n'+r.findings.map(f=>'- **'+f.type+'** '+f.text+' [matrix rows '+f.evidence.rows.join(', ')+']').join('\n')+'\n\n## Limitations\n'+r.limitations.map(x=>'- '+x).join('\n');}
root.VietraSynthesis={build,markdown};if(typeof module!=='undefined')module.exports=root.VietraSynthesis;
})(globalThis);
