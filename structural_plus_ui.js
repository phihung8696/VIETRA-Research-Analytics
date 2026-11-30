const N600StructuralModel={
  "constructs": {
    "DIR": [
      "DIR1",
      "DIR2",
      "DIR3",
      "DIR4"
    ],
    "OA": [
      "OA1",
      "OA2",
      "OA3",
      "OA4"
    ],
    "MCP": [
      "MCP1",
      "MCP2",
      "MCP3",
      "MCP4"
    ],
    "TMS": [
      "TMS1",
      "TMS2",
      "TMS3",
      "TMS4"
    ],
    "DT": [
      "DT1",
      "DT2",
      "DT3",
      "DT4"
    ],
    "HDC": [
      "HDC1",
      "HDC2",
      "HDC3",
      "HDC4"
    ],
    "SC": [
      "SC1",
      "SC2",
      "SC3",
      "SC4"
    ],
    "CA": [
      "CA1",
      "CA2",
      "CA3",
      "CA4"
    ]
  },
  "paths": [
    [
      "DIR",
      "HDC"
    ],
    [
      "OA",
      "HDC"
    ],
    [
      "MCP",
      "HDC"
    ],
    [
      "TMS",
      "HDC"
    ],
    [
      "DT",
      "HDC"
    ],
    [
      "DIR",
      "SC"
    ],
    [
      "OA",
      "SC"
    ],
    [
      "TMS",
      "SC"
    ],
    [
      "HDC",
      "SC"
    ],
    [
      "DIR",
      "CA"
    ],
    [
      "OA",
      "CA"
    ],
    [
      "DT",
      "CA"
    ],
    [
      "HDC",
      "CA"
    ],
    [
      "SC",
      "CA"
    ]
  ],
  "roles": {
    "independent": [
      "DIR",
      "OA",
      "MCP",
      "TMS"
    ],
    "mediator": [
      "HDC",
      "SC"
    ],
    "moderator": [
      "DT"
    ],
    "dependent": [
      "CA"
    ],
    "controls": [
      "FirmAge",
      "FirmSize",
      "GroupCode"
    ]
  },
  "interactions": [
    [
      "DIR",
      "DT",
      "HDC"
    ],
    [
      "HDC",
      "DT",
      "CA"
    ]
  ],
  "provenance": "Simulated benchmark",
  "seed": 20261130
};
function structuralPlusPanel(){const el=(tag,t='',host=p)=>{let x=document.createElement(tag);x.textContent=t;host.append(x);return x};el('p','Two-stage PLS score regression • controls • interactions • bootstrap indirect effects. Load N600 or your own CSV.');let model=el('textarea');model.rows=12;model.style.width='100%';model.value=JSON.stringify(typeof demo600Model!=='undefined'?demo600Model:{constructs:{},paths:[],interactions:[]},null,2);let preset=el('button','Load N600 model specification');preset.onclick=()=>{model.value=JSON.stringify(N600StructuralModel,null,2)};preset.click();el('p','Control paths (JSON pairs: column, outcome)');let ctrl=el('textarea');ctrl.value=JSON.stringify([['FirmSize','HDC'],['FirmAge','CA'],['FirmSize','CA'],['GroupCode','CA']]);ctrl.style.width='100%';let b=el('input');b.type='number';b.min=30;b.max=10000;b.value=200;el('span',' Bootstrap replicates (seed 123)');let go=el('button','Run advanced structural analysis'),status=el('p'),out=el('div');go.onclick=async()=>{go.disabled=true;out.replaceChildren();try{let m=JSON.parse(model.value),c=JSON.parse(ctrl.value);let data=rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]])));let z=await StructuralPlus.run(data,m,c,+b.value,123,(i,n)=>status.textContent=i+'/'+n);window.vietraRegistry?.add("Advanced Structural Modeling",z,{model:m,controls:c,bootstrap:+b.value,seed:123});let table=el('table','',out);for(let r of [['Effect','Estimate','SE','CI lower','CI upper','Decision'],...z.table.map(t=>[t.effect,t.beta,t.se,t.lo,t.hi,t.decision])]){let tr=table.insertRow();r.forEach(v=>tr.insertCell().textContent=typeof v==='number'?v.toFixed(4):v??'NA')}let pre=el('pre',StructuralPlus.narrative(z),out);pre.style.whiteSpace='pre-wrap';for(let [label,content,filename] of [['Export JSON',JSON.stringify(z,null,2),'advanced_results.json'],['Export narrative',StructuralPlus.narrative(z),'advanced_report.txt']]){el('button',label,out).onclick=()=>{let u=URL.createObjectURL(new Blob([content])),a=document.createElement('a');a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}}}catch(e){status.textContent=e.message}finally{go.disabled=false}}}
