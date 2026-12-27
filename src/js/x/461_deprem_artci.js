/* 461 · Deprem: ilk darbeye dik kaya dişleri, gerçek artçıya alçak kırık çember.
   Yalnız görsel; hedef alanı, iki darbenin zamanları ve ses işaretleri aynı. */
const DEPREM461=(()=>{
 const TAU=Math.PI*2,cap=384;
 const vs=`
 attribute vec3 ageMark461;
 varying vec3 vMark461; varying vec3 vColor461;
 void main(){vMark461=ageMark461;vColor461=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
 `;
 const fs=`
 uniform float t461;uniform float alan; varying vec3 vMark461; varying vec3 vColor461;
 void main(){
  float d=t461-vMark461.x;
  float a=vMark461.y*smoothstep(-.007,.022,d)*(1.-smoothstep(.12,vMark461.z,d));
  if(a<.005)discard;gl_FragColor=vec4(vColor461,a*alan);/* 1075 */
  #include <tonemapping_fragment>
  #include <encodings_fragment>
 }
 `;
 const pool=Array.from({length:4},()=>{
  const g=new THREE.BufferGeometry();
  for(const k of ['position','color','ageMark461'])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(cap*3),3).setUsage(THREE.DynamicDrawUsage));
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:fs,vertexColors:true,depthWrite:false,transparent:true,side:THREE.DoubleSide,
    uniforms:{t461:{value:0},alan:typeof UA1036==='undefined'?{value:.7}:UA1036},polygonOffset:true,polygonOffsetFactor:-2}));
  m.frustumCulled=false;return m;
 });
 const pale=[.91,.91,.95],stone=[.51,.47,.43],lit=[.91,.67,.43],cool=[.72,.77,.86];
 function show(s,x,z,r,wave){
  if(s?.key!=='s_deprem'||s.cosm||NET.cosm||P?.cls!=='sovalye'||!FX13.on||SET.nf12||KOR182.reduce.matches||
   !Number.isFinite(x+z+r)||r<.62||fxl.length>=(LOW?28:52)||projWall(x,z))return false;
  const m=pool.find(q=>!q.parent);if(!m)return false;
  const g=m.geometry,p=g.attributes.position.array,c=g.attributes.color.array,d=g.attributes.ageMark461.array;
  let n=0;
  const R=clamp(r,.62,18),steps=LOW?(wave?10:8):(wave?16:11);
  const life=wave?.58:.70;
  function V(a,rad,h){return[x+Math.sin(a)*rad,h,z+Math.cos(a)*rad];}
  function tri(a,b,q,t,ink,aa,ab,aq,end){
   for(const [v,o] of [[a,aa],[b,ab],[q,aq]]){p.set(v,n);c.set(ink,n);d[n++]=t;d[n++]=o;d[n++]=end;}
  }
  for(let i=0;i<steps;i++){
   const a=i*TAU/steps,spread=TAU/steps*.43;
   let bound=wave?R*1.76:R;
   for(let v=.26;v<bound;v+=.27){const q=V(a,v,0);if(projWall(q[0],q[2])){bound=Math.max(0,v-.18);break;}}
   if(wave&&bound<R*.95||bound<.40)continue;
   if(!wave){
    const a0=V(a-spread*.23,bound*.12,.07),a1=V(a+spread*.66,bound*.27,.13),
      a2=V(a+spread*.18,bound*.32,.49+(i%4)*.066),a3=V(a-spread*.52,bound*.26,.26);
    if([a0,a1,a2,a3].every(v=>!projWall(v[0],v[2]))){
     tri(a0,a1,a2,0,lit,.15,.40,.72,.32);tri(a0,a2,a3,0,pale,.16,.69,.27,.34);
    }
    for(let j=0;j<3;j++){
     const f=.27+.24*j,o=bound*f,base=V(a-spread*.20,o,.045);
     const side=V(a+spread*.54,o+bound*.10,.065),in0=V(a-spread*.62,o+bound*.08,.05),
       ridge=V(a+spread*.12,o+bound*.08,.18+(i%4)*.09-j*.036),
       tip=V(a+spread*.33,o+bound*.15,.37+(i%3)*.14-j*.055);
     if([base,side,in0,ridge,tip].some(v=>projWall(v[0],v[2])))continue;
     tri(base,in0,ridge,j*.04,stone,.10,.11,.55,.47);
     tri(side,ridge,tip,j*.04,lit,.09,.58,0,.36);
     tri(ridge,in0,tip,j*.04,pale,.66,.14,0,.44);
    }
   }else{
    // The rim occupies the real annulus, not the original central hit disk.
    for(let j=0;j<2;j++){
     const f=R*(.99+j*.31),far=Math.min(bound,f+R*.18);
     if(far<=f+.04)break;
     const l=V(a-spread,f,.06),rr=V(a+spread,far,.055),k=V(a+spread*.22,far,.13),
       i0=V(a-spread*.43,f,.075),crest=V(a-spread*.19,f+R*.09,.19+(i%3)*.04);
     if([l,rr,k,i0,crest].some(v=>projWall(v[0],v[2])))continue;
     tri(l,i0,crest,j*.085,cool,0,.17,.37,.38);
     tri(i0,k,crest,j*.085,pale,.18,.24,.45,.42);
     tri(k,rr,crest,j*.085,pale,.24,0,.33,.40);
    }
   }
  }
  if(!n)return false;
  g.setDrawRange(0,n/3);for(const a of Object.values(g.attributes))a.needsUpdate=true;
  m.name=wave?'deprem461-artci':'deprem461-ilk';m.material.uniforms.t461.value=0;
  addFx(m,life,(o,k)=>{o.material.uniforms.t461.value=k*life;});return true;
 }
 return {show};
})();
