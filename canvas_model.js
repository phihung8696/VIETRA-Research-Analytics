'use strict';
const VietraCanvas=(()=>{
const V=typeof module==='undefined'?VietraVisualModel:require('./visual_model');
function connect(m,a,b){if(!Object.hasOwn(m.constructs,a)||!Object.hasOwn(m.constructs,b)||a===b||m.paths.some(p=>p[0]===a&&p[1]===b))throw Error('Invalid or duplicate path');let seen=new Set();function reach(n){if(n===a)return true;if(seen.has(n))return false;seen.add(n);return m.paths.some(p=>p[0]===n&&reach(p[1]))}if(reach(b))throw Error('Cycle rejected');m.paths.push([a,b]);}
function moderate(m,w,a,b){if(new Set([w,a,b]).size!==3||!Object.hasOwn(m.constructs,w)||!m.paths.some(p=>p[0]===a&&p[1]===b))throw Error('Select moderator and existing path');m.interactions??=[];if(m.interactions.some(p=>p[2]===b&&p.slice(0,2).includes(a)&&p.slice(0,2).includes(w)))throw Error('Duplicate interaction');if(!m.paths.some(p=>p[0]===w&&p[1]===b))connect(m,w,b);m.interactions.push([a,w,b]);}
function indirect(m){let out=[];function walk(path){for(let [a,b] of m.paths)if(a===path.at(-1)&&!path.includes(b)){let q=[...path,b];if(q.length>2)out.push(q);walk(q)}}for(let n of Object.keys(m.constructs))walk([n]);return out;}
function validate(m,h,controls,rows){let e=V.validate(m,h),used=Object.values(m.constructs).flat(),seen=new Set();for(let [c,y] of controls){let k=JSON.stringify([c,y]);if(!h.includes(c)||used.includes(c)||Object.hasOwn(m.constructs,c)||!m.paths.some(p=>p[1]===y)||seen.has(k))e.push('Invalid control: '+c+' → '+y);seen.add(k);let i=h.indexOf(c),v=rows.map(r=>r[i]);if(!v.length||v.some(x=>x==null||String(x).trim()===''||!Number.isFinite(+x))||new Set(v.map(Number)).size<2)e.push('Control must be numeric and nonconstant: '+c)}return e;}
return {connect,moderate,indirect,validate};})();
if(typeof module!=='undefined')module.exports=VietraCanvas;
