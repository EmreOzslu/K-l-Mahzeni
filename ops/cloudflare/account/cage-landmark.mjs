export function patchCageLandmark16(source){
 const first="const a=Rm('a');cage557(z,35.5,79.6,{open:1});";
 const second="const a=Rm('a');cage557(z,12.5,82,{open:1,door:false,bent:1,rz:.28,rx:.12,y:.35});";
 for(const a of [first,second,"/* ---------- 1. kat süsü: Kafes Ağzı ---------- */"])
  if(source.split(a).length!==2)throw new Error('Cage landmark anchor changed');
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');"))throw new Error('Cage landmark is for the protected web beta');
 const world=`// 16 · The same three-prong foundry mark on the hanging cage and its fallen counterpart.
let cageBadgeGeo16=null,cageBadgeMat16=null;
function cageBadge16(cage){
 if(!cageBadgeGeo16){
  const badge=new THREE.Shape();badge.moveTo(-.39,-.15);badge.lineTo(-.39,.05);badge.lineTo(-.19,.05);badge.lineTo(-.19,.23);
  badge.lineTo(-.08,.23);badge.lineTo(-.08,.055);badge.lineTo(.04,.055);badge.lineTo(.04,.30);badge.lineTo(.15,.30);
  badge.lineTo(.15,.055);badge.lineTo(.27,.055);badge.lineTo(.27,.20);badge.lineTo(.38,.20);badge.lineTo(.38,-.15);badge.closePath();
  cageBadgeGeo16=new THREE.ShapeGeometry(badge);
  cageBadgeMat16=new THREE.MeshLambertMaterial({color:0xb88853,emissive:0x3e2516,emissiveIntensity:.55,side:THREE.DoubleSide});
 }
 const badge=new THREE.Mesh(cageBadgeGeo16,cageBadgeMat16);
 badge.name='ash-cage-landmark16';badge.position.set(.80,1.42,1.645);cage.add(badge);
}
`;
 return source.replace("/* ---------- 1. kat süsü: Kafes Ağzı ---------- */",()=>world+"/* ---------- 1. kat süsü: Kafes Ağzı ---------- */")
  .replace(first,()=>first.replace('cage557(z,35.5,79.6,{open:1});','cageBadge16(cage557(z,35.5,79.6,{open:1}));'))
  .replace(second,()=>second.replace('cage557(z,12.5,82,{open:1,door:false,bent:1,rz:.28,rx:.12,y:.35});','cageBadge16(cage557(z,12.5,82,{open:1,door:false,bent:1,rz:.28,rx:.12,y:.35}));'));
}
