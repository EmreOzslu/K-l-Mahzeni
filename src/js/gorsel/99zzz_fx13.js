/* ================= Alfa 1.2+ · Efekt dokuları (assets/fx13, Emre'nin efekt sayfalarından saydam sprite'lar)
   • Kan: vuruşta havada kan püskürmesi, yerde kalıcı kan lekesi (öldürmede büyük); iskelet → toz, hayalet → kara duman, golem → kor kıvılcımı
   • Büyü mermileri: elemente göre parlayan çekirdek (ateş: kor, soğuk: kırağı, yıldırım: şimşek, zehir/kaos: yeşil bulut, fiziksel: yok)
   • Patlamalar: renk tonuna göre kor + duman, buz kristali, şimşek ağı ya da zehir bulutu
   • Büyü yapınca ayak altında dönen rün çemberi; oyuncu alan telgrafları rünlü
   • Durum: donmuş düşmanda kırağı, şoklu düşmanda şimşek, tutuşmuşta kor; donmuşken ölen düşman kırılır (çatlak cam)
   Sprite sayısı sınırlı (eşzamanlı en çok 70), malzemeler havuzlu, doku paylaşımlı. Ayarlar → "Efekt dokuları". ================= */
const FX13={on:SET.fx13!==false,b:'assets/fx13/',n:{smoke:3,ember:3,blood:4,frost:3,dsmoke:3,shatter:2,bolt:3,rune:3,poison:2},T:{},live:0,dec:[],max:70};
function fxt13(k,i){const n=FX13.n[k]||1;i=i==null?RI(0,n-1):i%n;const key=k+i;if(FX13.T[key])return FX13.T[key];const t=new THREE.TextureLoader().load(FX13.b+k+'_'+i+'.webp');t.encoding=THREE.sRGBEncoding;return FX13.T[key]=t;}
const ADD13={ember:1,bolt:1,frost:1,rune:1,shatter:1};
function spr13(k,x,y,z,sc,life,o){if(!FX13.on||FX13.live>=FX13.max||typeof scene==='undefined')return null;o=o||{};FX13.live++;
 const m=new THREE.SpriteMaterial({map:fxt13(k,o.i),transparent:true,depthWrite:false,blending:ADD13[k]?THREE.AdditiveBlending:THREE.NormalBlending,opacity:o.op||1,color:o.col!=null?o.col:0xffffff,rotation:R(0,6.28)});
 const s=new THREE.Sprite(m);s.position.set(x,y,z);s.scale.setScalar(sc);s.renderOrder=6;const rv=o.rv!=null?o.rv:R(-1,1),gr=o.gr!=null?o.gr:.6,up=o.up||0,op=o.op||1;
 addFx(s,life,(q,kk,dt)=>{q.material.rotation+=rv*(dt||.016);q.scale.setScalar(sc*(1+gr*kk));q.position.y+=up*(dt||.016);q.material.opacity=op*(kk<.15?kk/.15:1-(kk-.15)/.85);});
 return s;}
/* sızıntı güvencesi: addFx bitince sayaç düşmezse (sahne temizliği) her saniye gerçek sayıyla eşitle */
setInterval(()=>{try{if(typeof fxl!=='undefined')FX13.live=fxl.filter(f=>f.mesh&&f.mesh.isSprite).length;}catch(e){}},1000);
/* ---- yere kalıcı leke (kan, kırağı) ---- */
const DGEO13=new THREE.PlaneGeometry(1,1);DGEO13.rotateX(-Math.PI/2);
function decal13(k,x,z,sc,life,o){if(!FX13.on||!Z)return;o=o||{};
 const white=Z.kind==='dungeon'&&(k==='rune'||k==='frost'),raw=(o.op||.85)*(k==='blood'||k==='frost'?SURFACE_HAZE276:1);
 const op=white?groundAlpha334(raw):raw;
 const m=new THREE.MeshBasicMaterial({map:fxt13(k,o.i),transparent:true,depthWrite:false,opacity:op,polygonOffset:true,polygonOffsetFactor:-2,color:white?0xffffff:(o.col??0xffffff),blending:!white&&ADD13[k]&&k!=='frost'?THREE.AdditiveBlending:THREE.NormalBlending});
 // Keep the texture alpha but ignore its dark RGB. No change to airborne sprites.
 if(white){
  m.customProgramCacheKey=()=>'ground-mark-white334';
  m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=vec3(1.0);');};
 }
 const d=new THREE.Mesh(DGEO13,m);const gy=typeof gY10==='function'?gY10(x,z):0;d.position.set(x,gy+.025+FX13.dec.length*.0004,z);d.rotation.y=R(0,6.28);d.scale.set(sc,1,sc*R(.8,1.2));d.renderOrder=2;d.userData.z13=Z;Z.group.add(d);
 FX13.dec.push({d,t:life||22,op,spin:o.spin||0});while(FX13.dec.length>48){const q=FX13.dec.shift();if(q.d.parent)q.d.parent.remove(q.d);q.d.material.dispose();}}
XTICK.push(dt=>{for(let i=FX13.dec.length-1;i>=0;i--){const q=FX13.dec[i];q.t-=dt;if(q.spin)q.d.rotation.y+=q.spin*dt;if(q.t<3)q.d.material.opacity=q.op*Math.max(0,q.t/3);if(q.t<=0||q.d.userData.z13!==Z){if(q.d.parent)q.d.parent.remove(q.d);q.d.material.dispose();FX13.dec.splice(i,1);}}});
/* ---- kan ---- */
function gore13(e){const r=e&&e.d&&e.d.rig;return r==='skel'?'smoke':r==='wraith'?'dsmoke':r==='golem'?'ember':'blood';}
{const _dh=dealHit;dealHit=function(e,s,m,o){const was=e&&!e.dead,h0=e&&e.hp;const r=_dh.apply(this,arguments);try{if(!FX13.on||!was||!e||e.dummy10||!(e.hp<h0))return r;const g=gore13(e),sc=(e.d&&e.d.sc||1)*(e.boss?1.8:1);
  if(chance(.55))spr13(g,e.x+R(-.2,.2),1.1*sc,e.z+R(-.2,.2),.9*sc,.45,{gr:.9,op:g==='blood'?.95:.7});if(g==='blood'&&chance(.22))decal13('blood',e.x+R(-.5,.5),e.z+R(-.5,.5),R(.7,1.2)*sc,20);}catch(x){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const fr=e&&e.ail&&e.ail.frozen>0;const r=_ke.apply(this,arguments);try{if(!FX13.on||!was||!e||!e.dead||e.dummy10)return r;const g=gore13(e),sc=(e.d&&e.d.sc||1)*(e.boss?2.2:1);
  if(fr){spr13('shatter',e.x,1,e.z,1.6*sc,.5,{gr:.4});spr13('frost',e.x,.8,e.z,1.8*sc,.7,{gr:.8});decal13('frost',e.x,e.z,1.6*sc,12,{op:.6});}
  else{spr13(g,e.x,.9*sc,e.z,1.5*sc,.7,{gr:1.1,up:.4});if(g==='blood')decal13('blood',e.x,e.z,R(1.3,2)*sc,26);}}catch(x){}return r;};}
/* ---- mermiler ---- */
function el13(o){if(!o)return null;if(o.el)return o.el;const pk=o.s&&o.s.pk;if(pk){let b=null,bv=0;for(const k in pk){const v=pk[k]||0;if(v>bv){bv=v;b=k;}}if(b&&b!=='phys')return b;}
 const k=o.kind||'';return/fire|ember/.test(k)?'fire':/ice|frost/.test(k)?'cold':/bolt|light|spark/.test(k)?'light':/poison|venom|blood/.test(k)?'chaos':null;}
const ELFX13={fire:['ember',0xffb070],cold:['frost',0xcfe8ff],light:['bolt',0xd0e8ff],chaos:['poison',0xb0e090]};
{const _sp=spawnProj;spawnProj=function(o){const r=_sp.apply(this,arguments);try{if(!FX13.on||!o||!o.m)return r;const el=el13(o),F=ELFX13[el];if(!F)return r;
  const m=new THREE.SpriteMaterial({map:fxt13(F[0]),transparent:true,depthWrite:false,blending:F[0]==='poison'?THREE.NormalBlending:THREE.AdditiveBlending,color:F[1],opacity:.9});const s=new THREE.Sprite(m);s.scale.setScalar(o.big?1.2:.8);s.userData.p13=1;o.m.add(s);}catch(e){}return r;};}
XTICK.push(()=>{if(typeof PROJ==='undefined')return;for(const p of PROJ){if(!p.m)continue;for(const c of p.m.children)if(c.userData.p13)c.material.rotation+=.12;}});
/* ---- patlamalar (flashFx rengine göre) ---- */
function hue13(col){const c=new THREE.Color(col);const h={};c.getHSL(h);return h;}
{const _ff=flashFx;flashFx=function(x,y,z,col,r,life){const ret=_ff.apply(this,arguments);try{if(!FX13.on||!(r>.7))return ret;const h=hue13(col),sc=Math.min(4,r*1.4);
  if(h.s<.2&&h.l>.7)spr13('bolt',x,y,z,sc,.3,{gr:.3});else if(h.h<.13||h.h>.95){spr13('ember',x,y,z,sc,.5,{gr:.7});if(r>1.1)spr13('smoke',x,y+.3,z,sc*1.1,1.1,{gr:.8,up:.6,op:.55});}
  else if(h.h>.45&&h.h<.7)spr13(h.l>.6?'frost':'bolt',x,y,z,sc,.45,{gr:.5});else if(h.h>.2&&h.h<.45)spr13('poison',x,y,z,sc*1.2,.9,{gr:.8,op:.7});else if(h.h>.7)spr13('dsmoke',x,y,z,sc,.8,{gr:.8,op:.7});}catch(e){}return ret;};}
{const _bf=boltFx;boltFx=function(pts){const r=_bf.apply(this,arguments);try{if(FX13.on&&pts&&pts.length>1){const p=pts[pts.length-1];spr13('bolt',p[0],(p[1]||1),p[2],1.3,.25,{gr:.2});}}catch(e){}return r;};}
/* ---- büyü: rün çemberi ---- */
{const _us=useSkill;useSkill=function(i){const st=P&&P.actStamp;const r=_us.apply(this,arguments);try{if(FX13.on&&P&&P.actStamp!==st){const sk=SKILLS[P.load[i]];if(sk&&sk.tags&&sk.tags.includes('spell')&&!(sk.tags.includes('attack')&&i===0))decal13('rune',P.x,P.z,2.4,1.1,{op:.8,spin:1.6,col:ELFX13[sk.el]?ELFX13[sk.el][1]:0xffd890});}}catch(e){}return r;};}
{const _tl=tele;tele=function(o){const r=_tl.apply(this,arguments);try{if(FX13.on&&o&&o.own==='p'&&o.r>1.2&&o.shape==='circle')decal13('rune',o.x,o.z,o.r*2.1,(o.delay||.6)+.3,{op:.55,spin:.8,col:0xffd0a0});}catch(e){}return r;};}
/* ---- durum katmanları ---- */
XTICK.push(()=>{if(!FX13.on||!Z||!Z.enemies)return;for(const e of Z.enemies){const A=e.ail;if(!A||!e.rig)continue;const want=e.dead?null:A.frozen>0?'frost':A.shock>0?'bolt':A.ign>0?'ember':null;
 if(e.st13&&e.st13.userData.k!==want){e.rig.root.remove(e.st13);e.st13.material.dispose();e.st13=null;}
 if(want&&!e.st13){const m=new THREE.SpriteMaterial({map:fxt13(want),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:want==='frost'?.8:.65});const s=new THREE.Sprite(m);s.position.y=.9*(e.d&&e.d.sc||1);s.scale.setScalar(1.6*(e.d&&e.d.sc||1));s.userData.k=want;e.rig.root.add(s);e.st13=s;}
 if(e.st13){e.st13.material.rotation+=.03;if(want==='bolt')e.st13.material.opacity=.3+Math.random()*.6;}}});
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Efekt dokuları (kan, büyü, patlama) <button class="btn sm" data-fx13="1">${FX13.on?'Açık':'Kapalı'}</button></div></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fx13]');if(!b)return;FX13.on=!FX13.on;SET.fx13=FX13.on;saveSet();b.textContent=FX13.on?'Açık':'Kapalı';});
setTimeout(()=>{try{if(FX13.on)for(const k in FX13.n)for(let i=0;i<FX13.n[k];i++)fxt13(k,i);}catch(e){}},1500);/* önden yükle: ilk büyüde boş/beyaz sprite görünmesin */
