/* ================= ALFA 0.9.3 · ince işçilik: kahraman detayları, Android web, kodeks eşya seviyesi rehberi, arayüz cilası ================= */
/* ---- 1) Kahraman zırhı: ikinci detay katmanı (perçinler, yaka, mücevher, toka, diz/dirsek siperi, kemer ayrıntıları) ---- */
function heroDetail(r,o){const H=hg(),S=HSTY[o.cls]||HSTY.merc,cc=(CLASSES[o.cls]&&CLASSES[o.cls].rc)||'#ff8a3a';
 const rar=o.rar||0,gold=hMat('plate',0xc8a050,{e:0x2a1800,ei:.35}),iron=hMat(S.armor==='rust'?'rust':'plate',0x9a9aa2),lea=hMat('leather',0x3a2416);
 const gem=new (HIGH?THREE.MeshStandardMaterial:THREE.MeshPhongMaterial)({color:new THREE.Color(cc),emissive:new THREE.Color(cc),emissiveIntensity:.9,...(HIGH?{roughness:.15,metalness:.2}:{shininess:90})});
 const add=(par,list,m)=>{if(!par||!list.length)return;const me=new THREE.Mesh(mergeParts(list),m);me.userData.ol=1;me.userData.hero=2;par.add(me);if(m.emissive)r.mats.push(m);};
 const armored=S.armor&&!S.robe;
 /* göğüs: yaka (gorget) halkaları, perçin dizisi, merkez mücevher, sırt plakası dikişi */
 const G=[],Rv=[],Gm=[],L=[];
 if(armored){for(let i=0;i<3;i++)G.push(PT(H.ring,0,.585-i*.028,0,0,0,0,.155+i*.022,.03,.135+i*.02));
  for(let i=0;i<14;i++){const a=-1.2+i/13*2.4;Rv.push(PT(H.sphL,Math.sin(a)*.25,.5-Math.abs(Math.sin(a))*.06,Math.cos(a)*.2+.02,0,0,0,.011));}
  for(let i=0;i<10;i++){const a=-1.1+i/9*2.2;Rv.push(PT(H.sphL,Math.sin(a)*.23,.07,Math.cos(a)*.19,0,0,0,.009));}
  G.push(PT(H.box,0,.3,.258,0,0,0,.012,.34,.01));}
 else{for(let i=0;i<9;i++)L.push(PT(H.box,0,.5-i*.055,.215,0,0,i%2?.5:-.5,.06,.008,.01));/* cüppe bağcıkları */
  L.push(PT(H.ring,0,.585,0,0,0,0,.16,.035,.14));}
 Gm.push(PT(H.sph,0,.42,.262,0,0,0,.028,.034,.016));Gm.push(PT(H.torT,0,.42,.255,0,0,0,.034,.038,.4));
 /* kemer: ikinci toka, perçinler, asılı muska */
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;if(Math.cos(a)>.92)continue;Rv.push(PT(H.sphL,Math.sin(a)*.218,.03,Math.cos(a)*.184,0,0,0,.008));}
 L.push(PT(H.box,.11,-.13,.19,0,0,.05,.012,.16,.008));Gm.push(PT(H.sph,.112,-.215,.19,0,0,0,.016));
 add(r.chest,G,iron);add(r.chest,Rv,gold);add(r.chest,Gm,gem);add(r.chest,L,lea);
 /* kollar: dirsek kanadı, bilek tokaları, parmak boğumu plakaları */
 [[r.armL,-1],[r.armR,1]].forEach(([a,sd])=>{if(!a)return;const A=[],B=[],K=[];
  if(armored){A.push(PT(H.cap,sd*.012,-.3,-.04,-Math.PI/2.3,0,0,.072,.06,.064));A.push(PT(H.cone,sd*.02,-.3,-.1,-1.9,0,0,.04,.08,.025));
   for(let i=0;i<3;i++)A.push(PT(H.box,0,-.62-i*.012,.045+i*.004,.5,0,0,.082,.012,.03));}
  for(const y of[-.4,-.48]){B.push(PT(H.box,sd*.07,y,0,0,0,0,.012,.03,.022));}
  for(let i=0;i<6;i++){const an=i/6*Math.PI*2;K.push(PT(H.sphL,Math.cos(an)*.077,-.37,Math.sin(an)*.073,0,0,0,.007));}
  add(a,A,iron);add(a,B,gold);add(a,K,gold);});
 /* bacaklar: diz siperi kanadı, bot tokaları, mahmuz (şövalye), baldır şeritleri */
 [[r.legL,-1],[r.legR,1]].forEach(([l,sd])=>{if(!l)return;const A=[],B=[],St=[];
  if(armored)A.push(PT(H.cone,0,-.29,.09,1.2,0,0,.05,.06,.02));
  B.push(PT(H.box,sd*.07,-.42,.03,0,0,0,.012,.025,.03));B.push(PT(H.box,sd*.07,-.5,.03,0,0,0,.012,.025,.03));
  for(let i=0;i<4;i++)St.push(PT(H.ring,0,-.12-i*.06,0,.08*(i%2?1:-1),0,0,.096,.012,.09));
  if(o.cls==='sovalye')A.push(PT(H.cone,0,-.6,-.12,Math.PI/2,0,0,.02,.06,.02));
  add(l,A,iron);add(l,B,gold);add(l,St,lea);});
 /* kafa: kaş çizgileri ve sınıf aksesuarı */
 const hd=r.head;if(hd){const Br=[];[-1,1].forEach(s=>Br.push(PT(H.box,s*.058,.068,.152,0,0,s*-.12,.05,.01,.012)));add(hd,Br,hMat('hair',S.hair||0x3a2416));
  if(o.cls==='cadi'||o.cls==='rahibe'){add(hd,[PT(H.torT,0,.12,0,Math.PI/2-.2,0,0,.17,.17,.3)],gold);add(hd,[PT(H.sph,0,.13,.17,0,0,0,.018)],gem);}
  if(o.cls==='avci')add(hd,[PT(H.box,.12,.02,.1,0,.4,0,.004,.08,.03)],lea);}
 if(rar>=4&&r.chest){const aura=[];for(let i=0;i<5;i++)aura.push(PT(H.torT,0,.1+i*.12,0,Math.PI/2,0,0,.29,.25,.25));add(r.chest,aura,new THREE.MeshBasicMaterial({color:rar>=5?0x3dffd0:0xd4a35a,transparent:true,opacity:.18,depthWrite:false,blending:THREE.AdditiveBlending}));}
}
{const _br=buildRig;buildRig=function(o){const r=_br(o);try{if(r&&r.hero&&o&&o.hero)heroDetail(r,o);}catch(e){console.warn('heroDetail',e);}return r;};}
/* ---- 2) Android Chrome (web) = APK gibi: seçim/uzun basma yok, çekip-yenileme yok, tam ekran + yatay kilit, titreşim, adres çubuğu oynamalarına dayanıklı ---- */
const AND_WEB=/Android/i.test(navigator.userAgent)&&!IS_APK;
if(AND_WEB){document.documentElement.classList.add('andweb');
 document.addEventListener('contextmenu',e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName))e.preventDefault();});
 document.addEventListener('selectstart',e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName))e.preventDefault();});
 const fs=()=>{try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen({navigationUI:'hide'}).then(()=>{try{screen.orientation.lock('landscape').catch(()=>{});}catch(e){}}).catch(()=>{});}catch(e){}};
 document.addEventListener('pointerup',e=>{if(MODE==='play'&&!/INPUT|TEXTAREA/.test(e.target.tagName))fs();},{passive:true});
 ['#bCont','#cGo'].forEach(s=>{const b=$(s);if(b)b.addEventListener('click',fs);});
 const _rb=rumble;rumble=function(s,w,ms){_rb(s,w,ms);try{if(!padGet()&&SET.rumble!==false&&navigator.vibrate&&Math.max(s||0,w||0)>.35)navigator.vibrate(Math.round(ms||50));}catch(e){}};
 const fix=()=>{try{resize();hudLayout();mobLayout();}catch(e){}};
 if(window.visualViewport)visualViewport.addEventListener('resize',()=>{clearTimeout(window.__vvT);window.__vvT=setTimeout(fix,120);});
 document.addEventListener('fullscreenchange',()=>setTimeout(fix,250));[300,1200,3000].forEach(t=>setTimeout(fix,t));
 /* yüksek DPI Android ekranlarda net ama hafif: 1.5 tavan */
 try{const pr=Math.min(devicePixelRatio||1,1.5);renderer.setPixelRatio(pr);if(typeof FGOV!=='undefined')FGOV.base=0;resize();}catch(e){}}
/* ---- 3) Kodeks: Eşya Seviyesi rehberi (canlı sayılarla) ---- */
{const _cx=XP.codex;_cx.tabs.push(['il','Eşya Seviyesi']);const _h=_cx.html;_cx.html=function(){if((PTAB||'c')!=='il')return _h.apply(this,arguments);
 const ex=(()=>{for(const k in AFFK){const a=AFFK[k];if(a&&!a.p&&!a.f&&a.a>0&&a.b>a.a&&/\{v\}/.test(a.t||''))return{k,a};}return null;})();
 const row=il=>{const t=tierM(il),tp=tierM(il,true);const fl=ex?`${Math.max(1,Math.round(ex.a.a*t))}–${Math.max(1,Math.round(ex.a.b*t))}`:'—';return`<tr><td><b>${il}</b></td><td>${Math.min(4,Math.floor(il/10))}</td><td>×${t.toFixed(2)}</td><td>×${tp.toFixed(2)}</td><td>${fl}</td></tr>`;};
 const pl=P?P.lvl:1;
 return`<div class="ilg5"><h3>Eşya seviyesi (eşya sv.) nedir?</h3>
 <p>Her eşyanın gizli bir gücü var: <b>eşya seviyesi</b>. Eşyayı düşüren bölgenin seviyesine eşittir; %30 ihtimalle 1 fazla gelir. Aynı kılıç, 5. katta düşerse zayıf, 40. katta düşerse çok güçlü olur. İpucunda <b>"Esv"</b> diye görünür.</p>
 <h3>Neyi belirler?</h3><ul>
 <li><b>Taban türü</b>: her 10 seviyede bir üst taban açılır (0→4). Eşya sv. 23 ise 2. kademe tabanlar düşer, 3. kademe düşmez.</li>
 <li><b>Sabit değerler</b> (hasar, can, zırh gibi düz sayılar): <b>×(1 + 0,15·(sv−1))</b> ile büyür.</li>
 <li><b>Yüzdeli değerler</b> (%saldırı hızı, %kritik gibi): çok daha yavaş, karekökle büyür; böylece geç oyunda saçmalamaz.</li>
 <li><b>Nadirlik</b> özellik sayısını belirler, gücünü değil: Büyülü 1–2, Nadir 3–5, Efsanevi 3–5 + bir <b>aspekt</b> (aspekt gücü sv. başına +%0,6, en fazla +%30). Eşsizler kendi sabit özelliklerini sv.'ye göre %60–100 arası ölçekler.</li></ul>
 <h3>Örnek tablo</h3><table class="ilt5"><tr><th>Eşya sv.</th><th>Taban kad.</th><th>Sabit çarpan</th><th>Yüzde çarpan</th><th>${ex?esc(ex.a.t.replace('{v}','X').slice(0,28)):'Örnek'}</th></tr>${[1,5,10,20,30,40,50].map(row).join('')}</table>
 <h3>Örneklerle</h3><ul>
 <li><b>Aynı nadirlik, farklı seviye:</b> 8. kattan "Nadir Kemik Tılsımı" (sv. 8) ile 30. kattan düşen aynı isimli tılsım (sv. 30) karşılaştırıldığında, sabit değerler ~${(tierM(30)/tierM(8)).toFixed(1)} kat, yüzde değerler ~${(tierM(30,true)/tierM(8,true)).toFixed(1)} kat farklıdır.</li>
 <li><b>Büyülü > Nadir olabilir:</b> sv. 35 Büyülü yüzük (2 özellik, ×${tierM(35).toFixed(1)}) çoğu zaman sv. 12 Nadir yüzükten (5 özellik, ×${tierM(12).toFixed(1)}) daha güçlüdür.</li>
 <li><b>Tezgâhta yeniden atma</b> özelliklerin <i>sayısını</i> ya da <i>türünü</i> değiştirir; eşya seviyesi asla değişmez. Pahalı malzemeyi yüksek sv.'li eşyaya harca.</li>
 <li><b>Sezon/İlah içeriği</b>: yüksek kademede bölge seviyesi artar → aynı kat daha yüksek sv. eşya düşürür.</li></ul>
 <div class="ilk5">Kısaca: <b>önce eşya seviyesine, sonra nadirliğe bak.</b> Şu an seviyen ${pl}; kendi seviyenin 5+ altındaki eşyalar genellikle eritmelik.</div></div>`;};}
/* ---- 4) Sürüm etiketi ---- */
setTimeout(()=>{try{const a=$('#alfa');if(a)a.textContent=KMLBL.toLocaleUpperCase('tr-TR');const v=$('.fr5ver');if(v)v.textContent=KMLBL.toLocaleUpperCase('tr-TR');const k=$('#kmver');if(k)k.textContent='Beta 1';}catch(e){}},50);
