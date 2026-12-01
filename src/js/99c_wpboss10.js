/* ================= 1.0.6+ · Kontrol noktası ekranı: 25. kat kehribar, 50. kat kızıl parıltı; tıklayınca doğrudan inmek yerine patron önizleme kartı ve "Mahzene Gir".
   Portre dosyası (assets/bosses/actN_25.webp, actN_50.webp) yoksa kart portresiz açılır ================= */
let WPC10=null;
function wpCard10(f){const ai=floorAct(f),ff=floorFF(f),A=ACTS[ai],B=BOSS[A.boss]||{},st=(typeof STORY!=='undefined'&&STORY[ai])||{};
 const big=ff===50,name=big?(B.n||'Bölüm Patronu'):'Bölüm Ortası Muhafızı',title=big?`${A.n} · Bölüm Patronu`:`${A.n} · ${B.n?B.n+'’in gölgesi':'kapı muhafızı'}`;
 const lore=((big?st.pre:st.mid)||[])[0];const el=ELN[B.el]||'fiziksel',col=big?'#ff2a20':'#ff9a30';
 return`<div class="wpc10" style="--wc:${col}"><div class="wpi10"><img src="assets/bosses/act${ai+1}_${ff}.webp" alt="" onerror="this.parentNode.classList.add('nop');this.remove()"><span>${big?'☠':'⚔'}</span></div>
  <div class="wpt10"><small>${ff}. kat · ${esc(title)}</small><b>${esc(name)}</b><div class="chips"><span>Element: ${el}</span><span>Alan sv ${floorAlvl(f)}</span>${big&&B.hp?`<span>Ağır patron</span>`:''}</div>
  ${lore?`<p>“${esc(lore[1])}”<i> — ${esc(lore[0])}</i></p>`:''}<p class="wpr10">${big?'Ödül: patron ganimeti ve sonraki bölgenin kilidi.':'Ödül: muhafız ganimeti ve kontrol noktası.'}</p>
  <div class="row"><button class="btn pri" data-wp="${f}">Mahzene Gir</button><button class="btn" data-wpx10="1">Vazgeç</button></div></div></div>`;}
{const _nh=npcHTML;npcHTML=function(){let h=_nh.apply(this,arguments);try{if(NPCK!=='wp')return h;
  h=h.replace(/<button class="wpn([^"]*)" data-wp="(\d+)" title="(25|50)\. kat">/g,(m,c,f,ff)=>`<button class="wpn${c} g${ff}10${WPC10===+f?' on10':''}" data-wpc10="${f}" title="${ff}. kat">`);
  h=h.replace(/<button class="wpn([^"]*)" disabled title="(25|50)\. kat">/g,(m,c,ff)=>`<button class="wpn${c} g${ff}10" disabled title="${ff}. kat">`);
  if(WPC10)h=`<div class="wpw10"><div class="wpm10">${h}</div>${wpCard10(WPC10)}</div>`;}catch(e){console.warn('wp10',e);}return h;};}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-wpc10],[data-wpx10]');if(!t)return;e.preventDefault();e.stopPropagation();
 WPC10=t.dataset.wpc10?+t.dataset.wpc10:null;try{sfx('ui_tab');}catch(x){}try{renderPanel();}catch(x){}},true);
{const _cp=closePanel;closePanel=function(){WPC10=null;return _cp.apply(this,arguments);};}
