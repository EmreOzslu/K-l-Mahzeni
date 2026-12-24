/* 958 · Ekipman setleri. İki yerel şablon; yalnız eldeki tanımlı native eşya,
   yalnız kalede ve eksiksiz ön doğrulamayla. Bulutta yeni alan/ödül yok. */
const SET958=(()=>{
 const owner=()=>typeof MODE!=='undefined'&&MODE==='play'&&P&&!P.dead?P:null;
 const storeKey=(kind,p=owner())=>p&&typeof SAVEK==='string'&&Number.isFinite(p.createdAt)&&p.createdAt>0?'km.local958.'+kind+'.'+SAVEK+'.'+p.createdAt+'.'+p.cls:null;
 const session=new WeakMap(),secureRead=(kind,p=owner())=>{
  if(!p)return null;const cached=session.get(p);if(cached&&Object.prototype.hasOwnProperty.call(cached,kind))return cached[kind];
  const key=storeKey(kind,p);let value=null;
  if(key)try{const raw=localStorage.getItem(key);if(raw&&raw.length<(kind==='diary'?524288:65536))value=JSON.parse(raw);}catch(_){}
  const row=cached||{};row[kind]=value;session.set(p,row);return value;
 };
 function secureWrite(kind,value,p=owner()){
  if(!p)return false;const s=session.get(p)||{};s[kind]=value;session.set(p,s);
  const key=storeKey(kind,p);if(key)try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){}
  return false;
 }
 const goodId=id=>Number.isSafeInteger(id)&&id>=0||typeof id==='string'&&id.length>0&&id.length<=80;
 const allowed=(it,sl,cls)=>it?.kind==='gear'&&!it.unid&&(!it.cls||it.cls===cls)&&it.slot===(sl==='ring1'||sl==='ring2'?'ring':sl)&&goodId(it.id);
 const slots=()=>EQS.filter(k=>typeof k==='string');
 function load(p=owner()){
  const r=secureRead('sets',p);return [0,1].map(i=>{
   const q=Array.isArray(r)&&r[i];if(!q||!q.items||typeof q.items!=='object'||Array.isArray(q.items))return null;
   const items={};for(const k of slots())if(goodId(q.items[k]))items[k]=q.items[k];
   return Object.keys(items).length?{items,stamp:Number.isFinite(q.stamp)?q.stamp:0}:null;
  });
 }
 function snapshot(p=owner()){
  const items={};if(!p)return items;
  for(const sl of slots()){const it=p.eq?.[sl];if(allowed(it,sl,p.cls))items[sl]=it.id;}
  return items;
 }
 // Undefined means no match, null means more than one occurrence
 // (even the same object in two locations is ambiguous, as before).
 function lookup958(p,keys,id){
  let found;
  for(const it of p.inv){if(it&&it.id===id){if(found)return null;found=it;}}
  for(const k of keys){const it=p.eq[k];if(it&&it.id===id){if(found)return null;found=it;}}
  return found;
 }
 function index958(p,keys,wants){
  const sought=new Set();for(const [,id] of wants)sought.add(id);
  const index=new Map(),add=it=>{if(it){const id=it.id;if(sought.has(id))index.set(id,index.has(id)?null:it);}};
  for(const it of p.inv)add(it);for(const k of keys)add(p.eq[k]);return index;
 }
 function plan(p,preset,max=INV_MAX){
  if(!p||!preset?.items||!Array.isArray(p.inv)||!p.eq)return {ok:false,why:'empty'};
  const keys=slots(),wants=[],desired={},ids=new Set(),wantedRefs=new Set();
  for(const sl of keys){const id=preset.items[sl];if(goodId(id))wants.push([sl,id]);}
  if(!wants.length)return {ok:false,why:'empty'};
  // Small presets keep direct lookup; broad presets avoid repeated full
  // inventory scans. No index is kept after this synchronous dry run.
  const index=wants.length>=7&&p.inv.length+keys.length>=24?index958(p,keys,wants):null;
  for(const [sl,id] of wants){
   if(ids.has(id))return {ok:false,why:'ambiguous'};ids.add(id);
   const it=index?index.get(id):lookup958(p,keys,id);
   if(it===null)return {ok:false,why:'ambiguous'};
   if(it===undefined)return {ok:false,why:'missing'};
   if(!allowed(it,sl,p.cls))return {ok:false,why:'invalid'};
   desired[sl]=it;wantedRefs.add(it);
  }
  const inv=p.inv.slice(),eq={...p.eq},steps=[];
  let occupied=null;
  // Cross-ring swaps need temporary empty space. Validate EVERY step first.
  for(const sl of keys){
   const it=eq[sl];if(!it||desired[sl]===it||!wantedRefs.has(it))continue;
   if(occupied===null){occupied=0;for(const x of inv)if(x&&x.kind!=='charm')occupied++;}
   if(occupied>=max)return {ok:false,why:'full'};
   steps.push({op:'uneq',sl,it});inv.push(it);if(it.kind!=='charm')occupied++;delete eq[sl];
  }
  for(const sl of keys){
   const it=desired[sl];if(!it||eq[sl]===it)continue;
   const i=inv.indexOf(it);if(i<0)return {ok:false,why:'missing'};
   steps.push({op:'eq',sl,it});const old=eq[sl];inv.splice(i,1);if(old)inv.push(old);eq[sl]=it;
  }
  return {ok:true,steps,eq,inv,count:Object.keys(desired).length};
 }
 const inSet=()=>PANEL==='inv'||(PANEL==='x'&&typeof XK!=='undefined'&&XK==='safe958');
 const town=()=>!!(owner()&&inSet()&&Z?.kind==='town'&&!(typeof guestNet==='function'&&guestNet()));
 function sameInv(a,b){return a.length===b.length&&a.every((it,i)=>it===b[i]);}
 function sameEq(a,b){return slots().every(sl=>a[sl]===b[sl]);}
 function restoreItem(it,raw){
  if(JSON.stringify(it)===raw)return;
  const d=JSON.parse(raw);for(const k of Object.keys(it))if(!(k in d))delete it[k];
  for(const k of Object.keys(d))if(JSON.stringify(it[k])!==JSON.stringify(d[k]))it[k]=d[k];
 }
 function apply(preset){
  const p=owner();if(!town()||!p)return {ok:false,why:'town'};
  const q=plan(p,preset);if(!q.ok||!q.steps.length)return q;
  const oldInv=p.inv.slice(),oldEq={...p.eq},oldSEL=SEL,life=[p.hp,p.mp,p.es];
  const rawSave=save,rawRender=renderPanel,hold=()=>undefined;
  // Capture authoritative fields only at this explicit interaction. A failure
  // restores changed values without changing untouched object identities.
  let frozen,items;
  try{
   frozen=PERSIST.filter(k=>k!=='inv'&&k!=='eq').map(k=>({k,own:Object.prototype.hasOwnProperty.call(p,k),value:p[k],json:JSON.stringify(p[k])}));
   items=[...new Set([...oldInv,...Object.values(oldEq)].filter(Boolean))].map(it=>[it,JSON.stringify(it)]);
  }catch(_){return {ok:false,why:'native'};}
  let done=false;
  // All native operations are synchronous. Defer native persistence and panel
  // redraw until the complete set validates; no partial intermediate save.
  save=hold;renderPanel=hold;
  try{
   for(const s of q.steps){
    if(p!==P||!town())throw Error('owner');
    if(s.op==='uneq'){
     if(p.eq[s.sl]!==s.it)throw Error('stale');
     SEL={src:'eq',slot:s.sl,it:s.it};itemAction('uneq');
     if(p.eq[s.sl]||!p.inv.includes(s.it))throw Error('native');
    }else{
     if(!p.inv.includes(s.it)||!allowed(s.it,s.sl,p.cls))throw Error('stale');
     SEL={src:'inv',it:s.it};itemAction('eq:'+s.sl);
     if(p.eq[s.sl]!==s.it||p.inv.includes(s.it))throw Error('native');
    }
   }
   if(p!==P||!sameInv(p.inv,q.inv)||!sameEq(p.eq,q.eq))throw Error('post');
   done=true;SEL=null;
  }catch(_){
   if(p===P){
    p.inv.splice(0,p.inv.length,...oldInv);for(const k of Object.keys(p.eq))delete p.eq[k];Object.assign(p.eq,oldEq);
    try{for(const [it,raw]of items)restoreItem(it,raw);
     for(const f of frozen){if(!f.own)delete p[f.k];else if(JSON.stringify(p[f.k])!==f.json)p[f.k]=f.json===undefined?f.value:JSON.parse(f.json);}
     calcStats();
     // Legacy calcStats may normalize invalid historical item fields. On
     // rollback even those prior byte values are retained, as were supplied.
     for(const [it,raw]of items)restoreItem(it,raw);
     for(const f of frozen){if(!f.own)delete p[f.k];else if(JSON.stringify(p[f.k])!==f.json)p[f.k]=f.json===undefined?f.value:JSON.parse(f.json);}
    }catch(e){}
    [p.hp,p.mp,p.es]=life;SEL=oldSEL;
   }
  }finally{save=rawSave;renderPanel=rawRender;}
  if(p!==P)return {ok:false,why:'native'};
  save=hold;try{rawRender();}catch(_){}finally{save=rawSave;}
  if(!done)return {ok:false,why:'native'};
  try{rawSave();}catch(_){}
  try{if(typeof GUN959!=='undefined')GUN959.record(p);}catch(_){}
  return q;
 }
 const tr=(a,b)=>T16(a,b);
 const textWhy=k=>({town:tr('Yalnız kalede, kendi karakterinde uygulanır.','Apply in town on your own character.'),empty:tr('Kayıtlı eşya yok.','No saved equipment.'),missing:tr('Bir eşya artık yanında değil. Hiçbiri değiştirilmez.','An item is no longer carried. Nothing is changed.'),ambiguous:tr('Eşya tanınamadı. Hiçbiri değiştirilmez.','The item could not be recognized. Nothing is changed.'),invalid:tr('Eşya sınıfı veya yuvası artık uygun değil.','Item class or slot no longer matches.'),full:tr('Yüzük değişimi için çantada bir boş yer aç.','Free one bag slot for ring swapping.'),native:tr('İşlem iptal edildi. Önceki ekipman korundu.','Cancelled. Previous equipment restored.')})[k]||'';
 const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x};
 const style=el('style');style.textContent=`
 #pBody .set958{width:min(100%,1000px);box-sizing:border-box;margin:8px auto;padding:10px;border:1px solid #806742;border-radius:3px;background:linear-gradient(150deg,#2e241a,#191614 70%);color:#dcc9a9}
  #pBody [data-entry958]{min-height:44px!important;min-width:44px}
 #pBody .setgrid958{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:6px}
 #pBody .setcard958{padding:8px;display:grid;gap:6px;border:1px solid #66523a;background:#211b16;min-width:0}
 #pBody .setcard958 header{display:flex;justify-content:space-between;gap:5px;color:#e2bf7d;font-size:12px}
 #pBody .setcard958 small,#pBody .setnote958{font-size:11px;line-height:1.45;color:#bfae95;overflow-wrap:anywhere}
 #pBody .setbuttons958{display:flex;gap:5px;flex-wrap:wrap}
 #pBody .setbuttons958 button{min-height:44px;flex:1 1 96px;white-space:normal}
 #pBody .setbad958{color:#d6a98d!important}#pBody .setok958{color:#a9c7af!important}
 #pBody .setitems958{display:flex;gap:4px;flex-wrap:wrap;color:#c5ae89;font-size:10px}
 #pBody .setitems958 span{padding:4px;border:1px solid #4b4032;background:#171512}
 /* Native mobile panel zoom is .75. Compensate ONLY these new controls. */
 html body.mob #panel #pBody .set958{padding:calc(10px / var(--pz,1));font-family:system-ui,sans-serif}
 html body.mob #panel #pBody .set958 .setnote958,html body.mob #panel #pBody .set958 .setcard958 small{font-family:system-ui,sans-serif;font-size:calc(12px / var(--pz,1))!important;line-height:1.45}
 html body.mob #panel #pBody .set958 .setcard958 header{font-size:calc(13px / var(--pz,1))!important;line-height:1.3}
 html body.mob #panel #pBody .set958 .setitems958{font-family:system-ui,sans-serif;font-size:calc(12px / var(--pz,1));line-height:1.35}
 html body.mob #panel #pBody .set958 .setcard958{gap:calc(7px / var(--pz,1));padding:calc(9px / var(--pz,1))}
 html body.mob #panel#panel #pBody .set958 .setbuttons958 button{height:auto!important;font:600 calc(12px / var(--pz,1))/1.3 system-ui,sans-serif!important;min-height:calc(44px / var(--pz,1))!important;min-width:calc(44px / var(--pz,1))!important;padding:calc(6px / var(--pz,1)) calc(8px / var(--pz,1))!important}
 html body.mob #panel#panel #pBody button[data-entry958]{height:auto!important;min-height:calc(44px / var(--pz,1))!important;min-width:calc(44px / var(--pz,1))!important;font-size:calc(12px / var(--pz,1))!important}
 `;document.head.append(style);
 let last=null,notice='';
 function showSets(body){
  const p=owner();if(!p||PANEL!=='x'||XK!=='safe958'||!body)return;
  if(last!==p){last=p;notice='';}
  const root=body.querySelector('.set958');if(!root||root.dataset.mounted958)return;
  root.dataset.mounted958='1';
  const note=el('p','setnote958',tr('Kuşandıklarını iki sete kaydet, kalede tek dokunuşla giy. Eşyalar yanında olmalı, boş yuvalar üstündekine dokunmaz. Setler yalnız bu cihazda ve bu karakterde durur.','Save what you wear in two sets and put them on in the keep with one tap. Carry the items; empty slots change nothing. Sets stay on this device and character.'));
  const grid=el('div','setgrid958'),status=el('small','setnote958',notice);status.setAttribute('aria-live','polite');root.append(note,grid,status);
  function paint(){
   if(p!==owner()||PANEL!=='x'||XK!=='safe958')return;
   grid.replaceChildren();const sets=load(p);
   sets.forEach((s,i)=>{
    const card=el('section','setcard958'),top=el('header'),q=s?plan(p,s):{ok:false,why:'empty'},count=s?Object.keys(s.items).length:0;
    top.append(el('b','',tr('Set ','Set ')+(i===0?'I':'II')),el('span','',count+' '+tr('yuva','slots')));card.append(top);
    if(s){const list=el('div','setitems958');for(const sl of slots())if(goodId(s.items[sl])){const it=[...p.inv,...Object.values(p.eq)].find(x=>x?.id===s.items[sl]);list.append(el('span','',tr(SLN[sl]||sl,sl)+': '+(it?.unid?tr('Tanımsız','Unidentified'):it?.name||it?.base||tr('Eksik','Missing'))));}card.append(list);}
    const info=el('small',q.ok?'setok958':'setbad958',q.ok?(q.steps.length?tr('Geçerli değişiklik: ','Valid changes: ')+q.steps.length:tr('Zaten kuşanılmış.','Already equipped.')):textWhy(q.why));if(q.ok&&!town())info.textContent=textWhy('town');card.append(info);
    const actions=el('div','setbuttons958'),saveBtn=el('button','btn sm',s?tr('Üzerine kaydet','Overwrite'):tr('Kuşanılanı kaydet','Save equipped')),use=el('button','btn sm pri',tr('Seti uygula','Apply set'));saveBtn.type=use.type='button';use.disabled=!q.ok||!q.steps?.length||!town();
    saveBtn.disabled=!Object.keys(snapshot(p)).length;saveBtn.addEventListener('click',()=>{if(p!==owner()||PANEL!=='x'||XK!=='safe958')return;const next=load(p),items=snapshot(p);if(!Object.keys(items).length)return;next[i]={items,stamp:Date.now()};const stored=secureWrite('sets',next,p);paint();notice=status.textContent=stored?tr('Ekipman seti kaydedildi.','Equipment set saved.'):tr('Set bu oturum için kaydedildi.','Set saved for this session.');});
    use.addEventListener('click',()=>{if(p!==owner()||PANEL!=='x'||XK!=='safe958')return;const current=load(p)[i],result=apply(current);notice=result.ok?tr('Ekipman seti uygulandı.','Equipment set applied.'):textWhy(result.why);if(root.isConnected){paint();status.textContent=notice;}else{const a=document.querySelector('#pBody .set958 .setnote958[aria-live]');if(a)a.textContent=notice;}});
    actions.append(saveBtn,use);card.append(actions);grid.append(card);
   });
  }
  paint();
 }
 if(typeof XP!=='undefined')XP.safe958={t:'Güvenli Ekipman Setleri',html(){return '<section class="set958"></section>';},bind:showSets};
 function mount(){
  const p=owner(),b=document.getElementById('pBody');if(!p||!b)return;
  if(PANEL==='inv'){
   const tabs=b.querySelector('.bagw>.bt5');if(!tabs||tabs.querySelector('[data-entry958]'))return;
   const e=el('button','tab',tr('Setler','Sets'));e.type='button';e.dataset.entry958='1';e.setAttribute('aria-label',tr('Güvenli ekipman setleri','Safe equipment sets'));e.disabled=p.lvl<6;
   if(e.disabled)e.title=tr('Seviye 6','Level 6');
   e.addEventListener('click',()=>{if(p===owner()&&PANEL==='inv'&&p.lvl>=6)openX('safe958');});
   const cap=tabs.querySelector('.cap5');if(cap)tabs.insertBefore(e,cap);else tabs.append(e);
  }else if(PANEL==='x'&&XK==='armory'){
   const wrap=b.querySelector('.oth');if(!wrap||wrap.querySelector('[data-entry958]'))return;
   const e=el('button','btn sm',tr('Güvenli ekipman setleri','Safe equipment sets'));e.type='button';e.dataset.entry958='1';e.addEventListener('click',()=>{if(p===owner()&&PANEL==='x'&&XK==='armory'&&p.lvl>=6)openX('safe958');});wrap.prepend(e);
  }
 }
 function watch(fn){const b=document.getElementById('pBody');if(!b)return;const f=()=>{try{fn();}catch(_){}};new MutationObserver(f).observe(b,{childList:true,subtree:false});f();}
 queueMicrotask(()=>watch(mount));
 return {owner,storeKey,secureRead,secureWrite,allowed,goodId,load,snapshot,plan,apply,watch};
})();
