/* 977 · Existing inventory transaction guards.
   No prices, affixes, drop odds, or combat calculations are changed.
   The actual inventory instance, not a stale DOM index, authorizes a transaction. */
const ISLEM977=(()=>{
 const own=(p,it)=>!!(p&&it&&(p.inv?.includes(it)||EQS.some(sl=>p.eq?.[sl]===it)||p.charms?.includes(it)||p.stash?.includes(it)));
 const inSlot=(p,s)=>!!(p&&s?.it&&(
  s.src==='inv'&&p.inv?.includes(s.it)||
  s.src==='eq'&&EQS.includes(s.slot)&&p.eq?.[s.slot]===s.it||
  s.src==='ch'&&Number.isInteger(s.idx)&&p.charms?.[s.idx]===s.it||
  s.src==='stash'&&p.stash?.includes(s.it)));
 const reject=()=>msg(T16('Eşya değişti. Yeniden seç.','The item changed. Select it again.'));
 function validAction(p,s,a){
  if(typeof a!=='string'||!inSlot(p,s))return false;
  const it=s.it;
  if(a.startsWith('eq:')){
   const sl=a.slice(3);return s.src==='inv'&&it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===p.cls)&&EQS.includes(sl)&&
    it.slot===(sl==='ring1'||sl==='ring2'?'ring':sl);
  }
  if(a==='uneq')return s.src==='eq';
  if(a==='charm')return s.src==='inv'&&it.kind==='charm';
  if(a==='unch')return s.src==='ch'&&s.it.kind==='charm';
  if(a==='sell')return s.src==='inv'&&Number.isFinite(p.gold)&&Number.isFinite(itemValue(it))&&Number.isFinite(p.gold+itemValue(it));
  if(a==='stash')return s.src==='inv'&&Z?.kind==='town'&&PANEL==='npc'&&p.stash.length<STASH_MAX;
  if(a==='unstash')return s.src==='stash';
  return false;
 }
 const nativeAction=itemAction;
 itemAction=function(a){
  const p=P,s=SEL;
  if(!validAction(p,s,a)){if(s&&!inSlot(p,s)){SEL=null;reject();}return;}
  return nativeAction.apply(this,arguments);
 };
 /* Currency calls originate from an inventory/equipment tip or the device's carried waystone. */
 const nativeCurrency=applyCurrency;
 applyCurrency=function(k,it){
  if(!P||!own(P,it)||!Object.prototype.hasOwnProperty.call(CRAFT,k)||!Number.isFinite(P.cur?.[k])||P.cur[k]<1)return false;
  const result=nativeCurrency.apply(this,arguments);
  if(result)UPC.sig='';
  return result;
 };
 const nativeQuick=quickAct;
 quickAct=function(it){if(!P||!it||!P.inv.includes(it))return;return nativeQuick.apply(this,arguments);};
 /* Bulk buttons are explicit, but must never silently destroy protected items.
    Direct single-item sale retains the native rules and confirmation. */
 function bulkSale(p,rarity,sound){
  if(!p||p!==P||![0,1,2].includes(rarity)||!Number.isFinite(p.gold))return 0;
  let gold=0,kept=0;
  p.inv=p.inv.filter(it=>{
   if(it?.kind!=='gear'||it.rar!==rarity||it.unid)return true;
   if(it.lock||it.bound||it.quest){kept++;return true;}
   const value=itemValue(it);if(!Number.isFinite(value)||value<0||!Number.isFinite(p.gold+gold+value))return true;
   gold+=value;return false;
  });
  p.gold+=gold;if(gold&&sound)sfx('gold');
  if(gold||kept)msg((gold?'+'+saleValue09c(gold)+(kept?' · ':''):'')+(kept?T16(kept+' korumalı eşya saklandı',kept+' protected '+(kept===1?'item kept':'items kept')):''));
  SEL=null;renderPanel();return gold;
 }
 /* Native buttons are evaluated against array positions. While the bag is open,
    automatic pickup/sort can alter these positions without recreating old nodes.
    Capture the identity at binding time and reject a stale click before the
    legacy target-level shift-sale listener. No per-frame DOM work. */
 const cells=new WeakMap(),bulkButtons=new WeakMap();
 const cellSelector='[data-i],[data-eq],[data-ch],[data-st]';
 const bulkSelector='[data-bulk="0"],[data-bulk="1"],[data-sellr="2"]';
 function validCellKind(b){const d=b.dataset;return /^\d+$/.test(d.i??'')||EQS.includes(d.eq)||/^\d+$/.test(d.ch??'')||/^\d+$/.test(d.st??'');}
 function currentCell(p,b){
  const d=b.dataset;if(d.i!=null)return p.inv?.[+d.i];
  if(d.eq!=null)return p.eq?.[d.eq];
  if(d.ch!=null)return p.charms?.[+d.ch];
  if(/^\d+$/.test(d.st??''))return p.stash?.[+d.st];
 }
 function validateCell(p,b){const record=cells.get(b);return !!(record&&record.owner===p&&record.item===currentCell(p,b));}
 function captureCell(e){
  const B=$('#pBody');if(!B)return;
  if(e.type==='click'){
   // The older 212 handler runs at #pBody capture before a later body
   // listener. Claim only the actual rarity-sale controls at document capture.
   const sale=e.target?.closest?.(bulkSelector);
   if(sale&&B.contains(sale)&&bulkButtons.has(sale)){
    e.preventDefault();e.stopImmediatePropagation();const r=bulkButtons.get(sale);
    if(!sale.disabled&&!sale.inert&&sale.isConnected&&P===r.owner&&PANEL===r.panel)bulkSale(P,r.rarity,r.sound);return;
   }
  }
  const b=e.target?.closest?.(cellSelector);if(!b||!B.contains(b)||!cells.has(b)||b.inert)return;
  if(!P||!validateCell(P,b)){e.preventDefault();e.stopImmediatePropagation();reject();if(PANEL)renderPanel();return;}
  if(e.type==='click'&&e.shiftKey&&b.dataset.i!=null){
   e.preventDefault();e.stopImmediatePropagation();const it=currentCell(P,b);
   if(it){SEL={src:'inv',it};itemAction('sell');}
  }
 }
 document.addEventListener('click',captureCell,true);document.addEventListener('contextmenu',captureCell,true);
 const nativeBind=bindPanel;
 bindPanel=function(){
  const result=nativeBind.apply(this,arguments),B=$('#pBody'),p=P;
  if(!B||!p)return result;
  for(const b of B.querySelectorAll(cellSelector))if(validCellKind(b))cells.set(b,{owner:p,item:currentCell(p,b)});
  for(const b of B.querySelectorAll(bulkSelector)){
   const rarity=Number(b.dataset.bulk??b.dataset.sellr),panel=PANEL,sound=b.dataset.bulk!=null;
   bulkButtons.set(b,{owner:p,rarity,panel,sound});
   b.onclick=()=>{if(P===p&&PANEL===panel&&b.isConnected&&!b.disabled&&!b.inert)bulkSale(p,rarity,sound);};
  }
  return result;
 };
 /* The old five-second undo captured only the BEFORE references, permitting
    a character switch, later loot, or an identify to be overwritten. Records
    are scoped to the original player and require the exact AFTER inventory. */
 const undoRecords=new WeakMap();
 const refs=(a,b)=>a?.length===b?.length&&a.every((v,i)=>v===b[i]);
 const mapRefs=(a,b)=>Object.keys(a||{}).length===Object.keys(b||{}).length&&Object.keys(a||{}).every(k=>Object.prototype.hasOwnProperty.call(b||{},k)&&a[k]===b[k]);
 function inventoryState(p){
  if(!p)return null;
  try{
   const inv=p.inv.slice(),eq={...p.eq},ch=(p.charms||[]).slice(),charmCh=(p.charmCh||[]).slice();
   const items=[...new Set([...inv,...Object.values(eq),...ch].filter(Boolean))].map(it=>[it,JSON.stringify(it)]);
   return {p,zone:Z,inv,eq,ch,charmCh,gold:p.gold,cur:JSON.stringify(p.cur),mats:JSON.stringify(p.mats),items};
  }catch(_){return null;}
 }
 function identical(s,p){
  if(!s||p!==s.p||Z!==s.zone||s.gold!==p.gold||!refs(s.inv,p.inv)||!mapRefs(s.eq,p.eq)||!refs(s.ch,p.charms||[])||!refs(s.charmCh,p.charmCh||[]))return false;
  try{return s.cur===JSON.stringify(p.cur)&&s.mats===JSON.stringify(p.mats)&&s.items.every(([it,raw])=>JSON.stringify(it)===raw);}
  catch(_){return false;}
 }
 function restoreItems(s){
  // Preparse before changing anything, then preserve native object identities.
  const changed=s.items.filter(([it,raw])=>JSON.stringify(it)!==raw).map(([it,raw])=>[it,JSON.parse(raw)]);
  for(const [it,old] of changed){
   for(const k of Object.keys(it))if(!Object.prototype.hasOwnProperty.call(old,k))delete it[k];
   for(const k of Object.keys(old))if(JSON.stringify(it[k])!==JSON.stringify(old[k]))it[k]=old[k];
  }
 }
 const nativeSnap=snap14,nativeUndoBar=undoBar14,nativeUndo=undo14;
 snap14=function(){
  const s=nativeSnap.apply(this,arguments),pre=inventoryState(P);
  if(s&&pre)undoRecords.set(s,{pre,post:null});
  return s;
 };
 undoBar14=function(){
  const s=INV14.snap,r=s&&undoRecords.get(s);
  if(!r||r.pre.p!==P||r.pre.zone!==Z||identical(r.pre,P)){INV14.snap=null;return;}
  r.post=inventoryState(P);if(!r.post){INV14.snap=null;return;}
  return nativeUndoBar.apply(this,arguments);
 };
 undo14=function(s){
  const r=s&&undoRecords.get(s);
  if(s)undoRecords.delete(s);
  if(!r||!identical(r.post,P)){
   msg(T16('Arada eşyan veya karakterin değişti; önceki işlem geri alınmadı.','Your inventory or character changed; the earlier action was not undone.'));
   return;
  }
  restoreItems(r.pre);UPC.sig='';
  const result=nativeUndo.apply(this,arguments);
  try{save();}catch(_){}
  return result;
 };
 return {inSlot,validAction,bulkSale,validateCell};
})();
