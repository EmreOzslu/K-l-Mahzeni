/* ================= Alfa 1.2 · His ve arayüz düzeltmeleri
   1) Sarsıntı: sıradan vuruşta sarsıntı/duraksama %40 kısa ve tavanlı; tam sarsıntı yalnız kritik vuruşta
   2) iPad/tablet: kumanda (R1/tetik) basılırken odakta kalan metin kutusu sanal klavyeyi açmasın
   3) Panel/istasyon dokunuşu: kapandığı dokunuşla yeniden açılma (Kül Kuyusu aç-kapa döngüsü) engellendi
   4) Klasik can/mana çubuğu: küreler görünmezse (kumanda, dikey, küçük ekran) çerçeveli çift çubuk her zaman görünür
   5) Yenilikler rozeti sağ üstte (haritanın altında); ortada açılan pencere yok
   6) Çatılar: karakter altında/arkasındayken %75 saydam
   7) Prolog: mahzen çıkışından Kül Kalesi'ne
   8) Kül Fırtınası: açık dünyada ara ara fırtına (düşman +%30 hasar, ganimet ×2) ================= */
/* --- 1) sarsıntı --- */
const SK12={dh:0,crit:false};
{const _dn=dmgNum;dmgNum=function(x,z,v,type,crit){if(SK12.dh)SK12.crit=SK12.crit||!!crit;return _dn.apply(this,arguments);};}
{const _dh=dealHit;dealHit=function(){SK12.dh++;SK12.crit=false;try{return _dh.apply(this,arguments);}finally{SK12.dh--;}};}
{const _sh=shake;shake=function(a){if(SK12.dh&&!SK12.crit&&typeof a==='number')a=Math.min(a*.6,.18);return _sh.call(this,a);};}
{const _hs=hitstop;hitstop=function(t){if(SK12.dh&&!SK12.crit&&typeof t==='number')t=Math.min(t*.6,.025);return _hs.call(this,t);};}
{const _cp=camPunch;camPunch=function(x,z,a){if(SK12.dh&&!SK12.crit&&typeof a==='number')a*=.6;return _cp.call(this,x,z,a);};}
/* --- 2) kumanda basılıyken metin kutusu odağı bırakılır (iPad sanal klavye) --- */
let TCH12=0;addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')TCH12=performance.now();},true);
{const _up=updatePad;updatePad=function(){const r=_up.apply(this,arguments);try{const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName)&&performance.now()-TCH12>1500){const g=navigator.getGamepads&&[...navigator.getGamepads()].find(x=>x&&x.buttons.some(b=>b.pressed));if(g)a.blur();}}catch(e){}return r;};}
document.addEventListener('focusin',e=>{const a=e.target;if(a&&/INPUT|TEXTAREA/.test(a.tagName)&&a.closest&&!a.closest('#panel,#rcO,#accO,#createO,#chat,.acc5')&&performance.now()-TCH12>800){try{const g=navigator.getGamepads&&[...navigator.getGamepads()].find(x=>x);if(g)a.blur();}catch(x){}}});
/* --- 3) aç-kapa döngüsü --- */
const PG12={t:0};/* yalnız dokunmatik: kapatan dokunuşun hemen ardından (30–450 ms) gelen yeniden açılış yutulur; kodun aynı anda kapat-aç geçişi etkilenmez */
function pgBlock12(){const d=performance.now()-PG12.t;return!PANEL&&d>30&&d<450&&performance.now()-TCH12<600;}
{const _cp=closePanel;closePanel=function(){PG12.t=performance.now();return _cp.apply(this,arguments);};}
{const _ox=openX;openX=function(k,tab){if(pgBlock12())return;return _ox.apply(this,arguments);};}
{const _on=openNpc;openNpc=function(k){if(pgBlock12())return;return _on.apply(this,arguments);};}
/* --- 4) klasik can/mana çubuğu --- */
let HB12=null;
function hb12Make(){const d=document.createElement('div');d.id='hb12';d.innerHTML=`<div class="b hp"><i></i><span></span></div><div class="b mp"><i></i><span></span></div>`;document.body.appendChild(d);HB12=d;}
setInterval(()=>{try{if(MODE!=='play'||!P||!ST){if(HB12)HB12.style.display='none';return;}const o=$('#oH');const orbOk=o&&o.offsetParent&&o.getBoundingClientRect().width>18&&getComputedStyle(o).opacity>.3;
 const pad=!!(navigator.getGamepads&&[...navigator.getGamepads()].find(x=>x));const ps=$('#pst10');const strip=ps&&ps.offsetParent&&getComputedStyle(ps).display!=='none';const show=!orbOk&&(SET.hb12==='on'||(SET.hb12!=='off'&&!strip&&pad));/* alt HUD (küreler) açıksa klasik çubuk hiç açılmaz; kapalıyken menü butonunu örtmesin diye ekranın %15'i kadar aşağıda */if(!HB12){if(!show)return;hb12Make();}HB12.style.display=show?'':'none';if(!show)return;
 const hp=Math.max(0,P.hp)/(ST.maxHp||1),mp=ST.rage?(P.mp/(ST.maxMp||100)):(Math.max(0,P.mp)/(ST.maxMp||1));const[h,m]=HB12.children;h.firstChild.style.width=(hp*100).toFixed(1)+'%';m.firstChild.style.width=(clamp(mp,0,1)*100).toFixed(1)+'%';
 h.lastChild.textContent=Math.ceil(P.hp)+' / '+Math.round(ST.maxHp);m.lastChild.textContent=Math.floor(P.mp)+' / '+Math.round(ST.maxMp||0);h.classList.toggle('low',hp<.3);}catch(e){}},90);
/* --- 5) yenilikler rozeti haritanın altında --- */
setInterval(()=>{try{const t=$('#kmver'),m=$('#mmw');if(!t)return;t.style.visibility=(PANEL||(typeof BOON_OPEN!=='undefined'&&BOON_OPEN))?'hidden':'';if(m&&m.offsetParent){const r=m.getBoundingClientRect();t.style.top=Math.round(r.bottom+4)+'px';t.style.right=Math.max(6,Math.round(innerWidth-r.right))+'px';}else{t.style.top='6px';t.style.right='6px';}}catch(e){}},1500);
/* --- 6) çatı saydamlığı --- */
const RF12F={L:[],ghost:null,hid:new Map(),fm:new Map(),t:0};
function roofNear12(x,y,w,h){return P.x>x-1.2&&P.x<x+w+1.2&&P.z>y-1.2&&P.z<y+h+3.6;}
XTICK.push(dt=>{RF12F.t-=dt;if(RF12F.t>0||!Z||!P)return;RF12F.t=.12;try{
 /* devasa kat köyleri: InstancedMesh örneği gizlenir, yerine saydam kopya */
 const im=Z.group.children.find(o=>o.isInstancedMesh&&o.geometry&&o.geometry.parameters&&o.geometry.parameters.radialSegments===4&&Z.roof9);
 if(im&&Z.roof9){const M=new THREE.Matrix4();let k=-1;Z.roof9.forEach((o,i)=>{if(k<0&&roofNear12(o.x,o.y,o.w,o.h))k=i;});
  if(!RF12F.ghost){RF12F.ghost=new THREE.Mesh(im.geometry,new THREE.MeshLambertMaterial({color:0x6a4a34,transparent:true,opacity:.25,depthWrite:false}));RF12F.ghost.renderOrder=5;}
  const prev=RF12F.hid.get(im);if(prev!=null&&prev!==k){im.setMatrixAt(prev,RF12F.mat0);im.instanceMatrix.needsUpdate=true;RF12F.hid.delete(im);RF12F.ghost.visible=false;}
  if(k>=0&&prev!==k){im.getMatrixAt(k,M);RF12F.mat0=M.clone();RF12F.ghost.matrixAutoUpdate=false;RF12F.ghost.matrix.copy(M);RF12F.ghost.visible=true;if(RF12F.ghost.parent!==Z.group)Z.group.add(RF12F.ghost);
   M.makeScale(0,0,0);im.setMatrixAt(k,M);im.instanceMatrix.needsUpdate=true;RF12F.hid.set(im,k);}}
 /* kale evleri: çatı ve üst kat (y>2,2) karakterin önündeyse saydam malzemeye geçer */
 if(Z===TOWN&&Z.houses){if(!TOWN.rf12){TOWN.rf12=[];TOWN.group.updateMatrixWorld(true);const v=new THREE.Vector3();TOWN.group.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;o.getWorldPosition(v);if(v.y<2.2)return;
   const hs=Z.houses.find(h=>v.x>=h.x-.5&&v.x<=h.x+h.w+.5&&v.z>=h.y-.5&&v.z<=h.y+h.h+.5);if(hs)TOWN.rf12.push({o,h:hs,m:o.material});});}
  for(const r of TOWN.rf12){const near=roofNear12(r.h.x,r.h.y,r.h.w,r.h.h);if(near&&r.o.material===r.m){let f=RF12F.fm.get(r.m);if(!f){f=r.m.clone();f.transparent=true;f.opacity=.25;f.depthWrite=false;RF12F.fm.set(r.m,f);}r.o.material=f;}
   else if(!near&&r.o.material!==r.m)r.o.material=r.m;}}}catch(e){if(!RF12F.err){RF12F.err=1;console.warn('roof12',e);}}});
/* --- 7) prolog: mahzen çıkışı → Kül Kalesi --- */
{const _ps=proStart10;proStart10=function(){const r=_ps.apply(this,arguments);try{if(PRO10.z){PRO10.z.name='Mahzen Çıkışı';}banner('MAHZEN ÇIKIŞI','Kül Kalesi yukarıda, ışığa doğru');
  say('Anlatıcı',['Mahzenin en dibinden sürünerek çıktın. Arkanda zincir sesleri, önünde soluk bir ışık.','Kül Kalesi yukarıda. Merdivenlere ulaş — ama yalnız değilsin.'],'#e8c890');}catch(e){}return r;};}
{const _pg=proGate10;proGate10=function(){const r=_pg.apply(this,arguments);try{const z=PRO10.z;const L=z&&z.labels&&z.labels[z.labels.length-1];if(L&&L.t==='Kül Kalesi Kapısı'){L.t='Mahzen Kapısı';L.sub='Kül Kalesi\'ne çık';if(L.el)L.el.innerHTML=esc(L.t)+`<br><span style="font-size:10px;color:#a19380">${esc(L.sub)}</span>`;}
  const I=z&&z.inter&&z.inter[z.inter.length-1];if(I)I.label='Mahzen Kapısı · Kül Kalesi\'ne çık';proHint10('Işık sızan kapı açık: Mahzen Kapısı\'ndan Kül Kalesi\'ne çık.');}catch(e){}return r;};}
/* --- 8) Kül Fırtınası --- */
const ST12={t:240,on:0,left:0};
XTICK.push(dt=>{if(!Z||!Z.world){if(ST12.on)ST12.on=0;return;}if(NET.on&&!NET.host)return;
 if(!ST12.on){ST12.t-=dt;if(ST12.t<=0&&typeof MODE!=='undefined'&&MODE==='play'){ST12.on=1;ST12.left=60;banner('KÜL FIRTINASI','60 sn · düşmanlar sert, ganimet ×2');try{sfx('roar');ntfMid10('🌪 Kül Fırtınası başladı','#ffb060');}catch(e){}}return;}
 ST12.left-=dt;if(scene.fog){scene.fog.far=Math.max(scene.fog.near+6,scene.fog.far-dt*8);}if(Math.random()<dt*14)try{PA.emit(P.x+R(-9,9),R(2,5),P.z+R(-7,7),R(-3,-1),R(-1,0),R(0,1),R(.8,1.4),R(.1,.2),[.5,.45,.42],-.1,0,0);}catch(e){}
 if(ST12.left<=0){ST12.on=0;ST12.t=R(300,420);try{applyEnv(Z);}catch(e){}ntfMid10('Fırtına dindi','#c8c0b0');}});
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&ST12.on&&z&&z.world){e.dmg=(e.dmg||0)*1.3;e.st12=1;}}catch(x){}return e;};}
{const _dg=dropGold;dropGold=function(n,x,z){if(ST12.on&&Z&&Z.world)n=n*2;return _dg.call(this,n,x,z);};}
{const _ke=killEnemy;killEnemy=function(e){const w=e&&!e.dead&&e.st12;const r=_ke.apply(this,arguments);try{if(w&&chance(.35)){const k=pick(['odun','tas','demir','ruh']);P.mats[k]=(P.mats[k]||0)+RI(1,3);}}catch(x){}return r;};}
/* --- stiller --- */
(function(){const u=IC12.u,st=document.createElement('style');st.textContent=`
#kmver{pointer-events:auto!important;top:6px;bottom:auto!important;right:6px;z-index:31;cursor:pointer;background:rgba(20,14,10,.72);border:1px solid #6a4a2a;border-radius:6px;padding:4px 7px;font:600 11px/1 Cinzel,Georgia,serif!important;color:#e8c890!important;display:block!important}
#kmver.new{animation:kmv12 1.6s ease-in-out infinite;border-color:#ffb060}@keyframes kmv12{50%{box-shadow:0 0 10px #ffb060aa}}
#hb12{position:fixed;left:calc(10px + env(safe-area-inset-left));top:calc(64px + env(safe-area-inset-top) + 15vh);z-index:21;width:min(42vw,250px);pointer-events:none;display:flex;flex-direction:column;gap:3px}
#hb12 .b{position:relative;height:15px;background:url(${u}bar1.webp) center/100% 100% no-repeat;padding:3px 8%}#hb12 .b i{display:block;height:100%;border-radius:2px;transition:width .15s}
#hb12 .hp i{background:linear-gradient(#e03a2a,#7a120c)}#hb12 .mp i{background:linear-gradient(#3a7ae0,#10306a)}#hb12 .hp.low i{animation:hb12 .8s infinite}@keyframes hb12{50%{filter:brightness(1.6)}}
#hb12 span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 9px/1 sans-serif;color:#f0e0c8;text-shadow:0 1px 2px #000}`;document.head.appendChild(st);})();
{const _sh=setHTML;setHTML=function(){const v=SET.hb12||'auto';return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Klasik can/mana çubuğu ${['auto','on','off'].map(k=>`<button class="btn sm${v===k?' pri':''}" data-hb12="${k}">${{auto:'Otomatik',on:'Hep',off:'Kapalı'}[k]}</button>`).join('')}</div></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hb12]');if(!b)return;SET.hb12=b.dataset.hb12;saveSet();b.parentNode.querySelectorAll('[data-hb12]').forEach(x=>x.classList.toggle('pri',x===b));});
/* şimşek efekti: tanımsız hedef yüksekliği (y) NaN köşe üretip her karede "computeBoundingSphere NaN" uyarısı veriyordu → sonlu olmayan noktaları düzelt */
{const _bf=boltFx;boltFx=function(pts,col,w){try{if(!Array.isArray(pts))return;const q=[];for(const p of pts){if(!p)continue;const x=+p[0],y=+p[1],z=+p[2];if(!isFinite(x)||!isFinite(z))continue;q.push([x,isFinite(y)?y:1,z]);}if(q.length<2)return;return _bf.call(this,q,col,w);}catch(e){}};}
