/* Offline renderer injected at build-time only; never loaded by the shipped game. */
window.gearAtlas547=(()=>{
 const size=160;
 const gpu=new THREE.WebGLRenderer({alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:true});
 gpu.setSize(size,size,false);gpu.setClearColor(0,0);gpu.outputEncoding=THREE.sRGBEncoding;
 gpu.toneMapping=THREE.ACESFilmicToneMapping;gpu.toneMappingExposure=1.23;
 const modelIds=()=>['sovalye','cadi'].flatMap(c=>KMEQUIP200.list(c).map(d=>({id:d.id,cls:c,kind:d.kind,tier:d.tier,name:d.name})));
 const legacyIds=()=>['sovalye','cadi'].flatMap(c=>(c==='sovalye'?OCAK451.designs:CADI452.registry).map(d=>{
   const id='old-'+c+'-'+d.slot+'-'+(d.level||d.il)+'-'+d.f;
   return {id,cls:c,kind:d.slot,tier:(d.level||d.il)/10,name:d.name};
 }));
 function hash(id){let out=2166136261;for(const x of id)out=Math.imul(out^x.charCodeAt(0),16777619);return out>>>0;}
 function draw(id){
  const d=KMEQUIP200.get(id);if(!d)throw Error('Unbuilt gear id '+id);
  const group=seeded(hash(id),()=>d.make()),pivot=new THREE.Group(),scene=new THREE.Scene();
  const stats=new THREE.Box3().setFromObject(group),middle=stats.getCenter(new THREE.Vector3());
  if(stats.isEmpty())throw Error('Empty KMEQUIP200 group '+id);
  group.position.sub(middle);pivot.add(group);
  if(d.kind==='weapon')pivot.rotation.z=-.44;
  scene.add(pivot);
  const light=(col,power,x,y,z)=>{const o=new THREE.DirectionalLight(col,power);o.position.set(x,y,z);scene.add(o)};
  light(0xffe6c4,2.45,-3,5,7);light(0xb4c4f5,.85,3,2,6);light(0xa7c4c3,1.10,1,4,-4);
  scene.add(new THREE.HemisphereLight(0xe0dde0,0x6b5148,1.53));
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,.01,100);
  camera.position.set(d.kind==='helm'?2.08:1.82,.76,4.7);camera.lookAt(0,0,0);
  camera.updateMatrixWorld(true);pivot.updateMatrixWorld(true);
  const px=new THREE.Vector3(),box=new THREE.Box3();
  pivot.traverse(o=>{
   if(!o.isMesh)return;const p=o.geometry.getAttribute('position');
   for(let i=0;i<p.count;i++)box.expandByPoint(px.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).applyMatrix4(camera.matrixWorldInverse));
  });
  const w=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
  const half=Math.max(w.x,w.y)*.54;
  if(!(half>0&&Number.isFinite(half)))throw Error('Nonfinite glyph '+id);
  camera.left=center.x-half;camera.right=center.x+half;camera.top=center.y+half;camera.bottom=center.y-half;camera.updateProjectionMatrix();
  try{
   gpu.clear(true,true,true);gpu.render(scene,camera);
   return gpu.domElement.toDataURL('image/png').split(',')[1];
  }finally{
   const geometries=new Set(),materials=new Set();
   group.traverse(o=>{if(o.isMesh){geometries.add(o.geometry);for(const m of [].concat(o.material))materials.add(m)}});
   geometries.forEach(g=>g.dispose());
   if(d.cls!=='sovalye'||d.legacy||group.userData.kmTextured538)materials.forEach(m=>m.dispose());
  }
 }
 return {modelIds,legacyIds,draw};
})();
