export function ashForgePlan032(key,base,slots){
 if(key==='charm')return {key,slot:'charm',rar:0,cost:{gold:400,demir:12,ruh:3}};
 const m=/^([23]):([a-z0-9]+)$/.exec(key||'');
 if(!m||!slots.includes(m[2])||![base.gold,base.demir,base.ruh,base.kor].every(n=>Number.isSafeInteger(n)&&n>=0))return null;
 const rar=+m[1],slot=m[2];
 return {key,slot,rar,cost:rar===3?{gold:base.gold*2,ruh:base.ruh*2,kor:base.kor}:{gold:base.gold,demir:base.demir,ruh:base.ruh}};
}
export function ashForgeFunded032(p,plan){
 return Object.entries(plan.cost).every(([key,need])=>{
  const have=key==='gold'?p.gold:p.mats?.[key]??0;
  return Number.isSafeInteger(have)&&Number.isSafeInteger(need)&&need>=0&&have>=need;
 });
}
export function ashForgeCommit032(p,plan,available,fresh,make){
 if(!fresh()||!available()||!ashForgeFunded032(p,plan))return null;
 let it;try{it=make(plan);}catch(_){return null;}
 if(!it||(plan.slot==='charm'?it.kind!=='charm':it.kind!=='gear'||it.slot!==plan.slot||it.rar!==plan.rar))return null;
 if(!fresh()||!available()||!ashForgeFunded032(p,plan))return null;
 const gold=p.gold,mats=p.mats,inv=p.inv;
 const nextMats={...mats};for(const [k,n] of Object.entries(plan.cost))if(k!=='gold')nextMats[k]=(nextMats[k]??0)-n;
 try{p.inv=inv.concat(it);p.mats=nextMats;p.gold=gold-plan.cost.gold;}
 catch(_){p.inv=inv;p.mats=mats;p.gold=gold;return null;}
 return it;
}
export function patchForgeQuote032(s){
 const begin=" B.querySelectorAll('[data-craft]').forEach(b=>b.onclick=()=>{const v=b.dataset.craft;";
 const i=s.indexOf(begin),end=s.indexOf(" B.querySelectorAll('[data-flask]')",i);
 if(i<0||end<0||s.indexOf(begin,i+1)>=0)throw Error('P032 forge binder anchor');
 s=s.slice(0,i)+" B.querySelectorAll('[data-craft]').forEach(b=>ashBindForge032(b));\n"+s.slice(end);
 const endMain=s.lastIndexOf('})();\n</script>');if(endMain<0)throw Error('P032 game closure missing');
 const functions=[ashForgePlan032,ashForgeFunded032,ashForgeCommit032].map(fn=>fn.toString()).join('\n');
 return s.slice(0,endMain)+functions+`
const ashForgeQuoteByPlayer032=new WeakMap();
{
 const close032=closePanel;
 closePanel=function(){
  if(P)ashForgeQuoteByPlayer032.delete(P);
  return close032.apply(this,arguments);
 };
}
function ashBindForge032(b){
 const owner=P,slot=SLOT,zone=Z,npck=NPCK,body=b.closest('#pBody'),original=b.textContent;
 let spent=false;
 const fresh=()=>owner===P&&slot===SLOT&&Z===zone&&MODE==='play'&&!P.dead&&PANEL==='npc'&&NPCK===npck&&b.isConnected&&body?.contains(b);
 const get=()=>ashForgePlan032(b.dataset.craft,craftCost(),GSLOTS);
 const stamp=p=>p&&p.key+'|'+owner.lvl+'|'+JSON.stringify(p.cost);
 const enough=()=>invCnt()<INV_MAX;
 function show(plan){
  const price=Object.entries(plan.cost).map(([k,n])=>n+' '+(k==='gold'?T16('altın','gold'):MATS[k].n)).join(' · ');
  b.style.whiteSpace='normal';b.textContent=T16('Onayla','Confirm')+' · '+price;
 }
 const valid=q=>q&&q.slot===slot&&q.zone===zone&&q.npck===npck&&performance.now()-q.at<=12000;
 function ask(plan){ashForgeQuoteByPlayer032.set(owner,{stamp:stamp(plan),at:performance.now(),slot,zone,npck});show(plan);}
 const remembered=ashForgeQuoteByPlayer032.get(owner),currentPlan=get();
 if(currentPlan&&valid(remembered)&&remembered.stamp===stamp(currentPlan))show(currentPlan);
 b.onclick=()=>{
  if(spent||!fresh())return;
  const plan=get();if(!plan)return;
  if(!enough()){msg(T16('Çanta dolu.','Inventory is full.'));return;}
  if(!ashForgeFunded032(owner,plan)){
   ashForgeQuoteByPlayer032.delete(owner);b.textContent=original;sfx('ui_err');msg(T16('Altın veya malzeme yetersiz. Eşya ve ücret değişmedi.','Not enough gold or materials. Nothing was changed.'));return;
  }
  const quote=ashForgeQuoteByPlayer032.get(owner);if(!valid(quote)||quote.stamp!==stamp(plan)){ask(plan);return;}
  if(performance.now()-quote.at<250)return;
  const same=()=>fresh()&&ashForgeQuoteByPlayer032.get(owner)===quote&&quote.stamp===stamp(get());
  const it=ashForgeCommit032(owner,plan,enough,same,c=>{
   if(c.slot==='charm')return makeCharm(owner.lvl);
   const w=makeGear(owner.lvl,c.rar,c.slot);if(w)w.unid=false;return w;
  });
  if(!it){
   if(fresh())ask(get()||plan);
   msg(T16('Üretim tamamlanmadı; ücret alınmadı.','Crafting did not complete; no payment was taken.'));return;
  }
  spent=true;ashForgeQuoteByPlayer032.delete(owner);SEL={src:'inv',it};if(protected145())advanceCloud145();
  try{window.__saveNow?.();}catch(_){}save();sfx('craft');shake(.1);
  msg(T16('Üretildi: ','Crafted: ')+esc(it.name));renderPanel();
 };
}
`+s.slice(endMain);
}
