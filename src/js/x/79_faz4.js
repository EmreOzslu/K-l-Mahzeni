/* ===== x79 · FAZ 4 · Karakter ilerlemesi, yay, patron aksesuarları =====
   1) Pejmürde başlangıç → görünür gelişim: kahraman malzemeleri düşük seviyede soluk/kirli (kül-kahve), seviyeyle temizlenir (8 · 20 · 40)
   2) Yol & Uyanış seçildiyse silah malzemesine yolun rengi hafif öz-ışık olarak işler (yeni ışık kaynağı yok)
   3) Gölge Avcısı: D-yay atışta ~%30 bükülür, kiriş geri çekilir, ok yuvaya oturur ve bırakılır
   4) Patronlar: 20 aksesuar havuzundan türe göre 3 parça (boynuz, taç dikeni, hale, omuz dikeni, zincir, kafatası…)
   60 FPS: 1–2 gelişim değişimi seviye değişince; yay yalnız avcıda 3 dönüşüm; aksesuar patron başına ≤3 çizim, malzemeler önbellekte. */
/* ---------- 1–2) gelişim ve uyanış ---------- */
const GR79={lv:-1,yol:'',t:0};
function wear79(l){return l<8?.62:l<20?.78:l<40?.9:1;}
function grApply79(){try{if(!P||!P.rig)return;const w=wear79(P.lvl||1),dirt=new THREE.Color(0x5a4c3e);let yc=null;
 try{const Y=P.yol18;if(Y&&Y.a>=0&&typeof YOLD18!=='undefined'){const d=(YOLD18[P.cls]||[])[Y.a];if(d&&typeof d[1]==='number')yc=new THREE.Color(d[1]);}}catch(e){}
 const wset=new Set();if(P.rig.weapon)P.rig.weapon.traverse(m=>{if(m.material)wset.add(m.material);});
 P.rig.root.traverse(m=>{const mt=m.material;if(!mt||Array.isArray(mt)||!mt.color||mt.isMeshBasicMaterial||mt.isShaderMaterial)return;
  if(!mt.userData.c79)mt.userData.c79=mt.color.clone();mt.color.copy(mt.userData.c79).lerp(dirt,1-w).multiplyScalar(.85+.15*w);
  if(wset.has(mt)&&mt.emissive){if(!mt.userData.e79)mt.userData.e79=mt.emissive.clone();mt.emissive.copy(mt.userData.e79);if(yc)mt.emissive.lerp(yc,.22);}});}catch(e){}}
{const _bp=buildPlayerRig;buildPlayerRig=function(){const r=_bp.apply(this,arguments);GR79.lv=-1;return r;};}
XTICK.push(()=>{const n=performance.now();if(n<GR79.t||!P||!P.rig)return;GR79.t=n+1500;let ys='';try{ys=P.yol18?String(P.yol18.a):'';}catch(e){}
 const k=wear79(P.lvl||1);if(k!==GR79.lv||ys!==GR79.yol){GR79.lv=k;GR79.yol=ys;grApply79();}});
/* ---------- 3) yay bükümü ve ok çekme ---------- */
const BW79={b:null,rig:null,arrow:null,s1:null,s2:null,mat:null};
function bowFind79(){const r=P.rig;if(BW79.rig===r&&BW79.b?.parent===r?.weapon)return BW79.b;BW79.rig=r;BW79.b=null;if(!r||!r.weapon)return null;
 r.weapon.traverse(m=>{if(!BW79.b&&m.isMesh&&m.geometry===RG.bow)BW79.b=m;});const b=BW79.b;if(!b)return null;
 if(!BW79.mat)BW79.mat=new THREE.MeshLambertMaterial({color:0xcfc3a8});const box=RG.box;
 BW79.arrow=new THREE.Group();const sh=new THREE.Mesh(box,BW79.mat);sh.scale.set(.014,.72,.014);sh.position.y=.2;BW79.arrow.add(sh);
 const tip=new THREE.Mesh(box,BW79.mat);tip.scale.set(.035,.06,.035);tip.position.y=.58;BW79.arrow.add(tip);BW79.arrow.visible=false;b.add(BW79.arrow);
 BW79.s1=new THREE.Mesh(box,BW79.mat);BW79.s2=new THREE.Mesh(box,BW79.mat);b.add(BW79.s1);b.add(BW79.s2);b.userData.s79=b.scale.x;return b;}
function str79(m,x0,y0,x1,y1){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);m.position.set((x0+x1)/2,(y0+y1)/2,0);m.rotation.set(0,0,Math.atan2(dy,dx));m.scale.set(L,.006,.006);}
XTICK.push(()=>{if(!P||P.cls!=='avci'||!P.rig)return;const b=bowFind79();if(!b)return;let d=0;
 if(P.rig.weapon?.string214?.line?.visible){
  const s=b.userData.s79||1.4;b.scale.setScalar(s);
  BW79.s1.visible=BW79.s2.visible=BW79.arrow.visible=false;return;
 }
 BW79.s1.visible=BW79.s2.visible=true;
 if(P.act&&P.actDur>0){const k=Math.min(1,(P.actT||0)/P.actDur);d=k<.6?Math.sin(k/.6*Math.PI/2):Math.max(0,1-(k-.6)/.12);}
 const s=b.userData.s79||1.4;b.scale.set(s*(1-.08*d),s*(1+.3*d),s);const pull=-.2*d;
 str79(BW79.s1,-.42,0,0,pull);str79(BW79.s2,.42,0,0,pull);BW79.arrow.visible=d>.08;BW79.arrow.position.y=pull;});
/* ---------- 4) patron aksesuarları (20) ---------- */
const AC79={mats:{},t:0};
function acMat79(c){return AC79.mats[c]||(AC79.mats[c]=new THREE.MeshLambertMaterial({color:c}));}
const ACC79=[
 (h,c,M)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.ConeGeometry(.07,.42,6),M(0x2a2420));m.position.set(s*.16,.22,0);m.rotation.z=-s*.5;h.add(m);}},
 (h,c,M)=>{for(let i=0;i<5;i++){const a=(i-2)*.32;const m=new THREE.Mesh(new THREE.ConeGeometry(.035,.2,5),M(0x8C734B));m.position.set(Math.sin(a)*.14,.22,Math.cos(a)*.06);h.add(m);}},
 (h,c,M)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.2,.015,4,18),M(0x4A9BA1));m.rotation.x=Math.PI/2;m.position.y=.34;h.add(m);},
 (h,c,M)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.ConeGeometry(.06,.3,5),M(0x3a3632));m.position.set(s*.32,.18,0);m.rotation.z=-s*1.1;c.add(m);}},
 (h,c,M)=>{for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.06,.015,4,8),M(0x5a5650));m.position.set(-.18+i*.18,-.05,.17);m.rotation.y=i*.7;c.add(m);}},
 (h,c,M)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.07,6,5),M(0xd8ccb0));m.position.set(.2,-.12,.16);c.add(m);},
 (h,c,M)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.02,.6,.02),M(0x3a2a1e));p.position.set(0,.4,-.2);c.add(p);const f=new THREE.Mesh(new THREE.BoxGeometry(.24,.3,.01),M(0x7F2923));f.position.set(.12,.58,-.2);c.add(f);},
 (h,c,M)=>{for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.04,.18,4),M(0x2a2420));m.position.set(0,.12-i*.12,-.18);m.rotation.x=-1.3;c.add(m);}},
 (h,c,M)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.2,.1,.03),M(0x8C734B));m.position.set(0,.02,.15);h.add(m);},
 (h,c,M)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.ConeGeometry(.025,.16,5),M(0xd8ccb0));m.position.set(s*.07,-.06,.14);m.rotation.x=Math.PI*.8;h.add(m);}},
 (h,c,M)=>{for(const s of[-1,1])for(let i=0;i<2;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.025,.24,.025),M(0x4a3b32));m.position.set(s*(.14+i*.08),.28+i*.06,0);m.rotation.z=-s*(.4+i*.4);h.add(m);}},
 (h,c,M)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.17,.03,4,12),M(0x3a3632));m.rotation.x=Math.PI/2;m.position.y=.24;c.add(m);},
 (h,c,M)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(.14,6,4,0,Math.PI*2,0,Math.PI/2),M(0x4e4a44));m.position.set(s*.3,.2,0);c.add(m);}},
 (h,c,M)=>{for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.1,5),M(0xe8dcc0));m.position.set(-.08+i*.08,.24,-.04);h.add(m);}},
 (h,c,M)=>{for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.1,.34,.01),M(0x2C221E));m.position.set(-.22+i*.15,-.3,-.16);m.rotation.x=.2;c.add(m);}},
 (h,c,M)=>{for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.05,5,4),M(0xcfc3a8));m.position.set(-.14+i*.14,-.32,.16);c.add(m);}},
 (h,c,M)=>{const m=new THREE.Mesh(new THREE.OctahedronGeometry(.045),new THREE.MeshBasicMaterial({color:0xA8382F}));m.position.set(0,.1,.16);h.add(m);},
 (h,c,M)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(.03,.5,.08),M(0x6a665f));m.position.set(s*.16,.3,-.2);m.rotation.z=s*.35;c.add(m);}},
 (h,c,M)=>{const r=new THREE.Mesh(new THREE.BoxGeometry(.015,.3,.015),M(0x3a3632));r.position.set(.28,.1,.1);c.add(r);const l=new THREE.Mesh(new THREE.BoxGeometry(.08,.1,.08),new THREE.MeshBasicMaterial({color:0xc8965a}));l.position.set(.28,-.08,.1);c.add(l);},
 (h,c,M)=>{for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.ConeGeometry(.05,.5,6),M(0x2a2420));m.position.set(s*.1,.32,-.06);m.rotation.set(-.5,0,-s*.25);h.add(m);}}];
function hash79(s){let h=7;s=String(s||'');for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h);}
XTICK.push(()=>{const n=performance.now();if(n<AC79.t||!Z||!Z.enemies)return;AC79.t=n+700;
 for(const e of Z.enemies){if(!e||!e.boss||e.acc79||!e.rig||e.dead)continue;e.acc79=1;const r=e.rig,h=r.head,c=r.chest||r.body;if(!h&&!c)continue;if(r.p760)continue;/* yontulmuş gövdenin tacı ve takısı kendinden (763): eski ölçülü rastgele halka başının üstünde boşta kalıyordu */
  const hs=hash79(e.t||(e.d&&e.d.n));const pick=[hs%20,(hs>>3)%20,(hs>>7)%20];const used=new Set();
  for(const i of pick){if(used.has(i))continue;used.add(i);try{ACC79[i](h||c,c||h,acMat79);}catch(x){}}}});
