/* İşçilik, mevcut eşya modeli üzerinde ayrı katmandır. Kalıp, iskelet,
   silah ucu ve eşsiz eşyaların tetikleyicileri değişmez. */
const FINISH424=(()=>{
 const cache=new Map(),hot=[1,.48,.13],ice=[.31,.75,1];
 let material,last=-Infinity,zone;
 function make(cls,slot,rank,ref){
  const key=cls+slot+rank;
  if(cache.has(key))return cache.get(key);
  const T=THREE,witch=cls==='cadi',weapon=slot==='weapon';
  const row=GEAR223.rows[cls],shoulder=row[1],head=row[2],z0=row[3];
  const pos=[],rgb=[],skin=[],weight=[],index=[];
  const bones=ref?.skeleton?.bones;
  const bone=name=>bones?.findIndex(b=>b.name===name)??-1;
  const dark=witch?0x28324a:0x352a27;
  const metal=rank<3?0x93745c:witch?0x668db1:0x697985;
  const rim=rank<3?0xb89875:rank<5?0xc7d2d4:witch?0xcaf5ff:0xffca72;
  const gem=witch?0x55d4ff:0xff6b25;
  const color=new T.Color();
  // A folded diamond with an emphasized ridge. Upper-arm blends keep
  // the extensions with their shoulder instead of the camera.
  function fold(a,b,width,depth,hue,joint,arm=-1,mix=0){
   const base=pos.length/3,dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];
   const len=Math.hypot(dx,weapon?dz:dy)||1;
   const x=a[0]+dx*.43,y=a[1]+dy*.43,z=a[2]+dz*.43;
   function point(x,y,z,c,f){
    color.setHex(c).convertSRGBToLinear();
    pos.push(x,y,z);rgb.push(color.r*f,color.g*f,color.b*f);
    if(!weapon){
     skin.push(joint,Math.max(0,arm),0,0);
     const w=arm<0?0:mix;weight.push(1-w,w,0,0);
    }
   }
   point(...a,dark,1);point(...b,rim,1.24);
   for(const sign of [-1,1]){
    const w=sign*width/len;
    point(x-(weapon?dz:dy)*w,y+(weapon?0:dx*w),z+(weapon?dx*w:0),hue,sign<0?.65:1);
   }
   point(x,y+(weapon?depth:0),z+(weapon?0:depth),hue,1.32);
   point(x,y-(weapon?depth:0),z-(weapon?0:depth),dark,1);
   for(const i of [0,1])for(const j of [2,3])for(const k of [4,5]){
    if((i+j+k)%2)index.push(base+i,base+j,base+k);
    else index.push(base+i,base+k,base+j);
   }
  }
  if(weapon){
   // Remain inside the existing model's first 18 cm so the tip sample is unaffected.
   const span=.052+.018*rank;
   for(const s of [-1,1]){
    fold([0,0,.085],[s*span,0,witch?.155:.05],.023,.022,metal);
    if(rank>=3)fold([s*span*.48,0,.083],[s*span*.83,0,.159],.015,.012,rim);
    if(rank>=5)fold([s*.028,0,.072],[s*span*.64,0,.011],.013,.015,metal);
   }
   fold([0,0,.048],[0,0,.123],.024,.04,rank>=4?gem:rim);
  }else if(slot==='armor'){
   const spine=bone('spine_03');if(spine<0)return null;
   const y=shoulder+.028,w=witch?.168:.204;
   for(const s of [-1,1]){
    const arm=bone(s>0?'upperarm_l':'upperarm_r');
    const count=rank<3?1:rank<5?2:3;
    for(let i=0;i<count;i++){
     const x=w+.013*i,z=.092-i*.047;
     const sweep=witch?.051+.013*rank:.085+.018*rank;
     const rise=witch?.032*rank:.012*rank;
     fold([s*(x-.075),y-.051,z],[s*(x+sweep),y+rise-i*.034,z-.053],
      witch?.028:.049,.054,i===1?rim:metal,spine,arm,.30+i*.10);
    }
    if(rank>=4)fold([s*.10,y-.075,.158],[s*(w+.05),y+.022,.12],.015,.014,rim,spine);
    if(rank===6)fold([s*(w+.03),y+.018,.083],[s*(w+.114),y+(witch?.24:.14),.032],.019,.027,gem,spine,arm,.27);
   }
   fold([0,y-.17,.219],[0,y-.067,.222],.046,.021,rank>=3?gem:rim,spine);
  }else{
   const h=bone('head');if(h<0)return null;
   const w=witch?.109:.129;
   for(const s of [-1,1]){
    fold([s*w*.7,head+.021,z0+.09],[s*(w+.012*rank),head+.072+.023*rank,z0-.02],.024,.031,metal,h);
    if(rank>=3)fold([s*w*.72,head+.076,z0+.06],[s*(w+.016*rank),head+.068,z0-.07],.019,.022,rim,h);
    if(rank>=5)fold([s*.047,head+.094,z0+.064],[s*(witch?.101:.06),head+.215,z0],.024,.021,rim,h);
   }
   if(rank===6)fold([0,head+.067,z0+.122],[0,head+.26,z0+.034],.032,.028,gem,h);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  if(!weapon){
   g.setAttribute('skinIndex',new T.Uint16BufferAttribute(skin,4));
   g.setAttribute('skinWeight',new T.Float32BufferAttribute(weight,4));
  }
  g.setIndex(index);g.computeVertexNormals();g.computeBoundingSphere();
  cache.set(key,g);return g;
 }
 function fit(r,K,slot,it){
  const rank=rank424(it);
  const weapon=slot==='weapon',ref=weapon?r.weapon:K.parts['kg_'+slot];
  let mesh=K.finish424?.[slot];
  if(!rank||!ref||(!weapon&&!ref.isSkinnedMesh)||it.slot!==slot){
   if(mesh)mesh.visible=false;
   return;
  }
  if(!mesh||mesh.userData.rank424!==rank||mesh.userData.ref424!==ref.id){
   const g=make(r.kgc,slot,rank,ref);
   if(!g){if(mesh)mesh.visible=false;return;}
   if(!material)material=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:28,side:THREE.DoubleSide});
   if(!mesh){
    mesh=weapon?new THREE.Mesh(g,material):ref.clone(false);
    mesh.name='finish424_'+slot;mesh.userData={ol:1};mesh.frustumCulled=false;
    mesh.castShadow=false;mesh.receiveShadow=false;mesh.material=material;
    (K.finish424||(K.finish424={}))[slot]=mesh;
   }
   mesh.geometry=g;mesh.userData.rank424=rank;mesh.userData.ref424=ref.id;
   if(!weapon)mesh.bind(ref.skeleton,ref.bindMatrix);
  }
  const parent=weapon?ref:ref.parent;
  if(parent&&mesh.parent!==parent)parent.add(mesh);
  mesh.visible=weapon||ref.visible||!!K.forged223?.[slot]?.visible;
 }
 const before=eq170;
 eq170=function(r,K){
  const out=before.apply(this,arguments);
  if(r.kgc!=='sovalye'&&r.kgc!=='cadi')return out;
  const E=P?.rig===r&&P.cls===r.kgc&&MODE==='play'?P.eq:null;
  if(E||K.finish424){
   fit(r,K,'armor',E?.armor);fit(r,K,'helm',E?.helm);fit(r,K,'weapon',E?.weapon);
  }
  return out;
 };
 // One real local hit per short window. No second damage, light or random draw.
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!o?.local272||s?.cosm||!(dmg>0)||!P||P.dead||Z?.kind!=='dungeon'||NET.cosm||NET.tg||
   (P.cls!=='sovalye'&&P.cls!=='cadi')||e.pvp!=null||LOW||FGOV.lv>=2||SET.nf12||
   !FX13.on||!+SET.impact||KOR182.reduce.matches)return;
  const rank=rank424(P.eq?.weapon);
  if(rank<2||(zone===Z&&T>=last&&T-last<.15))return;
  zone=Z;last=T;
  const mage=P.cls==='cadi',n=rank+1,dir=Math.atan2(e.x-P.x,e.z-P.z);
  for(let i=0;i<n;i++){
   const a=dir+(i/(n-1)-.5)*(mage?4.8:2.4),v=.72+.2*rank;
   PA.emit(e.x,.9,e.z,Math.sin(a)*v,mage?1+i%3:1.9+i%3*.4,Math.cos(a)*v,
    .105+rank*.022,.037+rank*.005,mage?ice:hot,mage?-2:-10,1,0,.76);
  }
 });
 return {cache};
})();
