const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const classes={sovalye:'sword',bekci:'flail',avci:'bow',arbalet:'xbow',rahibe:'spear',dansci:'blades',cadi:'wand',rahip:'scythe'};
const GEAR222=Object.fromEntries(Object.entries(classes).map(([cls,m])=>[cls,{m,weapon:Array.from({length:8},(_,i)=>cls+i)}]));
const ctx=vm.createContext({THREE,GEAR222,KALIP247:Object.fromEntries(Object.keys(classes).map(c=>[c,[]])),KIT182:new Map(['Gölge Yayı','Kıyamet Arbaleti','Kızıl Gönder','Ay Kanatları','Kıyamet Asası'].map(n=>[n,{projectile:()=>false}])),
 iconSVG(){},P:null,MODE:'title',Z:null,u170(){},setWeapon(){},mesh(g,m,p){const o=new THREE.Mesh(g,m);p.add(o);return o;}});
for(const f of ['214_silah_tutus','224_yeni_silahlar'])vm.runInContext(fs.readFileSync(path.join(root,'src/js/x',f+'.js'),'utf8'),ctx);
const v=new THREE.Vector3(),target=new THREE.Vector3(),outer=new Set();
for(const [cls,{weapon}] of Object.entries(GEAR222))for(const n of weapon){
  const k=ctx.KIT182.get(n),w=k.make({base:n}),b=w.string214,line=w.getObjectByName('kiris224');
  if(cls!=='avci'){assert(!line&&!b);continue;}
  assert(line?.isLine);assert.equal(w.children.filter(o=>o.isLine).length,1);
  const a=b.a,geom=w.children[0].geometry.attributes.position;
  assert.equal(a.count,3);assert(a.getY(0)<-.40&&a.getY(2)>.51);
  for(const i of [0,2]){
    target.fromBufferAttribute(a,i);let d2=Infinity;
    for(let j=0;j<geom.count;j++)d2=Math.min(d2,v.fromBufferAttribute(geom,j).distanceToSquared(target));
    assert(d2<1e-9,n+' string tip not attached to limb '+i+' '+Math.sqrt(d2));
  }
  outer.add(a.array.toString());assert.equal(a.getY(1),0);
  const ends=[...a.array.slice(0,3),...a.array.slice(6,9)];
  const rig={weapon:w};ctx.P={rig,act:null};ctx.u170(rig);
  a.setXYZ(1,b.x+.1,-.08,b.z-.26);b.drawn=true;ctx.u170(rig);
  assert(!b.drawn);assert(Math.abs(a.getX(1)-b.x)<1e-7&&Math.abs(a.getZ(1)-b.z)<1e-7&&a.getY(1)===0);
  assert.deepEqual([...a.array.slice(0,3),...a.array.slice(6,9)],ends);
  let disposed=false;line.geometry.addEventListener('dispose',()=>{disposed=true;});line.material.dispose();assert(disposed);
}
assert.equal(outer.size,8);
console.log('8 new bows: measured exact string tips, identical anchors when released, one line per bow, no other equipment changed.');
