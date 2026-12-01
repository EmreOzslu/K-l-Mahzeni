/* ================= ALFA 1.0 · Faz 3: Karakter estetiği — oranlar, sınıf siluetleri, kenar ışığı, duruş; düşman doğuşu ================= */
const LOOK10={geo:{},rimMats:new WeakSet()};
function lg10(k,f){return LOOK10.geo[k]||(LOOK10.geo[k]=f());}
/* sınıf siluet parçaları: uzaktan yalnız siluetle ayırt edilsin */
function classKit10(r,o){const C=o.cls;if(!C||!r.chest||!r.hips)return;const ch=r.chest,hp=r.hips,leg=r.base.hipY;
 const add=(g,m,par,x,y,z,sx,sy,sz,rx,ry,rz)=>{const ms=new THREE.Mesh(g,m);ms.position.set(x,y,z);ms.scale.set(sx,sy,sz);ms.rotation.set(rx||0,ry||0,rz||0);ms.castShadow=true;par.add(ms);return ms;};
 const M=(c,p)=>{const m=mkMat(c,p||{});r.mats.push(m);return m;};
 const cone=lg10('cone',()=>new THREE.ConeGeometry(1,1,18,1,true)),cap=lg10('cap',()=>new THREE.SphereGeometry(1,14,8,0,Math.PI*2,0,1.3)),box=lg10('box',()=>new THREE.BoxGeometry(1,1,1)),cyl=lg10('cyl',()=>new THREE.CylinderGeometry(1,1,1,12,1)),ring=lg10('ring',()=>new THREE.CylinderGeometry(1,.82,1,16,1,true)),spk=lg10('spk',()=>new THREE.ConeGeometry(1,1,6));
 if(C==='sovalye'){const st=M(0x4e4c50,{m:.85,r:.42}),tr=M(0x8a6a2a,{m:.9,r:.3});
  for(const[a,sd]of[[r.armL,-1],[r.armR,1]]){if(!a)continue;add(cap,st,a,sd*.02,.02,0,.2,.15,.21,0,0,sd*.35);add(cap,st,a,sd*.03,-.06,0,.17,.11,.18,0,0,sd*.5);add(box,tr,a,sd*.04,.06,0,.035,.02,.3,0,0,sd*.35);}
  add(ring,st,ch,0,.69,0,.17,.12,.15);/* yaka/gorget */}
 else if(C==='cadi'){const rb=M(0x23305a,{r:.85}),tr=M(0x9a7a3a,{m:.6,r:.4});const hgt=leg+.04;
  r.robe10=add(cone,rb,hp,0,-hgt/2+.02,0,.36,hgt,.32);add(ring,tr,hp,0,-hgt+.06,0,.37,.05,.33);
  add(ring,rb,ch,0,.7,-.02,.2,.2,.17,-.25,0,0);/* yüksek yaka */}
 else if(C==='avci'){const cl=M(0x26301e,{r:.9,ds:1}),lt=M(0x4a3420,{r:.75});
  const pl=lg10('half',()=>{const g=new THREE.PlaneGeometry(1,1,1,4);g.translate(0,-.5,0);return g;});const c=add(pl,cl,ch,-.12,.66,-.17,.3,.78,1,.08,0,.18);c.material.side=THREE.DoubleSide;
  const q=add(cyl,lt,ch,.1,.38,-.2,.06,.42,.06,.25,0,-.35);for(let i=0;i<4;i++)add(box,M(0xd8c8a0),ch,.13+i*.012-.02,.64,-.25+i*.01,.012,.16,.012,.25,0,-.35);
  add(box,lt,ch,0,.3,.17,.36,.035,.03,0,0,.62);}
 else if(C==='rahip'){const rb=M(0x4a0e10,{r:.85}),bn=M(0xd8ccb0,{r:.7});const hgt=leg+.02;
  r.robe10=add(cone,rb,hp,0,-hgt/2+.04,0,.33,hgt,.3);
  for(const[a,sd]of[[r.armL,-1],[r.armR,1]]){if(!a)continue;add(cap,bn,a,sd*.02,.03,0,.17,.1,.17);for(let i=0;i<3;i++)add(spk,bn,a,sd*(.06+i*.05),.1+i*.01,(i-1)*.06,.025,.14-i*.02,.025,0,0,-sd*(.35+i*.25));}
  add(spk,bn,ch,0,.9,-.08,.03,.16,.03,-.3,0,0);}
 else if(C==='arbalet'){const lt=M(0x5a3a1e,{r:.7}),br=M(0xa8843a,{m:.85,r:.35});
  add(box,lt,ch,0,.36,.15,.06,.62,.03,0,0,-.62);add(box,lt,ch,0,.36,-.15,.06,.62,.03,0,0,.62);
  for(let i=0;i<5;i++){const a=-1.2+i*.6;add(box,br,ch,Math.sin(a)*.2,.03,Math.cos(a)*.17,.05,.07,.04,0,a,0);}
  for(const[a,sd]of[[r.armL,-1],[r.armR,1]]){if(!a)continue;add(cap,lt,a,sd*.02,.02,0,.16,.1,.17,0,0,sd*.3);}}}
/* kenar ışığı (yalnız PBR/yüksek profil): siluet karanlıkta ayrılır, neon değil */
function rim10(m,col){if(!m||!m.isMeshStandardMaterial||LOOK10.rimMats.has(m))return;LOOK10.rimMats.add(m);const prev=m.onBeforeCompile;m.onBeforeCompile=function(sh){if(prev)try{prev.call(this,sh);}catch(e){}
 sh.uniforms.rimC10={value:new THREE.Color(col||0xffb070)};sh.fragmentShader='uniform vec3 rimC10;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','{float rr=1.0-clamp(dot(normalize(normal),normalize(vViewPosition)),0.0,1.0);gl_FragColor.rgb+=rimC10*pow(rr,3.0)*0.32;}\n#include <dithering_fragment>');};
 const ck=m.customProgramCacheKey;m.customProgramCacheKey=function(){return (ck?ck.call(this):'')+'|rim10';};m.needsUpdate=true;}
{const _br=buildRig;buildRig=function(o){const r=_br(o);try{if(o&&o.hero&&o.rig==='hum'&&r.head&&r.hips){
  /* oranlar: küçük baş, uzun bacak, ince bel → ~7 kafa boyu */r.head.scale.multiplyScalar(.84);if(r.legL){r.legL.scale.y*=1.14;r.legR.scale.y*=1.14;}r.base.hipY=r.base.hipY*1.14;r.hips.position.y=r.base.hipY;
  if(r.armL){r.armL.scale.y*=1.07;r.armR.scale.y*=1.07;}r.chest.scale.x*=.95;
  if(!LOW)classKit10(r,o);r.hero10=1;
  if(typeof HIGH!=='undefined'&&HIGH){const rc=o.cls==='cadi'?0x8ab8ff:o.cls==='avci'?0xb8e090:o.cls==='rahip'?0xff8a8a:0xffc890;r.root.traverse(x=>{if(x.isMesh&&x.material&&!x.material.transparent)rim10(x.material,rc);});}}}catch(e){console.warn('look10',e);}return r;};}
/* duruş: koşarken öne eğilme, dönüşte viraj yatması, nefes */
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!r.hero10||!r.chest)return;try{const a=clamp((s.spd||0)/2.4,0,1);const yw=r.yaw?r.yaw.rotation.y:0;const dy=angDiff(yw,r.ly10==null?yw:r.ly10);r.ly10=yw;const turn=clamp(dy/Math.max(dt,.001),-6,6);r.bank10=lerp(r.bank10||0,-turn*.025*a,Math.min(1,dt*8));
  if(!s.act){r.chest.rotation.x+=a*.2;r.body.rotation.z=r.bank10;}else r.body.rotation.z=lerp(r.body.rotation.z,0,Math.min(1,dt*10));
  if(r.robe10&&r.legL){r.robe10.rotation.x=(r.legR.rotation.x-r.legL.rotation.x)*.08-a*.12;}}catch(e){}};}
/* düşman doğuşu: zeminden 300 ms'de yükselir */
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&e.rig&&!(o&&o.boss)&&MODE==='play'&&Z===z&&z.kind!=='town'&&!e.pvp){e.rise10=0;e.rig.root.position.y=-.9;if(typeof smoke==='function')smoke(e.x,.1,e.z,3);}}catch(x){}return e;};}
{const _rn=render;render=function(){try{if(Z&&Z.enemies){const dt=1/60;for(const e of Z.enemies){if(e.rise10==null||!e.rig)continue;e.rise10+=dt;const k=Math.min(1,e.rise10/.3);e.rig.root.position.y=-(1-k)*(1-k)*.9;if(k>=1){e.rise10=null;e.rig.root.position.y=0;}}}}catch(x){}return _rn.apply(this,arguments);};}
