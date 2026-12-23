/* 959 · Gerçek karakter gelişim günlüğü: yalnız ölçülmüş native stat ve kuşanılan
   eşya değişiklikleri, seviye ve erişilen kat. Yerel, sınırlı, buluttan ayrı. */
const GUN959=(()=>{
 const tr=(a,b)=>T16(a,b),MAX=30;
 const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x};
 const labels={maxHp:['Can','Life'],maxEs:['Enerji kalkanı','Energy shield'],maxMp:['Kaynak','Resource'],armor:['Zırh','Armor'],eva:['Kaçınma','Evasion'],atk:['Saldırı gücü','Attack power'],spell:['Büyü gücü','Spell power'],fire:['Ateş dir.','Fire res.'],cold:['Soğuk dir.','Cold res.'],light:['Yıldırım dir.','Lightning res.'],move:['Hareket','Move']};
 const num=v=>Number.isFinite(v)?Math.round(v*10)/10:null;
 function make(p=SET958.owner(),now=Date.now()){
  if(!p||!p.eq||!Number.isFinite(p.lvl)||!Number.isFinite(p.maxFloor)||!ST?.res)return null;
  const gear={},stats={},s=statSnap();for(const k of Object.keys(labels)){const v=num(s[k]);if(v!==null)stats[k]=v;}
  for(const sl of EQS){const it=p.eq[sl];if(!SET958.allowed(it,sl,p.cls))continue;
   gear[sl]={id:it.id,n:String(it.name||it.base||sl).slice(0,100),up:Number.isFinite(it.up)?Math.max(0,Math.min(10,Math.floor(it.up))):0,q:Number.isFinite(it.q)?it.q:0,
    mods:Array.isArray(it.mods)?it.mods.filter(m=>m&&typeof m.k==='string'&&Number.isFinite(m.v)).map(m=>[m.k.slice(0,32),m.v]).slice(0,20):[],tmp:it.tmp&&typeof it.tmp.k==='string'&&Number.isFinite(it.tmp.v)?[it.tmp.k.slice(0,32),it.tmp.v]:null};
  }
  return {t:now,lvl:p.lvl,floor:p.maxFloor,tree:p.tree?.length||0,gear,stats};
 }
 function valid(r){
  return r&&Number.isFinite(r.t)&&Number.isFinite(r.lvl)&&Number.isFinite(r.floor)&&r.gear&&typeof r.gear==='object'&&r.stats&&typeof r.stats==='object';
 }
 function list(p=SET958.owner()){const raw=SET958.secureRead('diary',p);return Array.isArray(raw)?raw.filter(valid).slice(-MAX):[];}
 function changed(a,b){
  return !a||a.lvl!==b.lvl||a.floor!==b.floor||a.tree!==b.tree||JSON.stringify(a.gear)!==JSON.stringify(b.gear);
 }
 function record(p=SET958.owner()){
  if(!p||p!==SET958.owner())return null;const next=make(p);if(!next)return null;
  const a=list(p),last=a[a.length-1];if(!changed(last,next))return last;
  a.push(next);SET958.secureWrite('diary',a.slice(-MAX),p);return next;
 }
 let pending=false;
 function soon(){if(pending||!SET958.owner())return;pending=true;const p=SET958.owner();queueMicrotask(()=>{pending=false;if(p===SET958.owner())try{record(p);}catch(_){}});}
 // Native kill callbacks are coalesced; no snapshots per frame, no RNG. Floor event
 // may precede async arrival, so both menu entry and later kills refresh observed state.
 if(typeof ON!=='undefined'){ON.add('kill',soon,-1000,'gun959kill');ON.add('floor',soon,-1000,'gun959floor');}
 const style=el('style');style.textContent=`
 #pBody .diary959{width:min(100%,1000px);box-sizing:border-box;margin:8px auto;padding:10px;border:1px solid #806742;border-radius:3px;background:linear-gradient(145deg,#30261c,#191614 72%);color:#dfcdb1}
 #pBody .diary959 h3{color:#e8c78e;font:600 14px Cinzel,serif;margin:0 0 8px}#pBody .diaList959{display:grid;gap:6px;max-height:none}
 #pBody .diaCard959{padding:8px;border:1px solid #594832;background:#221c17;display:grid;gap:5px}
 #pBody .diaCard959 header{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;color:#e2bf7d;font-size:12px}
 #pBody .diaStats959{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:4px}
 #pBody .diaStats959 span{display:grid;gap:2px;padding:4px;background:#181511;border:1px solid #41362a;font-size:12px;color:#e2cfb0}
 #pBody .diaStats959 small,#pBody .diaCard959 p,#pBody .diaNote959{font-size:12px;line-height:1.45;color:#bba88c;overflow-wrap:anywhere}
 #pBody .diaStats959 em{font-style:normal;color:#a9c7af}#pBody .diaStats959 em.loss959{color:#d6a98d}
 #pBody .diaCard959 p{margin:0}
 html body.mob #panel #pBody .diary959{padding:calc(10px / var(--pz,1));font-family:system-ui,sans-serif}
 html body.mob #panel #pBody .diary959 h3{font-size:calc(15px / var(--pz,1))!important}
 html body.mob #panel #pBody .diary959 .diaCard959 header{font-family:system-ui,sans-serif;font-size:calc(13px / var(--pz,1))!important;line-height:1.3}
 html body.mob #panel #pBody .diary959 .diaCard959 header small{font-size:calc(12px / var(--pz,1))!important}
 html body.mob #panel #pBody .diary959 .diaStats959{grid-template-columns:repeat(auto-fit,minmax(min(100%,calc(100px / var(--pz,1))),1fr));gap:calc(5px / var(--pz,1))}
 html body.mob #panel #pBody .diary959 .diaStats959 span{font-size:calc(13px / var(--pz,1));padding:calc(6px / var(--pz,1));line-height:1.3}
 html body.mob #panel #pBody .diary959 :is(.diaStats959 small,.diaCard959 p,.diaNote959){font-family:system-ui,sans-serif;font-size:calc(12px / var(--pz,1))!important;line-height:1.4}
 html body.mob #panel#panel #pTabs button[data-entry959]{height:auto!important;font-size:calc(12px / var(--pz,1))!important;min-height:calc(44px / var(--pz,1))!important;min-width:calc(44px / var(--pz,1))!important}
 `;document.head.append(style);
 function show(body){
  const p=SET958.owner();if(!p||PANEL!=='x'||XK!=='diary959'||!body)return;
  record(p);const rows=list(p),root=body.querySelector('.diary959');if(!root||root.dataset.mounted959)return;
  root.dataset.mounted959='1';
  root.append(el('h3','',tr('GELİŞİM GÜNLÜĞÜ','PROGRESSION JOURNAL')+' · '+rows.length));
  root.append(el('p','diaNote959',tr('Bu cihazda gözlenen gerçek seviye, kat, kuşanılan eşya ve anlık karakter değerleri. Geçici etkiler değerleri değiştirebilir. Son 30 kayıt.','Observed level, floor, equipment and live character values on this device. Temporary effects can change values. Last 30 entries.')));
  const pane=el('div','diaList959');root.append(pane);
  for(let i=rows.length-1;i>=0;i--){
   const x=rows[i],old=rows[i-1],card=el('article','diaCard959'),top=el('header');
   top.append(el('b','',tr('Seviye ','Level ')+x.lvl+' · '+tr('Kat ','Floor ')+x.floor),el('small','',new Date(x.t).toLocaleDateString(LANG12==='en'?'en-US':'tr-TR')));card.append(top);
   const change=EQS.filter(k=>JSON.stringify(x.gear[k])!==JSON.stringify(old?.gear[k])).map(k=>(SLN[k]||k)+': '+(x.gear[k]?.n||tr('Çıkarıldı','Removed')));
   if(change.length)card.append(el('p','',change.join(' · ')));
   const box=el('div','diaStats959');for(const k of Object.keys(labels)){
    const val=x.stats[k];if(!Number.isFinite(val))continue;const h=el('span'),diff=Number.isFinite(old?.stats?.[k])?num(val-old.stats[k]):null;
    h.append(el('small','',tr(...labels[k])),el('b','',String(val)));if(diff)h.append(el('em',diff<0?'loss959':'',(diff>0?'+':'')+diff));box.append(h);
   }card.append(box);pane.append(card);
  }
  if(!rows.length)pane.append(el('p','diaNote959',tr('Henüz ölçülmüş kayıt yok.','No observed record yet.')));
 }
 if(typeof XP!=='undefined')XP.diary959={t:'Gelişim Günlüğü',html(){return '<section class="diary959"></section>';},bind:show};
 function mount(){
  const p=SET958.owner(),body=document.getElementById('pBody');if(!p||!body||!['inv','pas'].includes(PANEL))return;
  record(p);
  if(PANEL!=='pas')return;
  const tabs=document.getElementById('pTabs');if(!tabs||tabs.querySelector('[data-entry959]'))return;
  const link=el('button','tab',tr('Günlük','Journal'));link.type='button';link.dataset.entry959='1';link.setAttribute('aria-label',tr('Gelişim günlüğü','Progression journal'));link.addEventListener('click',()=>{if(SET958.owner()===p&&PANEL==='pas')openX('diary959');});tabs.append(link);
 }
 queueMicrotask(()=>SET958.watch(mount));
 return {make,list,changed,record};
})();
