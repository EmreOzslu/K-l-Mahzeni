const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path'),T=require(process.env.KM_THREE||require('node:path').resolve(__dirname,'../../vendor/three-r147/build/three.min.js'));
const root=path.resolve(__dirname,'../..'),paths=process.argv.slice(2);
const [knight,witch,fit]=paths.length===3?paths:['529_ekipman_koleksiyonu.js','529_ekipman_koleksiyonu.js','531_koleksiyon_kusan.js'].map(x=>path.join(root,'src/js/x',x));
const ctx={THREE:T,seeded:(_,fn)=>fn(),setWeapon(){},eq170(){},tipFull(){},bindPanel(){},baseOf:()=>({})};
const src=[...new Set([knight,witch])].map(p=>fs.readFileSync(p,'utf8')).join('\n')+(paths.length===3?'':'\n'+fs.readFileSync(path.join(root,'src/js/x/538_alt_takim_dokular.js'),'utf8'));
vm.runInNewContext(src+(src.includes('KMEQUIP200=')?'':"\nconst KMEQUIP200=(()=>{const k=knightSet(THREE),w=witchSet(THREE);return {list:c=>c==='sovalye'?k:w};})();")+"\n"+fs.readFileSync(fit,'utf8')+'\n;globalThis.api=KMLOOK531;',ctx);
const count={sovalye:0,cadi:0};
for(const [cls,types] of Object.entries({sovalye:['axe','mace','hammer','spear','sword','great','flail'],cadi:['staff','wand','orb','tome','twand']})){
 for(const m of types){
  const it={cls,kind:'gear',slot:'weapon',m},choices=ctx.api.options(cls,it);
  if(['flail','twand'].includes(m))a.equal(choices.length,0);
  const host=new T.Group();
  host.position.set(4,5,6);host.rotation.x=.5;host.scale.setScalar(1.7);
  const z=m==='orb'||m==='tome'?.14:.7;
  const child=new T.Mesh(new T.BoxGeometry(.25,.21,z+.16),new T.MeshBasicMaterial());child.position.z=(z-.16)*.5;host.add(child);
  for(const d of choices){
   a.ok(ctx.api.select(cls,it,d.id));a.equal(ctx.api.variant(d,cls),m);
   const newModel=ctx.api.fit(d,cls,m,host);a.ok(newModel);
   const bb=new T.Box3().setFromObject(newModel);
   a.ok([...bb.min,...bb.max].every(Number.isFinite));
   a.ok(bb.max.z<z+.00001&&bb.min.z>-.16001);
   if(m!=='orb'&&m!=='tome'){a.ok(Math.abs(bb.max.z-z)<.0001);a.ok(Math.abs(bb.min.z+.16)<.0001);}
   count[cls]++;
  }
  a.equal(host.children.length,1);a.equal(child.layers.mask,1);
  a.ok(!ctx.api.select(cls,it,'unknown'));a.ok(ctx.api.select(cls,it,''));
 }
}
a.deepEqual(count,{sovalye:24,cadi:36});
console.log(count,'all 60 mounts finite, axial stock bounds preserved, ineligible styles and unknown IDs rejected');
