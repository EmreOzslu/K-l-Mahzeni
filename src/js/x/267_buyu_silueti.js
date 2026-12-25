/* Three distinct readings at the gameplay camera: rising flame, angular ice,
   branching electrical contact. Pure presentation: never a collision shape. */
const SPELL282=(()=>{
 let ice;
 const plane=new THREE.PlaneGeometry(2,1).translate(0,.5,0);
 const vtx=`
  varying vec2 vUv;
  #include <fog_pars_vertex>
  void main(){
   vUv=uv;
   vec4 mvPosition=modelViewMatrix*vec4(position,1.0);
   gl_Position=projectionMatrix*mvPosition;
   #include <fog_vertex>
  }`;
 const frag=`
  varying vec2 vUv;
  uniform float phase,age,seed,gain,fadeAt;
  #include <fog_pars_fragment>
  // Smooth, advecting stylized fire: hot at the root, torn and transparent at the tip.
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float noise2(vec2 p){
   vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
   return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),
              mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),b.x),b.y);
  }
  void main(){
   float y=vUv.y,x=vUv.x*2.-1.,body=0.,hot=0.;
   float t=age*8.2;
   for(int i=0;i<5;i++){
    float j=float(i),id=seed+j*3.21,base=(j-2.)*.32;
    float h=(.50+.41*hash(vec2(id,2.)))*(.88+.12*sin(t+id));
    float z=y/h;
    float wobble=(noise2(vec2(id-2.6*z,5.4*z-t))-.5)*z*.47;
    float c=base*(1.-.34*z)+wobble+sin(z*6.+id+t*.42)*z*.095;
    float width=(.24+.06*hash(vec2(id,9.)))*pow(max(0.,1.-z),.66)+.016;
    float tongue=(1.-smoothstep(width*.52,width,abs(x-c)))*
      (1.-smoothstep(.79,1.,z))*smoothstep(0.,.08,y);
    body=max(body,tongue);
    hot=max(hot,tongue*(1.-smoothstep(.12,.69,z)));
   }
   float breakup=noise2(vec2(x*7.+seed,y*6.3-t*.72));
   body*=smoothstep(.17,.48,breakup+.37*(1.-y));
   float a=body*min(1.,.38+phase*15.)*(1.-smoothstep(fadeAt,1.,phase))*gain;
   if(a<.015)discard;
   vec3 co=mix(vec3(.53,.042,.009),vec3(1.05,.25,.021),smoothstep(.0,.57,hot));
   co=mix(co,vec3(1.22,.76,.29),smoothstep(.58,.95,hot)*(.58+.42*breakup));
   gl_FragColor=vec4(co,a);
   #include <tonemapping_fragment>
   #include <encodings_fragment>
   #include <fog_fragment>
  }`;
 function density(cap){
  const n=fxl.length;
  if(n>=cap)return 0;
  return R2.minion?.46:n>34?.62:LOW?.84:1;
 }
 function material(x,y,z,gain,fadeAt){
  const uniforms=THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{
   phase:{value:0},age:{value:0},seed:{value:2+((x*12.37+z*9.217+y*5.1)%9+9)%9},gain:{value:gain},fadeAt:{value:fadeAt}
  }]);
  return new THREE.ShaderMaterial({vertexShader:vtx,fragmentShader:frag,uniforms,
   transparent:true,depthWrite:false,side:THREE.FrontSide,fog:true});
 }
 function flame(x,y,z,w,h,life,style='column',dx=0,dz=0){
  const gain=density(64)*(typeof ALAN03==='undefined'?.7:ALAN03);if(!gain)return;/* 1075: alan efektleri %30 saydam */
  const mat=material(x,y,z,gain,style==='wall'?.87:.52),uniform=mat.uniforms;
  const m=new THREE.Mesh(plane,mat);m.name='spell282-flame-'+style;
  // Guaranteed presentation-only budget; no late gameplay RNG or extra texture.
  const update=(o,k)=>{
   const s=k*k,travel=style==='breath'?Math.min(1,k*1.45):0;
   o.position.set(x+dx*travel,y,z+dz*travel);
   const yaw=Math.atan2(camera.position.x-o.position.x,camera.position.z-o.position.z);
   o.rotation.y=yaw;
   o.rotation.z=style==='breath'?-.66*(Math.cos(yaw)*dx-Math.sin(yaw)*dz)/Math.max(1,Math.hypot(dx,dz)):0;
   const growth=style==='wall'?Math.min(1,.60+k*16):.56+.46*Math.min(1,k*4);
   o.scale.set(w*growth,h*growth*(1+.22*s),1);
   uniform.phase.value=k;uniform.age.value=k*life;
  };
  update(m,0);addFx(m,life,update);return m;
 }
 function shards(){
  if(ice)return ice;
  const pos=[],cols=[];
  const A=new THREE.Color(0x386d88),B=new THREE.Color(0xa3e3f2),C=new THREE.Color(0xe0f7ff);
  function tri(a,b,c,co){pos.push(...a,...b,...c);for(let q=0;q<3;q++)cols.push(co.r,co.g,co.b);}
  for(let i=0;i<11;i++){
   const a=i*2*Math.PI/11+(i%3)*.038,rr=.66+(i%4)*.075,hh=.28+(i%4)*.12,ww=.04+(i%3)*.016;
   const pt=(r,y,w)=>[Math.sin(a)*r+Math.cos(a)*w,y,Math.cos(a)*r-Math.sin(a)*w];
   const l=pt(rr,0,-ww),r=pt(rr,0,ww),center=pt(rr-.10,hh*.48,0),tip=pt(rr+.10,hh,ww*.25),base=pt(rr+.08,0,0);
   tri(l,r,center,A);tri(l,center,tip,B);tri(center,r,tip,C);tri(r,base,tip,A);tri(base,l,tip,B);
  }
  ice=new THREE.BufferGeometry();
  ice.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  ice.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));return ice;
 }
 function frost(x,y,z,r){
  const gain=density(66)*(typeof ALAN03==='undefined'?.7:ALAN03);if(!gain)return;
  const mat=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,
   transparent:true,depthWrite:false,opacity:gain*.92});
  const m=new THREE.Mesh(shards(),mat);m.name='spell282-ice-shards';m.position.set(x,y,z);
  m.rotation.y=((x*17+z*13)%6.28);
  const update=(o,k)=>{const e=Math.min(1,.56+3.4*k);o.scale.set(r*e,r*Math.min(1,.18+5.3*k),r*e);mat.opacity=gain*.92*(1-Math.max(0,(k-.38)/.62)**1.4);};
  update(m,0);addFx(m,.58,update);
 }
 const spin=new THREE.Quaternion(),axis=new THREE.Vector3(0,0,1);
 function track(p,dt){
  const m=p.fire282;if(!m)return;
  const c=camera.matrixWorld.elements,v=p.vx*c[0]+p.vz*c[2],u=p.vx*c[4]+p.vz*c[6];
  m.quaternion.copy(p.m.quaternion).invert().multiply(camera.quaternion)
   .multiply(spin.setFromAxisAngle(axis,Math.atan2(v,-u)));
  m.material.uniforms.age.value+=dt;
 }
 function trail(p){
  if(p.own!=='p'||p.kind!=='fireball'||PROJ.length>=18)return;
  const mat=material(p.x,p.y||1,p.z,.83,.74);
  mat.uniforms.phase.value=.25;
  const m=new THREE.Mesh(plane,mat);m.name='spell282-fireball-tail';m.scale.set(.31,.92,1);
  p.m.add(m);p.fire282=m;track(p,0);
 }
 return {flare:(x,y,z,r)=>flame(x,y-.04,z,.94*r,1.38*r,.68),
  wall:(x,z,life)=>flame(x,.035,z,.68,1.55,life,'wall'),
  breath(x,z,a,r,arc){
   const n=LOW?3:5;
   for(let i=0;i<n;i++){
    const b=a+(i/(n-1)-.5)*arc*.88,d=r*(.66-.18*Math.abs(i/(n-1)-.5));
    flame(x+Math.sin(b)*.43,.49,z+Math.cos(b)*.43,r*.16,r*.31,.45,'breath',Math.sin(b)*d,Math.cos(b)*d);
   }
  },frost,trail,track};
})();
