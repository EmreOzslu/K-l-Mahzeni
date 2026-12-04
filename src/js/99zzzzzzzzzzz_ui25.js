/* ================= UI25 · Part 2 (R3/R4 kalanı) =================
   P9  Kodeks: 11 sekme → 4 ana başlık (Rehber · Formüller · Bestiyer · Koleksiyon); yalnız seçili başlığın sekmeleri görünür.
   P8  Beceri paneli: kilitli beceriler ayrı alt satırda (seviyeye göre), temel saldırı yuvasında bekleme süresizler önde.
   P6  Eşya ipucu: 6'dan uzun özellik listesi 4 satırdan sonra katlanır ("+N özellik").
   E5  Ganimet profili satırı Ganimet filtresi satırının içine taşınır (tek "Ganimet filtresi").
   F2  Zindanda fener havuzu (oyuncuyla taşınan tek additive zemin dairesi, ışık değil) + mevcut #vig katmanı zindanda koyulaşır (mobilde .35 → .72). LOW'da ikisi de kapalı (karar önerisi).
   F4  Kül/kor biyomları (amb ash|ember) pilotu: yerden yükselen kor kıvılcımı, mevcut PA havuzundan (yeni nesne yok, LOW'da yarı).
   Kare başına iş: F2 konum kopyası + F4 zamanlayıcı; DOM yazımı yok (vinyet yalnız bölge değişince). */
/* ---------- P9 ---------- */
const CG25=[['rehber','Rehber',['c','p','h','s','kdx19','up19']],['form','Formüller',['d','fm10','sk12','il']],['best','Bestiyer',['b','be12']],['kol','Koleksiyon',['run7']]];
function cgOf25(t){for(const g of CG25)if(g[2].includes(t))return g[0];return 'kol';}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{
 {const T0=$('#pTabs');document.querySelectorAll('#panel .cg25').forEach(x=>x.remove());if(T0)T0.classList.remove('sub25');}
 if(PANEL==='x'&&typeof XK!=='undefined'&&XK==='codex'){const T=$('#pTabs');if(T){const cur=PTAB||'c',g=cgOf25(cur);
  const tabs=[...T.querySelectorAll('[data-tab]')];const has={};for(const b of tabs){const gg=cgOf25(b.dataset.tab);has[gg]=has[gg]||b.dataset.tab;b.classList.toggle('hide',gg!==g);}
  const bar=document.createElement('div');bar.className='cg25';bar.innerHTML=CG25.filter(x=>has[x[0]]).map(x=>`<button type="button" class="tab${x[0]===g?' on':''}" data-cg25="${has[x[0]]}">${x[1]}</button>`).join('');
  T.insertAdjacentElement('beforebegin',bar);T.classList.add('sub25');}}
 if(PANEL==='skills'){const G=document.querySelector('#pBody .skg');if(G&&!G.dataset.s25){G.dataset.s25=1;
  const lk=[...G.querySelectorAll('.skt.lk')];if(lk.length){lk.sort((a,b)=>(+((a.querySelector('i')||{}).textContent||'0').replace(/\D/g,''))-(+((b.querySelector('i')||{}).textContent||'0').replace(/\D/g,'')));
   const sep=document.createElement('div');sep.className='sk25s';sep.textContent='Kilitli · seviye atladıkça açılır';G.appendChild(sep);for(const e of lk)G.appendChild(e);}
  if(typeof SKSEL!=='undefined'&&SKSEL===0){const ok=[...G.querySelectorAll('.skt[data-pick]:not(.lk)')].filter(b=>{const s=SKILLS[b.dataset.pick];return s&&!s.cd;});for(let i=ok.length-1;i>=0;i--)G.insertBefore(ok[i],G.firstChild);}}}
 if(PANEL==='set'){const b=$('#pBody');if(b&&!b.dataset.e525){b.dataset.e525=1;const L=[...b.querySelectorAll('.li')];const pf=L.find(e=>/^Ganimet profili/.test(e.textContent.trim())),fl=L.find(e=>/^Ganimet filtresi/.test(e.textContent.trim()));
  if(pf&&fl&&pf!==fl){const btns=[...pf.children].filter(c=>c.tagName!=='SPAN');const row=document.createElement('div');row.className='row gp25';row.innerHTML='<small>Profil</small>';for(const c of btns)row.appendChild(c);fl.classList.add('gf25');fl.appendChild(row);pf.remove();}}}
 }catch(e){}return r;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cg25]');if(!b)return;e.stopPropagation();PTAB=b.dataset.cg25;SEL=null;renderPanel();},true);
/* ---------- P6 ---------- */
{const _t=tipHTML;tipHTML=function(it){let h=_t.apply(this,arguments);try{if(it&&it.kind==='gear'&&!it.unid&&it.mods&&it.mods.length>6){const a=h.lastIndexOf('<div class="md">'),b=a<0?-1:h.indexOf('</div>',a);if(b>a){const L=h.slice(a+16,b).split('<br>');
 if(L.length>6)h=h.slice(0,a)+`<div class="md">${L.slice(0,4).join('<br>')}</div><details class="md25"><summary>+${L.length-4} özellik</summary><div class="md">${L.slice(4).join('<br>')}</div></details>`+h.slice(b+6);}}}catch(e){}return h;};}
/* ---------- F2 fener havuzu + vinyet ---------- */
const LN25={m:null,z:null,on:false};
function lnTex25(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,170,90,.16)');r.addColorStop(.5,'rgba(255,140,60,.07)');r.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=r;g.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);return t;}
function lnOn25(){return !LOW&&SET.lan25!==false&&inDungeon()&&!(Z&&Z.world);}
XTICK.push(()=>{if(!P)return;if(Z!==LN25.z){LN25.z=Z;LN25.on=lnOn25();document.body.classList.toggle('vig25',LN25.on);
  if(LN25.on&&!LN25.m){LN25.m=new THREE.Mesh(new THREE.PlaneGeometry(11,11),new THREE.MeshBasicMaterial({map:lnTex25(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));LN25.m.rotation.x=-Math.PI/2;LN25.m.renderOrder=2;LN25.m.frustumCulled=false;}
  if(LN25.m){if(LN25.on)scene.add(LN25.m);else if(LN25.m.parent)LN25.m.parent.remove(LN25.m);}}
 if(LN25.on&&LN25.m){LN25.m.position.set(P.x,.04,P.z);LN25.m.material.opacity=FGOV.lv>=3?.5:1;}});
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+(LOW?'':`<div class="li"><span>Fener havuzu ve vinyet (zindan)</span><button class="btn sm" data-lan25="1">${SET.lan25===false?'Kapalı':'Açık'}</button></div>`);};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lan25]');if(!b)return;SET.lan25=SET.lan25===false;saveSet();LN25.z=null;renderPanel();});
/* ---------- F4 kor biyomu ---------- */
const AE25={t:0};
XTICK.push(dt=>{const B=Z&&Z.biome5;if(!B||(B.amb!=='ember'&&B.amb!=='ash')||!P)return;AE25.t-=dt;if(AE25.t>0)return;AE25.t=(LOW?.32:.16)*(FGOV.lv>=3?2:1);
 const a=Math.random()*6.283,r=3+Math.random()*9,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r*.7;const ash=B.amb==='ash';
 PA.emit(x,.1,z,(Math.random()-.5)*.4,ash?.5:1.1+Math.random()*.6,(Math.random()-.5)*.4,ash?3.2:1.8,ash?.07:.06,ash?[.55,.5,.46]:[1,.45+Math.random()*.2,.12],ash?-.05:-.25,.3,0);});
{const st=document.createElement('style');st.textContent=`.cg25{display:flex;gap:4px;margin:0 0 4px}.cg25 .tab{flex:1}#pTabs.sub25 .tab{font-size:.86em;padding-top:3px;padding-bottom:3px}
.sk25s{grid-column:1/-1;width:100%;margin:8px 0 2px;font-size:11px;letter-spacing:.06em;color:#c8b090;opacity:.75;border-top:1px solid #c8b09033;padding-top:5px}
.md25 summary{cursor:pointer;color:#c8b090;font-size:.9em;margin:2px 0}.gf25{flex-wrap:wrap}.gp25{width:100%;justify-content:flex-end;gap:4px;margin-top:4px}.gp25 small{opacity:.7;margin-right:auto}
body.vig25:not(.dark1):not(.pois):not(.apoc) #vig{opacity:.72!important;background:radial-gradient(ellipse at 50% 48%,transparent 50%,rgba(6,3,0,.6) 100%)!important}`;document.head.appendChild(st);}
