export const glbBoundsBefore="s.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(s);GLBW[name]={scene:s,box:b}";
export const glbBoundsAfter="const b=ashGltfSceneBounds(s);GLBW[name]={scene:s,box:b}";
export const glbBoundsHelper=`function ashGltfSceneBounds(root){
 // Three r147's default Box3 path only uses geometry boxes, not vertices.
 // Keep its original path for custom transform hooks and newer revisions.
 const box=new THREE.Box3();
 const legacy=()=>{root.updateMatrixWorld(true);return box.setFromObject(root);};
 if(String(THREE.REVISION)!=='147')return legacy();
 const proto=THREE.Object3D.prototype,geoProto=THREE.BufferGeometry.prototype,temp=new THREE.Box3();
 let plain=true;
 root.traverse(o=>{
  if(!plain)return;
  const g=o.geometry;
  if(o.updateMatrixWorld!==proto.updateMatrixWorld||o.updateWorldMatrix!==proto.updateWorldMatrix||
     o.updateMatrix!==proto.updateMatrix||(g!==undefined&&(!g?.isBufferGeometry||g.computeBoundingBox!==geoProto.computeBoundingBox)))plain=false;
 });
 if(!plain)return legacy();
 root.traverse(o=>{
  // Parent first, as in Box3.expandByObject. The omitted force update had
  // cleared the flag; updateMatrix() restores it only for auto-updating nodes.
  o.updateWorldMatrix(false,false);
  if(!o.matrixAutoUpdate)o.matrixWorldNeedsUpdate=false;
  const g=o.geometry;if(g===undefined)return;
  if(g.boundingBox===null)g.computeBoundingBox();
  box.union(temp.copy(g.boundingBox).applyMatrix4(o.matrixWorld));
 });
 return box;
}`;
export function patchGlbBounds(source){
 const pos=source.indexOf(glbBoundsBefore),entry="function loadGLB(name){";
 if(pos<0||source.indexOf(glbBoundsBefore,pos+glbBoundsBefore.length)!==-1||source.split(entry).length!==2)
  throw new Error('Expected one GLB bounds path');
 return (source.slice(0,pos)+glbBoundsAfter+source.slice(pos+glbBoundsBefore.length))
  .replace(entry,()=>glbBoundsHelper+'\n'+entry);
}
