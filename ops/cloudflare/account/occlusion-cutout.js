/* Local occluder cutout: solid scene geometry only. No extra pass, light, or texture. */
const ashCut=(()=>{
 const windowUV={value:new THREE.Vector4()},depth={value:-1};
 // Horizontal plane through the hero. Projected depth alone lets a high rear wall cut through.
 const front={value:new THREE.Vector3()};
 const foot=new THREE.Vector3(),head=new THREE.Vector3(),ndc=new THREE.Vector3();
 const patched=new WeakMap(),clones=new WeakSet(),known=new WeakMap();
 function material(m){
  if(!m||clones.has(m)||m.transparent||!m.depthWrite||
     !(m.isMeshBasicMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial))return m;
  if(patched.has(m))return patched.get(m);
  const n=m.clone(),prev=m.onBeforeCompile,key=m.customProgramCacheKey,base=key===THREE.Material.prototype.customProgramCacheKey,ot=base?prev.toString():null;
  n.onBeforeCompile=function(s,r){
   prev.call(this,s,r);
   if(!s.vertexShader.includes('#include <project_vertex>')||!s.fragmentShader.includes('#include <clipping_planes_fragment>'))return;
   s.uniforms.ashCutUV=windowUV;s.uniforms.ashCutDepth=depth;s.uniforms.ashCutFront=front;
   s.vertexShader='uniform vec3 ashCutFront; varying vec4 ashCutClip; varying vec3 ashCutZY;\n'+s.vertexShader.replace('#include <project_vertex>',`
#include <project_vertex>
ashCutClip=gl_Position;
vec4 ashCutWorld=vec4(transformed,1.0);
#ifdef USE_INSTANCING
 ashCutWorld=instanceMatrix*ashCutWorld;
#endif
ashCutWorld=modelMatrix*ashCutWorld;
ashCutZY=vec3(-mvPosition.z,ashCutWorld.y,dot(ashCutWorld.xz,ashCutFront.xy)-ashCutFront.z);`);
   s.fragmentShader='uniform vec4 ashCutUV; uniform float ashCutDepth; varying vec4 ashCutClip; varying vec3 ashCutZY;\n'+
    s.fragmentShader.replace('#include <clipping_planes_fragment>',`
#include <clipping_planes_fragment>
if(ashCutZY.y>0.10 && ashCutZY.z>0.18 && ashCutZY.x<ashCutDepth){
 vec2 ashD=(ashCutClip.xy/ashCutClip.w-ashCutUV.xy)*ashCutUV.zw;
 float ashR=dot(ashD,ashD);
 if(ashR<1.0){
  float ashNoise=fract(dot(mod(floor(gl_FragCoord.xy),4.0),vec2(0.5,0.25))+mod(floor(gl_FragCoord.x*0.5),2.0)*0.125);
  if(smoothstep(0.58,1.0,ashR)<=ashNoise)discard;
 }
}`);
  };
  n.customProgramCacheKey=function(){return (base?ot:key.call(this))+'|ash-cut-v2';};
  if(prev.y671)n.onBeforeCompile.y671=prev.y671;if(prev.kr628)n.onBeforeCompile.kr628=prev.kr628;
  patched.set(m,n);clones.add(n);if(typeof G671!=='undefined'&&G671.seen.has(m))G671.seen.set(n,G671.seen.get(m));return n;
 }
 function prepare(z){
  const excluded=keepSet21(z);
  for(const l of [z.enemies,z.allies,z.pets,z.minions,z.anim,typeof HK29!=='undefined'?HK29.list:null,typeof SEH145!=='undefined'?SEH145.guards:null]){
   for(const a of l||[]){const o=a.rig?.root||a.r?.root||a.root;if(o)excluded.add(o);}
  }
  const seen=known.get(z)||new WeakSet();known.set(z,seen);
  for(const root of z.group.children){
   if(seen.has(root)||excluded.has(root)||root.userData.noAshCut||root.isLight||root.isSprite)continue;
   seen.add(root);
   root.traverse(o=>{
    if(!o.isMesh||o.isSkinnedMesh||o.userData.noAshCut||!o.geometry||
       (o.geometry.parameters?.height===.6&&o.geometry.parameters?.width===1))return;
    if(ashMerged.has(o)){o.userData.ashCutDeferred=true;return;}
    if(Array.isArray(o.material))o.material=o.material.map(material);else o.material=material(o.material);
   });
  }
 }
 let group=null,size=-1,scan=0;
 function tick(sc,cam){
  if(sc!==scene||cam!==camera)return;
  depth.value=-1;
  if(MODE!=='play'||!P?.rig?.root?.visible||P.dead||!Z?.group)return;
  const g=Z.group;
  if(g!==group||(g.children.length!==size&&++scan>=24)){
   prepare(Z);group=g;size=g.children.length;scan=0;
  }
  const root=P.rig.root.position;
  const dx=cam.matrixWorld.elements[12]-root.x,dz=cam.matrixWorld.elements[14]-root.z;
  const len=Math.hypot(dx,dz);
  if(len<.25)return; // No front side for a camera directly above the hero.
  front.value.set(dx/len,dz/len,(root.x*dx+root.z*dz)/len);
  foot.set(root.x,root.y+.10,root.z).applyMatrix4(cam.matrixWorldInverse);
  head.set(root.x,root.y+1.86,root.z).applyMatrix4(cam.matrixWorldInverse);
  depth.value=-Math.min(foot.z,head.z)-.06;
  foot.applyMatrix4(cam.projectionMatrix);head.applyMatrix4(cam.projectionMatrix);
  ndc.addVectors(foot,head).multiplyScalar(.5);
  const aspect=cam.aspect||1,ry=Math.max(.19,Math.abs(foot.y-head.y)*.65+.05);
  // Radius relative to viewport height, not width: same physical shape in landscape.
  windowUV.value.set(ndc.x,ndc.y,aspect/(ry*.88),1/ry);
 }
 return {tick,material};
})();
{
 const before=scene.onBeforeRender;
 scene.onBeforeRender=function(r,sc,cam){
  before.apply(this,arguments);
  ashCut.tick(this,cam);
 };
}
