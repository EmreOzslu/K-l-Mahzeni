/* ================= İKONLAR: her beceriye benzersiz amblem · emoji yerine özel çizim glifler ================= */
/* --- 1) beceriler: aynı temel ikonu paylaşanlara ayırt edici motif + öğe mührü --- */
(function(){
 const EL={phys:'<path d="M3.2 20.8l3.6-3.6M4.4 17.4l2.2 2.2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>',
  fire:'<path d="M4.6 21.2c-1.6-.6-2-2.4-1-3.6.2.8.7 1 1 1 .1-1.1.5-2 1.4-2.7-.1 1.2.6 1.7 1 2.4.6 1.2-.5 2.7-2.4 2.9z" fill="currentColor"/>',
  cold:'<path d="M5 15.6v5.6M2.6 16.8l4.8 3.2M2.6 20l4.8-3.2" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>',
  light:'<path d="M5.6 15.4l-2.2 3h1.8l-1 3 3-3.6H5.4l1.2-2.4z" fill="currentColor"/>',
  chaos:'<circle cx="5" cy="18.4" r="2.2" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="5" cy="18.4" r=".8" fill="currentColor"/>'};
 const MOT=[null,
  '<path d="M2 2h4M2 2v4M22 2h-4M22 2v4M2 22h4M2 22v-4M22 22h-4M22 22v-4" stroke="currentColor" stroke-width="1" opacity=".6"/>',
  '<circle cx="12" cy="12" r="10.6" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 2" opacity=".55"/>',
  '<path d="M17.5 2.6l1.1 2.2 2.4.3-1.8 1.6.5 2.4-2.2-1.2-2.1 1.2.4-2.4-1.7-1.6 2.4-.3z" fill="currentColor" opacity=".8"/>',
  '<path d="M12 .8l2 2.2h-4zM12 23.2l2-2.2h-4zM.8 12l2.2 2v-4zM23.2 12l-2.2 2v-4z" fill="currentColor" opacity=".7"/>',
  '<path d="M18 18l3.4 3.4M20 17l2 2M17 20l2 2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity=".75"/>',
  '<path d="M7 3.4l1.6 2 2-2.4 1.4 2.6 1.4-2.6 2 2.4 1.6-2" stroke="currentColor" stroke-width="1" fill="none" opacity=".7"/>',
  '<circle cx="20" cy="4" r="1.1" fill="currentColor"/><circle cx="17" cy="3" r=".7" fill="currentColor" opacity=".7"/><circle cx="21" cy="7" r=".7" fill="currentColor" opacity=".7"/>',
  '<path d="M12 2.4 21.6 12 12 21.6 2.4 12z" fill="none" stroke="currentColor" stroke-width=".8" opacity=".5"/>'];
 const TF=['','translate(24 0) scale(-1 1)','rotate(-18 12 12)','translate(1.2 1.2) scale(.9)','rotate(14 12 12) translate(24 0) scale(-1 1)','translate(.6 .6) scale(.95)','rotate(-30 12 12)','translate(24 0) scale(-1 1) rotate(10 12 12)','translate(1.8 1.8) scale(.85)'];
 const grp={};for(const k in SKILLS){const s=SKILLS[k];if(!s||!s.ic||!ICON[s.ic])continue;(grp[s.ic]=grp[s.ic]||[]).push(k);}
 for(const ic in grp){const L=grp[ic];if(L.length<2)continue;L.forEach((k,j)=>{const s=SKILLS[k];const base=ICON[ic];const m=MOT[j%MOT.length]||'';const t=TF[j%TF.length];
  ICON['sk_'+k]=`<g transform="${t}">${base}</g>${m}${j>0?(EL[s.el]||''):''}`;s.ic0=ic;s.ic='sk_'+k;});}
})();
/* --- 2) emoji yerine özel glifler (oyunun çizgi-ateş dilinde) --- */
const KG={
 fire:'<path d="M12 22c-4 0-6-3-5-6.5.6 1.6 1.7 2 2.4 2-.3-3 1.2-5.4 3.6-7.5-.2 3 1.6 4.2 2.6 5.8 1.6 2.8-.4 6.2-3.6 6.2z" fill="currentColor"/>',
 skull:'<path d="M12 3c-4.4 0-7 3-7 7 0 2 1 3.4 2 4.2V18h2v-2h1.5v2h3v-2H15v2h2v-3.8c1-.8 2-2.2 2-4.2 0-4-2.6-7-7-7z" fill="currentColor"/><circle cx="9.3" cy="10.6" r="1.6" fill="#120c08"/><circle cx="14.7" cy="10.6" r="1.6" fill="#120c08"/>',
 crown:'<path d="M3 18l1.5-10 4.5 4 3-6 3 6 4.5-4L21 18z" fill="currentColor"/><path d="M3 20h18" stroke="currentColor" stroke-width="1.6"/>',
 key:'<circle cx="7.5" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 12h10M17 12v3M20 12v2.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="1.5" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2" fill="none"/>',
 unlock:'<rect x="5" y="10" width="14" height="11" rx="1.5" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 7.6-1.6" stroke="currentColor" stroke-width="2" fill="none"/>',
 scroll:'<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 8h7M9 11h7M9 14h5" stroke="currentColor" stroke-width="1.4"/>',
 book:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 6v14" stroke="currentColor" stroke-width="1.4"/>',
 pad:'<path d="M6 8h12a4 4 0 0 1 4 4l-1 4a2.5 2.5 0 0 1-4.4 1L15 15H9l-1.6 2a2.5 2.5 0 0 1-4.4-1L2 12a4 4 0 0 1 4-4z" fill="currentColor"/><path d="M7 11v3M5.5 12.5h3" stroke="#120c08" stroke-width="1.3"/><circle cx="16" cy="11.4" r="1" fill="#120c08"/><circle cx="18" cy="13.2" r="1" fill="#120c08"/>',
 gear:'<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 bolt:'<path d="M13 2 5 13h5l-2 9 9-12h-5z" fill="currentColor"/>',
 heart:'<path d="M12 20s-8-5-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z" fill="currentColor"/>',
 coin:'<ellipse cx="12" cy="7" rx="7" ry="3" fill="currentColor"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" fill="none" stroke="currentColor" stroke-width="1.6"/>',
 map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 4v14M15 6v14" stroke="currentColor" stroke-width="1.2"/>',
 horse:'<path d="M6 20l1-6-3-1 4-6 2-3 2 2 5 1 3 4-2 1-3-2-1 3 1 7h-2l-1-5-3 1-1 4z" fill="currentColor"/>',
 chest:'<path d="M3 10a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v9H3z" fill="currentColor"/><path d="M3 11h18" stroke="#120c08" stroke-width="1.4"/><rect x="10.5" y="10" width="3" height="4" fill="#120c08"/>',
 boat:'<path d="M3 15h18l-3 5H6z" fill="currentColor"/><path d="M12 3v11M12 4l6 9h-6" fill="currentColor" stroke="currentColor" stroke-width="1"/>',
 mug:'<path d="M5 7h10v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="currentColor"/><path d="M15 9h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2" stroke="currentColor" stroke-width="1.8" fill="none"/>',
 tree:'<path d="M12 2l6 8h-3l4 6H5l4-6H6z" fill="currentColor"/><path d="M12 16v6" stroke="currentColor" stroke-width="2"/>',
 leaf:'<path d="M5 19C5 9 12 4 20 4c0 9-6 15-15 15z" fill="currentColor"/><path d="M5 19 14 10" stroke="#120c08" stroke-width="1.2"/>',
 wave:'<path d="M2 9c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-2 5 0M2 15c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-2 5 0" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
 moon:'<path d="M15 3a9 9 0 1 0 6 13A7 7 0 0 1 15 3z" fill="currentColor"/>',
 star:'<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z" fill="currentColor"/>',
 ghost:'<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.3-2-2.3 2-2.4-2-2.3 2-2.4-2z" fill="currentColor"/><circle cx="9.5" cy="11" r="1.3" fill="#120c08"/><circle cx="14.5" cy="11" r="1.3" fill="#120c08"/>',
 clock:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 save:'<path d="M4 4h13l3 3v13H4z" fill="currentColor"/><rect x="7" y="4" width="8" height="5" fill="#120c08"/><rect x="7" y="13" width="10" height="6" fill="#120c08" opacity=".6"/>',
 target:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
 warn:'<path d="M12 3 22 20H2z" fill="currentColor"/><path d="M12 9v5" stroke="#120c08" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.2" fill="#120c08"/>',
 swords:'<path d="M4 3l9 9M20 3l-9 9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6 15l-3 3 3 3 3-3M18 15l3 3-3 3-3-3" stroke="currentColor" stroke-width="1.8" fill="none"/>',
 hammer:'<path d="M5 21 13 13" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M11 6l6-3 4 4-3 6z" fill="currentColor"/>',
 castle:'<path d="M3 21V9h3V6h2v3h2V6h4v3h2V6h2v3h3v12h-6v-5a2 2 0 0 0-4 0v5z" fill="currentColor"/>',
 bag:'<path d="M7 8a5 5 0 0 1 10 0" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M4 8h16l-1.5 13h-13z" fill="currentColor"/>',
 bell:'<path d="M12 3a6 6 0 0 0-6 6v5l-2 3h16l-2-3V9a6 6 0 0 0-6-6z" fill="currentColor"/><circle cx="12" cy="20" r="2" fill="currentColor"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="3" fill="currentColor"/><circle cx="8.5" cy="8.5" r="1.4" fill="#120c08"/><circle cx="12" cy="12" r="1.4" fill="#120c08"/><circle cx="15.5" cy="15.5" r="1.4" fill="#120c08"/>',
 dragon:'<path d="M3 17c4-1 6-4 7-8l3 3 3-6 2 4 3-1-3 6c-2 4-7 6-15 5z" fill="currentColor"/>',
 box:'<path d="M12 2 21 7v10l-9 5-9-5V7z" fill="currentColor"/><path d="M3 7l9 5 9-5M12 12v10" stroke="#120c08" stroke-width="1.2" fill="none"/>',
 chart:'<path d="M4 20V4M4 20h16" stroke="currentColor" stroke-width="1.8"/><rect x="7" y="12" width="3" height="6" fill="currentColor"/><rect x="12" y="8" width="3" height="10" fill="currentColor"/><rect x="17" y="5" width="3" height="13" fill="currentColor"/>',
 door:'<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" fill="currentColor"/><circle cx="15" cy="12" r="1.2" fill="#120c08"/>',
 bulb:'<path d="M12 2a7 7 0 0 0-4 12.7V18h8v-3.3A7 7 0 0 0 12 2z" fill="currentColor"/><path d="M9 21h6" stroke="currentColor" stroke-width="2"/>',
 pin:'<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" fill="currentColor"/><circle cx="12" cy="10" r="2.6" fill="#120c08"/>',
 weather:'<path d="M7 17a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.5A3.5 3.5 0 0 1 17 17z" fill="currentColor"/>',
 sun:'<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 magnet:'<path d="M6 3v9a6 6 0 0 0 12 0V3h-4v9a2 2 0 0 1-4 0V3z" fill="currentColor"/>',
 tag:'<path d="M3 12V3h9l9 9-9 9z" fill="currentColor"/><circle cx="7.5" cy="7.5" r="1.6" fill="#120c08"/>',
 note:'<path d="M9 18V5l10-2v13" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="7" cy="18" r="2.4" fill="currentColor"/><circle cx="17" cy="16" r="2.4" fill="currentColor"/>',
 flask:'<path d="M9 3h6M10 3v6L4.5 19A2 2 0 0 0 6.3 22h11.4a2 2 0 0 0 1.8-3L14 9V3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 15h10l2.5 4.5H4.5z" fill="currentColor"/>',
 flag:'<path d="M5 22V3" stroke="currentColor" stroke-width="2"/><path d="M6 4h12l-3 4 3 4H6z" fill="currentColor"/>',
 hand:'<path d="M8 21c-2.2-1.6-3.6-4-3.6-6.6V9.6a1.3 1.3 0 0 1 2.6 0V12V5.2a1.3 1.3 0 0 1 2.6 0V11V3.9a1.3 1.3 0 0 1 2.6 0V11V5a1.3 1.3 0 0 1 2.6 0v7.6l1.6-2a1.4 1.4 0 0 1 2.2 1.7L16 17.6c-1 1.6-2.6 3.4-4.6 3.4z" fill="currentColor"/>',
 rune:'<path d="M12 2 20 12 12 22 4 12z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v10M9 10l3-3 3 3" stroke="currentColor" stroke-width="1.5" fill="none"/>'};
const KGMAP={'⏳':'clock','⌛':'clock','⚓':'boat','⛺':'flag','✋':'hand','🔥':'fire','♨':'fire','☄':'fire','☠':'skull','👻':'ghost','👑':'crown','♛':'crown','🗝':'key','🔒':'lock','🔓':'unlock','📜':'scroll','📖':'book','🎮':'pad','⚙':'gear','⚡':'bolt','❤':'heart','♥':'heart','♡':'heart','💰':'coin','⛃':'coin','🗺':'map','📍':'pin','🐎':'horse','🎁':'chest','📦':'box','⛵':'boat','🍺':'mug','🌳':'tree','🌱':'leaf','🌊':'wave','☾':'moon','🌕':'moon','★':'star','☆':'star','✪':'star','✶':'star','⏱':'clock','💾':'save','🎯':'target','⚠':'warn','⚔':'swords','⚒':'hammer','🏰':'castle','♜':'castle','🎒':'bag','🔔':'bell','🎲':'dice','🐉':'dragon','📊':'chart','🚪':'door','💡':'bulb','☁':'weather','🌧':'weather','🌫':'weather','☀':'sun','🧲':'magnet','🏷':'tag','♪':'note','⚗':'flask','⚑':'flag','🏆':'crown','❄':'rune','🖼':'scroll','🖱':'pad','⚖':'rune','🔴':'rune','⛓':'rune','⛬':'rune','⛧':'rune','☸':'rune','☯':'rune','✝':'rune','☈':'bolt','⌘':'rune','⛨':'rune','✧':'star','✦':'star','✺':'sun','✹':'sun','❖':'rune','✛':'rune','☰':'scroll'};
const KGRE=new RegExp('('+Object.keys(KGMAP).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+'|[\\u{1F300}-\\u{1FAFF}])\\uFE0F?','gu');
function kgSvg(ch){const k=KGMAP[ch]||'rune';return `<svg class="kg" viewBox="0 0 24 24" aria-hidden="true"><title>${ch}</title>${KG[k]}</svg>`;}
function kgFix(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT|svg)$/i.test(p.nodeName)||p.closest&&p.closest('svg'))return NodeFilter.FILTER_REJECT;KGRE.lastIndex=0;return KGRE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;}});
 const L=[];while(w.nextNode())L.push(w.currentNode);for(const n of L){const s=n.nodeValue;KGRE.lastIndex=0;const span=document.createElement('span');span.className='kgw';span.innerHTML=esc(s).replace(KGRE,m=>kgSvg(m.replace('️','')));n.parentNode.replaceChild(span,n);}}
{let pend=new Set(),raf=0;const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')pend.add(m.target.parentNode);else m.addedNodes.forEach(n=>pend.add(n.nodeType===3?n.parentNode:n));}if(!raf)raf=requestAnimationFrame(()=>{raf=0;const s=pend;pend=new Set();mo.disconnect();try{s.forEach(n=>n&&n.isConnected&&kgFix(n));}catch(e){}mo.observe(document.body,{childList:true,subtree:true,characterData:true});});});
 kgFix(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true});}
