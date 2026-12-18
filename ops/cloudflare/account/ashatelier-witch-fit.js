/* Preview-only adapter. Uses the actual cadi.glb skeleton and native weight donors.
   No catalog stats nor game state; restore removes only atelier entries. */
(()=>{
const states=new WeakMap();
function mount(T,avatar,item,quality='high'){
 const {fabricate}=globalThis.AshWitch300, object=fabricate(T,item,quality), produced=object.children[0];
 const body=avatar.getObjectByName('kg_base');
 if(!body?.isSkinnedMesh)throw new TypeError('Native Witch rig required');
 let state=states.get(avatar);
 if(!state){state=new Map();states.set(avatar,state)}
 state.get(item.slot)?.restore();
 const slot=item.slot,glov=slot==='gloves',boot=slot==='boots';
 if(slot==='weapon'){
  const bone=body.skeleton.bones.find(b=>b.name==='hand_r');
  if(!bone)throw new Error('native hand_r not found');
  produced.geometry.translate(.49,-.63,-.15);
  produced.rotation.set(-Math.PI*.42,0,Math.PI*.12);
  produced.position.set(.013,.029,.017);
  produced.name="ash-"+item.id;
  bone.add(produced);
  const ret={mesh:produced,restore(){bone.remove(produced);produced.geometry.dispose();produced.material.dispose();state.delete(slot)}};
  state.set(slot,ret);return ret;
 }
 const donor=avatar.getObjectByName('kg_'+slot);
 if(!donor?.isSkinnedMesh)throw new Error('native donor missing: '+slot);
 const sk=donor.skeleton, joints=Object.fromEntries(sk.bones.map((b,i)=>[b.name,i]));
 const pa=produced.geometry.attributes.position,pd=donor.geometry.attributes.position;
 const index=donor.geometry.attributes.skinIndex,W=donor.geometry.attributes.skinWeight;
 if(!index||!W)throw new Error('native skin weights missing: '+slot);
 const indices=[],weights=[];
 for(let i=0;i<pa.count;i++){
  const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);
  if(slot==='helm'){indices.push(joints.head,0,0,0);weights.push(1,0,0,0);continue;}
  if(slot==='armor'&&y<1.047){indices.push(joints.pelvis,joints.spine_01,0,0);weights.push(.92,.08,0,0);continue;}
  let a=0,b=0,d1=Infinity,d2=Infinity;
  for(let j=0;j<pd.count;j++){
   const X=pd.getX(j);
   if((glov||boot)&&Math.sign(X)!==Math.sign(x))continue;
   const dx=x-X,dy=y-pd.getY(j),dz=z-pd.getZ(j),d=dx*dx+dy*dy+dz*dz;
   if(d<d1){d2=d1;b=a;d1=d;a=j;}else if(d<d2){d2=d;b=j;}
  }
  const merge=new Map();
  for(const [j,w] of [[a,d2/(d1+d2||1)],[b,d1/(d1+d2||1)]]){
   for(const [k,v] of [[index.getX(j),W.getX(j)],[index.getY(j),W.getY(j)],[index.getZ(j),W.getZ(j)],[index.getW(j),W.getW(j)]])merge.set(k,(merge.get(k)||0)+w*v);
  }
  const sorted=[...merge].sort((u,v)=>v[1]-u[1]).slice(0,4),sum=sorted.reduce((s,x)=>s+x[1],0);
  for(let k=0;k<4;k++){indices.push(sorted[k]?.[0]??0);weights.push(sum?(sorted[k]?.[1]??0)/sum:(k===0?1:0));}
 }
 produced.geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));
 produced.geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
 const mesh=new T.SkinnedMesh(produced.geometry,produced.material);
 mesh.name='ash-'+item.id;mesh.frustumCulled=false;
 mesh.position.copy(donor.position);mesh.quaternion.copy(donor.quaternion);mesh.scale.copy(donor.scale);
 donor.parent.add(mesh);mesh.bind(sk,donor.bindMatrix);
 const rest=donor.visible;donor.visible=false;
 const ret={mesh,restore(){mesh.parent?.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();donor.visible=rest;state.delete(slot)}};
 state.set(slot,ret);return ret;
}
globalThis.AshWitchNativeFit=Object.freeze({mount});
})();
