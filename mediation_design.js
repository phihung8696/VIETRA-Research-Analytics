'use strict';
const VietraMediationDesign=(()=>{
const C=typeof module==='undefined'?VietraCanvas:require('./canvas_model');
function build(m){return C.indirect(m).map(route=>{let moderators=[...new Set((m.interactions||[]).filter(([a,w,b])=>route.some((n,i)=>i>0&&n===b&&route[i-1]===a)).map(x=>x[1]))];let base='Indirect '+route.join(' → '),effects=moderators.length===0?[base]:moderators.length===1?[-1,0,1].map(v=>base+' | '+moderators[0]+'='+v).concat('Contrast (+1 vs -1) '+base+' | '+moderators[0]):[];return {route,type:route.length===3?'Simple path':'Serial path',moderators,effects,status:moderators.length>1?'Unsupported by current engine':'Available'}})}
function rename(m,controls,pos,old,n){if(!Object.hasOwn(m.constructs,old)||! /^[A-Za-z][A-Za-z0-9_]*$/.test(n)||Object.hasOwn(m.constructs,n)||controls.some(x=>x[0]===n)||Object.values(m.constructs).flat().includes(n))throw Error('Invalid or occupied name');m.constructs[n]=m.constructs[old];delete m.constructs[old];for(let a of [m.paths,m.interactions||[]])for(let p of a)for(let i=0;i<p.length;i++)if(p[i]===old)p[i]=n;for(let p of controls)if(p[1]===old)p[1]=n;if(pos[old]){pos[n]=pos[old];delete pos[old]}}
return {build,rename};})();
if(typeof module!=='undefined')module.exports=VietraMediationDesign;
