/* 251 · Legendary cloth by class. The metal and normal cape do not share these morphs. */
const CLOTH251=(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // [fabric, selvedge, omega, inertia, idle cadence, armor ribbons, helmet ribbons].
 // Ribbon: [centerX, bottomX, topY offset, length, top width, tip width, hem, travel].
 const profiles={
  // Heavy coat braces. Thin rear ties are independent of the steel crest.
  sovalye:[0x4d2929,0xab7954,9,.55,1.18,
   [[-.068,-.061,.039,.249,.070,.058,.017,.68],[.068,.066,.039,.249,.070,.058,.017,.68]],
   [[-.029,-.043,-.018,.102,.025,.018,.013,.62],[.027,.040,-.019,.098,.024,.017,.013,.60]]],
  bekci:[0x4e412b,0x938057,7,.46,1.04,
   [[.009,.002,.050,.252,.111,.079,.023,.74]],
   [[.055,.079,-.019,.104,.042,.027,.012,.53]]],
  avci:[0x38483b,0x7c8961,15,.86,2.07,
   [[-.089,-.145,.039,.211,.061,.026,.025,.87],[.081,.092,.029,.144,.041,.022,.019,.63]],
   [[-.020,-.051,-.010,.137,.037,.022,.029,.85],[.035,.066,-.010,.118,.024,.014,.021,.72]]],
  arbalet:[0x3c4349,0xa59173,12,.60,1.32,
   [[-.093,-.107,.038,.166,.072,.051,.015,.64],[.049,.078,.039,.209,.054,.026,.025,.71]],
   [[.034,.065,-.020,.090,.035,.024,.011,.59]]],
  rahip:[0x482f35,0x9a7b67,8,.72,1.27,
   [[-.005,-.019,.046,.318,.083,.066,.035,.88],[-.094,-.125,.027,.196,.033,.016,.025,.74]],
   [[-.033,-.044,-.011,.157,.032,.024,.010,.77],[.030,.051,-.007,.139,.029,.020,.013,.73]]],
  rahibe:[0x512b39,0x966e62,13,.68,1.42,
   [[-.061,-.067,.045,.293,.067,.057,.020,.91],[.058,.071,.043,.242,.046,.037,.029,.63]],
   [[-.034,-.048,-.009,.128,.030,.022,.013,.69],[.018,.036,-.010,.109,.022,.016,.015,.52]]],
  dansci:[0x3e3557,0x9683a8,17,1.08,2.42,
   [[.088,-.042,.031,.254,.055,.035,.036,1.0],[-.076,-.102,.010,.174,.024,.013,.016,.72]],
   [[.059,.107,.008,.144,.028,.015,.020,.98]]],
  cadi:[0x273a48,0x759396,10,.81,1.63,
   [[-.087,-.119,.043,.283,.047,.027,.037,1.0],[.078,.118,.033,.228,.042,.025,.031,.76]],
   [[-.045,-.081,.000,.160,.025,.013,.021,.82],[.033,.057,-.010,.128,.025,.014,.025,.64]]]
 };
 const sections=[0,.08,.23,.44,.68,.86,1],across=[-1,-.8,0,.8,1];
 const material=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,vertexColors:true,roughness:.95,envMapIntensity:.40});
 const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
 let state=null;
 function geometry(cls,profile,ref){
  const [wa,,head,z]=GEAR223.rows[cls],ids=ref.skeleton.bones.map(b=>b.name);
  const [pelvis,spine,headBone]=['pelvis','spine_01','head'].map(k=>ids.indexOf(k));
  if(Math.min(pelvis,spine,headBone)<0)return null;
  const p=[],color=[],index=[],skin=[],weight=[],lag=[],sway=[];
  const fabric=new THREE.Color(profile[0]).convertSRGBToLinear(),edge=new THREE.Color(profile[1]).convertSRGBToLinear();
  function ribbons(defs,helmet){
   for(const [x0,x1,y0,len,w0,w1,cut,travel] of defs){
    const first=p.length/3;
    for(const [i,u] of sections.entries())for(const [j,k] of across.entries()){
     const x=x0+(x1-x0)*u+(w0+(w1-w0)*u)*k*.5;
     const y=(helmet?head:wa)+y0-len*u+cut*u**4*(k+.42*Math.sin(j*1.9));
     const zz=helmet?z-.125-.105*u-.012*(1-k*k):.216+.061*u+.016*(1-k*k);
     p.push(x,y,zz);
     const c=j===0||j===4||i===6?edge:fabric,shade=(j===2?.74:1.06)+.14*Math.cos(u*7+k*2);
     color.push(c.r*shade,c.g*shade,c.b*shade);
     skin.push(helmet?headBone:pelvis,helmet?headBone:spine,0,0);
     const bias=helmet?0:.78*(1-u)**2;
     weight.push(1-bias,bias,0,0);
     const f=travel*u*u,sg=helmet?-1:1;
     // Anchor rows' displacement is exactly zero. Tip can trail, lift, and curl to the side.
     lag.push(0,len*.16*f,sg*len*.29*f);
     sway.push(len*.34*f,cut*k*f,sg*len*.13*f*k);
    }
    for(let i=1;i<sections.length;i++)for(let j=1;j<across.length;j++){
     const a=first+(i-1)*across.length+j-1,b=a+1,c=b+across.length,d=c-1;
     index.push(a,c,b,a,d,c);
    }
   }
  }
  ribbons(profile[5],false);const armorCount=index.length;
  ribbons(profile[6],true);
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(skin,4));
  g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(weight,4));
  g.setIndex(index);
  g.morphTargetsRelative=true;
  g.morphAttributes.position=[new THREE.Float32BufferAttribute(lag,3),new THREE.Float32BufferAttribute(sway,3)];
  g.computeVertexNormals();g.computeBoundingSphere();
  return {g,armorCount,total:index.length};
 }
 function clear(){
  if(!state)return;
  state.mesh.removeFromParent();state.mesh.geometry.dispose();state=null;
 }
 function qualifies(p,K,slot){
  const e=p.eq?.[slot]?.km222;
  return e?.cls===p.cls&&e.slot===slot&&e.tier===6&&K?.forged223?.[slot]?.visible;
 }
 function tick(dt){
  const p=P,r=p?.rig,K=r?.kg170,profile=profiles[p?.cls];
  if(state&&(state.rig!==r||state.K!==K))clear();
  const armor=profile&&qualifies(p,K,'armor'),helm=profile&&qualifies(p,K,'helm');
  if(MODE!=='play'||!K?.s.visible||p.dead||(!armor&&!helm)){
   if(state){state.mesh.visible=false;state.mesh.morphTargetInfluences.fill(0);state.follow=state.roll=0;state.phase=0;state.yaw=r?.yaw.rotation.y||0;}
   return;
  }
  const yaw=r.yaw.rotation.y;
  if(!state){
   const ref=K.parts.kg_armor;
   if(!ref?.isSkinnedMesh)return;
   const shape=geometry(p.cls,profile,ref);if(!shape)return;
   const mesh=new THREE.SkinnedMesh(shape.g,material);
   mesh.name='Efsanevi kumaş · zırh ve miğfer';mesh.bind(ref.skeleton,ref.bindMatrix);
   mesh.bindMode=ref.bindMode;mesh.position.copy(ref.position);mesh.quaternion.copy(ref.quaternion);mesh.scale.copy(ref.scale);
   mesh.frustumCulled=false;ref.parent.add(mesh);
   state={rig:r,K,mesh,...shape,yaw,follow:0,roll:0,phase:0,mask:0};
  }
  const s=state,m=s.mesh,mask=(armor?1:0)+(helm?2:0);
  m.visible=true;
  if(mask!==s.mask){
   const start=armor?0:s.armorCount,end=helm?s.total:s.armorCount;
   s.g.setDrawRange(start,end-start);s.mask=mask;
  }
  if(LOW||reduced.matches||(typeof FGOV!=='undefined'&&FGOV.lv>=2)||p.riding||!Number.isFinite(dt)||dt>.18){
   s.yaw=yaw;s.follow=s.roll=s.phase=0;m.morphTargetInfluences.fill(0);return;
  }
  if(dt<=0)return;
  const angle=yaw-s.yaw;s.yaw=yaw;
  const turn=clamp(Math.atan2(Math.sin(angle),Math.cos(angle))/Math.max(.008,dt)/4,-1,1);
  const speed=clamp((p.moving||0)/4,0,1),rate=profile[2],inertia=profile[3];
  const time=Math.min(dt,.05);s.phase=(s.phase+time*(profile[4]+speed*3.6))%(Math.PI*2);
  const wave=Math.sin(s.phase);
  const f=-Math.expm1(-rate*time),g=-Math.expm1(-rate*.72*time);
  s.follow+=(clamp((speed*(.55+.11*wave)+(p.act?.08:0))*inertia,0,.91)-s.follow)*f;
  s.roll+=(clamp((-.61*turn+wave*(.038+.14*speed))*inertia,-.8,.8)-s.roll)*g;
  m.morphTargetInfluences[0]=s.follow;m.morphTargetInfluences[1]=s.roll;
 }
 return {tick};
})();
{const visual251=updatePlayerVisual;updatePlayerVisual=function(dt){
 const res=visual251.apply(this,arguments);CLOTH251.tick(dt);return res;
};}
