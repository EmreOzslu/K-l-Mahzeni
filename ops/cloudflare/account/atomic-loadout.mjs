export function patchAtomicLoadout47(s){
const a=' h_eq(){const E=P.eq||{},ks=Object.keys(E).filter(k=>E[k]);';
const b='const DIN457={';
const c="  u.querySelector('.restTabs457').onclick=e=>{";
const d="  return ks.map(k=>{const it=E[k];return";
for(const [i,k] of [a,b,c,d].entries())if(s.split(k).length!==2)throw Error('47 anchor '+i);
const empty='if(!ks.length)return`<div class="nt">\${T16(\'Kuşanılmış eşya yok.\',\'Nothing equipped.\')}';
if(s.split(empty).length!==2)throw Error('47 empty');
return s.replace(b,String.raw`// 47 · Mahzen 4 only. Plan the entire existing two-slot setup before touching player state.
const ashEq47=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((x,i)=>x===b[i]);
function ashPlan47(p, a){
 const stop=k=>({k});
 if(!a)return stop('empty');
 if(!p||!Array.isArray(p.inv)||!p.eq||!a.eq||!Array.isArray(a.tree)||!Array.isArray(a.load)||
  !Array.isArray(p.load)||!Array.isArray(p.tree)||!Number.isSafeInteger(a.treePts)||a.treePts<0||
  !Number.isSafeInteger(p.treePts)||p.treePts<0||a.load.length!==5||!a.load[0]||!a.tree.length||
  !EQS.every(k=>Object.hasOwn(a.eq,k))||Object.keys(a.eq).some(k=>!EQS.includes(k))||
  Object.keys(p.eq).some(k=>p.eq[k]!=null&&!EQS.includes(k)))return stop('invalid');
 const ids=new Map(),seenIds=new Set(),target=new Set(),eq={};
 const legalId=id=>Number.isSafeInteger(id)||(typeof id==='string'&&id.length>0);
 const add=it=>{
  if(!it||!legalId(it.id)||ids.has(it.id)||seenIds.has(String(it.id)))return false;
  ids.set(it.id,it);seenIds.add(String(it.id));return true;
 };
 for(const it of p.inv)if(!add(it))return stop('duplicate');
 const originalEq=EQS.map(k=>p.eq[k]??null);
 for(const it of originalEq)if(it&&!add(it))return stop('duplicate');
 for(const a of [p.stash,p.charms,[p.ws25]])if(Array.isArray(a))for(const it of a)
  if(it?.id!=null&&seenIds.has(String(it.id)))return stop('duplicate');
 const used=new Set();
 for(const k of EQS){
  const id=a.eq[k]; if(id===null){eq[k]=null;continue;}
  if(!legalId(id))return stop('invalid');if(used.has(id))return stop('duplicate');used.add(id);
  const it=ids.get(id);if(!it)return stop('missing');
  if(it.kind!=='gear'||it.hidden||it.gone||it.unid||(it.cls&&it.cls!==p.cls)||
   (it.slot!==k&&!(it.slot==='ring'&&(k==='ring1'||k==='ring2')))||!Array.isArray(it.mods))return stop('invalid');
  target.add(it);eq[k]=it;
 }
 const inv=[...ids.values()].filter(it=>!target.has(it));
 if(inv.filter(it=>it.kind!=='charm').length>INV_MAX||inv.filter(it=>it.kind==='charm').length>CHARM_MAX)return stop('full');
 // calcStats' old migration wrapper otherwise edits unknown set references in the live bag.
 if([...ids.values()].some(it=>it.set&&!Object.hasOwn(SETS,it.set)))return stop('invalid');
 const cls=CLASSES[p.cls],root=TREE.findIndex(n=>n.t==='c'&&n.arm===cls?.tree),nodes=new Set(a.tree);
 if(!cls||root<0||!nodes.has(root)||nodes.size!==a.tree.length||
  a.tree.some(i=>!Number.isInteger(i)||!TREE[i])||
  new Set(a.load.filter(Boolean)).size!==a.load.filter(Boolean).length||
  a.load.some(k=>k!==null&&(!SKILLS[k]||!cls.sk.includes(k)||(SKILLS[k].lvl||1)>p.lvl)))return stop('invalid');
 const walk=new Set([root]), queue=[root];
 for(let j=0;j<queue.length;j++)for(const i of TREE[queue[j]].ln)if(nodes.has(i)&&!walk.has(i)){walk.add(i);queue.push(i);}
 if(walk.size!==nodes.size)return stop('invalid');
 if(a.tree.length+a.treePts!==p.tree.length+p.treePts||!p.tree.includes(root))return stop('points');
 const movedTree=p.tree.length!==a.tree.length||p.tree.some(i=>!nodes.has(i));
 if(p.lvl>=30&&movedTree)return stop('respec');
 // Only the requested equipment/core passive/core skills; never alter side systems.
 if(!ashEq47(a.auras??[],p.auras??[])||!ashEq47(a.oath??[],p.oath??[]))return stop('side');
 // Native HUD refresh calls autoLoad(). Never offer a loadout that it would silently fill.
 const slots=a.load.slice(), known=Array.isArray(p.skSeen)?p.skSeen:[];
 if(slots.includes(null)&&cls.sk.some(k=>SKILLS[k]&&(SKILLS[k].lvl||1)<=p.lvl&&
   !slots.includes(k)&&(!known.includes(k)||!p.skLock)))return stop('skillAuto');
 const projectedEq=EQS.map(k=>eq[k]);
 if(ashEq47(projectedEq,originalEq)&&!movedTree&&ashEq47(slots,p.load))return stop('same');
 return {k:'ready',eq,inv,slots,tree:a.tree.slice(),points:a.treePts,oldInv:p.inv.slice(),oldEq:originalEq,
  oldLoad:p.load.slice(),oldTree:p.tree.slice(),oldPoints:p.treePts};
}
let ashReview47=null;
function ashAtStone47(){
 const z=Z,p=P,s=z?.safe268;
 return !!(p&&!p.dead&&MODE==='play'&&!window.__noSave16&&!!window.__kmVerifiedSaveScope&&SAVEK===slotKey(SLOT)&&['sovalye','cadi'].includes(p.cls)&&
  realFloor(z)&&z.act===0&&z.floor===4&&z.ff===4&&z===DZ&&!z.boss&&!z.mid&&!z.lordArena&&
  !PANEL&&!NET.on&&!NET.cosm&&!NET.tg&&!LOADCARD297.paused()&&!PWARP&&DIN457.on()&&DIN457.st===2&&
  s&&DIN457.station===s&&DIN457.room()===s&&!DIN457.near()&&
  p.lastHit>=3&&!p.act&&!p.pend&&!(p.busy>0)&&!(p.roll>0)&&!p.dashS&&!p.leap&&!p.whirl&&!p.riding&&
  !(p.tpCast>0)&&!(p.tpBack>0)&&!(p.ail?.ign>0)&&!(p.hot>0)&&
  s.tas457&&s.tas&&z.inter.some(t=>t.kind==='rest457'&&!t.used&&!t.hidden&&
    t.x===s.tas.x&&t.z===s.tas.y&&Math.hypot(p.x-t.x,p.z-t.z)<t.r));
}
function ashSame47(review,plan){
 const a=review?.plan;
 return a?.k==='ready'&&plan.k==='ready'&&review.p===P&&review.z===Z&&review.s===DIN457.station&&review.slot===SLOT&&
  P.arm?.[review.i]===review.profile&&ashEq47(a.oldInv,plan.oldInv)&&ashEq47(a.oldEq,plan.oldEq)&&
  ashEq47(a.oldLoad,plan.oldLoad)&&ashEq47(a.oldTree,plan.oldTree)&&a.oldPoints===plan.oldPoints&&
  ashEq47(a.inv,plan.inv)&&EQS.every(k=>a.eq[k]===plan.eq[k])&&
  ashEq47(a.slots,plan.slots)&&ashEq47(a.tree,plan.tree)&&a.points===plan.points;
}
function ashCommit47(plan){
 const p=P,slot=SLOT,key=SAVEK, zone=Z;
 if(!ashAtStone47()||typeof window.__saveNow!=='function')return false;
 const keys=['eq','inv','tree','treePts','load','hp','mp','es','skSeen','auras','oath','shield','shieldT','fl','flMax','ren600_25','cds','cdMax'];
 
 const oldST=ST,seen=p.skSeen,oldRig=NORIG,dirty=SV5.d;
 const moneyKeys=['mats','cur','gold','charmCh','cds','cdMax','buff','buffN','ail','auras','oath','fl','flMax','shield','shieldT','ren600_25','asc','ascN','ascPts','rollCd','ifr','hotA','mot','motA'];
 const moneyFields=[...new Set(moneyKeys)],before=[...new Set([...keys,...moneyFields])].map(k=>[k,Object.hasOwn(p,k),p[k]]);
 const json=v=>JSON.stringify(v),ledger=()=>json(moneyFields.map(k=>p[k]));
 const resources=[p.hp,p.mp,p.es],originalLedger=ledger();
 const stable=()=>p===P&&slot===SLOT&&key===SAVEK&&zone===Z&&!window.__noSave16&&MODE==='play';
 const packed=()=>{const out={};for(const k of PERSIST)out[k]=P[k];return out;};
 const restore=()=>{for(const [k,own,v] of before){if(own)p[k]=v;else delete p[k];}};
 let wrote=false;
 try{
  // Work on complete drafts; recalculate without the live rig until local storage confirms.
  Object.assign(p,{eq:plan.eq,inv:plan.inv,tree:plan.tree,treePts:plan.points,load:plan.slots.slice(),skSeen:Array.isArray(seen)?seen.slice():seen});
  for(const k of moneyFields)if(p[k]&&typeof p[k]==='object')p[k]=structuredClone(p[k]);
  NORIG=true;try{calcStats();}finally{NORIG=oldRig;}
  refreshSkillBtns();
  if(!ashEq47(p.load,plan.slots)||!stable()||!ashAtStone47()||ledger()!==originalLedger||
   ['hp','mp','es'].some((k,i)=>!Number.isFinite(p[k])||p[k]>resources[i]))throw Error('unexpected effect');
  // Keep discovery progress untouched. A user click runs this native flush synchronously,
  // before the player can switch slot/title; deferred dirty work cannot land in a later slot.
  p.skSeen=seen;if(!before.find(q=>q[0]==='skSeen')[1])delete p.skSeen;
  for(const [k,own,v] of before)if(moneyFields.includes(k)){if(own)p[k]=v;else delete p[k];}
  const expected=json(packed());
  SV5.d=0;
  window.__saveNow();
  const saved=JSON.parse(localStorage.getItem(key)||'null');
  if(!saved||!Number.isFinite(saved._t))throw Error('save failed');
  delete saved._t;
  if(json(saved)!==expected)throw Error('save mismatch');
  wrote=true;
 }catch(_){
  restore();SV5.d=dirty;
  NORIG=true;
  try{for(const k of moneyFields)if(p[k]&&typeof p[k]==='object')p[k]=structuredClone(p[k]);calcStats();}catch(_){}
  finally{NORIG=oldRig;restore();ST=oldST;}
  // Restore the previous HUD without allowing the ordinary auto-fill to replace its kit.
  const native=autoLoad;
  try{autoLoad=()=>false;refreshSkillBtns();}catch(_){}
  finally{autoLoad=native;restore();ST=oldST;}
 }
 if(!wrote)return false;
 UPC.sig='';XF15.m=null;return true;
}
function ashLoadCard47(){
 if(!ashAtStone47()){ashReview47=null;return '';}
 const c={empty:['Boş · kasabada kaydet','Empty · save in town'],duplicate:['Eşya kimlikleri çakışıyor','Conflicting item IDs'],
 missing:['Gereken eşya çantanda veya üzerinde değil','Required gear is not equipped or in your bag'],
 full:['Çantada yer aç','Make room in your bag'],invalid:['Bu karakterle uyumsuz','Not compatible with this character'],
 points:['Pasif puanların değişmiş · profili kasabada yenile','Passive points changed · resave in town'],
 respec:['Pasifleri kasabada düzenle','Manage passive changes in town'],side:['Aura veya yemin farklı · kasabada düzenle','Different aura or oath · manage in town'],
 skillAuto:['Boş beceri yuvaları otomatik dolar · profili kasabada yenile','Empty skills auto-fill · resave in town'],
 same:['Zaten kullanılıyor','Already applied'],ready:['Uygulanabilir','Can be applied']};
 let h='<div class="cd" data-ash-loadout47><div class="tx"><b>'+T16('Donanım profilleri','Loadout profiles')+
  '</b><p>'+T16('Ekipman, beceriler ve pasifler birlikte geçer. Kayıtlı profiller değişmez.','Switch gear, skills, and passives together. Saved profiles stay unchanged.')+'</p>';
 for(let i=0;i<2;i++){
  const q=ashPlan47(P,P.arm?.[i]),review=ashReview47?.i===i&&ashSame47(ashReview47,q);
  h+='<p data-loadout47-state="'+q.k+'"><b>'+T16('Profil ','Profile ')+(i+1)+'</b> · '+T16(...c[q.k])+
   (q.k==='ready'? ' <button type="button" class="btn sm" data-review47="'+i+'">'+T16('İncele','Review')+'</button>':'')+'</p>';
  if(review){
   const changed=EQS.filter((k,j)=>q.eq[k]!==q.oldEq[j]);
   const gear=changed.map(k=>T16(...({
    weapon:['Silah','Weapon'],helm:['Başlık','Head'],armor:['Zırh','Armor'],gloves:['Eldiven','Gloves'],
    boots:['Çizme','Boots'],belt:['Kemer','Belt'],amulet:['Kolye','Amulet'],ring1:['Yüzük 1','Ring 1'],ring2:['Yüzük 2','Ring 2']
   }[k]))).join(', ');
   h+='<p>'+ (gear?esc(gear)+' · ':'')+T16('Beceri','Skills')+' '+q.slots.filter(Boolean).length+' · '+T16('Pasif','Passives')+' '+Math.max(0,q.tree.length-1)+'</p>'+
    '<button type="button" class="btn sm pri" data-apply47="'+i+'">'+T16('Profili uygula','Apply profile')+'</button>'+
    ' <button type="button" class="btn sm" data-cancel47>'+T16('Vazgeç','Cancel')+'</button>';
  }
 }
 return h+'</div></div>';
}
function ashClick47(e,u){
 const b=e.target.closest?.('[data-review47],[data-apply47],[data-cancel47]');
 if(!b||!e.isTrusted||!u.classList.contains('on')||DIN457.tab!=='eq')return;
 if(!ashAtStone47()){ashReview47=null;DIN457.render(true);return;}
 if(b.hasAttribute('data-cancel47')){ashReview47=null;DIN457.render(true);return;}
 const i=Number(b.dataset.review47??b.dataset.apply47);
 if(i!==0&&i!==1)return;
 const profile=P.arm?.[i],plan=ashPlan47(P,profile);
 if(b.hasAttribute('data-review47')){
  ashReview47=plan.k==='ready'?{p:P,z:Z,s:DIN457.station,slot:SLOT,i,profile,plan}:null;
 }else{
  const q=ashReview47;ashReview47=null;
  if(q?.i===i&&ashSame47(q,plan)&&ashCommit47(plan))msg(T16('Profil uygulandı','Profile applied'));
  else msg(T16('Profil değişmedi. Yeniden incele.','Profile unchanged. Review again.'));
 }
 DIN457.render(true);
}
`+b).replace(a,a+'const pre47=ashLoadCard47();')
.replace(empty,empty.replace('return`','return pre47+`')).replace(d,d.replace('return ks','return pre47+ks'))
.replace(c,"  u.querySelector('.restBody457').addEventListener('click',e=>ashClick47(e,u));\n"+c)
.replace("else if(this.ui)this.ui.classList.remove('on');","else if(this.ui){ashReview47=null;this.ui.classList.remove('on');}");
}
