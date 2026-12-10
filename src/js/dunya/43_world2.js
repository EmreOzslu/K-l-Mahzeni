/* ================= KONTROL: K/P/Ayar tuşları + Z kaldırıldı · DÜNYA: çatlaklar, moloz, çukurlar, merdivenli platformlar, yüzlerce küçük ayrıntı · ŞEHİR: canlı sokaklar + 5 yeni NPC ================= */
/* --- kontroller --- */
(function(){const st=document.createElement('style');st.textContent='#pka{display:none!important}';document.head.appendChild(st);})();
addEventListener('keydown',e=>{if(MODE!=='play'||e.repeat)return;if(e.code==='KeyO'||e.code==='F10'){e.preventDefault();togglePanel('set');}});
{let r3=0,r3t=0,r3d=0;XTICK.push(()=>{try{const g=padGet&&padGet();if(!g)return;const p=g.buttons[11]&&g.buttons[11].pressed;const n=performance.now();
 if(p&&!r3){r3t=n;r3d=0;}if(p&&!r3d&&n-r3t>600){r3d=1;togglePanel('set');rumble&&rumble(.3,.2,60);}if(!p&&r3&&!r3d){togglePanel('skills');}r3=p;}catch(e){}});}
/* sabit tuş sinyalleri */
setTimeout(()=>{try{if(typeof CMDS!=='undefined'){const b=CMDS.find(c=>c[1]==='Beceriler');if(b)b[2]='R3';if(!CMDS.some(c=>c[1]==='Ayarlar'))CMDS.push(['⚙','Ayarlar','START kısa',()=>togglePanel('set')]);}}catch(e){}},500);
SYSL.push(['⌨','Tuşlar','Klavye: K beceriler · P pasif ağaç · O ayarlar. Kol: R3 beceriler · R3 basılı ayarlar · SELECT pasif ağaç · START basılı komuta menüsü.',null]);
/* --- çatlak dokusu (dallanan kırıklar) --- */
let CRK=null;function crackTex(){if(CRK)return CRK;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.lineCap='round';
 const br=(x,y,a,len,w,d)=>{if(d>5||len<6)return;const nx=x+Math.cos(a)*len,ny=y+Math.sin(a)*len;g.lineWidth=w;g.strokeStyle='rgba(0,0,0,.95)';g.beginPath();g.moveTo(x,y);let px=x,py=y;for(let i=1;i<=4;i++){const t=i/4;const qx=x+(nx-x)*t+R(-5,5),qy=y+(ny-y)*t+R(-5,5);g.lineTo(qx,qy);px=qx;py=qy;}g.stroke();
  g.lineWidth=w*.45;g.strokeStyle='rgba(255,230,200,.10)';g.beginPath();g.moveTo(x+1,y+1);g.lineTo(px+1,py+1);g.stroke();
  br(px,py,a+R(-.6,.6),len*R(.55,.8),w*.7,d+1);if(chance(.6))br(px,py,a+R(.5,1.3)*(chance(.5)?1:-1),len*R(.35,.6),w*.55,d+1);};
 for(let k=0;k<3;k++)br(128,128,R(0,6.28),R(40,70),R(3,4.5),0);CRK=new THREE.CanvasTexture(c);return CRK;}
/* --- moloz: tek InstancedMesh ile yüzlerce taş --- */
function w5Rubble(z,pts){if(!pts.length)return;const M=propMats();const geo=new THREE.DodecahedronGeometry(1,0);const im=new THREE.InstancedMesh(geo,M.stoneD||M.stone,pts.length);const o=new THREE.Object3D();
 pts.forEach((p,i)=>{o.position.set(p[0],p[2]*.4,p[1]);o.rotation.set(R(0,3),R(0,3),R(0,3));o.scale.set(p[2]*R(.8,1.3),p[2]*R(.5,.9),p[2]*R(.8,1.3));o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.instanceMatrix.needsUpdate=true;z.group.add(im);}
function w5Bones(z,pts){if(!pts.length)return;const geo=new THREE.CylinderGeometry(.025,.03,.32,5);const im=new THREE.InstancedMesh(geo,mkMat(0xd8ccb0,{nomap:1}),pts.length);const o=new THREE.Object3D();
 pts.forEach((p,i)=>{o.position.set(p[0],.03,p[1]);o.rotation.set(Math.PI/2,0,R(0,6.28));o.scale.setScalar(R(.7,1.4));o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.instanceMatrix.needsUpdate=true;z.group.add(im);}
const free=(z,x,y)=>cellAt(z,Math.floor(x),Math.floor(y))===0;
const nearWall=(z,x,y)=>!free(z,x+.7,y)||!free(z,x-.7,y)||!free(z,x,y+.7)||!free(z,x,y-.7);
/* --- çukur: kenarı kırık taşlı, içi zifiri; geçilmez --- */
function w5Pit(z,r){const cx=r.cx+R(-1.5,1.5),cy=r.cy+R(-1.5,1.5);const fx=Math.floor(cx),fy=Math.floor(cy);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(!free(z,fx+a,fy+b))return;
 if(Math.hypot(fx-z.start.x,fy-z.start.z)<4)return;z.grid[fy*z.W+fx]=1;
 const hole=new THREE.Mesh(new THREE.CircleGeometry(.95,18),new THREE.MeshBasicMaterial({color:0x000000}));hole.rotation.x=-Math.PI/2;hole.position.set(fx+.5,.02,fy+.5);z.group.add(hole);
 const gl=new THREE.Mesh(new THREE.CircleGeometry(.7,18),new THREE.MeshBasicMaterial({color:0xff4010,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));gl.rotation.x=-Math.PI/2;gl.position.set(fx+.5,.025,fy+.5);z.group.add(gl);
 const pts=[];for(let i=0;i<16;i++){const a=i/16*6.28;pts.push([fx+.5+Math.cos(a)*R(.95,1.15),fy+.5+Math.sin(a)*R(.95,1.15),R(.12,.24)]);}w5Rubble(z,pts);
 decal(crackTex(),fx+.5,fy+.5,3.4,0xffffff,.9,9999);z.emit&&z.emit.push({x:fx+.5,y:.1,z:fy+.5,k:'smoke',c:[.2,.15,.12],a:0});}
/* --- merdivenli yükselti: duvara yaslı platform + 3 basamak; üstünde heykel/mangal --- */
function w5Dais(z,r){const s=edgeSpot(z,r);if(!s)return;const M=propMats();const fx=Math.floor(s.x),fy=Math.floor(s.z);if(!free(z,fx-s.nx,fy-s.nz))return;
 const g=new THREE.Group();g.position.set(fx+.5,0,fy+.5);g.rotation.y=Math.atan2(-s.nx,-s.nz);
 mesh(RG.box,M.stoneD,g,0,.35,.15,1.9,.7,1.3);mesh(RG.box,M.stone||M.stoneD,g,0,.72,.15,2,.06,1.4);
 for(let k=0;k<3;k++)mesh(RG.box,M.stone||M.stoneD,g,0,.11+k*.2,-.65-.0+(2-k)*-.22,1.5-k*.06,.22,.24);
 z.group.add(g);z.grid[fy*z.W+fx]=1;
 const top=new THREE.Group();top.position.set(fx+.5+s.nx*.15,.72,fy+.5+s.nz*.15);z.group.add(top);
 if(chance(.5))placeGLB(top,pick(['gothic_statue','marble_bust_01','horse_statue_01','brass_vase_03']),{h:chance(.5)?1.3:.6,ry:Math.atan2(-s.nx,-s.nz)});else{brazier(z,fx+.5+s.nx*.15,fy+.5+s.nz*.15,0xff8a3a);top.position.y=0;}
 z.lights.push({x:fx+.5,y:1.6,z:fy+.5,c:0xffa050,i:.9,r:4});}
/* --- zindan giydirme --- */
const CLUT=['moon_rock_01','moon_rock_02','moon_rock_03','moon_rock_04','moon_rock_05','stone_01','sand_rocks_small_01','rock_moss_set_02','coast_rocks_01','dry_branches_medium_01','bark_debris_01','can_rusted','old_gas_mask','CheeseBox_01','wooden_bucket_02','brass_candleholders','wicker_basket_02','ceramic_vase_04','brass_vase_04','seadogs_compass','fishermans_hat','rubber_boots','small_oil_can_01','oil_tin','crowbar_01','rusted_hacksaw','wooden_hammer_01'];
const CLH={moon_rock_01:.35,moon_rock_02:.3,moon_rock_03:.4,moon_rock_04:.25,moon_rock_05:.3,stone_01:.2,sand_rocks_small_01:.15,rock_moss_set_02:.3,coast_rocks_01:.35,dry_branches_medium_01:.3,bark_debris_01:.1};
function w5Dress(z){if(!z||z.w5||z.kind!=='dungeon'||!z.rooms)return;z.w5=1;const lite=typeof P2L==='function'&&P2L();const W=z.W,H=z.H;
 /* çatlaklar: zemine ve duvar diplerine onlarca */
 const nc=lite?45:80;let c=0;for(let t=0;t<nc*6&&c<nc;t++){const x=R(1,W-1),y=R(1,H-1);if(!free(z,x,y))continue;const nw=nearWall(z,x,y);if(!nw&&chance(.45))continue;decal(crackTex(),x,y,R(1,2.6)*(nw?1.2:1),chance(.25)?0x3fe0cc:0xffffff,R(.55,.85),9999);c++;}
 /* moloz yığınları: duvar dipleri ve köşeler */
 const rub=[],bones=[];for(let t=0;t<(lite?900:1600);t++){const x=R(1,W-1),y=R(1,H-1);if(!free(z,x,y)||!nearWall(z,x,y))continue;const k=RI(2,6);for(let i=0;i<k;i++)rub.push([x+R(-.35,.35),y+R(-.35,.35),R(.04,.16)]);if(chance(.25))bones.push([x+R(-.4,.4),y+R(-.4,.4)]);if(rub.length>(lite?350:700))break;}
 w5Rubble(z,rub);w5Bones(z,bones);
 /* kırık zemin taşları: hafif yükselen/çökmüş levhalar */
 const M=propMats();for(let t=0;t<(lite?30:60);t++){const x=RI(1,W-2),y=RI(1,H-2);if(!free(z,x,y))continue;const h=R(-.02,.07);const m=mesh(RG.box,M.stoneD,z.group,x+.5+R(-.2,.2),h/2+.005,y+.5+R(-.2,.2),R(.4,.8),Math.abs(h)+.03,R(.4,.8));m.rotation.y=R(0,.6);m.rotation.z=R(-.08,.08);}
 /* çukurlar ve merdivenli platformlar */
 const big=z.rooms.filter(r=>r!==z.rooms[0]&&!r.circ&&(r.w||0)>=8&&(r.h||0)>=8);shuffle(big);
 big.slice(0,lite?1:2).forEach(r=>{try{w5Pit(z,r);}catch(e){}});big.slice(0,lite?2:4).forEach(r=>{try{w5Dais(z,r);}catch(e){}});
 /* yüzlerce küçük alakasız ayrıntı: GLB küçük parçalar (paylaşılan geometri) */
 const n=lite?40:90;let k=0;for(let t=0;t<n*8&&k<n;t++){const x=R(1,W-1),y=R(1,H-1);if(!free(z,x,y))continue;if(!nearWall(z,x,y)&&chance(.6))continue;const name=pick(CLUT);const g=new THREE.Group();g.position.set(x,0,y);placeGLB(g,name,{h:CLH[name]||R(.12,.3),ry:R(0,6.28)});z.group.add(g);k++;}}
{const _ef5=enterFloor;enterFloor=function(f,s){const b=Z;_ef5(f,s);if(Z!==b&&!LOW)try{w5Dress(Z);}catch(e){console.warn('w5',e);}};}
/* --- ŞEHİR --- */
const NPC2={
 murat:{n:'Fener Bekçisi Mord',col:0x2a3a4a,skin:0xb08060,lines:['Fenerleri ben yakarım, kül söndürür. Yirmi yıldır aynı kavga.','Gece portalın yanında bir gölge gördüm. Sana benziyordu… ama daha yorgun.','Turkuaz ışık mı? O fener değil evlat. Ona bakma.']},
 leman:{n:'Çamaşırcı Lenna',col:0x6a4a5a,skin:0xc89a78,lines:['Çamaşırlar asla kurumuyor. Yağmur yok, ama her şey ıslak.','Kocam mahzene indi. Gömleğini hâlâ yıkıyorum, dönerse temiz olsun.','Ozan\'a güvenme. Ellerinde hep kurum vardı, örse dokunmadığı günlerde bile.']},
 tavsan:{n:'Sokak Çocuğu Tavşan',col:0x5a4a2a,skin:0xd0a080,lines:['Bir altın ver, sana sırrı söyleyeyim: çatlak duvarlar parlar!','Fareler aşağıdan geliyor. Onlar da kaçıyor bence.','Büyüyünce senin gibi olacağım. Ya da… hiç büyümeyeceğim.']},
 kemal:{n:'Emekli Muhafız Kell',col:0x4a4a40,skin:0xa87858,lines:['Ağır düşman yere vurmadan önce omzunu kaldırır. Gördüğün an çekil.','Şamanı ilk sen indir. Yoksa sürü bitmez.','Kırmızı fıçıların yanında savaşma. Ya da… tam onların yanında savaş.']},
 aras:{n:'Gezgin Ozan Aric',col:0x3a2a5a,skin:0xc8a080,lines:['Bir türkü yazıyorum: "Kül yağdı, kimse korkmadı…" Sonunu bulamadım.','Kemik Katedrali\'nde çanlar kendi kendine çalarmış. Ben buna şarkı derim.','Bana bir hikâye getir, sana bir şarkı vereyim. Adil değiş tokuş.']}};
function w5Town(z){if(!z||z.w5t||z.kind!=='town')return;z.w5t=1;const lite=typeof P2L==='function'&&P2L();
 /* çatlak + su birikintisi + moloz */
 for(let i=0;i<(lite?14:24);i++){const x=R(4,56),y=R(4,48);if(!free(z,x,y))continue;decal(crackTex(),x,y,R(1,2.2),0xffffff,.6,9999);}
 for(let i=0;i<(lite?6:10);i++){const x=R(6,54),y=R(6,46);if(!free(z,x,y)||dist(x,y,30,26)<8)continue;const m=new THREE.Mesh(new THREE.CircleGeometry(R(.4,.9),12),new THREE.MeshStandardMaterial({color:0x0a1418,roughness:.05,metalness:.6,transparent:true,opacity:.75}));m.rotation.x=-Math.PI/2;m.scale.y=R(.6,1);m.position.set(x,.015,y);z.group.add(m);}
 const rub=[];for(let t=0;t<600&&rub.length<(lite?120:220);t++){const x=R(3,57),y=R(3,49);if(!free(z,x,y)||!nearWall(z,x,y))continue;for(let i=0;i<RI(2,4);i++)rub.push([x+R(-.3,.3),y+R(-.3,.3),R(.04,.12)]);}w5Rubble(z,rub);
 /* sokak eşyaları (azaltılmış: daha ferah sokaklar + yüksek FPS) */
 const SP=[['street_lamp_01',2.8],['street_lamp_02',2.8],['wooden_crate_02',.6],['barrel_03',.9],['painted_wooden_bench',.45],['planter_pot_clay',.45],['fire_hydrant',.8],['wooden_picnic_table',.75],['metal_jerrycan',.45],['wicker_basket_02',.3],['wooden_bucket_02',.35],['wooden_ladder',2.2],['cement_bag',.25],['brass_diya_lantern',.4],['propane_tank',1.1],['painted_wooden_stool',.45]];
 let n=0;for(let t=0;t<450&&n<(lite?16:28);t++){const x=R(4,56),y=R(4,48);if(!free(z,x,y)||dist(x,y,30,26)<9)continue;const lamp=chance(.16);if(!lamp&&!nearWall(z,x,y)&&chance(.75))continue;const it=lamp?pick(SP.slice(0,2)):pick(SP.slice(2));const g=new THREE.Group();g.position.set(x,0,y);placeGLB(g,it[0],{h:it[1],ry:R(0,6.28)});z.group.add(g);if(lamp)z.lights.push({x,y:2.6,z:y,c:0xffc070,i:1.2,r:6});n++;}
 /* yeni NPC'ler */
 for(const k in NPC2){const N=NPC2[k];let p=null;for(let t=0;t<200;t++){const x=R(16,44),y=R(16,38);if(free(z,x,y)&&free(z,x+.6,y)&&free(z,x,y+.6)&&dist(x,y,30,26)>8.5){p={x,y};break;}}if(!p)continue;
  const rig=buildRig({rig:'hum',col:N.col,skin:N.skin,eye:0x222222,hood:k==='aras'?0x3a2a5a:null,cloak:k==='murat'?0x1a2a3a:k==='aras'?0x2a1a3a:null,pads:k==='kemal'?0x5a5a60:null,wpn:k==='kemal'?'sword':k==='murat'?'staff':null});
  if(k==='tavsan')rig.root.scale.setScalar(.72);rig.root.position.set(p.x,0,p.y);rig.yaw.rotation.y=Math.atan2(30-p.x,26-p.y);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});
  if(k==='murat'){const L={x:p.x+.4,y:1.8,z:p.y,c:0xffc060,i:1.3,r:5};z.lights.push(L);}
  z.labels.push({x:p.x,y:2.2,z:p.y,t:N.n,sub:''});let li=0;
  z.inter.push({kind:'npc2',x:p.x,z:p.y,r:1.8,label:N.n+' · konuş',g:rig.root,act(){say(N.n,[N.lines[li%N.lines.length]],'#e8c890');li++;rig.yaw.rotation.y=Math.atan2(P.x-p.x,P.z-p.y);sfx('ui_tab');}});}}
{const _sz=switchZone;switchZone=function(z,p){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='town')w5Town(z);}catch(e){console.warn('w5t',e);}return r;};}
XTICK.push(()=>{if(Z&&Z.kind==='town'&&!Z.w5t)try{w5Town(Z);}catch(e){Z.w5t=1;}});
