<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Cotizaciones de proyectos · KIPREOS</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);
--bg:#f6f5f2;--card:#fff;--tx:#1d1d1b;--mut:#6b6a66;--bd:#dcdad4;--ac:#1f6feb;--acx:#fff;--dg:#c0392b;--ok:#1e7e34;--wn:#b9770e;--wm:rgba(29,29,27,0.038)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#171716;--card:#222221;--tx:#ecebe7;--mut:#9a9890;--bd:#3a3a38;--ac:#5b9dff;--acx:#0b1220;--dg:#ff7b6b;--ok:#4cd964;--wn:#f5b041;--wm:rgba(236,235,231,0.035)}}
:root[data-theme="dark"]{--bg:#171716;--card:#222221;--tx:#ecebe7;--mut:#9a9890;--bd:#3a3a38;--ac:#5b9dff;--acx:#0b1220;--dg:#ff7b6b;--ok:#4cd964;--wn:#f5b041;--wm:rgba(236,235,231,0.035)}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--tx);font:14px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;position:relative}
body::before{
  content:"KIPREOS";
  position:fixed;
  inset:0;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:clamp(64px, 14vw, 180px);
  font-weight:900;
  letter-spacing:0.18em;
  color:var(--wm);
  transform:rotate(-24deg);
  pointer-events:none;
  user-select:none;
  z-index:0;
}
.app{display:grid;grid-template-columns:315px 1fr;min-height:100vh;position:relative;z-index:1}
@media(max-width:760px){.app{grid-template-columns:1fr}}
aside{border-right:1px solid var(--bd);padding:14px;background:var(--card)}
main{padding:18px;min-width:0}
h1{font-size:17px;margin:0 0 10px}h2{font-size:16px;margin:0 0 8px}h3{font-size:14px;margin:0 0 8px}
input,select,textarea{font:inherit;color:var(--tx);background:var(--bg);border:1px solid var(--bd);border-radius:6px;padding:6px 8px;width:100%}
button{font:inherit;cursor:pointer;border:1px solid var(--bd);background:var(--card);color:var(--tx);border-radius:6px;padding:6px 10px}
button.p{background:var(--ac);color:var(--acx);border-color:var(--ac)}
button.d{color:var(--dg)}
button.sm{padding:4px 7px;font-size:12px;white-space:nowrap}
.row{display:flex;gap:8px;margin-bottom:8px}
.item{padding:8px;border:1px solid var(--bd);border-radius:8px;margin-bottom:6px;cursor:pointer;background:var(--bg)}
.item.on{border-color:var(--ac);outline:1px solid var(--ac)}
.item small,.mut{color:var(--mut)}
.card{background:var(--card);border:1px solid var(--bd);border-radius:10px;padding:14px;margin-bottom:14px}
.grid{display:grid;grid-template-columns:85px 1fr 1fr 170px 140px;gap:8px}
@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}}
.tw{overflow-x:auto}
table{border-collapse:collapse;width:100%;min-width:1180px}
th,td{padding:4px;text-align:left;border-bottom:1px solid var(--bd);vertical-align:middle}
th{font-size:12px;color:var(--mut);font-weight:600}
td input,td select{padding:4px 6px}
.act-cell{display:flex;gap:4px;align-items:center;white-space:nowrap}
.tot{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;align-items:center}
.chip{background:var(--bg);border:1px solid var(--bd);border-radius:20px;padding:3px 10px}
.big{font-size:17px;font-weight:700}
.badge{font-size:11px;border:1px solid var(--bd);border-radius:10px;padding:1px 7px;color:var(--mut)}
.badge-warn{border-color:var(--wn);color:var(--wn)}
.file-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 10px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);margin-bottom:8px;flex-wrap:wrap}
.file-info{min-width:0;flex:1}
.file-name{font-weight:600;word-break:break-word}
.file-actions{display:flex;gap:6px;align-items:center;flex-shrink:0}
.aloj-box{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;padding:5px 6px;border:1px dashed var(--bd);border-radius:6px;background:var(--bg)}
.aloj-box label{flex:1;min-width:95px;font-size:11px;color:var(--mut)}
.aloj-box input{padding:3px 5px;font-size:12px;margin-top:2px}
.iva-wrap{display:flex;gap:4px;align-items:center}
.iva-sub{font-size:11px;color:var(--mut);margin-top:2px;white-space:nowrap}
.warn-box{border:1px solid var(--wn);background:rgba(185,119,14,0.08);border-radius:8px;padding:10px;margin-bottom:12px;font-size:13px}
.hist-tag{font-size:11px;margin-top:2px;display:block}
.hist-hi{color:var(--dg)}
.hist-lo{color:var(--ok)}
.hist-ok{color:var(--mut)}
.audit-item{font-size:12px;padding:5px 0;border-bottom:1px dashed var(--bd);display:flex;justify-content:space-between;gap:8px}
.audit-item:last-child{border-bottom:none}
.filter-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}
.brand-pill{font-size:11px;font-weight:700;letter-spacing:.08em;padding:2px 8px;border-radius:999px;border:1px solid var(--ac);color:var(--ac)}
.print-sheet{background:#fff;color:#111;border-radius:10px;padding:24px;border:1px solid #ccc}
.print-sheet table{min-width:100%;color:#111}
.print-sheet th,.print-sheet td{border-bottom:1px solid #ddd;color:#111;padding:6px 8px}

/* Modal de importación segura con vista previa */
.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,0.55);display:flex;align-items:center;justify-content:center;padding:14px;z-index:50}
.modal-box{background:var(--card);color:var(--tx);border:1px solid var(--bd);border-radius:12px;max-width:1080px;width:100%;max-height:90vh;overflow:auto;padding:16px;box-shadow:0 16px 40px rgba(0,0,0,0.35)}
.modal-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:10px}
.drop-zone{border:1.5px dashed var(--ac);border-radius:8px;padding:10px;text-align:center;background:var(--bg);margin-bottom:8px;cursor:pointer}
.preview-table{min-width:920px}
.preview-table input,.preview-table select{padding:4px 6px;font-size:12px}

@media print{
  body::before,aside,.no-print,.modal-backdrop{display:none!important}
  .app{grid-template-columns:1fr}
  main{padding:0}
  body{background:#fff;color:#111}
  .card,.print-sheet{border:none;box-shadow:none;padding:8px 0}
}
</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
</head>
<body>
<div class="app">
  <aside class="no-print">
    <div class="row" style="justify-content:space-between;align-items:center">
      <div style="display:flex;align-items:center;gap:6px">
        <h1 style="margin:0">📁 Cotizaciones</h1>
        <span class="brand-pill">KIPREOS</span>
      </div>
      <button id="ref" title="Traer cambios recientes del servidor">↻</button>
    </div>
    <input id="q" placeholder="">
    <div class="filter-grid">
      <select id="fy"></select>
      <select id="fest">
        <option value="">Todos estados</option>
        <option value="Cotizando">Cotizando</option>
        <option value="Enviada">Enviada</option>
        <option value="Adjudicado">Adjudicado</option>
        <option value="Perdido">Perdido</option>
      </select>
      <select id="fcat">
        <option value="">Todas categorías</option>
      </select>
      <select id="fcur">
        <option value="">Todas monedas</option>
        <option value="CLP">CLP</option>
        <option value="UF">UF</option>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
      </select>
    </div>
    <div class="row" style="margin-top:8px">
      <button class="p" id="nuevo" style="flex:1">+ Nuevo proyecto</button>
    </div>
    <div id="list"></div>
    <div class="row" style="margin-top:10px">
      <button id="bk" style="flex:1">⬇ Respaldo</button>
      <button id="rs" style="flex:1">⬆ Restaurar</button>
    </div>
    <input type="file" id="fi" accept=".json" hidden>
    <div class="mut" id="st" style="margin-top:8px;font-size:12px"></div>
  </aside>
  <main id="main"></main>
</div>

<datalist id="dl-cats"></datalist>
<datalist id="dl-provs"></datalist>
<div id="modal-root"></div>

<script>
const $=s=>document.querySelector(s);
function h(t,a={},...c){const e=document.createElement(t);let v;for(const k in a){if(k==='value')v=a[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),a[k]);else e.setAttribute(k,a[k]);}c.flat().forEach(x=>e.append(x??''));if(v!==undefined)e.value=v;return e;}

if(window.pdfjsLib&&pdfjsLib.GlobalWorkerOptions){
  pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const MONEDAS=['CLP','UF','USD','EUR'];
const CAT_STORAGE_KEY='kipreos_vocab_cats_v1';
const PROV_STORAGE_KEY='kipreos_vocab_provs_v1';

const nz=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
const toks=t=>nz(t).split(/\s+/).filter(Boolean);

function loadSavedList(key){
  try{
    const arr=JSON.parse(localStorage.getItem(key)||'[]');
    return Array.isArray(arr)?arr:[];
  }catch(_){
    return [];
  }
}

function rememberValue(key,rawVal){
  const clean=String(rawVal??'').trim();
  if(!clean)return;
  const saved=loadSavedList(key);
  if(!saved.some(v=>nz(v)===nz(clean))){
    saved.push(clean);
    try{localStorage.setItem(key,JSON.stringify(saved));}catch(_){}
  }
}

function rememberCategory(rawCat){rememberValue(CAT_STORAGE_KEY,rawCat);}
function rememberProvider(rawProv){rememberValue(PROV_STORAGE_KEY,rawProv);}

function getAllVocabulary(key, extractor){
  const map=new Map();
  const add=raw=>{
    const clean=String(raw??'').trim();
    if(!clean)return;
    const k=nz(clean);
    if(!map.has(k))map.set(k,clean);
  };
  loadSavedList(key).forEach(add);
  P.forEach(p=>extractor(p).forEach(add));
  return [...map.values()].sort((a,b)=>a.localeCompare(b,'es',{sensitivity:'base'}));
}

function getAllVocabularyCategories(){
  return getAllVocabulary(CAT_STORAGE_KEY,p=>allProjectItems(p).map(it=>it.cat));
}

function getAllVocabularyProviders(){
  return getAllVocabulary(PROV_STORAGE_KEY,p=>allProjectItemsWithProv(p).map(x=>x.prov));
}

function renderCategoriesVocab(){
  const cats=getAllVocabularyCategories();
  const provs=getAllVocabularyProviders();
  const fcat=$('#fcat');
  if(fcat){
    const curVal=fcat.value;
    fcat.replaceChildren(
      h('option',{value:''},'Todas categorías'),
      ...cats.map(c=>h('option',{value:c},c))
    );
    fcat.value=cats.includes(curVal)?curVal:'';
  }
  const dlCats=$('#dl-cats');
  if(dlCats)dlCats.replaceChildren(...cats.map(c=>h('option',{value:c})));
  const dlProvs=$('#dl-provs');
  if(dlProvs)dlProvs.replaceChildren(...provs.map(pr=>h('option',{value:pr})));
}

function money(n,cur='CLP'){
  const val=+n||0;
  if(cur==='UF')return 'UF '+val.toLocaleString('es-CL',{minimumFractionDigits:0,maximumFractionDigits:2});
  if(cur==='USD')return 'US$ '+val.toLocaleString('es-CL',{minimumFractionDigits:0,maximumFractionDigits:2});
  if(cur==='EUR')return '€ '+val.toLocaleString('es-CL',{minimumFractionDigits:0,maximumFractionDigits:2});
  return '$'+Math.round(val).toLocaleString('es-CL');
}

const netSum=it=>(+it.qty||0)*(+it.price||0);
function ivaAmount(it){
  if(!it||!it.withIva)return 0;
  const pct=(it.ivaPct!==undefined&&it.ivaPct!=='')?(+it.ivaPct||0):19;
  return netSum(it)*(pct/100);
}
const sum=it=>netSum(it)+ivaAmount(it);

function formatTotalsByCurrency(items,mode='total'){
  const byCur={};
  (items||[]).forEach(it=>{
    const cur=it.currency||'CLP';
    const v=mode==='net'?netSum(it):mode==='iva'?ivaAmount(it):sum(it);
    byCur[cur]=(byCur[cur]||0)+v;
  });
  const entries=Object.entries(byCur).filter(([,v])=>v!==0);
  if(!entries.length)return money(0,'CLP');
  return entries.map(([c,v])=>money(v,c)).join(' + ');
}

const ESTADOS=['Cotizando','Enviada','Adjudicado','Perdido'];
let P=[],sel=null,store=null,confirmDel=null,viewMode='project';

const API_BASE='https://cotizaciones-app-l1oo.onrender.com/api/proyectos';
const SERVER_ORIGIN=API_BASE.replace(/\/api\/proyectos\/?$/,'');
const LS_CACHE='cotizaciones_cache_v1';

function writeCache(){try{localStorage.setItem(LS_CACHE,JSON.stringify(P))}catch(_){}}
function readCache(){try{return JSON.parse(localStorage.getItem(LS_CACHE)||'[]')}catch(_){return []}}

function syncLegacyArrays(p){
  norm(p);
  p.cots.forEach(c=>{
    const items=c.items||[];
    c.provs=[...new Set(items.map(it=>String(it.provName||'').trim()).filter(Boolean))];
    c.providers=c.provs.map((name,idx)=>({
      id:'pr_'+c.id+'_'+idx,
      name,
      date:c.date||'',
      items:items.filter(it=>String(it.provName||'').trim()===name)
    }));
  });
}

const remote={
  async load(cb){
    $('#st').textContent='Sincronizando con servidor…';
    try{
      const r=await fetch(API_BASE);
      if(!r.ok)throw new Error('HTTP '+r.status);
      const data=await r.json();
      P=Array.isArray(data)?data:[];
      P.forEach(p=>allProjectItemsWithProv(p).forEach(({prov,it})=>{
        rememberCategory(it.cat);
        rememberProvider(prov);
      }));
      if(!sel&&P.length){
        const sorted=[...P].sort((a,b)=>b.year-a.year||a.name.localeCompare(b.name));
        sel=sorted[0].id;
      }
      writeCache();
      $('#st').textContent='Conectado al servidor compartido KIPREOS.';
    }catch(_){
      P=readCache();
      if(!sel&&P.length)sel=P[0].id;
      $('#st').textContent='Sin conexión al servidor: mostrando copia local.';
    }
    cb();
  },
  async save(p){
    syncLegacyArrays(p);
    allProjectItemsWithProv(p).forEach(({prov,it})=>{
      rememberCategory(it.cat);
      rememberProvider(prov);
    });
    const i=P.findIndex(x=>x.id===p.id);
    if(i<0)P.push(p);else P[i]=p;
    writeCache();
    try{
      const r=await fetch(`${API_BASE}/${encodeURIComponent(p.id)}`,{
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(p)
      });
      if(!r.ok)throw new Error('HTTP '+r.status);
      $('#st').textContent='Guardado en el servidor.';
      return true;
    }catch(_){
      $('#st').textContent='Error al guardar en servidor (guardado en caché local).';
      return false;
    }
  },
  async del(id){
    P=P.filter(x=>x.id!==id);
    writeCache();
    try{
      const r=await fetch(`${API_BASE}/${encodeURIComponent(id)}`,{method:'DELETE'});
      if(!r.ok)throw new Error('HTTP '+r.status);
      $('#st').textContent='Eliminado del servidor.';
      return true;
    }catch(_){
      $('#st').textContent='Error al eliminar en servidor.';
      return false;
    }
  }
};

function initStore(){store=remote;store.load(()=>{renderList();renderMain()});}
function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type||'text/csv;charset=utf-8'}));a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);}

function fmtSize(bytes){
  if(!bytes&&bytes!==0)return '';
  if(bytes<1024)return bytes+' B';
  if(bytes<1024*1024)return (bytes/1024).toFixed(1)+' KB';
  return (bytes/(1024*1024)).toFixed(2)+' MB';
}

function fileExt(name){
  const idx=(name||'').lastIndexOf('.');
  return idx>=0?name.slice(idx+1).toUpperCase():'ARCHIVO';
}

function downloadStoredFile(f){
  if(!f||!f.dataUrl)return;
  const a=document.createElement('a');
  a.href=f.dataUrl;
  a.download=f.name||'archivo';
  document.body.append(a);
  a.click();
  setTimeout(()=>a.remove(),500);
}

function readFileAsDataUrl(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error);
    reader.readAsDataURL(file);
  });
}

/* ---------- Zonas cercanas (Chile) ---------- */
const ZONA_VECINOS=[
  ['arica y parinacota','tarapaca'],
  ['tarapaca','arica y parinacota','antofagasta'],
  ['antofagasta','tarapaca','atacama'],
  ['atacama','antofagasta','coquimbo'],
  ['coquimbo','atacama','valparaiso'],
  ['valparaiso','coquimbo','region metropolitana','rm','santiago','o higgins','ohiggins'],
  ['region metropolitana','rm','santiago','valparaiso','o higgins','ohiggins'],
  ['o higgins','ohiggins','region metropolitana','rm','santiago','valparaiso','maule'],
  ['maule','o higgins','ohiggins','nuble'],
  ['nuble','maule','biobio'],
  ['biobio','nuble','araucania'],
  ['araucania','biobio','los rios'],
  ['los rios','araucania','los lagos'],
  ['los lagos','los rios','aysen'],
  ['aysen','los lagos','magallanes'],
  ['magallanes','aysen']
];

function relatedZoneTerms(token){
  const k=nz(token);
  if(!k)return [];
  const terms=new Set([k]);
  for(const grp of ZONA_VECINOS){
    if(grp.some(z=>z.includes(k)||k.includes(z))){
      grp.forEach(z=>terms.add(z));
    }
  }
  return [...terms];
}

function tokenMatchesText(token,hs){
  const k=nz(token);
  if(!k)return true;
  if(hs.includes(k))return true;
  return relatedZoneTerms(k).some(rel=>hs.includes(rel));
}

const isAlojamiento=cat=>nz(cat).includes('alojamiento');
const isCable=cat=>nz(cat).includes('cable');

function syncAlojamientoItem(it){
  if(!it.meals)it.meals={lugar:'',desayuno:'',almuerzo:'',cena:''};
  const m=it.meals;
  let numericSum=0;
  let hasNumeric=false;

  const entries=[m.desayuno,m.almuerzo,m.cena];
  for(const raw of entries){
    const txt=String(raw??'').trim();
    if(!txt)continue;
    const cleaned=txt.replace(/\./g,'').replace(',','.');
    if(/^-?\d+(\.\d+)?$/.test(cleaned)){
      const num=parseFloat(cleaned);
      numericSum+=num;
      hasNumeric=true;
    }
  }
  if(hasNumeric)it.price=numericSum;
}

const todayIso=()=>new Date().toISOString().slice(0,10);
const newItem=(provName='',cat='')=>({cat,provName,desc:'',qty:1,unit:'',currency:'CLP',price:'',withIva:false,ivaPct:19,meals:{lugar:'',desayuno:'',almuerzo:'',cena:''},cableType:''});

/* ---------- Historial de precios por proveedor e ítem ---------- */
function getPriceHistoryInsight(currentProjectId, item, provName){
  const price=+item.price||0;
  if(price<=0)return null;
  const cur=item.currency||'CLP';
  const descKey=nz(item.desc);
  const provKey=nz(provName||item.provName);
  const catKey=nz(item.cat);
  if(!descKey&&!catKey)return null;

  const matches=[];
  P.forEach(p=>{
    if(p.id===currentProjectId)return;
    allProjectItemsWithProv(p).forEach(({prov,it:other})=>{
      const oPrice=+other.price||0;
      if(oPrice<=0||(other.currency||'CLP')!==cur)return;
      const sameProv=provKey&&nz(prov)===provKey;
      const oDesc=nz(other.desc);
      const similarDesc=descKey&&oDesc&&(oDesc.includes(descKey)||descKey.includes(oDesc));
      const sameCat=catKey&&nz(other.cat)===catKey;
      if((sameProv&&(similarDesc||sameCat))||similarDesc){
        matches.push({price:oPrice,project:p.name,year:p.year,prov});
      }
    });
  });

  if(!matches.length)return null;
  const avg=matches.reduce((a,b)=>a+b.price,0)/matches.length;
  if(avg<=0)return null;
  const diffPct=Math.round(((price-avg)/avg)*100);
  return {avg,diffPct,count:matches.length,cur};
}

function getCheapestPriceForItem(item){
  const descKey=nz(item.desc);
  if(!descKey)return null;
  const cur=item.currency||'CLP';
  let best=null;
  P.forEach(p=>{
    allProjectItemsWithProv(p).forEach(({prov,it:other})=>{
      if((other.currency||'CLP')!==cur)return;
      const price=+other.price||0;
      if(price<=0)return;
      const oDesc=nz(other.desc);
      if(oDesc&&(oDesc.includes(descKey)||descKey.includes(oDesc))){
        if(!best||price<best.price){
          best={price,prov:prov||'Sin proveedor',project:p.name,year:p.year,cur};
        }
      }
    });
  });
  return best;
}

/* ---------- Alertas de seguimiento en cotizaciones antiguas ---------- */
function getFollowUpAlert(p){
  if(p.estado==='Adjudicado'||p.estado==='Perdido')return null;
  norm(p);
  const dates=[
    ...(p.cots||[]).map(c=>c.date)
  ].filter(Boolean).sort();
  const latestDate=dates[dates.length-1]||`${p.year}-01-01`;
  const parsed=Date.parse(latestDate);
  if(isNaN(parsed))return null;
  const days=Math.floor((Date.now()-parsed)/(1000*60*60*24));
  if(days>=30){
    return `${days} días sin cerrar (${p.estado})`;
  }
  return null;
}

/* ---------- Auditoría / Registro de cambios ---------- */
function logAudit(p, action){
  norm(p);
  const now=new Date();
  const stamp=now.toLocaleDateString('es-CL')+' '+now.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});
  p.audit.unshift({at:stamp,msg:action});
  if(p.audit.length>30)p.audit.length=30;
}

/* ---------- Validaciones anti-error ---------- */
function getProjectWarnings(p){
  norm(p);
  const warns=[];
  const rows=allProjectItemsWithProv(p);
  if(!p.name||p.name==='Proyecto nuevo')warns.push('El proyecto aún tiene nombre genérico ("Proyecto nuevo").');
  if(!p.zone)warns.push('Falta asignar la Zona / Región del proyecto.');
  if(p.estado==='Adjudicado'&&!rows.length)warns.push('El proyecto está marcado como "Adjudicado" pero no tiene ítems registrados.');
  let zeroPriceCount=0;
  rows.forEach(({it})=>{
    if((+it.price||0)<=0)zeroPriceCount++;
  });
  if(zeroPriceCount>0)warns.push(`Hay ${zeroPriceCount} ítem(s) con precio unitario $0 o vacío.`);
  return warns;
}

function normalizeItem(it,fallbackProv=''){
  if(it.provName===undefined)it.provName=fallbackProv||'';
  if(!it.currency)it.currency='CLP';
  if(it.withIva===undefined)it.withIva=false;
  if(it.ivaPct===undefined)it.ivaPct=19;
  if(!it.meals)it.meals={lugar:'',desayuno:'',almuerzo:'',cena:''};
  if(it.meals.lugar===undefined)it.meals.lugar='';
  if(it.cableType===undefined)it.cableType='';
  return it;
}

function norm(p){
  if(!p.cots){
    p.cots=[{
      id:'c'+Date.now(),
      name:'Cotización 1',
      prov:'',
      date:'',
      items:(p.quotes||[]).map(q=>normalizeItem({cat:q.cat,provName:q.provName||'',desc:q.desc,qty:q.qty,unit:q.unit,currency:q.currency||'CLP',price:q.price,withIva:!!q.withIva,ivaPct:q.ivaPct??19}))
    }];
    delete p.quotes;
  }
  p.cots.forEach(c=>{
    if(Array.isArray(c.providers)&&c.providers.length){
      const flattened=[];
      c.providers.forEach(pr=>{
        (pr.items||[]).forEach(it=>{
          flattened.push(normalizeItem({...it},it.provName||pr.name||c.prov||''));
        });
      });
      if(!Array.isArray(c.items)||!c.items.length){
        c.items=flattened;
      }else{
        c.items.forEach(it=>normalizeItem(it,c.prov||''));
      }
      delete c.providers;
    }else{
      if(!Array.isArray(c.items))c.items=[];
      c.items.forEach(it=>normalizeItem(it,c.prov||''));
    }
    if(!c.items.length)c.items.push(newItem(''));
  });
  if(!Array.isArray(p.files))p.files=[];
  if(!Array.isArray(p.audit))p.audit=[];
  if(p.zone===undefined)p.zone='';
  return p;
}

const newCot=n=>{
  const d=todayIso();
  return {
    id:'c'+Date.now()+Math.random().toString(36).slice(2,5),
    name:'Cotización '+n,
    prov:'',
    date:d,
    items:[newItem('')]
  };
};

function cotItems(c){
  norm({cots:[c]});
  return c.items||[];
}

function allProjectItems(p){
  norm(p);
  return p.cots.flatMap(c=>cotItems(c));
}

function allProjectItemsWithProv(p){
  norm(p);
  const out=[];
  p.cots.forEach(c=>{
    (c.items||[]).forEach(it=>{
      out.push({c,prov:it.provName||'',date:c.date||'',it});
    });
  });
  return out;
}

/* ---------- Extracción cuidada desde PDF / Imagen / Texto / Excel ---------- */
function parseStrictNumber(raw){
  if(raw===null||raw===undefined)return null;
  let s=String(raw).trim();
  if(!s)return null;
  if(/^-?\d+(?:[.,]\d+)?\s*(?:m2|m3|mm|cm|km|m|kg|ton|toneladas|°c|%|un|und)\b/i.test(s))return null;
  s=s.replace(/\b(?:uf|usd|us\$|eur|€|clp|\$)\b/gi,'').trim();
  if(!/^-?[\d.,]+$/.test(s))return null;

  const hasComma=s.includes(',');
  const hasDot=s.includes('.');
  if(hasComma&&hasDot){
    if(s.lastIndexOf(',')>s.lastIndexOf('.')){
      s=s.replace(/\./g,'').replace(',','.');
    }else{
      s=s.replace(/,/g,'');
    }
  }else if(hasComma){
    const parts=s.split(',');
    if(parts.length===2&&parts[1].length===3&&Number(parts[0])>=100){
      s=parts.join('');
    }else{
      s=s.replace(',','.');
    }
  }else if(hasDot){
    const parts=s.split('.');
    if(parts.length>2||(parts.length===2&&parts[1].length===3&&Number(parts[0])>=1)){
      s=parts.join('');
    }
  }
  const n=Number(s);
  return Number.isFinite(n)?n:null;
}

function detectQuoteMeta(text){
  const t=String(text||'');
  const normT=nz(t);
  let currency='CLP';
  if(/\b(uf|unidad de fomento)\b/i.test(t))currency='UF';
  else if(/\b(us\$|usd|dolares?)\b/i.test(t))currency='USD';
  else if(/\b(€|eur|euros?)\b/i.test(t))currency='EUR';

  const withIva=/\b(mas\s*iva|\+\s*iva|con\s*iva|iva\s*19)\b/i.test(normT);

  let date='';
  const dmy=t.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d{2})\b/);
  if(dmy){
    const dd=dmy[1].padStart(2,'0'),mm=dmy[2].padStart(2,'0'),yy=dmy[3];
    if(+mm>=1&&+mm<=12&&+dd>=1&&+dd<=31)date=`${yy}-${mm}-${dd}`;
  }
  if(!date){
    const meses={enero:'01',febrero:'02',marzo:'03',abril:'04',mayo:'05',junio:'06',julio:'07',agosto:'08',septiembre:'09',setiembre:'09',octubre:'10',noviembre:'11',diciembre:'12'};
    const esDate=t.match(/\b(\d{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\s+(?:de\s+)?(20\d{2})\b/i);
    if(esDate){
      date=`${esDate[3]}-${meses[esDate[2].toLowerCase()]}-${esDate[1].padStart(2,'0')}`;
    }
  }

  let provName='';
  const knownProvs=getAllVocabularyProviders();
  for(const kp of knownProvs){
    if(kp&&normT.includes(nz(kp))){provName=kp;break;}
  }
  if(!provName){
    const lines=t.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,8);
    const corp=lines.find(l=>/\b(s\.?a\.?|spa|ltda|ingenieria|construcciones|suministros|industrial)\b/i.test(l)&&!/kipreos/i.test(l)&&l.length<60);
    if(corp)provName=corp.replace(/\s+(s\.?a\.?|spa|ltda)\.?$/i,'').trim();
  }

  return {provName,date,currency,withIva};
}

function isSummaryOrNoiseLine(line){
  const n=nz(line);
  if(!n)return true;
  if(/^(total|subtotal|fabricacion mas traslado|total fabricacion|mas iva|neto|iva|descuento|validez|plazos|alcances|exclusiones|generales|comerciales|multas|calidad|montaje|aportes cliente)\b/.test(n))return true;
  if(/^(item|elemento prefabricado|unidad|cant|p unitario|total uf)\b/.test(n)&&n.split(' ').length<=6)return true;
  return false;
}

function extractCandidateItems(rawText, defaults){
  const lines=String(rawText||'').split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  const candidates=[];

  for(const line of lines){
    if(isSummaryOrNoiseLine(line))continue;

    if(line.includes('\t')||line.includes('|')){
      const sep=line.includes('\t')?'\t':'|';
      const cols=line.split(sep).map(c=>c.trim()).filter(c=>c!=='');
      const nums=[];
      cols.forEach((c,idx)=>{
        const val=parseStrictNumber(c);
        if(val!==null&&val>0)nums.push({val,idx,raw:c});
      });
      if(nums.length>=2){
        const filteredNums=nums.filter((x,i)=>!(i===0&&x.val<=50&&/^\d+(?:[.,]\d+)?$/.test(x.raw)&&cols.length>=4));
        const usable=filteredNums.length>=2?filteredNums:nums;
        const qty=usable[0].val;
        const price=usable[1].val;
        const numIdxs=new Set(nums.map(x=>x.idx));
        const textCols=cols.filter((_,idx)=>!numIdxs.has(idx));
        const unitCol=textCols.find(c=>/^(un|und|unidad|unidades|gl|global|kg|m|m2|m3|ml|hr|hrs|dia|dias|mes|meses|viaje|viajes)$/i.test(nz(c)))||'';
        const desc=textCols.filter(c=>c!==unitCol&&!/^\d+(?:[.,]\d+)?$/.test(c)).join(' — ').trim();
        if(desc){
          candidates.push({
            selected:true,
            cat:defaults.cat||'',
            provName:defaults.provName||'',
            desc,
            unit:unitCol,
            qty,
            currency:defaults.currency||'CLP',
            price,
            withIva:!!defaults.withIva
          });
          continue;
        }
      }
    }

    const numMatches=[...line.matchAll(/(?<![a-zA-Z0-9])\$?\s*-?\d[\d.,]*(?![a-zA-Z0-9%])/g)];
    if(numMatches.length>=2){
      const parsedNums=[];
      for(const m of numMatches){
        const val=parseStrictNumber(m[0]);
        if(val!==null&&val>0)parsedNums.push({val,index:m.index,raw:m[0]});
      }
      const cleanNums=parsedNums.filter((n,idx)=>!(idx===0&&n.val<=30&&n.index<4));
      if(cleanNums.length>=2){
        const firstNumIdx=cleanNums[0].index;
        let prefix=line.slice(0,firstNumIdx).trim();
        prefix=prefix.replace(/^\d+(?:[.,]\d+){0,2}\s+/, '').trim();
        let unit='';
        const unitMatch=prefix.match(/\b(UNIDAD(?:ES)?|UND|GLOBAL|GL|KG|M2|M3|ML|HORAS?|HRS?|DIAS?|MES(?:ES)?|VIAJES?)\b\s*$/i);
        if(unitMatch){
          unit=unitMatch[1].toUpperCase();
          prefix=prefix.slice(0,unitMatch.index).trim();
        }
        const qty=cleanNums[0].val;
        const price=cleanNums[1].val;
        if(prefix.length>=2&&qty>0&&price>0){
          candidates.push({
            selected:true,
            cat:defaults.cat||'',
            provName:defaults.provName||'',
            desc:prefix,
            unit,
            qty,
            currency:defaults.currency||'CLP',
            price,
            withIva:!!defaults.withIva
          });
        }
      }
    }
  }

  return candidates;
}

async function extractTextFromPdfFile(file){
  const arrayBuffer=await file.arrayBuffer();
  if(!window.pdfjsLib||!window.pdfjsLib.getDocument){
    return '';
  }
  const pdf=await pdfjsLib.getDocument({data:arrayBuffer}).promise;
  const pagesText=[];
  for(let pageNum=1;pageNum<=pdf.numPages;pageNum++){
    const page=await pdf.getPage(pageNum);
    const content=await page.getTextContent();
    const rowsMap=new Map();
    for(const item of content.items){
      if(!item.str||!item.str.trim())continue;
      const y=Math.round((item.transform?.[5]??0)/4)*4;
      const x=item.transform?.[4]??0;
      if(!rowsMap.has(y))rowsMap.set(y,[]);
      rowsMap.get(y).push({x,str:item.str.trim()});
    }
    const sortedYs=[...rowsMap.keys()].sort((a,b)=>b-a);
    const pageLines=sortedYs.map(y=>{
      const rowItems=rowsMap.get(y).sort((a,b)=>a.x-b.x);
      return rowItems.map(r=>r.str).join('\t');
    });
    pagesText.push(pageLines.join('\n'));
  }
  return pagesText.join('\n\n').trim();
}

async function renderPdfPagesToJpegs(file, maxPages=4){
  const arrayBuffer=await file.arrayBuffer();
  if(!window.pdfjsLib||!window.pdfjsLib.getDocument){
    throw new Error('No se cargó pdf.js para convertir páginas del PDF a imagen.');
  }
  const pdf=await pdfjsLib.getDocument({data:arrayBuffer}).promise;
  const total=Math.min(pdf.numPages,maxPages);
  const out=[];
  for(let i=1;i<=total;i++){
    const page=await pdf.getPage(i);
    const viewport=page.getViewport({scale:1.5});
    const canvas=document.createElement('canvas');
    canvas.width=viewport.width;
    canvas.height=viewport.height;
    const ctx=canvas.getContext('2d');
    await page.render({canvasContext:ctx,viewport}).promise;
    out.push({
      mimeType:'image/jpeg',
      base64:canvas.toDataURL('image/jpeg',0.82)
    });
  }
  return out;
}

async function callVisualQuoteReader(images, textHint=''){
  const r=await fetch(`${SERVER_ORIGIN}/api/leer-cotizacion-visual`,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({images,textHint})
  });
  const data=await r.json();
  if(!r.ok)throw new Error(data.error||('HTTP '+r.status));
  return data;
}

function openSmartImportModal(p, c, cotIdx){
  norm(p);
  const state={
    rawText:'',
    statusMsg:'Sube una imagen (.png, .jpg, .webp), un PDF (con texto o escaneado), o pega filas desde Excel/texto.',
    provName:c.items?.[0]?.provName||'',
    cat:c.items?.[0]?.cat||'',
    date:c.date||todayIso(),
    currency:c.items?.[0]?.currency||'CLP',
    withIva:!!c.items?.[0]?.withIva,
    rows:[]
  };

  const root=$('#modal-root');

  function applyVisualResult(res){
    if(!state.provName&&res.provName)state.provName=res.provName;
    if(res.date)state.date=res.date;
    if(res.currency&&MONEDAS.includes(res.currency))state.currency=res.currency;
    if(typeof res.withIva==='boolean')state.withIva=res.withIva;

    const items=Array.isArray(res.items)?res.items:[];
    state.rows=items.map(it=>({
      selected:true,
      cat:it.cat||state.cat||'',
      provName:it.provName||res.provName||state.provName||'',
      desc:it.desc||'',
      unit:it.unit||'',
      qty:Number(it.qty)>0?Number(it.qty):1,
      currency:MONEDAS.includes(it.currency)?it.currency:state.currency,
      price:Number(it.price)>=0?Number(it.price):0,
      withIva:state.withIva
    }));
    state.statusMsg=state.rows.length
      ? `Lectura visual lista: ${state.rows.length} fila(s) en vista previa. Revisa y ajusta antes de rellenar.`
      : 'La lectura visual no devolvió ítems claros. Agrega filas manuales o pega texto/tabla.';
    renderModal();
  }

  function runAnalyze(){
    const meta=detectQuoteMeta(state.rawText);
    if(!state.provName&&meta.provName)state.provName=meta.provName;
    if(meta.date)state.date=meta.date;
    state.currency=meta.currency||state.currency;
    if(meta.withIva)state.withIva=true;

    const extracted=extractCandidateItems(state.rawText,{
      provName:state.provName,
      cat:state.cat,
      currency:state.currency,
      withIva:state.withIva
    });
    state.rows=extracted;
    state.statusMsg=extracted.length
      ? `Se detectaron ${extracted.length} fila(s) candidatas. Revisa y marca solo las que quieras cargar.`
      : 'No se detectaron filas claras con cantidad y precio. Agrega una fila manual o ajusta el texto.';
    renderModal();
  }

  function applySelectedRows(){
    const chosen=state.rows.filter(r=>r.selected&&String(r.desc||'').trim());
    if(!chosen.length){
      state.statusMsg='Marca al menos una fila con descripción antes de rellenar.';
      renderModal();
      return;
    }
    const onlyEmptyRow=c.items.length===1&&!String(c.items[0].desc||'').trim()&&!String(c.items[0].cat||'').trim()&&!(+c.items[0].price);
    const mapped=chosen.map(r=>{
      const it=newItem(r.provName||state.provName||'',r.cat||state.cat||'');
      it.desc=String(r.desc||'').trim();
      it.unit=String(r.unit||'').trim();
      it.qty=+r.qty||1;
      it.currency=r.currency||state.currency||'CLP';
      it.price=r.price!==''&&r.price!==null&&r.price!==undefined?(+r.price||0):'';
      it.withIva=!!r.withIva;
      it.ivaPct=19;
      if(it.provName)rememberProvider(it.provName);
      if(it.cat)rememberCategory(it.cat);
      return it;
    });

    if(onlyEmptyRow)c.items=mapped;
    else c.items.push(...mapped);

    if(state.date&&!c.date)c.date=state.date;
    logAudit(p,`Importó ${mapped.length} ítem(s) en ${c.name}`);
    save(p);
    root.replaceChildren();
    renderMain();
  }

  function renderModal(){
    const fileInput=h('input',{
      type:'file',
      accept:'.pdf,.png,.jpg,.jpeg,.webp,.txt,.csv',
      hidden:true,
      onchange:async e=>{
        const file=e.target.files?.[0];
        e.target.value='';
        if(!file)return;
        const lower=file.name.toLowerCase();
        const isImg=file.type.startsWith('image/')||/\.(png|jpe?g|webp)$/.test(lower);
        const isPdf=file.type==='application/pdf'||lower.endsWith('.pdf');

        try{
          if(isImg){
            state.statusMsg=`Analizando imagen "${file.name}" con lectura visual…`;
            renderModal();
            const dataUrl=await readFileAsDataUrl(file);
            const res=await callVisualQuoteReader([{mimeType:file.type||'image/jpeg',base64:dataUrl}],`Proyecto: ${p.name||''}`);
            applyVisualResult(res);
            return;
          }

          if(isPdf){
            state.statusMsg=`Leyendo "${file.name}"…`;
            renderModal();
            const txt=await extractTextFromPdfFile(file);
            if(txt&&txt.replace(/\s+/g,'').length>40){
              state.rawText=txt;
              runAnalyze();
            }else{
              state.statusMsg=`PDF sin texto seleccionable (escaneado). Convirtiendo páginas de "${file.name}" para lectura visual…`;
              renderModal();
              const pages=await renderPdfPagesToJpegs(file,4);
              const res=await callVisualQuoteReader(pages,`Proyecto: ${p.name||''}`);
              applyVisualResult(res);
            }
            return;
          }

          state.rawText=await file.text();
          runAnalyze();
        }catch(err){
          state.statusMsg=`Error al procesar "${file.name}": ${err.message||err}. Puedes pegar el texto o filas de Excel abajo.`;
          renderModal();
        }
      }
    });

    const dropZone=h('div',{
      class:'drop-zone',
      onclick:()=>fileInput.click(),
      ondragover:e=>{e.preventDefault();},
      ondrop:e=>{
        e.preventDefault();
        const file=e.dataTransfer?.files?.[0];
        if(file){
          const dt=new DataTransfer();
          dt.items.add(file);
          fileInput.files=dt.files;
          fileInput.dispatchEvent(new Event('change'));
        }
      }
    },
      fileInput,
      h('div',{style:'font-weight:600'},'📷 Soltar o elegir Imagen (.png, .jpg, .webp) o PDF / TXT / CSV'),
      h('div',{class:'mut',style:'font-size:12px'},'Las imágenes y PDFs escaneados usan lectura visual; también puedes pegar texto o filas desde Excel abajo')
    );

    const textarea=h('textarea',{
      rows:4,
      placeholder:'Ejemplo desde Excel o texto:\nFUNDACIONES 1 y 2\tUNIDAD\t244\t38,45\nTraslado\tUNIDAD\t224\t50,19',
      oninput:e=>{state.rawText=e.target.value;}
    },state.rawText);

    const metaGrid=h('div',{class:'modal-grid'},
      h('label',{},h('span',{class:'mut'},'Proveedor por defecto'),
        h('input',{list:'dl-provs',value:state.provName,oninput:e=>{state.provName=e.target.value;}})),
      h('label',{},h('span',{class:'mut'},'Categoría por defecto'),
        h('input',{list:'dl-cats',value:state.cat,oninput:e=>{state.cat=e.target.value;}})),
      h('label',{},h('span',{class:'mut'},'Fecha cotización'),
        h('input',{type:'date',value:state.date,onchange:e=>{state.date=e.target.value;}})),
      h('label',{},h('span',{class:'mut'},'Moneda'),
        h('select',{onchange:e=>{state.currency=e.target.value;}},MONEDAS.map(m=>h('option',{value:m,selected:state.currency===m?true:null},m)))),
      h('label',{},h('span',{class:'mut'},'¿Lleva IVA?'),
        h('select',{onchange:e=>{state.withIva=(e.target.value==='si');}},[
          h('option',{value:'no',selected:!state.withIva?true:null},'No'),
          h('option',{value:'si',selected:state.withIva?true:null},'Sí (19%)')
        ]))
    );

    const previewRows=state.rows.map((r,idx)=>h('tr',{},
      h('td',{},h('input',{type:'checkbox',checked:r.selected?true:null,onchange:e=>{r.selected=e.target.checked;}})),
      h('td',{},h('input',{list:'dl-cats',value:r.cat||'',oninput:e=>{r.cat=e.target.value;}})),
      h('td',{},h('input',{list:'dl-provs',value:r.provName||'',oninput:e=>{r.provName=e.target.value;}})),
      h('td',{},h('input',{value:r.desc||'',oninput:e=>{r.desc=e.target.value;}})),
      h('td',{},h('input',{value:r.unit||'',oninput:e=>{r.unit=e.target.value;}})),
      h('td',{},h('input',{type:'number',step:'any',value:r.qty??1,oninput:e=>{r.qty=+e.target.value||0;}})),
      h('td',{},h('select',{onchange:e=>{r.currency=e.target.value;}},MONEDAS.map(m=>h('option',{value:m,selected:(r.currency||state.currency)===m?true:null},m)))),
      h('td',{},h('input',{type:'number',step:'any',value:r.price??'',oninput:e=>{r.price=+e.target.value||0;}})),
      h('td',{},h('input',{type:'checkbox',checked:r.withIva?true:null,onchange:e=>{r.withIva=e.target.checked;}})),
      h('td',{},h('button',{class:'d sm',onclick:()=>{state.rows.splice(idx,1);renderModal();}},'✕'))
    ));

    const previewSection=h('div',{style:'margin-top:12px'},
      h('div',{class:'row',style:'justify-content:space-between;align-items:center;flex-wrap:wrap'},
        h('h3',{style:'margin:0'},`Vista previa antes de rellenar (${state.rows.length} fila(s))`),
        h('button',{class:'sm',onclick:()=>{
          state.rows.push({selected:true,cat:state.cat,provName:state.provName,desc:'',unit:'',qty:1,currency:state.currency,price:'',withIva:state.withIva});
          renderModal();
        }},'+ Fila manual')
      ),
      state.rows.length
        ? h('div',{class:'tw'},
            h('table',{class:'preview-table'},
              h('thead',{},h('tr',{},['Usar','Categoría','Proveedor','Descripción','Unidad / Com.','Cant.','Moneda','P. Unit.','IVA',''].map(x=>h('th',{},x)))),
              h('tbody',{},previewRows)
            )
          )
        : h('div',{class:'mut',style:'font-size:12px'},'Aún no hay filas en la vista previa.')
    );

    const box=h('div',{class:'modal-box',onclick:e=>e.stopPropagation()},
      h('div',{class:'row',style:'justify-content:space-between;align-items:center'},
        h('h2',{style:'margin:0'},`⚡ Importar Imagen / PDF / Excel → ${c.name||'Cotización '+(cotIdx+1)}`),
        h('button',{onclick:()=>{root.replaceChildren();}},'✕ Cerrar')
      ),
      h('div',{class:'mut',style:'font-size:12px;margin-bottom:8px'},state.statusMsg),
      dropZone,
      textarea,
      h('div',{style:'margin-top:10px'}),
      metaGrid,
      h('div',{class:'row',style:'justify-content:flex-end;flex-wrap:wrap'},
        h('button',{onclick:runAnalyze},'🔍 Analizar texto / Excel'),
        h('button',{class:'p',onclick:applySelectedRows},'✔ Rellenar cotización')
      ),
      previewSection
    );

    const backdrop=h('div',{class:'modal-backdrop',onclick:()=>{root.replaceChildren();}},box);
    root.replaceChildren(backdrop);
  }

  renderModal();
}

async function nuevo(){
  const y=new Date().getFullYear();
  const p={id:'p'+Date.now(),year:y,name:'Proyecto nuevo',client:'',zone:'',estado:'Cotizando',notes:'',cots:[newCot(1)],files:[],audit:[]};
  logAudit(p,'Proyecto creado');
  P.push(p);
  sel=p.id;
  viewMode='project';
  renderList();
  renderMain();
  await store.save(p);
  renderList();
}
function cur(){return P.find(x=>x.id===sel)}
async function save(p){
  await store.save(p);
  renderCategoriesVocab();
  renderList();
}

function renderFy(){
  const ys=[...new Set(P.map(p=>p.year))].sort((a,b)=>b-a);
  const f=$('#fy'),v=f.value;
  f.replaceChildren(h('option',{value:''},'Todos años'),...ys.map(y=>h('option',{value:y},y)));
  f.value=ys.map(String).includes(v)?v:'';
}

function getFilters(){
  return {
    q:$('#q').value.trim(),
    year:$('#fy').value,
    est:$('#fest').value,
    cat:$('#fcat').value,
    cur:$('#fcur').value
  };
}

function itemMatchesCrossFilters(p,c,provName,dateStr,it,f){
  if(f.year&&String(p.year)!==f.year)return false;
  if(f.est&&p.estado!==f.est)return false;
  if(f.cat&&nz(it.cat)!==nz(f.cat))return false;
  if(f.cur&&(it.currency||'CLP')!==f.cur)return false;
  const k=toks(f.q);
  if(!k.length)return true;
  const hs=nz([p.name,p.client,p.zone,p.notes,p.year,p.estado,c.name,provName,dateStr,it.cat,provName,it.provName,it.desc,it.cableType,it.unit,it.meals?.lugar,it.currency,it.withIva?'iva':''].join(' '));
  return k.every(x=>tokenMatchesText(x,hs));
}

function projectMatchesCrossFilters(p,f){
  norm(p);
  if(f.year&&String(p.year)!==f.year)return false;
  if(f.est&&p.estado!==f.est)return false;
  const itemsWithProv=allProjectItemsWithProv(p);
  if(f.cat&&!itemsWithProv.some(({it})=>nz(it.cat)===nz(f.cat)))return false;
  if(f.cur&&!itemsWithProv.some(({it})=>(it.currency||'CLP')===f.cur))return false;
  const k=toks(f.q);
  if(!k.length)return true;
  const hs=nz([p.name,p.client,p.zone,p.notes,p.year,p.estado,...(p.files||[]).map(x=>x.name),...p.cots.flatMap(c=>[c.name,c.date,...(c.items||[]).flatMap(i=>[i.cat,i.provName,i.desc,i.cableType,i.unit,i.meals?.lugar,i.currency,i.withIva?'iva':''])])].join(' '));
  return k.every(x=>tokenMatchesText(x,hs));
}

function renderSearchResults(m){
  const f=getFilters();
  const rows=[];
  P.forEach(p=>{
    allProjectItemsWithProv(p).forEach(({c,prov,date,it})=>{
      if(itemMatchesCrossFilters(p,c,prov,date,it,f))rows.push({p,c,prov,date,it});
    });
  });
  rows.sort((a,b)=>b.p.year-a.p.year||a.p.name.localeCompare(b.p.name));
  const open=p=>{sel=p.id;viewMode='project';renderList();renderMain()};
  const np=new Set(rows.map(r=>r.p.id)).size;
  const only=P.filter(p=>projectMatchesCrossFilters(p,f)&&!rows.some(r=>r.p===p));

  const trs=rows.map(r=>{
    const cur=r.it.currency||'CLP';
    const ivaTxt=r.it.withIva?`Sí (${r.it.ivaPct??19}%: +${money(ivaAmount(r.it),cur)})`:'No';
    const descFull=[r.it.desc||'',r.it.cableType?`Tipo cable: ${r.it.cableType}`:'',r.it.meals?.lugar?`Lugar: ${r.it.meals.lugar}`:''].filter(Boolean).join(' · ');
    return h('tr',{style:'cursor:pointer',title:'Abrir proyecto',onclick:()=>open(r.p)},[r.p.year,r.p.name,r.p.zone||'',r.c.name,r.it.cat,r.prov||'—',r.date||'—',descFull,r.it.unit,r.it.qty,cur,money(r.it.price,cur),ivaTxt,money(sum(r.it),cur)].map(v=>h('td',{style:'padding:6px 4px'},v)));
  });
  const card=h('div',{class:'card'},h('h2',{},'Resultados filtrados'),
    h('div',{class:'mut',style:'margin-bottom:8px'},rows.length+' ítem(s) en '+np+' proyecto(s) (incluye zonas cercanas). Toca una fila para abrir el proyecto.'),
    rows.length?h('div',{class:'tw'},h('table',{style:'min-width:1180px'},h('thead',{},h('tr',{},['Año','Proyecto','Zona','Cotización','Categoría','Proveedor','Fecha cot.','Descripción','Comentarios','Cant.','Moneda','P. Unit.','IVA','Total'].map(x=>h('th',{},x)))),h('tbody',{},trs))):h('div',{class:'mut'},'No hay ítems que coincidan.'));
  const els=[card];
  if(only.length)els.push(h('div',{class:'card'},h('h2',{},'Proyectos que coinciden (zona / ficha / sin ítems)'),only.map(p=>h('div',{class:'item',onclick:()=>open(p)},h('b',{},p.name),' ',h('small',{},p.year+' · '+(p.zone||'sin zona')+' · '+(p.client||''))))));
  m.replaceChildren(...els);
}

function renderList(){
  renderFy();
  renderCategoriesVocab();
  const f=getFilters();
  const r=P.filter(p=>projectMatchesCrossFilters(p,f)).sort((a,b)=>b.year-a.year||a.name.localeCompare(b.name));
  $('#list').replaceChildren(...(r.length?r.map(p=>{
    norm(p);
    const alertMsg=getFollowUpAlert(p);
    return h('div',{class:'item'+(p.id===sel&&viewMode==='project'?' on':''),onclick:()=>{sel=p.id;confirmDel=null;viewMode='project';renderList();renderMain()}},
      h('b',{},p.name||'(sin nombre)'),h('br'),
      h('small',{},p.year+(p.zone?' · '+p.zone:'')+' · '+(p.client||'sin cliente')+' · '),
      h('span',{class:'badge'},p.estado||''),
      alertMsg?[' ',h('span',{class:'badge badge-warn',title:alertMsg},'⏰')]:[],
      (p.files&&p.files.length)?[' · ',h('span',{class:'badge'},'📎 '+p.files.length)]:[],
      h('br'),h('small',{},formatTotalsByCurrency(allProjectItems(p),'total')));
  })
    :[h('div',{class:'mut'},P.length?'Sin resultados para estos filtros.':'Aún no hay proyectos. Crea el primero con “+ Nuevo proyecto”.')]));
}

function renderPrintReport(m,p){
  norm(p);
  const items=allProjectItems(p);
  const sheet=h('div',{class:'print-sheet'},
    h('div',{style:'display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #111;padding-bottom:10px;margin-bottom:14px'},
      h('div',{},
        h('div',{style:'font-size:11px;font-weight:800;letter-spacing:.14em;color:#1f6feb'},'KIPREOS · INFORME DE COTIZACIONES'),
        h('h2',{style:'margin:4px 0 0;font-size:20px'},p.name||'Proyecto sin nombre')
      ),
      h('div',{style:'text-align:right;font-size:12px'},
        h('div',{},'Año: ',h('b',{},String(p.year||''))),
        h('div',{},'Zona: ',h('b',{},p.zone||'—')),
        h('div',{},'Estado: ',h('b',{},p.estado||''))
      )
    ),
    h('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:14px;font-size:13px'},
      h('div',{},h('span',{style:'color:#555'},'Cliente: '),h('b',{},p.client||'—')),
      h('div',{},h('span',{style:'color:#555'},'Total proyecto: '),h('b',{},formatTotalsByCurrency(items,'total')))
    ),
    p.notes?h('div',{style:'background:#f6f5f2;padding:8px 10px;border-radius:6px;margin-bottom:14px;font-size:13px'},h('b',{},'Notas: '),p.notes):null,
    ...p.cots.map(c=>h('div',{style:'margin-bottom:18px'},
      h('h3',{style:'margin-bottom:8px'},`${c.name} ${c.date?'(' + c.date + ')':''}`),
      h('table',{},
        h('thead',{},h('tr',{},['Ítem','Categoría','Proveedor','Descripción','Comentarios','Cant.','Moneda','P. Unit.','IVA','Total'].map(x=>h('th',{},x)))),
        h('tbody',{},(c.items||[]).map((it,idx)=>{
          const cur=it.currency||'CLP';
          const descFull=[it.desc||'',it.cableType?`Tipo cable: ${it.cableType}`:'',it.meals?.lugar?`Lugar: ${it.meals.lugar}`:''].filter(Boolean).join(' · ');
          return h('tr',{},[idx+1,it.cat||'',it.provName||'—',descFull,it.unit||'',it.qty,cur,money(it.price,cur),it.withIva?(it.ivaPct??19)+'%':'No',money(sum(it),cur)].map(v=>h('td',{},v)));
        }))
      ),
      h('div',{style:'text-align:right;margin-top:6px;font-weight:700;border-top:1px solid #ccc;padding-top:4px'},'Total '+c.name+': '+formatTotalsByCurrency(cotItems(c),'total'))
    ))
  );

  const bar=h('div',{class:'row no-print',style:'justify-content:space-between'},
    h('button',{onclick:()=>{viewMode='project';renderMain();}},'← Volver a editar proyecto'),
    h('button',{class:'p',onclick:()=>window.print()},'🖨 Imprimir / Guardar PDF')
  );

  m.replaceChildren(...[bar,sheet].filter(Boolean));
}

function filesCard(p){
  norm(p);
  const picker=h('input',{
    type:'file',
    multiple:true,
    accept:'.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.eml,.msg,.png,.jpg,.jpeg,.webp,.zip',
    hidden:true,
    onchange:async e=>{
      const chosen=[...(e.target.files||[])];
      e.target.value='';
      if(!chosen.length)return;
      for(const f of chosen){
        if(f.size>4.5*1024*1024){
          $('#st').textContent=`"${f.name}" supera los 4.5 MB recomendados para el servidor gratuito.`;
          continue;
        }
        try{
          const dataUrl=await readFileAsDataUrl(f);
          p.files.push({
            id:'f'+Date.now()+Math.random().toString(36).slice(2,6),
            name:f.name,
            type:f.type||'application/octet-stream',
            size:f.size,
            addedAt:new Date().toISOString().slice(0,10),
            dataUrl
          });
          logAudit(p,`Archivo adjuntado: ${f.name}`);
        }catch(_){
          $('#st').textContent=`No se pudo leer "${f.name}".`;
        }
      }
      await save(p);
      renderMain();
    }
  });

  const listItems=p.files.length
    ? p.files.map(f=>h('div',{class:'file-row'},
        h('div',{class:'file-info'},
          h('div',{class:'file-name'},f.name),
          h('small',{class:'mut'},[fileExt(f.name),fmtSize(f.size),f.addedAt].filter(Boolean).join(' · '))
        ),
        h('div',{class:'file-actions'},
          h('button',{class:'p',onclick:()=>downloadStoredFile(f)},'Descargar'),
          confirmDel===f.id
            ? [
                h('button',{class:'d',onclick:async()=>{
                  p.files=p.files.filter(x=>x.id!==f.id);
                  confirmDel=null;
                  logAudit(p,`Archivo eliminado: ${f.name}`);
                  await save(p);
                  renderMain();
                }},'Quitar'),
                h('button',{onclick:()=>{confirmDel=null;renderMain();}},'No')
              ]
            : h('button',{class:'d',title:'Eliminar archivo',onclick:()=>{confirmDel=f.id;renderMain();}},'✕')
        )
      ))
    : [h('div',{class:'mut'},'Aún no hay archivos guardados en este proyecto. Usa “+ Agregar archivos” para adjuntar correos, PDFs, Word, fotos u otros.')];

  return h('div',{class:'card'},
    h('div',{class:'row',style:'justify-content:space-between;align-items:center;flex-wrap:wrap'},
      h('div',{},
        h('h2',{style:'margin:0'},'Archivos guardados'),
        h('div',{class:'mut',style:'font-size:12px'},'Adjunta y descarga correos, PDFs, Word, fotos y otros documentos del proyecto')
      ),
      h('div',{},
        picker,
        h('button',{class:'p',onclick:()=>picker.click()},'+ Agregar archivos')
      )
    ),
    h('div',{style:'margin-top:10px'},...listItems)
  );
}

function auditCard(p){
  norm(p);
  const items=(p.audit||[]).length
    ? p.audit.slice(0,12).map(a=>h('div',{class:'audit-item'},h('span',{},a.msg),h('span',{class:'mut'},a.at)))
    : [h('div',{class:'mut',style:'font-size:12px'},'Sin movimientos registrados aún.')];
  return h('div',{class:'card'},
    h('h2',{style:'margin:0 0 6px'},'🕒 Historial de cambios (Auditoría)'),
    h('div',{},...items)
  );
}

function renderMain(){
  const m=$('#main'),p=cur();
  if(viewMode==='search'){renderSearchResults(m);return;}
  if(!p){m.replaceChildren(h('div',{class:'card'},h('h2',{},'Bienvenido'),h('div',{class:'mut'},'Elige un proyecto de la lista, usa los filtros o crea uno nuevo.')));return;}
  if(viewMode==='print'){renderPrintReport(m,p);return;}
  norm(p);

  const warns=getProjectWarnings(p);
  const staleMsg=getFollowUpAlert(p);
  const warnEl=(warns.length||staleMsg)
    ? h('div',{class:'warn-box'},
        staleMsg?h('div',{style:'margin-bottom:6px'},h('b',{},'⏰ Seguimiento: '),staleMsg):null,
        warns.length?[h('b',{},'⚠ Validaciones de integridad de datos:'),h('ul',{style:'margin:4px 0 0 18px;padding:0'},warns.map(w=>h('li',{},w)))]:null
      )
    : null;

  const f=(k,type,ph,label)=>h('input',{type:type||'text',value:p[k]??'',placeholder:ph||'',onchange:e=>{
    p[k]=type==='number'?+e.target.value:e.target.value;
    logAudit(p,`Actualizó ${label}: "${p[k]}"`);
    save(p);
    if(k==='year'||k==='zone')renderList();
    renderMain();
  }});

  const est=h('select',{onchange:e=>{
    const prev=p.estado;
    p.estado=e.target.value;
    logAudit(p,`Cambió estado de "${prev}" a "${p.estado}"`);
    save(p);
    renderMain();
  }},ESTADOS.map(s=>h('option',{value:s},s)));
  est.value=p.estado||'Cotizando';

  const head=h('div',{class:'card'},
    h('div',{class:'grid'},
      h('label',{},h('span',{class:'mut'},'Año'),f('year','number','','Año')),
      h('label',{},h('span',{class:'mut'},'Proyecto'),f('name','text','','Nombre de proyecto')),
      h('label',{},h('span',{class:'mut'},'Cliente'),f('client','text','','Cliente')),
      h('label',{},h('span',{class:'mut'},'Zona'),f('zone','text','','Zona')),
      h('label',{},h('span',{class:'mut'},'Estado'),est)),
    h('label',{},h('span',{class:'mut'},'Notas'),h('textarea',{rows:2,onchange:e=>{
      p.notes=e.target.value;
      logAudit(p,'Editó notas del proyecto');
      save(p);
    }},p.notes||'')));

  const blocks=p.cots.map((c,i)=>cotBlock(p,c,i));
  const addCot=h('div',{class:'card'},
    h('div',{class:'mut',style:'margin-bottom:8px;text-align:center'},
      'Cotizaciones del proyecto: '+p.cots.length+' · Total proyecto: '+formatTotalsByCurrency(allProjectItems(p),'total')
    ),
    h('div',{class:'row',style:'justify-content:center;flex-wrap:wrap'},
      h('button',{class:'p',onclick:()=>{
        p.cots.push(newCot(p.cots.length+1));
        logAudit(p,'Agregó una nueva cotización');
        save(p);
        renderMain();
        setTimeout(()=>window.scrollTo(0,document.body.scrollHeight),50);
      }},'+ Agregar cotización aparte'),
      h('button',{onclick:()=>{
        const last=p.cots[p.cots.length-1];
        const clone=JSON.parse(JSON.stringify(last||newCot(p.cots.length+1)));
        clone.id='c'+Date.now()+Math.random().toString(36).slice(2,5);
        clone.name=(clone.name||'Cotización')+' (copia)';
        p.cots.push(clone);
        logAudit(p,`Duplicó cotización "${clone.name}"`);
        save(p);
        renderMain();
      }},'⧉ Duplicar última cotización')
    )
  );

  const del=h('div',{class:'row',style:'justify-content:space-between;flex-wrap:wrap'},
    h('span',{style:'display:flex;gap:8px;flex-wrap:wrap'},
      h('button',{class:'p',onclick:async e=>{
        const b=e.target;
        logAudit(p,'Guardado manual confirmado');
        const ok=await store.save(p);
        renderList();
        renderMain();
        b.textContent=ok?'✔ Guardado':'⚠ Error';
        setTimeout(()=>b.textContent='Guardar',1500);
      }},'Guardar'),
      h('button',{onclick:()=>{viewMode='print';renderMain();}},'🖨 Informe / Imprimir'),
      h('button',{onclick:()=>csv(p)},'Compartir / Exportar CSV')),
    confirmDel===p.id?h('span',{},'¿Eliminar este proyecto? ',h('button',{class:'d',onclick:async()=>{await store.del(p.id);sel=null;confirmDel=null;viewMode='project';renderList();renderMain()}},'Sí, eliminar'),' ',h('button',{onclick:()=>{confirmDel=null;renderMain()}},'Cancelar'))
      :h('button',{class:'d',onclick:()=>{confirmDel=p.id;renderMain()}},'Eliminar proyecto'));

  m.replaceChildren(...[warnEl,head,...blocks,filesCard(p),auditCard(p),addCot,del].filter(Boolean));
}

function currencySelect(val,onChange){
  const sel=h('select',{style:'min-width:74px',onchange:e=>onChange(e.target.value)},MONEDAS.map(m=>h('option',{value:m},m)));
  sel.value=val||'CLP';
  return sel;
}

function ivaCell(obj,onUpdate){
  const cur=obj.currency||'CLP';
  const sel=h('select',{
    style:'min-width:64px',
    onchange:e=>{
      obj.withIva=(e.target.value==='si');
      if(obj.withIva&&(obj.ivaPct===undefined||obj.ivaPct===''))obj.ivaPct=19;
      onUpdate();
    }
  },[
    h('option',{value:'no'},'No'),
    h('option',{value:'si'},'Sí')
  ]);
  sel.value=obj.withIva?'si':'no';

  if(!obj.withIva){
    return h('td',{},sel);
  }

  const pctInput=h('input',{
    type:'number',
    step:'any',
    min:0,
    max:100,
    value:obj.ivaPct??19,
    title:'Porcentaje de IVA',
    style:'width:58px',
    onchange:e=>{
      obj.ivaPct=+e.target.value||0;
      onUpdate();
    }
  });

  const ivaVal=ivaAmount(obj);
  return h('td',{},
    h('div',{class:'iva-wrap'},sel,pctInput,h('span',{class:'mut',style:'font-size:12px'},'%')),
    h('div',{class:'iva-sub'},'+'+money(ivaVal,cur)+' IVA')
  );
}

function alojamientoHelper(obj,onUpdate){
  if(!isAlojamiento(obj.cat))return null;
  if(!obj.meals)obj.meals={lugar:'',desayuno:'',almuerzo:'',cena:''};
  const mealField=(label,key)=>h('label',{},label,h('input',{
    type:'text',
    value:obj.meals[key]??'',
    placeholder:'',
    onchange:e=>{
      obj.meals[key]=e.target.value;
      syncAlojamientoItem(obj);
      onUpdate();
    }
  }));
  return h('div',{class:'aloj-box'},
    mealField('Lugar','lugar'),
    mealField('Desayuno','desayuno'),
    mealField('Almuerzo','almuerzo'),
    mealField('Cena','cena')
  );
}

function cableHelper(obj,onUpdate){
  if(!isCable(obj.cat))return null;
  if(obj.cableType===undefined)obj.cableType='';
  return h('div',{class:'aloj-box'},
    h('label',{},'Tipo de cable',h('input',{
      type:'text',
      value:obj.cableType??'',
      placeholder:'',
      onchange:e=>{
        obj.cableType=e.target.value;
        onUpdate();
      }
    }))
  );
}

function cotBlock(p,c,i){
  norm(p);
  const items=c.items||[];
  const fld=(k,type,w)=>h('input',{type:type||'text',value:c[k]??'',placeholder:'',style:w?'min-width:'+w+'px':'',onchange:e=>{c[k]=e.target.value;logAudit(p,`Editó cabecera de ${c.name}`);save(p)}});
  const head=h('div',{class:'row',style:'flex-wrap:wrap;align-items:end'},
    h('span',{class:'badge',style:'align-self:center'},'Cotización '+(i+1)),
    h('label',{style:'flex:2;min-width:180px'},h('span',{class:'mut'},'Nombre cotización'),fld('name')),
    h('label',{style:'flex:1;min-width:140px'},h('span',{class:'mut'},'Fecha cotización'),fld('date','date')),
    h('button',{class:'sm',onclick:()=>openSmartImportModal(p,c,i)},'⚡ Pegar / Subir PDF o Excel'),
    confirmDel===c.id?h('span',{},h('button',{class:'d',onclick:()=>{p.cots=p.cots.filter(x=>x!==c);if(!p.cots.length)p.cots.push(newCot(1));confirmDel=null;logAudit(p,`Eliminó ${c.name}`);save(p);renderMain()}},'Eliminar'),' ',h('button',{onclick:()=>{confirmDel=null;renderMain()}},'No'))
      :h('button',{class:'d',title:'Eliminar esta cotización',onclick:()=>{confirmDel=c.id;renderMain()}},'🗑'));

  const cell=(it,k,type,w,step,listId)=>h('td',{},h('input',{type:type||'text',...(listId?{list:listId}:{}),value:it[k]??'',placeholder:'',...(step?{step}:{}),style:'min-width:'+w+'px',onchange:e=>{
    it[k]=type==='number'?+e.target.value:e.target.value;
    if(k==='cat'){
      rememberCategory(it.cat);
      if(isAlojamiento(it.cat))syncAlojamientoItem(it);
    }
    if(k==='provName'){
      rememberProvider(it.provName);
    }
    logAudit(p,`Modificó ítem "${it.desc||it.cat||'sin nombre'}" (${it.provName||'sin proveedor'})`);
    save(p);renderMain();
  }}));

  const rows=items.map((it,idx)=>{
    const itemCur=it.currency||'CLP';
    const descCell=h('td',{},
      h('input',{type:'text',value:it.desc??'',placeholder:'',style:'min-width:220px',onchange:e=>{
        it.desc=e.target.value;
        logAudit(p,`Editó descripción: "${it.desc}"`);
        save(p);renderMain();
      }}),
      alojamientoHelper(it,()=>{logAudit(p,'Actualizó datos de alojamiento');save(p);renderMain();}),
      cableHelper(it,()=>{logAudit(p,'Actualizó tipo de cable');save(p);renderMain();})
    );

    const hist=getPriceHistoryInsight(p.id,it,it.provName);
    const best=getCheapestPriceForItem(it);
    const tags=[];
    if(hist){
      if(hist.diffPct>=15){
        tags.push(h('span',{class:'hist-tag hist-hi'},`▲ +${hist.diffPct}% vs prom. (${money(hist.avg,hist.cur)})`));
      }else if(hist.diffPct<=-15){
        tags.push(h('span',{class:'hist-tag hist-lo'},`▼ ${hist.diffPct}% vs prom. (${money(hist.avg,hist.cur)})`));
      }else{
        tags.push(h('span',{class:'hist-tag hist-ok'},`≈ prom. hist. ${money(hist.avg,hist.cur)}`));
      }
    }
    if(best&&(+it.price||0)>0){
      const isLowest=Math.abs((+it.price||0)-best.price)<0.001;
      tags.push(h('span',{class:'hist-tag '+(isLowest?'hist-lo':'hist-ok')},
        isLowest?'★ Mejor precio registrado':`★ Menor hist.: ${money(best.price,best.cur)} (${best.prov})`
      ));
    }

    const priceCell=h('td',{},
      h('input',{type:'number',step:'any',value:it.price??'',placeholder:'',style:'min-width:95px',onchange:e=>{
        it.price=+e.target.value;
        logAudit(p,`Cambió precio de "${it.desc||it.cat}" a ${money(it.price,itemCur)}`);
        save(p);renderMain();
      }}),
      ...tags
    );

    const addSameProvBtn=h('button',{
      class:'sm',
      title:'Agregar otro ítem del mismo proveedor y categoría debajo',
      onclick:()=>{
        const nextIt=newItem(it.provName||'',it.cat||'');
        nextIt.currency=it.currency||'CLP';
        nextIt.withIva=!!it.withIva;
        nextIt.ivaPct=it.ivaPct??19;
        c.items.splice(idx+1,0,nextIt);
        logAudit(p,`Agregó ítem del mismo proveedor "${it.provName||'sin proveedor'}" en ${c.name}`);
        save(p);renderMain();
      }
    },'+ Mismo proveedor');

    const delRowBtn=h('button',{
      class:'d sm',
      title:'Quitar línea',
      onclick:()=>{
        c.items=items.filter(x=>x!==it);
        if(!c.items.length)c.items.push(newItem(''));
        logAudit(p,`Quitó ítem "${it.desc||it.cat}"`);
        save(p);renderMain();
      }
    },'✕');

    return h('tr',{},
      h('td',{style:'text-align:center;font-weight:600;color:var(--mut);width:42px'},String(idx+1)),
      cell(it,'cat','text',130,null,'dl-cats'),
      cell(it,'provName','text',145,null,'dl-provs'),
      descCell,
      cell(it,'unit','text',160,null,null),
      cell(it,'qty','number',60,'any',null),
      h('td',{},currencySelect(itemCur,val=>{
        it.currency=val;
        if(isAlojamiento(it.cat))syncAlojamientoItem(it);
        logAudit(p,`Cambió moneda a ${val}`);
        save(p);renderMain();
      })),
      priceCell,
      ivaCell(it,()=>{logAudit(p,`Ajustó IVA en "${it.desc||it.cat}"`);save(p);renderMain();}),
      h('td',{style:'white-space:nowrap;font-weight:600'},money(sum(it),itemCur)),
      h('td',{},h('div',{class:'act-cell'},addSameProvBtn,delRowBtn))
    );
  });

  const table=h('table',{},
    h('thead',{},h('tr',{},['Ítem','Categoría','Proveedor','Descripción','Comentarios','Cant.','Moneda','P. Unit.','Con IVA','Total',''].map(x=>h('th',{},x)))),
    h('tbody',{},rows)
  );

  const footerActions=h('div',{style:'display:flex;justify-content:space-between;align-items:center;margin-top:8px;flex-wrap:wrap;gap:8px'},
    h('button',{class:'p',onclick:()=>{
      const lastIt=items[items.length-1];
      const nextIt=newItem('');
      if(lastIt){
        nextIt.currency=lastIt.currency||'CLP';
        nextIt.withIva=!!lastIt.withIva;
        nextIt.ivaPct=lastIt.ivaPct??19;
      }
      c.items.push(nextIt);
      logAudit(p,`Agregó ítem ${c.items.length} a ${c.name}`);
      save(p);renderMain();
    }},'+ Agregar ítem a esta cotización'),
    h('span',{class:'mut',style:'font-size:12px'},`${items.length} ítem(s) en esta cotización`)
  );

  const hasAnyIva=items.some(it=>it.withIva&&ivaAmount(it)>0);
  const totChips=[];
  if(hasAnyIva){
    totChips.push(h('span',{class:'chip'},'Neto: '+formatTotalsByCurrency(items,'net')));
    totChips.push(h('span',{class:'chip'},'IVA: '+formatTotalsByCurrency(items,'iva')));
  }
  totChips.push(h('span',{class:'big'},'Total cotización: '+formatTotalsByCurrency(items,'total')));
  const tot=h('div',{class:'tot'},...totChips);

  return h('div',{class:'card'},head,h('div',{class:'tw'},table),footerActions,tot);
}

function csv(p){
  const e=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const lines=[['Año','Proyecto','Zona','Cliente','Cotización','Fecha cotización','Ítem','Categoría','Proveedor','Descripción','Tipo cable','Comentarios','Cantidad','Moneda','Precio unit.','Con IVA','% IVA','Monto IVA','Total']];
  norm(p).cots.forEach(c=>{
    (c.items||[]).forEach((q,idx)=>{
      lines.push([p.year,p.name,p.zone||'',p.client,c.name,c.date||'',idx+1,q.cat,q.provName||'',q.desc,q.cableType||'',q.unit,q.qty,q.currency||'CLP',q.price,q.withIva?'Sí':'No',q.withIva?(q.ivaPct??19):0,ivaAmount(q),sum(q)]);
    });
  });
  dl((p.name||'proyecto').replace(/[^\w-]+/g,'_')+'_kipreos.csv','\ufeff'+lines.map(r=>r.map(e).join(';')).join('\n'));
}

$('#ref').addEventListener('click',()=>store.load(()=>{renderList();renderMain()}));
$('#bk').addEventListener('click',()=>dl('respaldo_cotizaciones_kipreos.json',JSON.stringify(P),'application/json'));
$('#rs').addEventListener('click',()=>$('#fi').click());
$('#fi').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=async()=>{try{const a=JSON.parse(r.result);if(!Array.isArray(a))throw 0;for(const x of a){if(x&&x.id)await store.save(x)}await store.load(()=>{renderList();renderMain();$('#st').textContent='✔ Respaldo restaurado en servidor'})}catch(_){$('#st').textContent='Archivo no válido'}};r.readAsText(f);e.target.value=''});
$('#q').addEventListener('input',()=>{
  viewMode=$('#q').value.trim()?'search':'project';
  renderList();
  renderMain();
});
['#fy','#fest','#fcat','#fcur'].forEach(selId=>{
  $(selId).addEventListener('change',()=>{
    renderList();
    renderMain();
  });
});
$('#nuevo').addEventListener('click',nuevo);
renderCategoriesVocab();
renderMain();initStore();
</script>
</body>
</html>
