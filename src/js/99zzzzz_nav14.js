/* ================= K3 · Kalede yön bulma + NPC başlıkları =================
   E1: Geçit Taşı = dönen halkalı portal + uzaktan okunur "MAHZENE İN" yazısı; yeni oyuncuya (maxFloor<=1) yerde portala akan ışık izi.
   E2: Kahraman gövdesi almayan insan NPC'lere (kalabalık, işçi, sığınmacı…) role göre başlık.
   60 FPS: yeni ışık yok; portal 4 mesh + 1 sprite, iz tek Points (1 çizim çağrısı); hepsi kare başına yalnız matris/konum yazar. */
const NAV14={on:true,items:[],trail:null,t:0};
function glow14(){if(NAV14.gt)return NAV14.gt;const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32);return NAV14.gt=new THREE.CanvasTexture(c);}
function txtSpr14(t,sub){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.textAlign='center';g.lineJoin='round';
 g.font='bold 62px Cinzel,Georgia,serif';g.lineWidth=6;g.strokeStyle='rgba(14,12,10,.85)';g.strokeText(t,256,66);g.fillStyle='#D4BA8A';g.fillText(t,256,66);
 g.font='bold 26px Georgia,serif';g.lineWidth=6;g.strokeText(sub,256,108);g.fillStyle='#A7A096';g.fillText(sub,256,108);
 const tx=new THREE.CanvasTexture(c),s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,depthTest:false,fog:false}));s.scale.set(3.4,.85,1);s.renderOrder=20;return s;}
function portal14(z){try{const g=typeof navGoal11==='function'?navGoal11(z):null;if(!g)return;const grp=new THREE.Group();grp.position.set(g.x,2.65,g.z);
 const ad=THREE.AdditiveBlending,mb=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:ad,depthWrite:false,side:THREE.DoubleSide,fog:false});
 const r1=new THREE.Mesh(new THREE.TorusGeometry(1.25,.07,6,36),mb(0xb070ff,.9)),r2=new THREE.Mesh(new THREE.TorusGeometry(.95,.04,6,28),mb(0x7fe0ff,.8)),dk=new THREE.Mesh(new THREE.CircleGeometry(1.2,24),mb(0x8040e0,.16));
 grp.add(dk,r1,r2);z.group.add(grp);
 const sp=txtSpr14('MAHZENE İN','▼ ışığa doğru yürü ▼');sp.position.set(g.x,4.7,g.z);z.group.add(sp);

 const N=14,pos=new Float32Array(N*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xc8a0ff,size:.55,map:glow14(),transparent:true,opacity:.9,blending:ad,depthWrite:false,fog:false}));pts.frustumCulled=false;pts.visible=false;z.group.add(pts);
 NAV14.items.push({z,grp,r1,r2,dk,sp,pts,pos,N,g,ph:0});}catch(e){console.warn('portal14',e);}}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='town'&&!z.nav14){z.nav14=1;portal14(z);}}catch(e){}return r;};}
XTICK.push(dt=>{if(!P||typeof camera==='undefined')return;const it=NAV14.items;for(let k=0;k<it.length;k++){const a=it[k];if(a.z!==Z)continue;a.ph+=dt;
 a.grp.rotation.y=Math.atan2(camera.position.x-a.g.x,camera.position.z-a.g.z);a.r1.rotation.z+=dt*.9;a.r2.rotation.z-=dt*1.4;const s=1+.05*Math.sin(a.ph*3);a.grp.scale.setScalar(s);a.dk.material.opacity=.14+.07*Math.sin(a.ph*2.4);
 const on=MODE==='play'&&P&&(P.maxFloor||1)<=1,dx=a.g.x-P.x,dz=a.g.z-P.z,d=Math.hypot(dx,dz);a.pts.visible=!!on&&d>3;
 if(a.pts.visible){const L=Math.min(d-1.5,22),ux=dx/d,uz=dz/d,p=a.pos,N=a.N,t0=a.ph*.35;for(let i=0;i<N;i++){const f=((i/N)+t0)%1,m=f*L;p[i*3]=P.x+ux*m;p[i*3+1]=.18+.12*Math.sin(a.ph*5+i);p[i*3+2]=P.z+uz*m;}a.pts.geometry.attributes.position.needsUpdate=true;}}});
/* E2 · NPC başlıkları: yalnız kahraman gövdesi almayan (kalabalık/işçi/sığınmacı) insanlar; tek mesh = 1 çizim çağrısı */
const HAT14={cap:new THREE.SphereGeometry(1,10,6,0,6.2832,0,1.45),wide:new THREE.ConeGeometry(1,.55,10),hood:new THREE.SphereGeometry(1,10,8)};
function hat14(r,o){if(!r||!r.head||r.hero||(o&&(o.hero||o.helm||o.hood)))return;/* düşmanlara değil (dus35 doğumu): kasket zombiyi mantar kafalı yapıyordu */if(typeof K35!=='undefined'&&K35.t!=null&&K35.t!=='halk35')return;const c=(o&&o.col)||0x5a4a3a,h=((c>>3)^(c>>9)^(c>>15))&255,hm=mkMat(h%2?0x4a3a28:[0x6a4a30,0x3a4a5a,0x5a3a3a,0x4a5a3a][h%4],{ds:1});if(r.mats)r.mats.push(hm);
 const cl=o&&o.cloak;let m;
 if(cl){m=new THREE.Mesh(HAT14.hood,hm);m.scale.set(.235,.22,.24);m.position.set(0,.05,-.03);}      /* kukuleta (sığınmacı/seyis) */
 else if(h%5===0){m=new THREE.Mesh(HAT14.wide,hm);m.scale.set(.32,.28,.32);m.position.set(0,.16,0);}   /* geniş şapka (tüccar) */
 else{m=new THREE.Mesh(HAT14.cap,hm);m.scale.set(.188,.17,.195);m.position.set(0,.045,-.012);/* kafaya oturur (eskisi .1 yukarıda, kafadan geniş: mantar) */}                 /* işçi kasketi / bere */
 r.head.add(m);}
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);try{if(!LOW&&o&&o.rig==='hum'&&!o.hero&&!o.cls&&r&&!r.hero)hat14(r,o);}catch(e){}return r;};}
