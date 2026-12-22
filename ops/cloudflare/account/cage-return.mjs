export function patchCageReturn(source){
 const native=" it.act=function(){const was=this.used;const res=a0.apply(this,arguments);if(!was&&this.used)after(.8,()=>merchant16(x,y));return res;};";
 const look="buildRig({rig:'hum',col:0x5a4a3a,skin:0xc89a78,eye:0x222222,hood:0x3a2a1a});rig.root.position.set(0,0,0);rig.root.scale.setScalar(.9);g.add(rig.root);z.anim.push({t:'npc',r:rig});z.group.add(g);";
 const end='})();\n</script>\n<script src="/gameplay-save.mjs" type="module"></script>';
 for(const anchor of [native,look,end])if(source.split(anchor).length!==2)throw Error('Native cage return anchor changed');
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||source.includes('ashCageReturn27'))throw Error('Protected web beta only');
 return source.replace(look,look.replace("buildRig({rig:'hum',col:0x5a4a3a,skin:0xc89a78,eye:0x222222,hood:0x3a2a1a})","ashCageReturn27.rig()")).replace(native,` it.act=function(){const was=this.used,owner=P,count=owner?.stt?.rescues||0;
 const res=a0.apply(this,arguments);
 if(!was&&this.used){
  after(.8,()=>merchant16(x,y));
  if(owner===P&&(P?.stt?.rescues||0)===count+1)ashCageReturn27.observe(owner,z,this);
 }return res;};`)
 .replace(end,`
// #27 · Only the native merchant freed from a cage can reappear. No extra service.
const ashCageReturn27=(()=>{
 let seen=null;
 const rig=()=>buildRig({rig:'hum',col:0x5a4a3a,skin:0xc89a78,eye:0x222222,hood:0x3a2a1a});
 function clear(){
  if(!seen)return;
  const i=TOWN.anim.indexOf(seen.anim);
  if(i>=0)TOWN.anim.splice(i,1);
  seen.avatar.removeFromParent();
  disposeRig(seen.anim.r);
  seen=null;
 }
 const solo=()=>!NET.on&&!NET.cosm&&!NET.tg;
 function valid(z,it){
  return Z===z&&realFloor(z)&&!z.boss&&!z.mid&&!z.lordArena&&solo()&&P&&!P.dead&&
         z.inter?.includes(it)&&it.kind==='cage'&&it.used;
 }
 function observe(owner,z,it){
  if(owner!==P||seen?.owner===owner||!valid(z,it))return;
  const source=z.anim.find(a=>a.t==='npc'&&a.r?.root?.parent===it.g)?.r;
  if(!source||!TOWN?.group)return;
  const check=(x,y)=>backPoint10(TOWN,{x,z:y})&&
   !TOWN.inter.some(o=>!o.hidden&&!o.used&&Math.hypot(o.x-x,o.z-y)<Math.max(1.9,(o.r||0)+.45));
  // North-south aisle apron between the first pair of existing east-market stalls.
  const at={x:69.1,y:26.7,face:.08};
  if(!check(at.x,at.y))return;
  try{
   const r=seeded(27001,rig),avatar=r.root,anim={t:'npc',r};
   // Warm reflected cloth edge, without adding lights or changing other characters.
   const cloth=new Set(),coat=r.mats[0]?.color?.getHex();
   avatar.traverse(o=>{const m=o.material;if((m?.isMeshStandardMaterial||m?.isMeshLambertMaterial)&&m.color&&m.emissive&&
    m.color.getHex()===coat)cloth.add(m);});
   for(const m of cloth){m.emissive.setHex(0x644832);m.emissiveIntensity=.30;}
   avatar.scale.copy(source.root.scale);
   avatar.name='ashCageReturn27';avatar.position.set(at.x,0,at.y);avatar.rotation.y=at.face;
   clear();avatar.visible=false;TOWN.group.add(avatar);TOWN.anim.push(anim);
   seen={owner,avatar,anim};
  }catch(e){console.warn('cage-return27',e);}
 }
 const sw=switchZone;
 switchZone=function(z){
  const out=sw.apply(this,arguments);
  if(seen&&P!==seen.owner)clear();
  if(seen)seen.avatar.visible=z===TOWN&&Z===TOWN&&solo();
  return out;
 };
 return {observe,rig};
})();
`+end);
}
