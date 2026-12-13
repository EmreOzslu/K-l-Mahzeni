/* 459 · Zincir Şimşek, fiili hedef sırası üzerinden ilerleyen tek görsel ağ.
   Native hasar ve seçim anı/rotası, sesler ve RNG tamamen aynı kalır. */
const ZINCIR459=(()=>{
 const limit=8,parts=5,maxV=limit*(parts*12+18);
 const vtx=`
 attribute vec3 tempo459;
 varying vec3 vTone459;
 varying vec3 vTime459;
 void main(){
   vTone459=color;vTime459=tempo459;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
 }`;
 const frag=`
 uniform float age459;
 varying vec3 vTone459;
 varying vec3 vTime459;
 void main(){
  float d=age459-vTime459.x;
  float a=smoothstep(-.004,.012,d)*(1.-smoothstep(.045,.120,d))*vTime459.z;
  float px=1.-smoothstep(.18,1.,abs(vTime459.y));
  if(a*px<.012)discard;
  gl_FragColor=vec4(vTone459,a*px);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
 }`;
 const pool=Array.from({length:4},()=>{
  const g=new THREE.BufferGeometry();
  for(const a of ['position','color','tempo459'])g.setAttribute(a,new THREE.BufferAttribute(new Float32Array(maxV*3),3).setUsage(THREE.DynamicDrawUsage));
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{age459:{value:0}},
   vertexShader:vtx,fragmentShader:frag,transparent:true,vertexColors:true,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));
  m.name='zincir459-gecis';m.frustumCulled=false;return m;
 });
 const core=[.79,.86,1],halo=[.16,.34,.87],tail=[.36,.57,1],tip=[.91,.94,1],barrier=[.30,.46,.70];
 function active(s,proc){
  return !proc&&s?.key==='c_zincir'&&!s.cosm&&!s.call&&P?.cls==='cadi'&&
   !NET.cosm&&FX13.on&&!SET.nf12&&!KOR182.reduce.matches&&fxl.length<(LOW?31:55);
 }
 function play(s,proc,pts,imp){
  const count=pts.length-1;
  if(!active(s,proc)||!count||count>limit||!pts.every(v=>v.length===3&&v.every(Number.isFinite)))return false;
  const m=pool.find(q=>!q.parent);if(!m)return false;
  const g=m.geometry,p=g.attributes.position.array,c=g.attributes.color.array,d=g.attributes.tempo459.array;
  let n=0;
  function v(a,clr,t,side,op){p.set(a,n);c.set(clr,n);d[n]=t;d[n+1]=side;d[n+2]=op;n+=3;}
  const step=LOW?.056:.048;
  for(let i=0;i<count;i++){
   const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dz);
   const sx=len>.001?dz/len:1,sz=len>.001?-dx/len:0;
   const t0=i*step,t1=t0+step*.87;
   const at=j=>{
    const k=j/parts,env=Math.sin(k*Math.PI),wig=env*Math.sin(j*9.47+i*13.87+len)*Math.min(.17,len*.17);
    return [a[0]+dx*k+sx*wig,a[1]+dy*k+env*(.11+.08*Math.sin(j*5.9+i)),a[2]+dz*k+sz*wig];
   };
   const pt=(q,w,h=0)=>[q[0]+sx*w,q[1]+h,q[2]+sz*w];
   const meshRibbon=(lo,hi,w,cl,op,ta,tb)=>{
    const L=pt(lo,-w),R=pt(lo,w),A=pt(hi,-w),B=pt(hi,w);
    v(L,cl,ta,-1,op);v(R,cl,ta,1,op);v(A,cl,tb,-1,op);
    v(R,cl,ta,1,op);v(B,cl,tb,1,op);v(A,cl,tb,-1,op);
   };
   const real=imp[i],w=LOW?.030:.039;
   for(let j=0;j<parts;j++){
    const lo=at(j),hi=at(j+1),ta=t0+(t1-t0)*j/parts,tb=t0+(t1-t0)*(j+1)/parts;
    meshRibbon(lo,hi,w*3.5,halo,real?.74:.32,ta,tb);
    meshRibbon(pt(lo,0,.008),pt(hi,0,.008),w,real?core:barrier,real?.98:.52,ta,tb);
   }
   if(real){
    // Chest-height impact marker: starts only at a real damage endpoint.
    const tags=LOW?2:3;
    for(let j=0;j<tags;j++){
     const off=(j-(tags-1)/2)*.12,q=pt(b,off,.12);
     const tip2=pt(q,off*.35,.21+Math.abs(off)*.39);
     const st=pt(q,-.045,-.12),en=pt(q,.043,-.084);
     v(st,tail,t1+.004,-1,0);v(en,tail,t1+.004,1,0);v(q,tip,t1+.004,0,.74);
     v(st,tail,t1+.004,-1,0);v(q,tip,t1+.004,0,.74);v(tip2,tail,t1+.004,1,0);
    }
   }
  }
  g.setDrawRange(0,n/3);
  for(const a of Object.values(g.attributes))a.needsUpdate=true;
  m.material.uniforms.age459.value=0;
  const life=count*step+.122;
  addFx(m,life,(o,k)=>{o.material.uniforms.age459.value=k*life;});
  return true;
 }
 function air(s,x,z){
  if(!active(s,false)||!Number.isFinite(x+z))return false;
  const a=[P.x,1.2,P.z],b=[P.x+(x-P.x)*.095,1.24,P.z+(z-P.z)*.095];
  return play(s,false,[a,b],[false]);
 }
 return {play,air};
})();
