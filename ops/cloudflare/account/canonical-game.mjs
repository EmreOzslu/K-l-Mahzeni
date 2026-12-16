export function patchCloudCanonical(s){
function once(a,b){if(s.split(a).length!==2)throw Error('Canonical anchor '+a.slice(0,100));s=s.replace(a,b);}
once("function slotMeta(i){try{const d=JSON.parse(localStorage.getItem(slotKey(i))||'null');", "const cloud145={active:null,entries:new Map(),prepared:new WeakSet(),latest:null,owner:null,baseline:null};\nconst protected145=()=>typeof window.__kmVerifiedSaveScope==='string';\nfunction raw145(i){if(!protected145())return localStorage.getItem(slotKey(i));return cloud145.entries.get(i)?.data??null;}\nif(protected145())window.addEventListener('click',e=>{const b=e.target.closest?.('#bCont,#bNew,#cGo,#bAcc,#fr5acc,#slotO [data-sl],[data-set=imp],[data-set=exp],[data-set=reset],[data-bk16],[data-kyt263]');if(!b)return;const k=b.dataset.sl;if(k==='x'||k?.[0]==='s')return;e.preventDefault();e.stopImmediatePropagation();document.dispatchEvent(new CustomEvent('ash-cloud-intent145',{detail:{id:b.id,kind:k}}));},true);\nif(protected145()){window.addEventListener('keydown',e=>{if(e.isTrusted&&!e.target.closest?.('input,textarea,[contenteditable]')&&/^(?:Key[WASDFQET]|Space|Digit[1-4]|Arrow(?:Up|Down|Left|Right))$/.test(e.code))advanceCloud145();},true);window.addEventListener('pointerdown',e=>{const q=e.target.closest?.('canvas,#s0,#s1,#s2,#s3,#s4,#sR,#sT,#ctx,#joy,#pBody [data-act],#pBody [data-i],#pBody [data-alloc]');if(e.isTrusted&&q)advanceCloud145();},true);}\nfunction slotMeta(i){try{const d=JSON.parse(raw145(i)||'null');");
once("let raw;\n  try{raw=JSON.parse(localStorage.getItem(slotKey(i))||'null');}", "let raw;\n  try{raw=JSON.parse(raw145(i)||'null');}");
const a="function loadSave(){try{const d=JSON.parse(localStorage.getItem(SAVEK)||'null');";
once(a,"function loadSave(){return hydrateCloud145(protected145()?raw145(Array.from({length:NSLOT},(_,i)=>i).find(i=>slotKey(i)===SAVEK)):localStorage.getItem(SAVEK));}\nfunction hydrateCloud145(raw){try{const d=JSON.parse(raw||'null');");
once("  if(!entry)return `<div class=\"slc slotArchiveCard empty\"><span","  if(!entry&&protected145()&&cloud145.entries.get(i)?.rev!==0)return `<div class=\"slc slotArchiveCard empty\"><small>${cloud145.entries.has(i)?tr('Silinmi\u015f yuva','Deleted slot'):tr('Do\u011frulanmad\u0131','Unverified slot')}</small></div>`;\n  if(!entry)return `<div class=\"slc slotArchiveCard empty\"><span");
const save="o._t=Date.now();localStorage.setItem(SAVEK,JSON.stringify(o));";
once(save,"o._t=Date.now();if(protected145()){if(P===cloud145.owner&&SLOT===cloud145.active){cloud145.latest=JSON.stringify(o);document.dispatchEvent(new Event('ash-cloud-working145'));}return;}localStorage.setItem(SAVEK,JSON.stringify(o));");
once("if(fresh){const C=CLASSES[P.cls];const w=makeGear(1,0,'weapon');","if(fresh&&!cloud145.prepared.has(p)){const C=CLASSES[P.cls];const w=makeGear(1,0,'weapon');");
once(" refresh:()=>{if(MODE!=='play')showTitle(true);}",String.raw` refresh:()=>{if(MODE!=='play')showTitle(true);},
 catalog(list){
  cloud145.entries.clear();
  for(const [i,r] of list)cloud145.entries.set(i,r);
  if(MODE==='title'){
   const open=!$('#slotO').classList.contains('hide');showTitle(true);if(open)showSlots(T16('Bulut karakterleri','Cloud characters'));
  }
 },
 draft(i){
  if(MODE!=='create'||SLOT!==i||!classPlayable406(SELCLS))return null;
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
  if(!['title','create'].includes(MODE)||!Number.isInteger(i)||i<0||i>=NSLOT)return false;
  const src=p||hydrateCloud145(r.data);
  if(!classPlayable406(src?.cls))return false;
  const fresh=!!p&&cloud145.prepared.has(p);
  setSlot(i);cloud145.active=i;cloud145.owner=src;cloud145.latest=null;cloud145.entries.set(i,r);
  $('#slotO').classList.add('hide');
  if(P&&P.rig){scene.remove(P.rig.root);try{disposeRig(P.rig);}catch(_){}P.rig=null;}
  startGame(src,fresh);
  const snapshot={};for(const k of PERSIST)snapshot[k]=P[k];cloud145.baseline=JSON.stringify(snapshot);
  return P===src&&MODE==='play';
 },
 working:()=>cloud145.latest, baseline:()=>cloud145.baseline,
 beginCreate(i){if(MODE!=='title')return false;setSlot(i);$('#slotO').classList.add('hide');showCreate();return MODE==='create';},
 audio:()=>{try{auInit();}catch(_){}},
 archive:()=>{if(MODE==='title')showSlots(T16('Bulut karakterleri','Cloud characters'));},
 playingId:()=>cloud145.active`);
once("  if(down(0))padClick();if(down(1))", "  if(protected145()&&((down(0)&&PFE?.closest?.('#pBody [data-act],#pBody [data-alloc],#pBody [data-pick]'))||(PANEL==='inv'&&(down(2)||down(3)))))advanceCloud145();\n  if(down(0))padClick();if(down(1))");
once(" if(down(0)&&near){near.act();PAD.cross=false;}", " if(down(0)&&near){if(protected145())advanceCloud145();near.act();PAD.cross=false;}");
once("Object.defineProperty(window, '__kmCloudSaveGame',",String.raw`function advanceCloud145(){if(MODE==='play'&&cloud145.owner===P&&SLOT===cloud145.active)dispatchEvent(new Event('ash-cloud-advance145'));}
if(protected145()){
 loadSave=function(){const i=Array.from({length:NSLOT},(_,n)=>n).find(n=>slotKey(n)===SAVEK);return hydrateCloud145(raw145(i));};
 ON.add('floor',f=>{if(Z?.kind==='dungeon'&&f===Z.floor)advanceCloud145();},-1e5,'ash-cloud145');
 ON.add('skill',()=>{if(Z?.kind!=='town')advanceCloud145();},-1e5,'ash-cloud145');
}
Object.defineProperty(window, '__kmCloudSaveGame',`);
once('src="/gameplay-save.mjs" type="module"','src="/gameplay-save-canonical.mjs" type="module"');
return s;
}
