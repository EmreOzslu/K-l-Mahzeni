const marker='</script>\n<script src="/gameplay-save.mjs" type="module"></script>';
export function patchVorhKeepsake(source){
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||
    source.split(marker).length!==2||source.includes('ashVorhKeepsake34'))throw Error('Expected protected web beta only');
 return source.replace('})();\n'+marker,`
// Ashbelow #34 · local character's first real Vorh victory, a world-only memento.
{
 const witnessed=new WeakSet();
 let crest=null;
 const eligible=(p,z,e)=>!!(
  p&&!p.dead&&p.acts===0&&!NET.on&&!NET.cosm&&!NET.tg&&
  z?.floor===FLOORS_PER_ACT&&z.act===0&&z.ff===FLOORS_PER_ACT&&z.boss&&z.arena&&
  !z.lordArena&&realFloor(z)&&e&&e===z.bossE&&e.boss&&e.t==='king'&&!e.dead&&
  !e.guard&&!e.mid&&!e.lord&&!e.mapBoss&&!e.summon&&!e.ally&&!e.owner&&!e.wboss&&!e.sea&&!e.heart&&!e.practice10
 );
 const path=(points)=>{
  const c=new THREE.Shape(),[a,b]=points[0];c.moveTo(a,b);
  for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
  c.closePath();return c;
 };
 const shape=()=>{
  // A three-point crown with a wide dark diagonal fracture, on a stone-backed brass plate.
  const left=path([[-.274,.137],[-.166,.045],[-.066,.182],[-.035,.128],[-.074,.011],[-.008,-.023],[-.039,-.142],[-.219,-.142]]);
  const right=path([[.023,.087],[.077,.025],[.173,.045],[.274,.137],[.221,-.142],[.015,-.142],[.048,-.004],[-.022,.033]]);
  const gold=new THREE.MeshLambertMaterial({color:0xddaa55,emissive:0x714515,emissiveIntensity:.9});
  const dark=new THREE.MeshLambertMaterial({color:0x2c2018,emissive:0x110b08,emissiveIntensity:.55});
  const m=new THREE.Group();
  const plate=new THREE.Mesh(new THREE.BoxGeometry(.62,.555,.058),dark);
  const crest=new THREE.Mesh(new THREE.ShapeGeometry([left,right]),gold);
  plate.position.z=-.034;crest.position.y=.03;
  m.name='ashVorhKeepsake34';m.position.set(K21.cx,.82,K21.cz+5.145);
  m.add(plate,crest);
  return m;
 };
 const oldKill=killEnemy;
 killEnemy=function(e){
  const p=P,z=Z,first=eligible(p,z,e);
  const out=oldKill.apply(this,arguments);
  if(first&&P===p&&Z===z&&e.dead&&p.acts===1)witnessed.add(p);
  return out;
 };
 const enter=switchZone;
 switchZone=function(z){
  const out=enter.apply(this,arguments);
  if(z!==TOWN||Z!==z)return out;
  if(!P||P.acts<1||!witnessed.has(P)||NET.on||NET.cosm||NET.tg){if(crest)crest.visible=false;return out;}
  if(!crest)crest=shape();
  if(crest.parent!==z.group)z.group.add(crest);
  crest.visible=true;
  return out;
 };
}
})();\n`+marker);
}
