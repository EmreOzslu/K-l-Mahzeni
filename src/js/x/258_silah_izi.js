/* 258 · Görünen silahın gerçek hareketi: tutuş/IK SONRASI yerel iz.
   Silah kemiğine, animasyona, ayak izine ve oyun temasına hiç yazmaz. */
const TRACE271=(()=>{
 const kinds={sword:0,great:0,axe:1,hammer:1,mace:1,flail:1,scythe:2,spear:3,blades:4,dagger:4};
 const pigment=[0xf5b172,0xe7b47d,0xeb8c9c,0xf1c78d,0xc8f0ff];
 const models=new WeakMap(),casts=new WeakMap(),N=32,V=Array.from({length:6},()=>new THREE.Vector3());
 const mat=new THREE.Matrix4(),inv=new THREE.Matrix4(),z0=new THREE.Vector3(0,0,0);
 let current=null,frame=-1;
 const rails=[],chainShape={},ember=[1,.56,.21],ice=[.51,.86,1],rose=[1,.35,.49];
 // Shed one fan along the measured tip tangent, even on a multi-target hit.
 function scatter(a,q){
  if(q.shed||a.n<2)return;
  q.shed=true;
  const tip=a.data[(a.head+N-1)%N].q,
   v=V[4].subVectors(tip,a.data[(a.head+N-2)%N].q).normalize(),
   color=q.kind===4?ice:q.kind===2?rose:ember;
  for(let i=0;i<(LOW?3:8);i++){
   const speed=1.6+.32*i,fan=(i%2?1:-1)*(.42+.17*i);
   PA.emit(tip.x,tip.y,tip.z,v.x*speed-v.z*fan,.65+.32*(i%4)+v.y*.7,
    v.z*speed+v.x*fan,.21+.022*i,.043+.012*(i%3),color,4,1.8,-1.5);
  }
 }
 // A broad airborne wake complements the narrow tip trail. All strands
 // share one indexed mesh, tapered at both ends and reused across casts.
 let wake;
 function crescent(){
  if(wake)return wake;
  const xyz=[],rgb=[],ix=[];
  for(const [radius,width,y,color] of [[1,.44,0,1],[1.07,.032,.055,.86],[.78,.056,-.09,.69]]){
   for(let i=0;i<=40;i++){
    const u=i/40,a=(u-.5)*3.28,w=Math.sin(Math.PI*u),j=xyz.length/3;
    for(const [depth,k] of [[1,0],[.24,.35],[.075,1],[0,0]]){
     const r=radius-width*depth*w,light=k*color*Math.min(1,w*3);
     xyz.push(Math.sin(a)*r,y*w,Math.cos(a)*r);
     rgb.push(light,light*(k===1?.88:.4),light*(k===1?.56:.13));
    }
    if(i)for(let n=j;n<j+3;n++)ix.push(n-4,n,n+1,n-4,n+1,n-3);
   }
  }
  wake=new THREE.BufferGeometry();wake.setIndex(ix);
  wake.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  wake.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));return wake;
 }
 function good(){
  return MODE==='play'&&Z?.kind==='dungeon'&&!SET.nf12&&!KOR182.reduce.matches&&FX13.on&&fxLv110()>0;
 }
 function samplingBox(w,type){
  const leaf=w.children.find(x=>x.visible&&x.userData.glb);
  const stamp=leaf||w.children.find(x=>x.visible),count=w.children.length,nested=stamp?.children.length||0;
  // Aynı görünen model farklı uç profiliyle istenebilir (kor katmanı + ağır silah izi).
  let cache=models.get(w);if(!cache||cache.stamp!==stamp||cache.count!==count||cache.nested!==nested){cache={stamp,count,nested,by:[]};models.set(w,cache);}
  const saved=cache.by[type];if(saved&&(saved.real||T>=saved.at&&T-saved.at<.12))return saved;
  // Sample the visible model once, in the weapon's own frame (not world
  // axes). Cosmetic glow, duplicate outline and added hilt do not set the tip.
  w.updateWorldMatrix(true,true);inv.copy(w.matrixWorld).invert();
  let best=-Infinity,tip=new THREE.Vector3(),furthest=new THREE.Vector3(),maxZ=0;
  const src=leaf?[leaf]:(w.kor182?[w.children[0]]:w.children.filter(x=>x.visible));
  for(const root of src){
   if(!root?.visible)continue;
   root.traverseVisible(o=>{
    if(!o.isMesh||!o.geometry?.attributes?.position||o.material?.transparent&&o.material.opacity<.6||o.material?.blending===THREE.AdditiveBlending)return;
    mat.multiplyMatrices(inv,o.matrixWorld);
    const a=o.geometry.attributes.position,skip=Math.max(1,Math.floor(a.count/350));
    for(let i=0;i<a.count;i+=skip){
     const p=V[0].fromBufferAttribute(a,i).applyMatrix4(mat);
     if(!Number.isFinite(p.x+p.y+p.z))continue;
     if(p.z>maxZ){maxZ=p.z;furthest.copy(p);}
     const score=type===2?p.z+.48*Math.abs(p.x)+.28*Math.abs(p.y):p.z;
     if(score>best){tip.copy(p);best=score;}
    }
   });
  }
  if(!(maxZ>.20&&maxZ<2.9))tip.set(0,0,type===3?1.19:type===2?1.14:type===4?.54:.81);
  else if(type===2&&tip.z<maxZ*.75)tip.copy(furthest);
  // A blunt profile draws from the head's center rather than one side of
  // a wide hammer. The tip of a thin blade or spear is not widened.
  if(type===1){tip.x*=.55;tip.y*=.68;}
  const r={stamp,count,nested,type,real:best!==-Infinity,tip,at:T};cache.by[type]=r;return r;
 }
 function rail(i){
  if(rails[i])return rails[i];
  const geom=new THREE.BufferGeometry(),pos=new THREE.Float32BufferAttribute(new Float32Array((N-1)*36),3).setUsage(THREE.DynamicDrawUsage),
    uv=new THREE.Float32BufferAttribute(new Float32Array((N-1)*24),2).setUsage(THREE.DynamicDrawUsage);
  geom.setAttribute('position',pos);geom.setAttribute('uv',uv);
  const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
   uniforms:{clarity:typeof IPEK994==='undefined'?{value:0}:IPEK994.edge,tint:{value:new THREE.Color()},punch:{value:0}},
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform vec3 tint;uniform float punch,clarity;varying vec2 v;
    void main(){
     float age=1.-v.x;
     float ridge=.89-.10*age*age;
     float d=abs(v.y-ridge);
     // Preserve the hot contact ridge. Let the inner gauze and echo cool first.
     float clean=min(1.,clarity*2.4);
     d*=1.+clean*(.46+.54*age)*(1.-.52*min(1.,punch));
     float hot=1.-smoothstep(.006,.038+.026*punch,d);
     float glow=exp(-9.*d);
     // Two cooling filaments separate from the bright edge behind the tip.
     float echo=abs(v.y-ridge+.09+age*(.29+.048*sin(17.*age)));
     float thread=abs(v.y-.46+.31*age+.04*sin(22.*age));
     float lines=(1.-smoothstep(.003,.024,echo))+.65*(1.-smoothstep(.002,.018,thread));
     float veil=smoothstep(.03,.66,v.y)*(1.-smoothstep(.93,1.,v.y));
     float fade=smoothstep(0.,.80,v.x);
     vec3 ink=tint*(.68+.84*glow+.46*lines)+vec3(1.,.86,.68)*hot*(.5+punch);
     float a=(.17*veil+.34*glow+.58*hot+.39*lines)*fade*(.47+.66*punch);
     a*=1.-clean*(.20+.50*age+.16*(1.-hot));
     gl_FragColor=vec4(ink,min(.97,a));
    #include <tonemapping_fragment>
    #include <encodings_fragment>
    }`});
  const m=new THREE.Mesh(geom,material);m.name='weaponSweep271:'+i;m.visible=false;m.frustumCulled=false;m.renderOrder=9;scene.add(m);
  return rails[i]={m,pos,uv,data:Array.from({length:N},()=>({p:new THREE.Vector3(),q:new THREE.Vector3(),t:0})),head:0,n:0,w:null};
 }
 function reset(a){a.head=0;a.n=0;a.w=null;a.shape=null;a.m.visible=false;}
 function sample(a,w,k,wide){
  if(w!==a.w){reset(a);a.w=w;}
  const q=V[1],p=V[2],width=k===3?(wide?.55:.36):wide?.85:.59;
  if(k===1&&typeof CHAIN314!=='undefined'&&CHAIN314.traceHead(w,q)){
   if(a.shape&&a.shape!==chainShape){reset(a);a.w=w;}a.shape=chainShape;
   // Root-local caching would pin a chain flail's rail to the handle.
   // Sample the moving head now, and keep the near strand on the same grip axis.
   p.copy(q).lerp(V[5].setFromMatrixPosition(w.matrixWorld),width);
  }else{
   const shape=samplingBox(w,k),old=a.shape;
   // Asenkron GLB veya profil değişiminde eski ucu yeni uçla birleştirme.
   if(old&&old!==shape&&(old.stamp!==shape.stamp||old.count!==shape.count||old.nested!==shape.nested||old.type!==shape.type||old.real!==shape.real)){reset(a);a.w=w;}a.shape=shape;
   const t=shape.tip;w.updateWorldMatrix(true,false);
   q.copy(t).applyMatrix4(w.matrixWorld);
   p.copy(t).lerp(z0,width).applyMatrix4(w.matrixWorld);
  }
  const last=a.n?a.data[(a.head+N-1)%N]:null;
  if(last){
   const d=q.distanceToSquared(last.q);
   if(d<.0010)return;
   if(d>6.5){reset(a);a.w=w;}
  }
  const d=a.data[a.head];d.t=T;d.p.copy(p);d.q.copy(q);a.head=(a.head+1)%N;a.n=Math.min(N,a.n+1);
 }
 function spearPoint(a,j,d,age,sign,side){
  a.pos.setXYZ(j,d.q.x+sign*side.x,d.q.y,d.q.z+sign*side.z);a.uv.setXY(j,age,sign<0?.18:.84);
 }
 function draw(a,current){
  const life=current.fin?.39:.245;
  while(a.n&&T-a.data[(a.head+N-a.n)%N].t>life)a.n--;
  let j=0;
  for(let k=1;k<a.n;k++){
   const x=a.data[(a.head+N-a.n+k-1)%N],y=a.data[(a.head+N-a.n+k)%N];
   const fx=clamp(1-(T-x.t)/life,0,1),fy=clamp(1-(T-y.t)/life,0,1);
   if(current.kind===3){
    // On a straight thrust the hilt-to-tip ribbon is edge-on and
    // nearly zero area. A thin trace centered on the same tip samples
    // keeps the forward jab readable without drawing another arc.
    const side=V[3].set(y.q.z-y.p.z,0,y.p.x-y.q.x);
    if(side.lengthSq()<.001)side.set(1,0,0);
    side.setLength(current.fin?.156:.092);
    spearPoint(a,j++,x,fx,-1,side);spearPoint(a,j++,x,fx,1,side);spearPoint(a,j++,y,fy,1,side);
    spearPoint(a,j++,x,fx,-1,side);spearPoint(a,j++,y,fy,1,side);spearPoint(a,j++,y,fy,-1,side);
   }
   a.pos.setXYZ(j,x.p.x,x.p.y,x.p.z);a.uv.setXY(j++,fx,0);
   a.pos.setXYZ(j,x.q.x,x.q.y,x.q.z);a.uv.setXY(j++,fx,1);
   a.pos.setXYZ(j,y.q.x,y.q.y,y.q.z);a.uv.setXY(j++,fy,1);
   a.pos.setXYZ(j,x.p.x,x.p.y,x.p.z);a.uv.setXY(j++,fx,0);
   a.pos.setXYZ(j,y.q.x,y.q.y,y.q.z);a.uv.setXY(j++,fy,1);
   a.pos.setXYZ(j,y.p.x,y.p.y,y.p.z);a.uv.setXY(j++,fy,0);
  }
  a.m.visible=j>0;
  if(j){
   a.pos.updateRange.offset=0;a.pos.updateRange.count=j*3;a.uv.updateRange.offset=0;a.uv.updateRange.count=j*2;a.pos.needsUpdate=true;a.uv.needsUpdate=true;a.m.geometry.setDrawRange(0,j);
   a.m.material.uniforms.tint.value.setHex(typeof CMB750==='undefined'?pigment[current.kind]:CMB750.izRengi(pigment[current.kind]));/* 740: nadirlik rengi */
   a.m.material.uniforms.punch.value=current.confirmed?.38+(current.fin?.92:.58)*Math.max(0,1-(T-current.impact)/.16):.12;
  }
 }
 function armed(r){return r?.root?.visible!==false&&r?.weapon?.visible&&r.weapon.parent===r.handR&&!r.kgw&&!r.roll10&&!P.dead&&!P.riding;}
 return {
  sweep(s,r,h){
   /* 997: hazır hilal kılıcın yolunu izlemiyordu, gerçek savuruşta yalnız ağızdan doğan iz kalır */if(typeof VURUS997!=='undefined'&&VURUS997.X.cur)return;
   const q=casts.get(s),side=(s.combo===1||h%2)?1:-1,face=P.face;
   const mat=fadeMat(typeof CMB750==='undefined'?0xffffff:CMB750.izRengi(0xffffff),1);mat.vertexColors=true;
   const m=new THREE.Mesh(crescent(),mat);
   m.name='emberWake271';m.renderOrder=7;m.rotation.order='YXZ';
   m.position.set(P.x,1.05,P.z);
   const pose=(o,t)=>{
    const f=easeOut(t);
    o.rotation.y=face+side*(f*1.34-.65);
    o.rotation.z=side*(q.fin?.32:.18)*(1-.55*f);
    o.position.y=side>0?.74+.67*f:1.05-.25*f;
    o.scale.setScalar(r*(.71+.33*f));
    mat.opacity=(q.confirmed?1:.74)*(1-t*t)*Math.min(1,(1-t)*4);
   };
   pose(m,0);addFx(m,q.fin?.42:.31,pose);
  },
  accept(s){
   if(!good()||P.roll>0||P.act==='rollstrike'||P.dashS||P.leap||!armed(P.rig)||
      !s.sk.tags.includes('attack')||s.sk.a!=='arc'&&!(s.sk.a==='line'&&P.rig.wm10==='spear'))return;
   const r=P.rig,kind=kinds[r.wm10];if(kind===undefined)return;
   const step=s.combo??(r.wm10==='spear'?cue262.stage(P):0);
   casts.set(s,{r,z:Z,w:r.weapon,kind,stamp:P.actStamp,fin:step>=2,confirmed:false,cast:s});
  },
  will(s){const q=casts.get(s);return !!q&&good()&&P.rig===q.r&&q.z===Z&&P.actStamp===q.stamp&&P.roll<=0&&armed(q.r)&&q.w===q.r.weapon;},
  hit(s,o){
   const q=casts.get(s);if(q&&o?.cue262&&this.will(s)){q.confirmed=true;q.impact=T;}
  },
  frame(r,stamp){
   if(stamp===frame)return;frame=stamp;
   // Tutuş ve IK sonrasında aynı uç örneğini alev ve iz birlikte kullanır.
   if(typeof KOR579!=='undefined')KOR579.blade(r?.root?.visible===false?null:r,samplingBox);
   if(!good()||!r||!armed(r)){if(current){current=null;for(const a of rails)reset(a);}return;}
   const q=currentCast271;
   if(q&&q!==current&&q.stamp===P.actStamp&&q.r===r&&q.z===Z&&q.w===r.weapon){
    for(const a of rails)reset(a);current=q;
   }
   if(!current)return;
   if(current.w!==r.weapon||current.r!==r||current.z!==Z||P.roll>0||P.dashS||P.leap||P.jump){
    current=null;for(const a of rails)reset(a);return;
   }
   const a=rail(0),dual=(r.wm10==='blades'&&r.weaponL10?.visible),b=dual&&!LOW?rail(1):null;
   const d=P.actDur,ph=d>0?P.actT/d:0,hit=d>0?(P.actContact07||d*.4)/d:.4;
   /* 997 klibi oynarken pencereyi klip verir: gerilirken ve kılıç durunca iz doğmaz */const V9=typeof VURUS997!=='undefined'&&VURUS997.X.cur?VURUS997:null;
   if(P.act&&P.actStamp===current.stamp&&(V9?V9.savrulur():ph>=Math.max(.08,hit-.30)&&ph<=Math.min(.91,hit+.41))){
    const wide=current.confirmed&&T-current.impact<.105;
    sample(a,current.w,current.kind,wide);
    if(wide&&current.fin)scatter(a,current);
    if(b)sample(b,r.weaponL10,current.kind,current.confirmed&&T-current.impact>=.045&&T-current.impact<.12);
   }
   draw(a,current);if(b)draw(b,current);
   /* 1150'nin şeridi aynı ağzı çizer: ikisi üst üste binmesin, ölçüm (contact) sürer; mızrak dürtüşünün ince izi yalnız burada */if(V9&&typeof SAHNE1150!=='undefined'&&SAHNE1150.on()&&!b&&current.kind!==3)a.m.visible=false;
   if(rails[1]&&!b)reset(rails[1]);
   if(!P.act&&!a.n&&!b?.n)current=null;
  },
  // Most recent rendered segment near this target, never a gameplay hit test.
  contact(s,x,z,sc){
   const c=casts.get(s),a=rails[0];
   if(!c||c!==current||!this.will(s)||a?.w!==c.w||a.n<2)return null;
   let hit=null,best=(.47*sc)**2;
   for(let i=0;i<Math.min(5,a.n-1);i++){
    const d=a.data[(a.head+N-i-1)%N];
    if(T-d.t>.15)continue;
    const dx=d.q.x-d.p.x,dz=d.q.z-d.p.z,den=dx*dx+dz*dz;
    const k=den>.0001?clamp(((x-d.p.x)*dx+(z-d.p.z)*dz)/den,0,1):.5;
    const hx=d.p.x+k*dx,hz=d.p.z+k*dz,dd=(hx-x)**2+(hz-z)**2;
    if(dd>=best)continue;
    const old=a.data[(a.head+N-i-2)%N],tx=d.q.x-old.q.x,tz=d.q.z-old.q.z,mag=Math.hypot(tx,tz);
    best=dd;hit={x:hx,y:d.p.y+(d.q.y-d.p.y)*k,z:hz,dx:mag>.03?tx/mag:undefined,dz:mag>.03?tz/mag:undefined};
   }
   return hit;
  },
  focus(s){currentCast271=casts.get(s)||null;}
 };
})();
let currentCast271=null;
