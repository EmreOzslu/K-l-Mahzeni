// Closed beta build. Fail on drift instead of silently applying a partial optimization.
export function patchFramePacing(html){
 function edit(before,after){
  const i=html.indexOf(before);
  if(i<0||html.indexOf(before,i+before.length)>=0)throw Error('Frame pacing anchor: '+before.slice(0,90));
  html=html.slice(0,i)+after+html.slice(i+before.length);
 }
 // One complete shader/texture pass per transition. Superseded zones do no work.
 edit('{const _sz=switchZone;switchZone=function(){const r=_sz.apply(this,arguments);try{requestAnimationFrame(()=>{try{renderer.compile(scene,camera);}catch(e){}});}catch(e){}return r;};}',
      '/* Covered by warm17 below. */');
 edit('requestAnimationFrame(()=>requestAnimationFrame(warm17));',
      'const zone=Z,seq=++ashWarmSeq;requestAnimationFrame(()=>{if(seq===ashWarmSeq&&Z===zone)warm17();});');
 edit('function warm17(){','let ashWarmSeq=0;\nfunction warm17(){');
 edit('DEC17.S=DEC17.S.filter(s=>s.c.z===Z);const z0=Z;', 'DEC17.S.length=0;DEC17.i=0;');
 edit('dec17(Z);[1500,4000,8000].forEach(t=>setTimeout(()=>{if(Z===z0){dec17(Z);warm17();}},t));','dec17(Z);');
 // Late objects still use normal Three rendering. Avoid rebuilding the entire scene mid-fight.
 edit('{let t=0;XTICK.push(dt=>{t+=dt;if(t<2.5)return;t=0;if(Z&&Z.group&&Z.dec17)dec17(Z);});}',
      '/* Batch at zone entry. Later props remain independent until re-entry. */');
 // Do not invalidate entire merged cells when the wall-cutout shader clones materials.
 edit('const decKeys17=new WeakMap();',`const decKeys17=new WeakMap(),ashMerged=new WeakSet();
function ashUnmerge(m){
 ashMerged.delete(m);m.layers.set(0);
 if(m.userData.ashCutDeferred){
  delete m.userData.ashCutDeferred;
  m.material=Array.isArray(m.material)?m.material.map(ashCut.material):ashCut.material(m.material);
 }
}`);
 edit('s.m.layers.set(FPS17.L);s.c=c;', 'ashMerged.add(s.m);s.m.layers.set(FPS17.L);s.c=c;');
 edit('s.m.layers.set(0);s.m.userData.dyn17=1;', 'ashUnmerge(s.m);s.m.userData.dyn17=1;');
 edit('r.m.layers.set(0);const j=S.indexOf(r);','ashUnmerge(r.m);const j=S.indexOf(r);');
 // Use already refreshed world transforms, without walking ancestors for each static part.
 edit('m.getWorldPosition(v);const k=Math.floor(v.x/cs)', 'v.setFromMatrixPosition(m.matrixWorld);const k=Math.floor(v.x/cs)');
 // Include town tile chunks once optTown145 has finished. Preserve shadow and resizing fallbacks.
 edit("const list=Z?.kind==='dungeon'?(Z.fine12||fineList12(Z)):null;",
      "const list=Z?.group&&(Z.kind==='dungeon'||Z.kind==='town')?(Z.fine12||fineList12(Z)):null;");
 edit('chunkInst12(z);\n   PF12.chunk=prev;', 'chunkInst12(z);z.fine12=null;\n   PF12.chunk=prev;');
 edit('b.ids=new Int32Array(n).fill(-1);','b.lastView=null;b.ids=new Int32Array(n).fill(-1);');
 edit('const planes=FINE12.fr.setFromProjectionMatrix(FINE12.local.multiplyMatrices(pm,o.matrixWorld)).planes;',`const view=FINE12.local.multiplyMatrices(pm,o.matrixWorld);
 if(b.lastView&&b.lastView.equals(view)){
  b.active=true;o.count=b.used;
  if(!b.used)o.visible=false;
  else{M.array=b.drawM;C.array=b.drawC;}
  return;
 }
 if(!b.lastView)b.lastView=new THREE.Matrix4();
 b.lastView.copy(view);
 const planes=FINE12.fr.setFromProjectionMatrix(view).planes;`);
 // Discard invisible crowd parts before packing and uploading matrices, preserving shadow casters.
 edit('scene.onBeforeRender=function(){if(!SU71.on||SU71.done===SU71.f)return;SU71.done=SU71.f;let n0=0;',`const ashCrowdFr=new THREE.Frustum(),ashCrowdPV=new THREE.Matrix4();
scene.onBeforeRender=function(r,sc,cam){if(!SU71.on||cam!==camera||SU71.done===SU71.f)return;SU71.done=SU71.f;let n0=0;
 ashCrowdFr.setFromProjectionMatrix(ashCrowdPV.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));`);
 edit('o.layers.mask=0;o.matrixWorld.toArray(arr,n*16);n++;',`o.layers.mask=0;
   if(o.frustumCulled&&!o.morphTargetInfluences&&!(r.shadowMap.enabled&&(o.castShadow||s.im.castShadow||r.shadowMap.type===THREE.VSMShadowMap))&&!ashCrowdFr.intersectsObject(o))continue;
   o.matrixWorld.toArray(arr,n*16);n++;`);
 edit('for(const o of SU71.hid)if(!keep.has(o))suRestore71(o);for(const o of [...SU71.hid])if(!keep.has(o))SU71.hid.delete(o);',
      'for(const o of SU71.hid)if(!keep.has(o)){suRestore71(o);SU71.hid.delete(o);}');
 return html;
}
