/* ===== 69 · Panel sekme belleği + renk körlüğünde ikon işareti =====
   Paket D taraması: kumanda odak halkası (.pfoc), yazı/düğme boyutu, renk körlüğü paleti, ölüm özeti (dthRecap), çanta arama/sıralama,
   toplu "gereksizleri sat" zaten var. Eksik kalan iki şey:
   1) Sekme belleği: PTAB tek ve paneller arasında ortaktı → bir panelin sekmesi başka panele taşınabiliyordu (ya da her açılışta ilk sekme).
      Artık her panel (NPC panelinde NPC başına) kendi son sekmesiyle açılır. Açıkça sekme verilen çağrılar aynen çalışır.
   2) Renk körlüğü modunda nadirlik metinde şekille (◆▲★✦❖) ayrılıyordu ama eşya ikonlarında yalnız çerçeve rengi vardı:
      ikonun sol alt köşesine aynı şekil eklenir. */
const TAB69={};
function tabKey69(k){return k==='npc'&&typeof NPCK!=='undefined'&&NPCK?'npc:'+NPCK:k;}
{const _op=openPanel;openPanel=function(kind,tab){if(!tab&&kind&&kind!==PANEL){const m=TAB69[tabKey69(kind)];PTAB=m||null;return _op.call(this,kind,m||undefined);}return _op.apply(this,arguments);};}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL&&PTAB)TAB69[tabKey69(PANEL)]=PTAB;}catch(e){}return r;};}
{const st=document.createElement('style');const G=['','◆','▲','★','✦','❖'];st.textContent=[1,2,3,4,5].map(i=>`body.cb12 .ic5.r${i}:not(.unid)::after{content:"${G[i]}";position:absolute;left:3px;bottom:1px;font:700 11px/1 sans-serif;color:var(--r${i});text-shadow:0 0 2px #000,0 0 2px #000;pointer-events:none}`).join('\n')+'\nbody.cb12 .ic5{position:relative}';document.head.appendChild(st);}
