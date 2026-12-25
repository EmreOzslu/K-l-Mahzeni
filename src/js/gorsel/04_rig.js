/* ================= İSKELET: prosedürel rig (buildRig), silah modelleri (setWeapon), temel animasyon (animRig), malzeme yardımcıları (mkMat) ================= */
const RG={box:new THREE.BoxGeometry(1,1,1),sph:new THREE.SphereGeometry(1,14,10),cyl:new THREE.CylinderGeometry(1,1,1,10),cone:new THREE.ConeGeometry(1,1,10),
 coneO:new THREE.ConeGeometry(1,1,12,1,true),torso:new THREE.CylinderGeometry(.27,.21,.62,10),oct:new THREE.OctahedronGeometry(1,0),blob:new THREE.CircleGeometry(.5,20),
 bow:new THREE.TorusGeometry(.42,.025,4,14,Math.PI),tor:new THREE.TorusGeometry(1,.12,6,18)};
/* Tek, ortak temas gölgesi. Merkez koyu, kenar zemine karışır. */
const blobMat=(()=>{
 const cv=document.createElement('canvas');cv.width=cv.height=64;
 const c=cv.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);
 g.addColorStop(0,'#000');g.addColorStop(.42,'rgba(0,0,0,.84)');g.addColorStop(.76,'rgba(0,0,0,.36)');g.addColorStop(1,'transparent');
 c.fillStyle=g;c.fillRect(0,0,64,64);
 return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,opacity:.71,depthWrite:false});
})();
function mkMat(col,o){o=o||{};if(col==null)col=0xffffff;if(!HIGH)return new THREE.MeshLambertMaterial({color:col,map:o.nomap?null:TEX.grime,emissive:o.e||0,emissiveIntensity:o.ei!=null?o.ei:1,transparent:!!o.t,opacity:o.op!=null?o.op:1,side:o.ds?THREE.DoubleSide:THREE.FrontSide});return new THREE.MeshStandardMaterial({color:col,map:o.nomap?null:TEX.grime,roughness:o.r!=null?o.r:.82,metalness:o.m||0,emissive:o.e||0,emissiveIntensity:o.ei!=null?o.ei:1,transparent:!!o.t,opacity:o.op!=null?o.op:1,side:o.ds?THREE.DoubleSide:THREE.FrontSide});}
function mesh(g,m,par,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);if(sx!=null)o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);par.add(o);return o;}
function weaponMesh(m,col){
 const g=new THREE.Group(),metal=mkMat(col||0xa8a8b0,{m:.75,r:.32}),wood=mkMat(0x5a3a22),dark=mkMat(0x2a2420,{m:.4}),glow=new THREE.MeshBasicMaterial({color:col||0xff8a3c});
 switch(m){
  case'axe':mesh(RG.box,wood,g,0,0,.35,.05,.05,.85);mesh(RG.box,metal,g,0,.12,.66,.04,.32,.24);break;
  case'dagger':mesh(RG.box,metal,g,0,0,.3,.05,.02,.46);mesh(RG.box,dark,g,0,0,.06,.17,.04,.04);break;
  case'mace':mesh(RG.box,wood,g,0,0,.32,.06,.06,.72);mesh(RG.oct,metal,g,0,0,.72,.17);break;
  case'staff':mesh(RG.box,wood,g,0,0,.4,.05,.05,1.5);mesh(RG.sph,glow,g,0,0,1.18,.1);break;
  case'wand':mesh(RG.box,mkMat(0xd8ccb0),g,0,0,.25,.04,.04,.55);mesh(RG.sph,glow,g,0,0,.55,.065);break;
  case'hammer':mesh(RG.box,wood,g,0,0,.5,.08,.08,1.25);mesh(RG.box,metal,g,0,0,1.12,.55,.34,.34);break;
  case'bow':{const b=mesh(RG.bow,wood,g,0,0,.05);b.rotation.y=Math.PI/2;b.rotation.x=Math.PI/2;b.scale.setScalar(1.4);break;}
  case'scythe':{mesh(RG.box,mkMat(0x2a1a14),g,0,0,.5,.05,.05,1.6);const bl=mesh(RG.box,metal,g,0,-.25,1.22,.03,.55,.12);bl.rotation.x=.5;mesh(RG.box,metal,g,0,-.5,1.05,.03,.12,.3).rotation.x=1.1;break;}
  case'xbow':{const st=mesh(RG.box,wood,g,0,0,.22,.07,.08,.78);mesh(RG.box,metal,g,0,.02,.55,.62,.05,.06);mesh(RG.box,dark,g,0,.06,.3,.04,.04,.5);mesh(RG.box,metal,g,0,.0,-.1,.06,.12,.18);
   [-1,1].forEach(sd=>{const a=mesh(RG.box,metal,g,sd*.3,.02,.5,.04,.04,.14);a.rotation.y=sd*.5;});mesh(RG.box,glow,g,0,.07,.62,.015,.015,.3);break;}
  case'orb':{mesh(RG.sph,glow,g,0,.05,.12,.13);mesh(RG.tor,metal,g,0,.05,.12,.16,.16,.16);break;}
  case'great':mesh(RG.box,metal,g,0,0,.85,.1,.03,1.4);mesh(RG.box,dark,g,0,0,.12,.36,.06,.08);mesh(RG.box,wood,g,0,0,-.06,.06,.06,.28);break;
  default:mesh(RG.box,metal,g,0,0,.56,.07,.025,.86);mesh(RG.box,dark,g,0,0,.1,.28,.05,.06);mesh(RG.box,wood,g,0,0,-.04,.05,.05,.2);
 }
 return g;
}
function buildRig(o){
 const r={kind:o.rig,mats:[],ph:Math.random()*6,pose:o.pose,base:{hipY:.62,chX:0}};
 const root=new THREE.Group(),yaw=new THREE.Group(),body=new THREE.Group();root.add(yaw);yaw.add(body);Object.assign(r,{root,yaw,body});
 const wr=o.rig==='wraith';
 const M=mkMat(o.col,wr?{t:1,op:.82,ds:1,e:o.col,ei:.25}:{m:o.rig==='golem'?.2:0}),S=o.skin!=null?mkMat(o.skin):M,E=new THREE.MeshBasicMaterial({color:o.eye||0xffffff});
 r.mats.push(M);if(S!==M)r.mats.push(S);r.eye=E;const dark=mkMat(0x241a14);r.mats.push(dark);
 const sc=o.sc||1;
 if(o.rig==='beast'){
  const tr=new THREE.Group();body.add(tr);r.hips=tr;r.base.hipY=0;
  mesh(RG.box,M,tr,0,.62,0,.38,.34,.95);mesh(RG.box,M,tr,0,.7,.28,.42,.3,.4);
  const hd=new THREE.Group();hd.position.set(0,.8,.52);tr.add(hd);r.head=hd;r.chest=hd;
  mesh(RG.box,M,hd,0,0,.12,.27,.25,.36);mesh(RG.box,S,hd,0,-.05,.34,.16,.13,.22);mesh(RG.box,E,hd,-.08,.05,.3,.05,.035,.03);mesh(RG.box,E,hd,.08,.05,.3,.05,.035,.03);
  mesh(RG.cone,M,hd,-.09,.17,0,.05,.14,.05);mesh(RG.cone,M,hd,.09,.17,0,.05,.14,.05);
  r.legs4=[[-.15,.34],[.15,.34],[-.15,-.34],[.15,-.34]].map(([x,z])=>{const l=new THREE.Group();l.position.set(x,.5,z);tr.add(l);mesh(RG.box,M,l,0,-.24,0,.11,.48,.11);mesh(RG.box,dark,l,0,-.48,.03,.12,.05,.16);return l;});
  if(o.long){tr.scale.set(1,1.15,1.25);hd.position.set(0,1.05,.68);hd.rotation.x=-.3;}
  if(o.tusks){const tm=mkMat(0xe8e0c8);r.mats.push(tm);[-1,1].forEach(sd=>{const t=mesh(RG.cone,tm,hd,sd*.1,-.08,.42,.03,.18,.03);t.rotation.x=-1.2;});}
  if(o.mane){mesh(RG.box,new THREE.MeshBasicMaterial({color:o.mane}),hd,0,.12,-.1,.06,.12,.4);}
  const tl=new THREE.Group();tl.position.set(0,.72,-.48);tr.add(tl);mesh(RG.box,M,tl,0,0,-.2,.06,.06,.42);tl.rotation.x=-.5;r.tail=tl;
 }else{
  const tw=o.rig==='skel'?.6:o.rig==='golem'?1.6:1;
  const hips=new THREE.Group();hips.position.y=.62;body.add(hips);r.hips=hips;
  const chest=new THREE.Group();hips.add(chest);r.chest=chest;
  if(o.rig==='skel'){mesh(RG.cyl,M,chest,0,.3,0,.045,.62,.045);for(let i=0;i<3;i++)mesh(RG.box,M,chest,0,.2+i*.13,.02,.34-i*.03,.035,.2);mesh(RG.box,M,chest,0,-.02,0,.3,.08,.16);}
  else if(o.rig==='golem'){mesh(RG.box,M,chest,0,.36,0,.92,.72,.58);mesh(RG.box,M,chest,0,.1,0,.7,.25,.48);mesh(RG.box,new THREE.MeshBasicMaterial({color:o.eye}),chest,0,.4,.3,.26,.22,.03);
   for(let i=0;i<5;i++)mesh(RG.oct,M,chest,R(-.4,.4),R(.5,.8),R(-.25,.1),R(.08,.16));}
  else{mesh(RG.torso,M,chest,0,.3,0,tw,1,tw*.8);const bltM=o.beltC?mkMat(o.beltC,{m:.5,r:.5}):dark;if(o.beltC){r.mats.push(bltM);const bk=mkMat(0xd4a040,{m:.9,r:.25,e:0x302000});r.mats.push(bk);mesh(RG.box,bk,chest,0,.02,.18*tw,.1,.1,.03);}mesh(RG.box,bltM,chest,0,.02,0,.5*tw,.09,.36*tw);if(o.rig!=='robe'&&!wr)mesh(RG.box,M,chest,0,-.05,0,.42,.16,.28);}
  const hd=new THREE.Group();hd.position.y=o.rig==='golem'?.72:.76;chest.add(hd);r.head=hd;
  if(o.rig==='golem'){mesh(RG.box,M,hd,0,0,.12,.28,.22,.26);mesh(RG.box,E,hd,-.07,.02,.26,.06,.04,.02);mesh(RG.box,E,hd,.07,.02,.26,.06,.04,.02);}
  else{mesh(RG.sph,S,hd,0,0,0,o.rig==='skel'?.15:.17,o.rig==='skel'?.17:.2,o.rig==='skel'?.16:.18);if(o.rig==='skel')mesh(RG.box,S,hd,0,-.13,.05,.12,.05,.1);
   mesh(RG.box,E,hd,-.065,.02,.15,.055,.035,.03);mesh(RG.box,E,hd,.065,.02,.15,.055,.035,.03);}
  if(o.helm){const hm=mkMat(o.helm,{m:.7,r:.35,e:o.helmE||0,ei:o.helmE?.25:0});r.mats.push(hm);mesh(RG.sph,hm,hd,0,.04,-.01,.2,.19,.21);mesh(RG.box,hm,hd,0,.0,.17,.03,.16,.03);
   if(o.helmS==='crest'){const pm=mkMat(0x8a1a10,{ds:1});r.mats.push(pm);mesh(RG.box,pm,hd,0,.22,-.04,.04,.12,.3);}
   if(o.helmS==='horn'){[-1,1].forEach(sd=>{const h=mesh(RG.cone,hm,hd,sd*.17,.14,0,.05,.26,.05);h.rotation.z=-sd*.9;h.rotation.x=-.3;});const g=new THREE.MeshBasicMaterial({color:o.helmE||0xffa040});mesh(RG.box,g,hd,0,.02,.205,.16,.025,.01);}}
  if(o.amulet){const am=new THREE.MeshBasicMaterial({color:o.amulet});mesh(RG.oct,am,chest,0,.46,.2*tw+.02,.045);}
  if(o.antlers){const am=mkMat(0x6a5a40);r.mats.push(am);[-1,1].forEach(sd=>{const a=mesh(RG.cyl,am,hd,sd*.18,.3,0,.03,.45,.03);a.rotation.z=-sd*.6;const b=mesh(RG.cyl,am,hd,sd*.32,.45,.06,.025,.3,.025);b.rotation.z=-sd*.2;b.rotation.x=.4;});}
  if(o.bloat)mesh(RG.sph,M,chest,0,.28,.08,.36,.34,.32);
  if(o.horns){const hm=mkMat(0x2a1a10);r.mats.push(hm);[-1,1].forEach(sd=>{const h=mesh(RG.cone,hm,hd,sd*.12,.16,0,.05,.22,.05);h.rotation.z=-sd*.5;});}
  if(o.hood){const hm=mkMat(o.hood,{ds:1});r.mats.push(hm);mesh(RG.sph,hm,hd,0,.03,-.02,.215,.215,.22);}
  if(o.crown){const g=mkMat(0xd4a030,{m:.8,r:.3,e:0x402000});r.mats.push(g);mesh(RG.cyl,g,hd,0,.2,0,.15,.08,.15);for(let i=0;i<5;i++){const a=i/5*6.28;mesh(RG.cone,g,hd,Math.cos(a)*.13,.3,Math.sin(a)*.13,.035,.12,.035);}}
  if(o.cloak){const cm=mkMat(o.cloak,{ds:1});r.mats.push(cm);const c=mesh(RG.coneO,cm,chest,0,.05,-.07,.4,1.15,.36);c.rotation.x=.08;}
  if(o.pads){const pm=mkMat(o.pads,{m:.6,r:.4});r.mats.push(pm);const ps=o.padsBig?1.35:1;mesh(RG.sph,pm,chest,-.3*tw,.56,0,.13*ps,.09*ps,.13*ps);mesh(RG.sph,pm,chest,.3*tw,.56,0,.13*ps,.09*ps,.13*ps);
   if(o.padsBig)[-1,1].forEach(sd=>{const sp=mesh(RG.cone,pm,chest,sd*.34*tw,.66,0,.035,.14,.035);sp.rotation.z=-sd*.5;});}
  const mkArm=sd=>{const a=new THREE.Group();a.position.set(sd*(.33*tw+.03),o.rig==='golem'?.62:.55,0);chest.add(a);
   if(o.rig==='golem'){mesh(RG.box,M,a,0,-.2,0,.3,.42,.3);mesh(RG.box,M,a,0,-.6,0,.34,.45,.34);mesh(RG.box,M,a,0,-.92,.02,.3,.24,.32);}
   else{const lm=(o.rig==='robe'||wr)?M:S;mesh(RG.box,o.rig==='skel'?M:(o.rig==='robe'||wr?M:M),a,0,-.15,0,.12*Math.max(tw,.7),.32,.12);mesh(RG.box,lm,a,0,-.43,0,.1,.3,.1);mesh(RG.sph,lm,a,0,-.6,0,.065);
    if(o.gloves){const gm=mkMat(o.gloves,{m:.6,r:.4});r.mats.push(gm);mesh(RG.box,gm,a,0,-.5,0,.14,.16,.14);mesh(RG.box,gm,a,0,-.61,.01,.1,.08,.11);}}
   const h=new THREE.Group();h.position.y=o.rig==='golem'?-.95:-.6;a.add(h);return[a,h];};
  [r.armL,r.handL]=mkArm(-1);[r.armR,r.handR]=mkArm(1);
  if(o.rig==='robe'||wr){r.base.hipY=.6;const rb=mesh(wr?RG.coneO:RG.cone,M,hips,0,-.08,0,.44,1.06,.44);if(wr)r.float=1;}
  else{const mkLeg=sd=>{const l=new THREE.Group();l.position.set(sd*.13*Math.min(tw,1.2),0,0);hips.add(l);const lw=o.rig==='golem'?.26:.14;
    const btM=o.boots?mkMat(o.boots,{m:.5,r:.5}):dark;if(o.boots)r.mats.push(btM);mesh(RG.box,o.rig==='skel'?M:M,l,0,-.17,0,lw,.34,lw);mesh(RG.box,o.rig==='skel'?M:btM,l,0,-.45,0,lw*(o.boots?1.05:.86),.3,lw*(o.boots?1.05:.86));mesh(RG.box,btM,l,0,-.6,.04,lw*(o.boots?1.15:1),.07,lw*1.7);return l;};
   r.legL=mkLeg(-1);r.legR=mkLeg(1);}
  if(o.pose==='hunch')r.base.chX=.45;
  if(o.wpn){const w=weaponMesh(o.wpn,o.wcol);r.handR.add(w);r.weapon=w;}
  if(o.bow){const w=weaponMesh('bow');r.handL.add(w);}
 }
 const bl=mesh(RG.blob,blobMat,root,0,.015,0,sc*1.25);bl.rotation.x=-Math.PI/2;
 body.scale.setScalar(sc);r.sc=sc;
 return r;
}
const buildNativeRig545=buildRig; // isolated creature paint must not warm the stock spawn caches
function setWeapon(r,m,col){if(r.weapon){r.weapon.parent&&r.weapon.parent.remove(r.weapon);r.weapon.traverse(o=>o.material&&o.material.dispose());}r.weapon=weaponMesh(m,col);(m==='bow'||m==='orb'?r.handL:r.handR).add(r.weapon);r.bowHand=m==='bow';r.xbow=m==='xbow';}
// Anlık tüketilen üst/alt örnekler birbirinden ayrı; iskelete nesne tutulmaz.
const poseFull04={},poseFeet04={};
function animRig(r,dt,s){
 r.ph+=dt*Math.max(s.spd,0)*2.5;const a=clamp(s.spd/2.4,0,1),sw=Math.sin(r.ph),cw=Math.cos(r.ph);
 if(r.kind==='beast'){r.legs4.forEach((l,i)=>{l.rotation.x=Math.sin(r.ph+(i<2?0:Math.PI)+(i%2)*.4)*.8*a;});r.hips.position.y=Math.abs(cw)*.07*a;r.tail.rotation.y=Math.sin(s.T*6)*.4;
  let hx=0;if(s.act){const t=clamp(s.actT/s.actDur,0,1);hx=Math.sin(t*Math.PI)*.5;r.head.position.z=.52+Math.sin(t*Math.PI)*.25;}else r.head.position.z=.52;r.head.rotation.x=hx-s.hurt*.4;return;}
 let aL=-sw*.55*a,aR=sw*.55*a,aLz=.08,aRz=-.08,chX=r.base.chX,chY=0,chZ=0,bY=0,bSp=0,bFw=0,kn=0,kk=0,hdX=0;const hb=Math.abs(cw)*.05*a;
 if(r.xbow&&!s.act){aL=-1.05+sw*.06*a;aR=-1.15+sw*.06*a;}
 if(r.pose==='zombie'){aL=-1.35+sw*.12;aR=-1.3-sw*.12;}
 if(r.holdStaff&&!s.act){aR=-.5+sw*.1;}
 if(s.act){const t=clamp(s.actT/s.actDur,0,1);
  if(s.act==='swing'){if(t<.3){const e=t/.3;aR=lerp(aR,-2.6,e);chY=lerp(0,.55,e);}else{const k=easeOut((t-.3)/.7);aR=lerp(-2.6,.7,k);chY=lerp(.55,-.6,k);}aRz=-.35;}
  else if(s.act==='claw'){const k=Math.sin(t*Math.PI);aL=-1.8*k-.2;aR=-1.6*k-.4;chX+=.25*k;}
  else if(s.act==='cast'){const k=Math.sin(t*Math.PI);aL=aR=-1.25-k*.7;aLz=.3;aRz=-.3;chX-=.12*k;}
  else if(s.act==='slam'){if(t<.45){const e=easeOut(t/.45);aL=aR=lerp(0,-3,e);chX=lerp(chX,-.25,e);}else{const k=easeOut((t-.45)/.55);aL=aR=lerp(-3,.5,k);chX=lerp(-.25,.55,k);}}
  else if(s.act==='shoot'){aL=-1.55;aR=-1.45+t*.25;aRz=.35;aLz=-.05;}
  else if(ANIMS[s.act]){const keys=ANIMS[s.act],p=poseAt(keys,t,poseFull04),f=Number.isFinite(s.actFeetT)?clamp(s.actFeetT/s.actDur,0,1):t;
   const lower=Math.abs(t-f)>.0001?poseAt(keys,f,poseFeet04):p;if(p.aL!==undefined)aL=p.aL;if(p.aR!==undefined)aR=p.aR;if(p.aLz!==undefined)aLz=.08+p.aLz;if(p.aRz!==undefined)aRz=-.08+p.aRz;
   chX+=p.chX;chY=p.chY;chZ=p.chZ;bY=lower.y;bSp=lower.sp;bFw=lower.fw;kn=lower.lg;kk=lower.lk;hdX=p.hd;}
 }
 chX-=s.hurt*.55;
 r.armL.rotation.set(aL,0,aLz);r.armR.rotation.set(aR,0,aRz);r.chest.rotation.set(chX,chY,chZ);
 if(!r.float){r.body.position.y=bY;}r.body.position.z=bFw;r.body.rotation.y=bSp;r.head.rotation.x=hdX;r.chest.scale.y=1+Math.sin(s.T*2.2+r.ph)*.015;
 if(r.legL){r.legL.rotation.x=sw*.75*a-kn*1.15;r.legR.rotation.x=-sw*.75*a+kn*.55+kk;}
 r.hips.position.y=r.base.hipY+hb-kn*.2;
 if(r.float)r.body.position.y=.22+Math.sin(s.T*2+r.ph)*.08;
}
function disposeRig(r){r.root.traverse(o=>{if(o.material&&o.material!==blobMat&&o.material.dispose)o.material.dispose();});}
