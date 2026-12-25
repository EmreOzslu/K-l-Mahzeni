// Only the bridge's own JSON.stringify output is eligible. A known trailing
// native timestamp is the top-level last field; other snapshots use full parse.
export function nativeComparable145(raw,stamp){
 if(typeof raw!=='string'||raw[0]!=='{'||!Number.isSafeInteger(stamp))return null;
 const suffix=',"_t":'+stamp+'}';
 return raw.endsWith(suffix)?raw.slice(0,-suffix.length)+'}':null;
}
export function patchCloudCanonical(s){
function once(a,b){if(s.split(a).length!==2)throw Error('Canonical anchor '+a.slice(0,100));s=s.replace(a,b);}
once("function slotMeta(i){try{const d=JSON.parse(localStorage.getItem(slotKey(i))||'null');", "const cloud145={active:null,entries:new Map(),previews:new Map(),prepared:new WeakSet(),latest:null,latestStamp:null,latestComparable:null,owner:null,baseline:null,startJob:null};\nconst protected145=()=>typeof window.__kmVerifiedSaveScope==='string';\nfunction raw145(i){if(!protected145())return localStorage.getItem(slotKey(i));return cloud145.entries.get(i)?.data??null;}\n// Title/archive reads need only these scalar fields, never a retained parsed inventory.\nconst previewFields145=['name','cls','lvl','ilah','maxFloor','flMax','_t','mythic','asc','path','createdAt','createdSeason'];\nfunction preview145(i){\n const raw=raw145(i);if(!protected145()||!Number.isInteger(i)||i<0||i>=NSLOT)return JSON.parse(raw||'null');\n const known=cloud145.previews.get(i);if(known?.raw===raw)return known.data;\n cloud145.previews.delete(i);\n let d;try{d=JSON.parse(raw||'null');}catch{d=null;}\n if(d&&typeof d==='object'){\n  if(Array.isArray(d))return d;\n  const short={};for(const k of previewFields145){const v=d[k];if(v&&typeof v==='object'||typeof v==='string'&&v.length>512)return d;short[k]=v;}d=short;\n }\n cloud145.previews.set(i,{raw,data:d});return d;\n}\nfunction keySlot145(){const m=typeof SAVEK==='string'&&/_s(\\d+)$/.exec(SAVEK),i=m?Number(m[1]):-1;return Number.isSafeInteger(i)&&i>=0&&i<NSLOT&&slotKey(i)===SAVEK?i:undefined;}\nif(protected145())window.addEventListener('click',e=>{const b=e.target.closest?.('#bCont,#bNew,#cGo,#bAcc,#fr5acc,#slotO [data-sl],[data-set=imp],[data-set=exp],[data-set=reset],[data-bk16],[data-kyt263]');if(!b)return;const k=b.dataset.sl;if(k==='x'||k?.[0]==='s')return;e.preventDefault();e.stopImmediatePropagation();document.dispatchEvent(new CustomEvent('ash-cloud-intent145',{detail:{id:b.id,kind:k}}));},true);\nif(protected145()){window.addEventListener('keydown',e=>{if(e.isTrusted&&!e.target.closest?.('input,textarea,[contenteditable]')&&/^(?:Key[WASDFQET]|Space|Digit[1-4]|Arrow(?:Up|Down|Left|Right))$/.test(e.code))advanceCloud145();},true);window.addEventListener('pointerdown',e=>{const q=e.target.closest?.('canvas,#s0,#s1,#s2,#s3,#s4,#sR,#sT,#ctx,#joy,#pBody [data-act],#pBody [data-i],#pBody [data-alloc]');if(e.isTrusted&&q)advanceCloud145();},true);}\nfunction slotMeta(i){try{const d=preview145(i);");
once("let raw;\n  try{raw=JSON.parse(localStorage.getItem(slotKey(i))||'null');}", "let raw;\n  try{raw=preview145(i);}");
const a="function loadSave(){try{const d=JSON.parse(localStorage.getItem(SAVEK)||'null');";
once(a,"function loadSave(){return hydrateCloud145(protected145()?raw145(keySlot145()):localStorage.getItem(SAVEK));}\nfunction hydrateCloud145(raw){try{const d=JSON.parse(raw||'null');");
// Share one locale formatter per archive invocation; keep invalid/absent dates unchanged.
once(" const lang=tr('tr-TR','en-US'),dateStyle={day:'numeric',month:'short',year:'numeric'};", " const lang=tr('tr-TR','en-US'),dateStyle={day:'numeric',month:'short',year:'numeric'};let archiveDate145;");
once("date&&Number.isFinite(date.getTime())?date.toLocaleDateString(lang,dateStyle):''", "date&&Number.isFinite(date.getTime())?(archiveDate145??=new Intl.DateTimeFormat(lang,dateStyle)).format(date):''");
once("if(!C){cards.push(null);if(firstEmpty<0)firstEmpty=i;continue;}","if(!C){cards.push(null);if(firstEmpty<0&&(!protected145()||cloud145.entries.get(i)?.data===null))firstEmpty=i;continue;}");
once("  if(!entry)return `<div class=\"slc slotArchiveCard empty\"><span","  if(!entry&&protected145()&&cloud145.entries.get(i)?.data!==null)return `<div class=\"slc slotArchiveCard empty\"><small>${cloud145.entries.has(i)?tr('Kayıt açılamıyor','Save unavailable'):tr('Do\u011frulanmad\u0131','Unverified slot')}</small></div>`;\n  if(!entry)return `<div class=\"slc slotArchiveCard empty\"><span");
const save="o._t=Date.now();localStorage.setItem(SAVEK,JSON.stringify(o));";
// The native start may be reached asynchronously by the loading card or ship.
once("else banner('Hoş geldin',esc(P.name));save();}","else banner('Hoş geldin',esc(P.name));save();if(protected145())queueMicrotask(()=>finishCloudStart145(p));}");
once(save,"o._t=Date.now();if(protected145()){if(P===cloud145.owner&&SLOT===cloud145.active){cloud145.latest=JSON.stringify(o);cloud145.latestStamp=o._t;cloud145.latestComparable=null;document.dispatchEvent(new Event('ash-cloud-working145'));}return;}localStorage.setItem(SAVEK,JSON.stringify(o));");
once("if(fresh){const C=CLASSES[P.cls];const w=makeGear(1,0,'weapon');","if(fresh&&!cloud145.prepared.has(p)){const C=CLASSES[P.cls];const w=makeGear(1,0,'weapon');");
once(" refresh:()=>{if(MODE!=='play')showTitle(true);}",String.raw` refresh:()=>{if(MODE!=='play')showTitle(true);},
 catalog(list){
  cloud145.entries.clear();
  for(const [i,r] of list)cloud145.entries.set(i,r);
  for(const [i,v] of cloud145.previews)if(cloud145.entries.get(i)?.data!==v.raw)cloud145.previews.delete(i);
  if(MODE==='title'){
   const open=!$('#slotO').classList.contains('hide');showTitle(true);if(open)showSlots(T16('Bulut karakterleri','Cloud characters'));
  }
 },
 draft(i){
  if(MODE!=='create'||SLOT!==i||!classPlayable406(SELCLS))return null;
  // 1110: the creator no longer asks for a name; it is written on the deed at the quay.
  const undo1110=typeof AKIS1110==='object'&&AKIS1110.adsiz?AKIS1110.adsiz():null;
  try{return this.draftNamed145();}finally{undo1110?.();}
 },
 draftNamed145(){
  const n=$('#cName').value.trim();
  if(n.length<2){$('#cName').focus();$('#cErr').textContent=T16('İsim en az 2 karakter olmalı','Use at least 2 characters');return null;}
  const p=newPlayer(SELCLS,n.slice(0,16),SELCLOAK),previous=P;
  p.createdAt=Date.now();p.createdSeason=ARCHIVE_SEASON;P=p;
  try{
   const C=CLASSES[p.cls],w=makeGear(1,0,'weapon'),b=BASES.weapon.find(x=>x.n===C.start);
   w.base=b.n;w.m=b.m;w.cls=b.cls;w.imp={};for(const k in b.imp)w.imp[k]=b.imp[k][0];w.name=b.n;P.eq.weapon=w;
   p.eq.armor=makeGear(1,0,'armor');p.inv.push(makeGear(1,1,'boots'));p.inv[0].unid=false;
  }finally{P=previous;}
  const d={};for(const k of PERSIST)d[k]=p[k];d._t=Date.now();cloud145.prepared.add(p);
  return {p,data:JSON.stringify(d)};
 },
 enter(i,r,p=null){
  if(!['title','create'].includes(MODE)||!Number.isInteger(i)||i<0||i>=NSLOT||cloudStartJob145())return false;
  const src=p||hydrateCloud145(r.data);
  if(!classPlayable406(src?.cls))return false;
  const fresh=!!p&&cloud145.prepared.has(p);
  setSlot(i);cloud145.active=i;cloud145.owner=src;cloud145.latest=null;cloud145.latestStamp=null;cloud145.latestComparable=null;cloud145.baseline=null;cloud145.startJob=null;cloud145.entries.set(i,r);
  $('#slotO').classList.add('hide');
  if(P&&P.rig){scene.remove(P.rig.root);try{disposeRig(P.rig);}catch(_){}P.rig=null;}
  try{startGame(src,fresh);}catch(e){cloud145.owner=null;cloud145.active=null;throw e;}
  // x297 may only have queued a native start; x176 may be showing the ship.
  // Do not take a snapshot of the still-selected creator preview.
  cloud145.startJob=cloudStartJob145();
  if(cloudState145()!=='idle')return true;
  cloud145.owner=null;cloud145.active=null;return false;
 },
 working:()=>cloud145.latest, workingComparable:raw=>raw===cloud145.latest?(cloud145.latestComparable??=nativeComparable145(raw,cloud145.latestStamp)):null, baseline:()=>cloud145.baseline,startState:()=>cloudState145(),
 beginCreate(i){if(MODE!=='title')return false;setSlot(i);$('#slotO').classList.add('hide');showCreate();return MODE==='create';},
 audio:()=>{try{auInit();}catch(_){}},
 archive:()=>{if(MODE==='title')showSlots(T16('Bulut karakterleri','Cloud characters'));},
 playingId:()=>P===cloud145.owner&&SLOT===cloud145.active?cloud145.active:null`);
once("  if(down(0))padClick();if(down(1))", "  if(protected145()&&((down(0)&&PFE?.closest?.('#pBody [data-act],#pBody [data-alloc],#pBody [data-pick]'))||(PANEL==='inv'&&(down(2)||down(3)))))advanceCloud145();\n  if(down(0))padClick();if(down(1))");
once(" if(down(0)&&near){near.act();PAD.cross=false;}", " if(down(0)&&near){if(protected145())advanceCloud145();near.act();PAD.cross=false;}");
once("Object.defineProperty(window, '__kmCloudSaveGame',",String.raw`${nativeComparable145.toString()}
function cloudStartJob145(){return typeof HAZIR297==='object'&&HAZIR297.is?.()||null;}
function cloudState145(){
 if(!cloud145.owner||SLOT!==cloud145.active)return 'idle';
 if(MODE==='play'&&P===cloud145.owner)return cloud145.baseline===null?'starting':'play';
 if(typeof SHIP176==='object'&&SHIP176.active?.player===cloud145.owner)return 'starting';
 const q=cloudStartJob145();
 return q&&q===cloud145.startJob&&q.start&&q.slot===SLOT?'starting':'idle';
}
function finishCloudStart145(p){
 if(MODE!=='play'||P!==p||cloud145.owner!==p||SLOT!==cloud145.active||cloud145.baseline!==null)return;
 const snapshot={};for(const k of PERSIST)snapshot[k]=p[k];
 cloud145.baseline=JSON.stringify(snapshot);cloud145.startJob=null;
 dispatchEvent(new Event('ash-cloud-started145'));
}
function advanceCloud145(){if(cloudState145()==='play'&&!cloudStartJob145())dispatchEvent(new Event('ash-cloud-advance145'));}
if(protected145()){
 loadSave=function(){return hydrateCloud145(raw145(keySlot145()));};
 ON.add('floor',f=>{if(Z?.kind==='dungeon'&&f===Z.floor)advanceCloud145();},-1e5,'ash-cloud145');
 ON.add('skill',()=>{if(Z?.kind!=='town')advanceCloud145();},-1e5,'ash-cloud145');
}
Object.defineProperty(window, '__kmCloudSaveGame',`);
once('src="/gameplay-save.mjs" type="module"','src="/gameplay-save-canonical.mjs" type="module"');
return s;
}
