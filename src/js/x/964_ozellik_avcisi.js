/* 964 · Özellik Avcısı. Sınıfa göre üç kesin özellik hedefi, bilinen eşyaya
   vurgu ve ayrıca hedef listesi. Tanımsız eşyanın mods alanı ASLA okunmaz.
   Yer etiketi yalnız mevcut 117'nin seçtiği görünür etiketi işaretler;
   lfHide, wantAuto, dropItem, satın alma, satış ve kayıt zinciri değişmez. */
const AVCI964=(()=>{
 const tr=(a,b)=>T16(a,b),on=!/[?&]a964=0(?:&|$)/.test(location.search);
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const validKey=k=>typeof k==='string'&&own(AFFK,k);
 function clean(raw){
  const g=[],used=new Set();
  if(Array.isArray(raw?.goals))for(const x of raw.goals){
   if(!validKey(x?.k)||used.has(x.k)||typeof x.v!=='number'||!Number.isFinite(x.v)||x.v<0||x.v>1e6)continue;
   used.add(x.k);g.push({k:x.k,v:x.v});if(g.length===3)break;
  }
  return {goals:g,all:raw?.all===true};
 }
 function match(it,c){
  if(!c?.goals?.length||!it||it.kind!=='gear'||it.unid)return 0;
  const mods=it.mods;if(!Array.isArray(mods))return 0;
  let n=0;for(const g of c.goals)for(const m of mods)if(m&&m.k===g.k&&typeof m.v==='number'&&Number.isFinite(m.v)&&m.v>=g.v){n++;break;}
  return c.all&&n!==c.goals.length?0:n;
 }
 let cacheRaw,cacheClass,cache={goals:[],all:false};
 function conf(){
  const cls=P?.cls||'',raw=SET.av964;
  if(cacheRaw!==raw||cacheClass!==cls){cacheRaw=raw;cacheClass=cls;cache=clean(raw&&own(raw,cls)?raw[cls]:null);}
  return cache;
 }
 function store(c){
  const cls=P?.cls;if(!cls||!own(CLASSES,cls))return false;
  const raw=SET.av964&&typeof SET.av964==='object'&&!Array.isArray(SET.av964)?SET.av964:{};
  SET.av964={...raw,[cls]:clean(c)};saveSet();return true;
 }
 function name(k){return String(AFFK[k]?.t||k).replace('{v}','…');}
 function el(t,cl,tx){const a=document.createElement(t);if(cl)a.className=cl;if(tx!=null)a.textContent=tx;return a;}
 function btn(tx,cb){const a=el('button','btn sm',tx);a.type='button';a.addEventListener('click',cb);return a;}
 const marker=new Set(),next=new Set();let acc=0,opened=false,refreshTimer=0;
 const stopRefresh=()=>{if(refreshTimer)clearTimeout(refreshTimer);refreshTimer=0;};
 function mark(a,n){if(n){const v=String(n);if(a.dataset.av964!==v)a.dataset.av964=v;}else if(a.dataset.av964!=null)delete a.dataset.av964;}
 function ground(){
  next.clear();const c=conf();
  if(on&&c.goals.length&&MODE==='play'&&P&&!P.dead&&Z&&LF117?.on){
   for(const o of LF117.on){
    if(o.kind!=='item'||o.lfh||!o.el?.isConnected||o.el.style.display==='none')continue;
    const n=match(o.it,c);if(n){mark(o.el,n);next.add(o.el);}
   }
  }
  for(const a of marker)if(!next.has(a))mark(a,0);
  marker.clear();for(const a of next)marker.add(a);
 }
 function tick(dt){if(!on)return;if((acc+=dt)<.35)return;acc=0;if(conf().goals.length||marker.size)ground();}
 XTICK.push(tick);
 function inventoryCells(body,c,previous=null){
  // Compare the actual visible hit identities and counts. On an unchanged
  // watch tick, reuse the previous list instead of allocating hits + a stamp.
  let items=previous?null:[],at=0;
  for(const b of body.querySelectorAll('.bag5 [data-i]')){
   const i=Number(b.dataset.i),it=P.inv[i],n=Number.isInteger(i)?match(it,c):0;
   mark(b,n);
   if(n){
    const old=previous?.[at];
    if(!items&&(!old||old.i!==i||old.it!==it||old.id!==it.id||old.n!==n))items=previous.slice(0,at);
    if(items)items.push({i,it,n,id:it.id});
    at++;
   }
  }
  return items||(at===previous.length?previous:previous.slice(0,at));
 }
 function make(body,inBag,expand,draft,scanned){
  stopRefresh();
  if(!on||!P)return;
  const parent=inBag?body.querySelector('.bagw'):body;if(!parent)return;
  const prior=body.querySelector('#av964');if(prior)prior.remove();
  const owner=P,c=conf(),hits=inBag?(scanned||inventoryCells(body,c)):P.inv.flatMap((it,i)=>{const n=match(it,c);return n?[{it,i,n}]:[];});
  const d=el('details','av964');d.id='av964';d.open=expand===undefined?!inBag||opened:!!expand;
  d.addEventListener('toggle',()=>{if(inBag&&d.isConnected)opened=d.open;});
  const summary=el('summary','avSummary964');summary.append(el('span','',tr('ÖZELLİK AVCISI','AFFIX HUNTER')),el('small','',hits.length+' '+tr('hedef eşya','matching items')));d.append(summary);
  const box=el('div','avBody964');
  box.append(el('p','avNote964',tr('Tanımlı eşyalar · Bu liste yalnız hedefleri ayırır. Diğer ganimet filtreleri ve otomatik toplama değişmez.','Identified gear only · This shortlist does not alter loot rules or auto-pickup.')));
  function change(raw){if(store(raw)){ground();make(body,inBag,true);}}
  const row=el('div','avRow964'),lab=el('label','',tr('Aranan özellik','Target affix')),sel=el('select','');sel.id='avKey964';
  lab.htmlFor=sel.id;for(const k of Object.keys(AFFK)){if(c.goals.some(g=>g.k===k))continue;const op=el('option','',name(k));op.value=k;sel.append(op);}
  const min=el('input','');min.type='number';min.min='0';min.max='1000000';min.step='0.1';min.value='0';min.id='avMin964';min.setAttribute('inputmode','decimal');
  const ml=el('label','',tr('En az değer','Minimum value'));ml.htmlFor=min.id;
  const add=btn(tr('Hedef ekle','Add target'),()=>{
   const k=sel.value,v=min.valueAsNumber;if(!validKey(k)||!Number.isFinite(v)||v<0||v>1e6||c.goals.length>=3||c.goals.some(g=>g.k===k))return;
   change({all:c.all,goals:[...c.goals,{k,v}]});
  });add.id='avAdd964';add.disabled=c.goals.length>=3||!sel.options.length;
  if(draft){if([...sel.options].some(o=>o.value===draft.key))sel.value=draft.key;min.value=draft.min;}
  row.append(lab,sel,ml,min,add);box.append(row);
  const opts=el('div','avGoals964');
  for(const g of c.goals){const a=el('div','avGoal964');a.append(el('span','',modText(g.k,g.v)+' '+tr('ve üzeri','or more')),btn(tr('Kaldır','Remove'),()=>change({all:c.all,goals:c.goals.filter(o=>o.k!==g.k)})));opts.append(a);}
  if(c.goals.length){const all=btn(c.all?tr('Tümü gerekli','All required'):tr('Biri yeterli','Any target'),()=>change({goals:c.goals,all:!c.all}));all.id='avAll964';all.setAttribute('aria-pressed',String(c.all));
   const clear=btn(tr('Temizle','Clear'),()=>change({all:false,goals:[]}));clear.id='avClear964';opts.append(all,clear);}
  box.append(opts);
  if(hits.length){
   const list=el('div','avList964');list.setAttribute('aria-label',tr('Hedef eşya listesi','Matching item shortlist'));
   for(const hit of hits.slice(0,12)){const a=el('div','avItem964');a.append(el('span','',labelText(hit.it)),el('b','',hit.n+'/'+c.goals.length));
    if(inBag){const jump=btn(tr('Bul','Find'),()=>{
     const b=body.querySelector('.bag5 [data-i="'+hit.i+'"]');if(!b||P.inv[hit.i]!==hit.it||!match(hit.it,conf()))return;
     b.scrollIntoView({block:'nearest'});b.focus({preventScroll:true}); // NEVER clicks a native cell (double-tap could equip).
    });a.append(jump);}list.append(a);}
   if(hits.length>12)list.append(el('small','',tr('İlk 12 eşya gösteriliyor.','Showing the first 12 items.')));
   box.append(list);
  }else box.append(el('small','avNote964',c.goals.length?tr('Bu görünümde hedefi tutan tanımlı eşya yok.','No identified gear matches in this view.'):tr('İlk hedefini ekle.','Add your first target.')));
  d.append(box);
  if(inBag&&parent.querySelector('.bt5'))parent.querySelector('.bt5').after(d);else parent.append(d);
  // Native identification can occur on a timer while the panel is paused;
  // update the shortlist only when actual visible item matches have changed.
  if(inBag&&c.goals.length){const refresh=()=>{
   refreshTimer=0;
   if(!P||!d.isConnected||PANEL!=='inv'||body.querySelector('#av964')!==d)return;
   const current=conf(),found=inventoryCells(body,current,hits);
   if(found!==hits||current!==c||P!==owner){
    const top=box.scrollTop;make(body,true,d.open,{key:sel.value,min:min.value},found);
    const b=body.querySelector('#av964 .avBody964');if(b)b.scrollTop=top;return;
   }
   refreshTimer=setTimeout(refresh,500);
  };refreshTimer=setTimeout(refresh,500);}
 }
 function sync(){
  if(!on||!P)return;const body=document.getElementById('pBody');if(!body)return;
  const bag=PANEL==='inv',filt=PANEL==='x'&&XK==='filt';
  if(!bag)stopRefresh();
  if((bag||filt)&&!body.querySelector('#av964'))make(body,bag);
 }
 if(on){
  const css=el('style');css.textContent=`
 #panel .av964{min-width:0;flex:none!important;border:1px solid #775f3f;margin:3px 0;background:#1d1914;border-radius:3px;color:#dec8a2}
 #panel .avSummary964{display:flex;gap:6px;align-items:center;justify-content:space-between;min-height:44px;padding:0 8px;box-sizing:border-box;cursor:pointer;list-style:none;font:600 12px/1.2 KMCinzel,serif;color:#e3c991}
 #panel .avSummary964::-webkit-details-marker{display:none}#panel .avSummary964:after{content:'›';color:#c4a77a;font-size:20px}#panel .av964[open] .avSummary964:after{transform:rotate(90deg)}
 #panel .avSummary964 small{font:500 11px/1.2 sans-serif;color:#a8d6c6}
 #panel .avBody964{padding:0 7px 7px;max-height:min(36vh,235px);overflow:auto;overscroll-behavior:contain;font-size:12px}
 #panel .avNote964{display:block;font:400 11px/1.3 sans-serif;color:#c4b298;margin:5px 0}
 #panel .avRow964{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,105px);gap:4px;align-items:center}
 #panel .avRow964 label:first-child{grid-column:1/-1}#panel .avRow964 select{grid-column:1/-1}
 #panel .avRow964 input,#panel .avRow964 select{min-width:0;width:100%;min-height:44px;background:#16120e;border:1px solid #8b744e;color:#f3debd;border-radius:3px;padding:3px;box-sizing:border-box}
 #panel .av964 button{min-height:44px;white-space:normal}#panel #avAdd964{grid-column:1/-1}
 #panel .avGoals964{display:flex;gap:4px;flex-wrap:wrap}#panel .avGoal964,#panel .avItem964{display:flex;gap:6px;align-items:center;justify-content:space-between;width:100%;font-size:11px;padding:2px 0;border-bottom:1px solid #443a2e}
 #panel .avGoal964 span,#panel .avItem964 span{min-width:0;overflow-wrap:anywhere}
 #panel .avItem964 b{color:#a9d5be;white-space:nowrap}
 #panel .av964 summary:focus-visible,#panel .av964 button:focus-visible{outline:2px solid #b4d7c3}
 #panel .bag5 [data-av964]{outline:2px dashed #b8dac8!important;outline-offset:-3px}
 #labels .lbl[data-av964]{outline:1px dashed #bddbc7;outline-offset:1px}
 #labels .lbl[data-av964]:before{content:'◇ ' attr(data-av964) ' ';color:#bddbc7;font-weight:bold}
 `;document.head.append(css);
  const body=document.getElementById('pBody');if(body)new MutationObserver(sync).observe(body,{childList:true});
 }
 return{clean,match,conf,store,ground,tick,sync};
})();
