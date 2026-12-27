/* 460 · Ezici Darbe. Kısa bir temas parlaması, ardından ileri yürüyen çatlak.
   Yalnız görsel: oyun zamanına, vuruş kutusuna ve zar sırasına dokunmaz. */
const YARIK460=(()=>{
 const MAX=288;
 const vs=`
 attribute vec3 pulse460;
 varying vec3 vPulse460;varying vec3 vInk460;
 void main(){vPulse460=pulse460;vInk460=color;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `;
 const fs=`
 uniform float age460;uniform float alan;
 varying vec3 vPulse460;varying vec3 vInk460;
 void main(){
  float elapsed=age460-vPulse460.x;
  float a=smoothstep(-.005,.018,elapsed)*(1.-smoothstep(vPulse460.z*.27,vPulse460.z,elapsed))*vPulse460.y;
  if(a<.006)discard;
  gl_FragColor=vec4(vInk460,a*alan);/* 1075 */
  #include <tonemapping_fragment>
  #include <encodings_fragment>
 }`;
 const pool=Array.from({length:4},()=>{
  const g=new THREE.BufferGeometry();
  for(const n of ['position','color','pulse460'])g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(MAX*3),3).setUsage(THREE.DynamicDrawUsage));
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:fs,vertexColors:true,side:THREE.DoubleSide,transparent:true,depthWrite:false,
   uniforms:{age460:{value:0},alan:typeof UA1036==='undefined'?{value:.7}:UA1036},polygonOffset:true,polygonOffsetFactor:-2}));
  m.name='ezici460-yarik';m.frustumCulled=false;return m;
 });
 const ash=[.90,.91,.95],oldStone=[.47,.46,.48],warm=[1,.60,.27],gold=[1,.82,.41];
 function draw(s,x,z,fx,fz,reach){
  if(s?.key!=='s_ezici'||s.cosm||NET.cosm||P?.cls!=='sovalye'||!FX13.on||SET.nf12||KOR182.reduce.matches||fxl.length>=(LOW?28:52)||
   !Number.isFinite(x+z+fx+fz+reach)||reach<.34)return false;
  const m=pool.find(o=>!o.parent);if(!m)return false;
  if(projWall(x,z))return false;
  let limit=clamp(reach,.34,12);
  for(let v=.13;v<=limit;v+=.22){if(projWall(x+fx*v,z+fz*v)){limit=Math.max(0,v-.13);break;}}
  if(limit<=.32)return false;
  const g=m.geometry,p=g.attributes.position.array,col=g.attributes.color.array,fxs=g.attributes.pulse460.array;
  let n=0;
  function pt(side,v,y){return [x+fx*v+fz*side,y,z+fz*v-fx*side];}
  function put(q,c,t,o,d){p.set(q,n);col.set(c,n);fxs[n]=t;fxs[n+1]=o;fxs[n+2]=d;n+=3;}
  function tri(a,b,c,t,clr,oa,ob,oc,d){put(a,clr,t,oa,d);put(b,clr,t,ob,d);put(c,clr,t,oc,d);}
  function ink(e,f,v,w,th,col,delay,alpha){
   const a=pt(e-th,v,.039),b=pt(e+th,v,.039),c=pt(f-th,w,.039),d=pt(f+th,w,.039);
   tri(a,b,c,delay,col,alpha,alpha,alpha,.54);tri(b,d,c,delay,col,alpha,alpha,alpha,.54);
  }
  const nSteps=LOW?7:10,wait=.16;
  let lateral=0;
  for(let i=1;i<=nSteps;i++){
   const f=(i-1)/nSteps,t=i/nSteps,delay=wait*f,v=f*limit,w=t*limit;
   const next=Math.sin(t*31)*Math.sin(t*Math.PI)*(.086+limit*.017),width=.08*(1-.65*t);
   ink(lateral,next,v,w,width,oldStone,delay,.15);
   ink(lateral,next,v,w,width*.45,ash,delay,.20);
   if(i%2===0){
    const sign=(i%4===0?1:-1),p0=next,over=Math.min(limit,w+limit*.09),s0=sign*(.23+(i%3)*.052)*(1-.55*t);
    ink(p0,p0+s0,w,over,.025,ash,delay+.013,.17);
    const v0=pt(p0,w,.054),v1=pt(p0+s0*.64,w,.09),v2=pt(p0+s0*.42,over,.21+(i%3)*.045);
    tri(v0,v1,v2,delay+.008,warm,.35,.18,0,.23);
   }
   lateral=next;
  }
  for(let i=0;i<(LOW?3:5);i++){
   const s=(i-2)*.09,t=i%2*.11;
   tri(pt(s-.04,t,.075),pt(s+.055,t+.04,.09),pt(s*.74,t+.28,.44-i*.031),0,gold,.52,.25,0,.19);
  }
  g.setDrawRange(0,n/3);for(const a of Object.values(g.attributes))a.needsUpdate=true;
  const life=.71;m.material.uniforms.age460.value=0;
  addFx(m,life,(o,t)=>{o.material.uniforms.age460.value=t*life;});
  return true;
 }
 return {draw};
})();
