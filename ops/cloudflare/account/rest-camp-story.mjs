export function patchCampStory19(s){
 const anchor="  s.tas={x,y};s.tas457=1;return true;";
 const mark="const DIN457={";
 if(s.split(mark).length!==2||s.split(anchor).length!==2)throw Error('Rest stone anchors do not match');
 const helper=`/* #19 · A cup for the next traveler, in the actual first haven. */
function ashRestStory19(z,s){
 if(z.floor!==4||z.safe268!==s||s.corner||s.ashRestStory19||z.pvp||z.rift||z.kuyu||z.train||z.world||z.prolog10||NET.on)return;
 const r=s.r,t=s.tas;if(!r||!t||z.enemies.some(e=>!e.dead&&!e.ally&&inRoom268(r,e.x,e.z,0)))return;
 // Native play camera looks to -Z. Check actual rendered furnishing geometry
 // along that line as well as the map. Dynamic monster/hero rigs are absent here.
 z.group.updateWorldMatrix(true,true);
 const box=new THREE.Box3(),ray=new THREE.Raycaster(),point=new THREE.Vector3(),aim=new THREE.Vector3(),prop=[];
 z.group.traverseVisible(o=>{
  if(!o.isMesh||o.isSkinnedMesh||o.material?.transparent||!o.geometry)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  if(!o.geometry.boundingBox)return;
  box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(box.max.y<.10||box.min.y>3.6||box.min.x>s.x+2.8||box.max.x<s.x-2.8||
     box.min.z>s.y+4.8||box.max.z<s.y-2.8)return;
  prop.push(o);
 });
 function seen(px,pz){
  for(const dx of [-.23,.23]){
   point.set(px+dx,3.05,pz+1.56);
   aim.set(0,.20-3.05,-1.56);
   ray.set(point,aim.normalize());ray.near=0;ray.far=3.24;
   if(ray.intersectObjects(prop,false).some(hit=>hit.point.y>.17))return false;
  }
  return true;
 }
 const tile=(px,pz)=>inRoom268(r,px,pz,-.55)&&cellAt(z,Math.floor(px),Math.floor(pz))===0;
 let at=null;
 for(const a of [1.57,1.93,2.26,2.54,1.06,.72,2.88]){
  const px=s.x+1.54*Math.cos(a),pz=s.y+1.54*Math.sin(a);
  if(![-.39,0,.39].every(dx=>[-.39,0,.39].every(dz=>tile(px+dx,pz+dz))))continue;
  if(z.inter.some(i=>!i.used&&!i.hidden&&Math.hypot(i.x-px,i.z-pz)<1.05))continue;
  if(!seen(px,pz))continue;
  at=[px,pz,a];break;
 }
 if(!at)return;
 seeded(0x195ea1,()=>{
  const [px,pz,a]=at,g=new THREE.Group();g.name='ash-rest-for-next19';
  g.rotation.y=.18;g.position.set(px,.012,pz);
  // A worn broad strip, not a chest, rune, pickup or new interactable.
  const lit=HIGH?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial;
  const linen=ashRestStory19.linen||(ashRestStory19.linen=new lit({color:0x927557,map:TEX.grime}));
  mesh(RG.box,linen,g,0,.036,0,.96,.070,.56).rotation.y=-.10;
  mesh(RG.box,linen,g,-.028,.070,.084,.81,.031,.30).rotation.y=.04;
  const clay=ashRestStory19.clay||(ashRestStory19.clay=new lit({color:0xa47a52}));
  const oak=ashRestStory19.oak||(ashRestStory19.oak=new lit({color:0x776349}));
  const form=ashRestStory19.form||(ashRestStory19.form=new THREE.LatheGeometry([[0,0],[.122,0],[.146,.032],[.169,.16],[.16,.186],[.142,.181],[.13,.07],[.107,.038],[0,.038]].map(p=>new THREE.Vector2(...p)),12));
  const upright=new THREE.Mesh(form,clay);upright.position.set(-.245,.09,-.02);upright.rotation.y=.37;
  const forNext=new THREE.Mesh(form,oak);forNext.position.set(.245,.278,.012);forNext.rotation.z=Math.PI-.05;
  g.add(upright,forNext);z.group.add(g);s.ashRestStory19=g;
 });
}
`;
 return s.replace(mark,()=>helper+mark).replace(anchor,()=>anchor.replace('return true;','ashRestStory19(z,s);return true;'));
}
