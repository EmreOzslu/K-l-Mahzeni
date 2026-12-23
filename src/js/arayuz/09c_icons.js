/* ================= item icons (vector, rarity-tinted) ================= */
const IICON={
 sword:'<path d="M19 3l2 0 0 2-9.5 9.5-2-2z" fill="currentColor"/><path d="M6 13l5 5-1.5 1.5-1.6-1.6-2.4 2.4-1.8-1.8 2.4-2.4-1.6-1.6z" fill="currentColor" opacity=".75"/><path d="M19 3l2 0 0 2-9.5 9.5" stroke="#fff" stroke-opacity=".5" stroke-width=".7" fill="none"/>',
 great:'<path d="M20 2h2v2L10.5 15.5l-2-2z" fill="currentColor"/><path d="M5 12l7 7-1.5 1.5-2-2-3 3-2-2 3-3-2-2z" fill="currentColor" opacity=".75"/><path d="M20 2h2v2L10.5 15.5" stroke="#fff" stroke-opacity=".45" stroke-width=".8" fill="none"/>',
 axe:'<path d="M5 21 15 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M13 3c4 0 7 3 8 7-3 0-5-1-7-3l-2 2-2-2 2-2c-1-1-1-1.5 1-2z" fill="currentColor"/>',
 mace:'<path d="M5 21 13 11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity=".7"/><circle cx="15.5" cy="8.5" r="4.5" fill="currentColor"/><path d="M15.5 2v3M22 8.5h-3M15.5 15v-2M9 8.5h3M20 4l-2 2M11 13l2-2" stroke="currentColor" stroke-width="1.8"/>',
 hammer:'<path d="M5 21 13 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity=".7"/><path d="M11 6l6-3 4 4-3 6z" fill="currentColor"/>',
 dagger:'<path d="M18 3c1 2 0 4-2 6l-4 4-2-2 4-4c2-2 3-3 4-4z" fill="currentColor"/><path d="M8 11l5 5M9 15l-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".75"/>',
 bow:'<path d="M6 3c8 2 12 8 12 18" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M6 3 18 21" stroke="currentColor" stroke-width=".9" opacity=".7"/><path d="M4 13h11m0 0-3-2m3 2-3 2" stroke="currentColor" stroke-width="1.6" fill="none"/>',
 xbow:'<path d="M3 9c5-4 13-4 18 0" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M12 6v15M9 18h6" stroke="currentColor" stroke-width="2.4"/><path d="M3 9l9 3 9-3" stroke="currentColor" stroke-width=".9" fill="none" opacity=".7"/>',
 staff:'<path d="M5 21 16 10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity=".75"/><circle cx="17.5" cy="6.5" r="3.6" fill="currentColor"/><circle cx="17.5" cy="6.5" r="1.6" fill="#fff" opacity=".6"/>',
 wand:'<path d="M5 20 15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M17 3l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="currentColor"/>',
 orb:'<circle cx="12" cy="11" r="7" fill="currentColor" opacity=".85"/><circle cx="9.5" cy="8.5" r="2.2" fill="#fff" opacity=".55"/><path d="M7 20h10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 scythe:'<path d="M7 21 15 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".75"/><path d="M14 4c4-1 7 1 8 5-3-2-5-2-7-1z" fill="currentColor"/>',
 helm:'<path d="M12 3c-5 0-8 4-8 9v6l3 2v-6h10v6l3-2v-6c0-5-3-9-8-9z" fill="currentColor"/><path d="M11 9h2v9h-2z" fill="#000" opacity=".55"/>',
 armor:'<path d="M8 3h8l4 3-2 5v10H6V11L4 6z" fill="currentColor"/><path d="M12 5v15M8 11h8" stroke="#000" stroke-opacity=".45" stroke-width="1.2"/>',
 gloves:'<path d="M7 21v-5L5 9c0-1 2-1 2 0l1 3V5c0-1 2-1 2 0v6-7c0-1 2-1 2 0v7-6c0-1 2-1 2 0v7l1-2c1-1 2 0 2 1l-2 6v6z" fill="currentColor"/>',
 boots:'<path d="M7 3h7v10l6 3v5H5v-6l2-2z" fill="currentColor"/><path d="M7 8h7" stroke="#000" stroke-opacity=".4" stroke-width="1.2"/>',
 belt:'<rect x="2" y="9" width="20" height="6" rx="1" fill="currentColor"/><rect x="9" y="7.5" width="6" height="9" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="10.5" y="10.5" width="3" height="3" fill="#000" opacity=".5"/>',
 amulet:'<path d="M5 3c0 6 3 9 7 10 4-1 7-4 7-10" stroke="currentColor" stroke-width="1.4" fill="none" opacity=".8"/><path d="M12 12l4 5-4 5-4-5z" fill="currentColor"/>',
 ring:'<circle cx="12" cy="14" r="6" stroke="currentColor" stroke-width="2.6" fill="none"/><path d="M12 3l3 4-3 3-3-3z" fill="currentColor"/>',
 charm:'<path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z" fill="currentColor"/>',
 support:'<path d="M12 2l7 6-7 14L5 8z" fill="currentColor"/><path d="M5 8h14M12 2v20" stroke="#fff" stroke-opacity=".4" stroke-width=".8"/>',
 waystone:'<path d="M8 3h8l3 7-3 11H8L5 10z" fill="currentColor"/><path d="M12 7v10M9 12h6" stroke="#000" stroke-opacity=".5" stroke-width="1.4"/>'
};
const RARC=['#c8c8c8','#8f8fff','#ffe56a','#ff8a24','#d4a35a','#3dffd0'];
function itemIconKey(it){if(!it)return'';if(it.kind==='gear')return it.slot==='weapon'?(it.m||'sword'):it.slot==='ring1'||it.slot==='ring2'?'ring':it.slot;return it.kind;}
function itemCol(it){return it.kind==='support'?'#5fe0c8':it.kind==='charm'?'#9fe8ff':it.kind==='waystone'?'#b0c8d8':RARC[it.rar||0];}
function iconSVG(it){return esyaIkon744(it);}/* tek karar yeri: x/744_gorsel_ikon.js */
const SLOTICON={weapon:'sword',helm:'helm',amulet:'amulet',gloves:'gloves',armor:'armor',ring1:'ring',ring2:'ring',boots:'boots',belt:'belt'};
/* quick "is this an upgrade?" check, cached per item id for the current equipment */
const UPC={owners:new WeakMap(),nextOwner:0,owner:0,sig:'',m:{}};
function upScore(s){return s.maxHp*.6+s.maxEs*.6+s.maxMp*.15+s.armor*.15+s.eva*.15+s.atk*2+s.spell*2+(s.fire+s.cold+s.light)*.8+s.move*20;}
function isUpgrade(it){if(it.kind!=='gear'||it.unid||(it.cls&&it.cls!==P.cls))return 0;let owner=UPC.owners.get(P);if(!owner){owner=++UPC.nextOwner;UPC.owners.set(P,owner);}const sig=DOLL.map(s=>P.eq[s]?P.eq[s].id:'-').join(',')+P.lvl;if(UPC.owner!==owner||UPC.sig!==sig){UPC.owner=owner;UPC.sig=sig;UPC.m={};}
 if(UPC.m[it.id]!==undefined)return UPC.m[it.id];const sl=it.slot==='ring'?(P.eq.ring1?(P.eq.ring2?'ring1':'ring2'):'ring1'):it.slot;const a=statSnap(),b=previewStats09(it,sl,statSnap);
 const d=upScore(b)-upScore(a);return UPC.m[it.id]=d>2?1:d<-2?-1:0;}

/* ---- convenience: smart equip / junk sell (pad + touch friendly) ---- */
function smartEquip(){let n=0;for(let pass=0;pass<2;pass++){const ups=P.inv.filter(it=>it.kind==='gear'&&isUpgrade(it)>0);if(!ups.length)break;
  const best={};for(const it of ups){const sl=it.slot==='ring'?(P.eq.ring1?(P.eq.ring2?'ring1':'ring2'):'ring1'):it.slot;const a=statSnap(),b=previewStats09(it,sl,statSnap);const d=upScore(b)-upScore(a);if(!best[sl]||d>best[sl].d)best[sl]={it,d};}
  for(const sl in best){const it=best[sl].it;const old=P.eq[sl];P.eq[sl]=it;P.inv.splice(P.inv.indexOf(it),1);if(old)P.inv.push(old);n++;}UPC.sig='';}
 calcStats();if(n){sfx('smart');msg(`<b style="color:#5fef6a">▲ ${n} eşya kuşanıldı</b>`);rumble(.4,.3,120);}else msg('Daha iyi eşya yok');SEL=null;if(PANEL)renderPanel();}
/* Exact sale gain: the economy layer shortens the HUD, not receipts. */
function saleValue09c(v){if(!Number.isFinite(v))return '—';const k=typeof ECO11!=='undefined'?ECO11.k:100,n=Math.abs(v);let a=Math.floor(n/k),g=Math.round((n-a*k)*100)/100;if(g>=k){a++;g=0;}return (v<0?'-':'')+(a?a+' '+T16('A','G'):'')+(g||!a?(a?' ':'')+String(g).replace('.',T16(',','.'))+' '+T16('G','S'):'');}
function sellJunk(){let g=0,n=0;P.inv=P.inv.filter(it=>{if(it.kind==='gear'&&!it.unid&&it.rar<3&&!it.bound&&!it.lock&&isUpgrade(it)<=0){g+=itemValue(it);n++;return false;}return true;});P.gold+=g;
 if(n){sfx('gold');msg(`${n} gereksiz eşya satıldı · +${saleValue09c(g)}`);}else msg('Satılacak gereksiz eşya yok');SEL=null;if(PANEL)renderPanel();}

function quickAct(it){if(it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===P.cls)){const sl=it.slot==='ring'?(P.eq.ring1?(P.eq.ring2?'ring1':'ring2'):'ring1'):it.slot;const idx=P.inv.indexOf(it);if(idx<0||!EQS.includes(sl))return;const old=P.eq[sl];P.eq[sl]=it;P.inv.splice(idx,1);if(old)P.inv.push(old);sfx(/weapon/.test(sl)?'eq_w':'eq_a');UPC.sig='';calcStats();msg(`<span class="${rarCls(it)}">${esc(it.name)}</span> kuşanıldı`);}
 else if(it.kind==='charm'){const idx=P.inv.indexOf(it);if(idx<0)return;let i=P.charms.findIndex((c,k)=>!c&&k<ST.charm);if(i<0)i=0;if(ST.charm<1){msg('Tılsım yuvası yok');return;}const o=P.charms[i];P.charms[i]=it;P.charmCh[i]=1;P.inv.splice(idx,1);if(o)P.inv.push(o);sfx('eq_a');}
 else if(it.unid&&P.inv.includes(it)&&Number.isFinite(P.cur.wis)&&P.cur.wis>=1){P.cur.wis--;it.unid=false;UPC.sig='';sfx('craft');}
 SEL=null;if(PANEL)renderPanel();}
let UPT=null;function upToast(it){const el=$('#upq');if(!el)return;el.innerHTML=`<i style="--rc:${itemCol(it)}">${iconSVG(it)}</i><span><b>▲ Daha iyi eşya</b><small>${esc(it.name)}</small></span><u>${PAD.glyph?'☰ □':MOBILE?'Dokun':'G'}</u>`;el.classList.add('on');clearTimeout(UPT);UPT=setTimeout(()=>el.classList.remove('on'),7000);sfx('drop2');}
function pickAll(){if(!Z)return;let n=0;for(const o of Z.ground.slice()){if(dist(o.x,o.z,P.x,P.z)<7){pickup(o,true);n++;}}if(n)sfx('coins');else msg('Yakında eşya yok');}
