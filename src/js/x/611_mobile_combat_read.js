/* Mobile only: visual combat grammar. No changes to target selection or hit geometry. */
const MOBILE_COMBAT_READ611=(()=>{
 const mobileDevice=/Android|iPad|iPhone|Mobile/.test(navigator.userAgent), touchDevice='ontouchend' in document&&navigator.maxTouchPoints>0;
 const mobile=()=> (typeof IS_APK!=='undefined'&&IS_APK)||mobileDevice||(touchDevice&&innerWidth<1400);
 let circle,mark,markGeo,badgeGeo;const badgeMat={};
 const poly=(g,pts)=>{const p=new THREE.Shape();p.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)p.lineTo(...pts[i]);p.closePath();g.push(p);};
 function ribbon(shapes,a,b,w){
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
  if(len<.00001)return;
  const nx=-dy*w/len,ny=dx*w/len;
  poly(shapes,[[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]]);
 }
 function contour(o){
  const s=[];
  if(o.shape==='cone'&&o.arc>0&&o.arc<Math.PI*2){
   const pos=(a,r=1)=>[Math.cos(a)*r,Math.sin(a)*r];
   const ring=new THREE.RingGeometry(.974,1,32,1,-o.arc/2,o.arc);
   const q=Math.min(.022,o.arc*.16);
   for(const k of [-1,1])poly(s,[[0,0],pos(k*o.arc/2,.981),pos(k*(o.arc/2-q),.981)]);
   const a=Math.min(.13,o.arc*.25);if(a>.045){ribbon(s,pos(-a,.85),[.968,0],.012);ribbon(s,[.968,0],pos(a,.85),.012);}
   const extra=new THREE.ShapeGeometry(s),v=[];
   for(const geom of [ring,extra]){const pos=geom.attributes.position,idx=geom.index;for(let i=0;i<(idx?idx.count:pos.count);i++){const j=idx?idx.getX(i):i;v.push(pos.getX(j),pos.getY(j),pos.getZ(j));}geom.dispose();}
   return new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(v,3));
  }
  if(o.shape==='line'&&o.w>0&&o.len>0){
   const w=Math.min(.14,.031/o.w),h=Math.min(.13,.055/o.len);
   for(const x of [-.5+w,.5-w])ribbon(s,[x,h],[x,1-h],w);
   for(const y of [h,1-h])poly(s,[[-.5,y-h],[.5,y-h],[.5,y+h],[-.5,y+h]]);
   const head=Math.min(.2,.35/o.len),n=Math.min(.023,.035/o.w,h*.8);
   ribbon(s,[-.24,1-2*h-head],[0,1-2*h],n);ribbon(s,[0,1-2*h],[.24,1-2*h-head],n);
   return new THREE.ShapeGeometry(s);
  }
 }
 const tele0=tele;
 tele=function(o){
  const r=tele0.apply(this,arguments);
  if(o?.own!=='e'||!o.g||!o.fill||!mobile())return r;
  const outside=o.fill.parent?.children[0];
  if(!outside||outside===o.fill)return r;
  const l=o.warn217?.limit;
  const len=l?l.len-l.start:0;
  const g=l?contour(o.shape==="cone"?{shape:o.shape,arc:l.arc}:o.shape==="line"&&!l.sign264?{shape:o.shape,w:l.w,len}:{}):contour(o);
  if(g&&l){if(o.shape==="cone")g.scale(l.r,l.r,1);else{g.scale(l.w,len,1);g.translate(0,l.start,0);}}
  if(g&&outside.isMesh){if(outside.userData.own)outside.geometry.dispose();outside.geometry=g;outside.userData.own=1;}
  if(o.shape==='circle'||o.shape==='ring'){
   circle ||= new THREE.RingGeometry(.956,1,48);
   if(o.shape==='circle'&&outside.geometry===FXG.ring)outside.geometry=circle;
   else if(o.shape==='ring')for(const mesh of outside.children)if(mesh.geometry===FXG.ring)mesh.geometry=circle;
  }
  // Maintain original color/ordering and the timing fill. Increase the crisp edge, not the floor wash.
  outside.traverse(m=>{if(m.isMesh&&m.material)m.material.opacity=Math.max(m.material.opacity,.24);});
  o.fill.material.opacity*=.86;
  return r;
 };
 const spawn0=spawnEnemy;
 spawnEnemy=function(){
  const e=spawn0.apply(this,arguments);
  if(!e?.rig?.root||!mobile()||e.ally||e.pvp||e.boss)return e;
  // Native meshes only: tune armor/robe silhouette, not bones, limbs, scale or fitted models.
  const profile={slammer:[1.12,1,1.08],ranged:[.91,1,.95],summoner:[.94,1.06,1]}[e.d.ai];
  if(profile&&e.rig.chest)for(const mesh of e.rig.chest.children){
   if(mesh.isMesh&&mesh.geometry===RG.torso){mesh.scale.x*=profile[0];mesh.scale.y*=profile[1];mesh.scale.z*=profile[2];break;}
  }
  if(!(e.rar===1||e.rar===2))return e;
  const m=e.rig.root.children.find(v=>v.geometry===FXG.ring&&Math.abs(v.position.y-.03)<.001);
  if(!m||!e.bar)return e;
  // Reuse the rarity ring's draw slot and its material. Its visibility follows the existing health label.
  badgeGeo ||= new THREE.CircleGeometry(.11,4);
  m.geometry=badgeGeo;m.rotation.set(0,0,0);m.scale.set(.78,1,1);m.position.set(-.16,.005,.01);
  /* aynı kademedeki seçkinler tek malzemeyi paylaşır: her biri ayrı çizim ve her katta yeni havuz açmaz */
  if(badgeMat[e.rar])m.material=badgeMat[e.rar];else badgeMat[e.rar]=m.material;
  m.material.opacity=.88;m.renderOrder=e.fg.renderOrder+1;
  e.bar.add(m);
  return e;
 };
 XTICK.push(()=>{
  if(!mobile())return;
  if(typeof LKR!=='undefined'&&LKR)LKR.visible=false;
  if(typeof TG15!=='undefined'&&TG15.ring)TG15.ring.visible=false;
  const recent=performance.now()-TG15.t<DI15B.ringMs?TG15.e:null;
  const valid=e=>e&&!e.dead&&!e.gone&&e.rig?.root?.visible&&Z?.enemies.includes(e);
  const e=valid(INP.lockE)?INP.lockE:valid(TLOCK)?TLOCK:valid(recent)?recent:null;
  if(!e||MODE!=='play'||P?.dead){if(mark)mark.visible=false;return;}
  if(!mark){
   const s=[];
   for(const k of [-1,1]){
    poly(s,[[k*.96,-.36],[k*.96,.36],[k*.87,.36],[k*.87,-.36]]);
    for(const j of [-1,1])poly(s,[[k*.87,j*.36],[k*.63,j*.36],[k*.63,j*.27],[k*.87,j*.27]]);
   }
   markGeo=new THREE.ShapeGeometry(s);
   mark=new THREE.Mesh(markGeo,new THREE.MeshBasicMaterial({color:0xffdeaa,opacity:.74,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
   mark.rotation.x=-Math.PI/2;mark.renderOrder=12;scene.add(mark);
  }
  mark.visible=true;mark.position.set(e.x,.065,e.z);
  mark.scale.setScalar(Math.min(2.4,Math.max(.53,(e.r||.43)*1.67)));
  const c=typeof camera!=='undefined'?camera:null;
  if(c)mark.rotation.z=Math.atan2(c.position.x-e.x,c.position.z-e.z);
 });
 return {mobile,contour};
})();
