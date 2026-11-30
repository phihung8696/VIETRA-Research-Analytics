(function(root){
const clone=x=>JSON.parse(JSON.stringify(x));
function validate(x){if(!x||x.schema!==1||typeof x.name!=='string'||!x.name.trim()||typeof x.csv!=='string')throw Error('Invalid project schema');const m=x.model;if(!m||!m.constructs||!Array.isArray(m.paths))throw Error('Invalid model');const names=Object.keys(m.constructs);if(!names.length||names.some(n=>!Array.isArray(m.constructs[n])||!m.constructs[n].length||m.constructs[n].some(v=>typeof v!=='string')))throw Error('Invalid constructs');if(m.paths.some(p=>!Array.isArray(p)||p.length!==2||p[0]===p[1]||p.some(n=>!names.includes(n))))throw Error('Invalid paths');if(!x.settings||typeof x.settings!=='object')throw Error('Invalid settings');return clone(x)}
function create(name,csv,model,settings={}){return validate({schema:1,version:'0.10.2',name,csv,model,settings,savedAt:new Date().toISOString()})}
const api={create,validate};if(typeof module!=='undefined')module.exports=api;else root.VietraProject=api;
})(globalThis);
