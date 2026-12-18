const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.env.KM_495_ROOT||path.resolve(__dirname,'../..');
const changed=process.env.KM_495_SOURCE||path.join(root,'src/js/x');
const asset=process.env.KM_495_ASSET||path.join(root,'assets/hero');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const source=fn=>fs.readFileSync(fs.existsSync(path.join(changed,fn))?path.join(changed,fn):path.join(root,'src/js/x',fn),'utf8');
const old=fn=>fs.readFileSync(path.join(root,'src/js/x',fn),'utf8').replace(/^.*const concept=typeof finish495.*\n/m,'');
const files=['451_sovalye_ocak.js','452_cadi_gok_isligi.js'];
const rows={sovalye:[1.055,1.512,1.720,.043],cadi:[1.01,1.416,1.634,.036]};
function bones(cls){
 const b=fs.readFileSync(path.join(asset,cls+'.glb'));const gltf=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
 return gltf.skins[0].joints.map(i=>gltf.nodes[i]);
}
function load(code,cls){
 let n=0;
 const base={THREE,GEAR223:{rows},FINISH424:{},SET:{nf12:true},ON:{add(){}},FX13:{},LOW:false,FGOV:{lv:0},
  KOR182:{reduce:{matches:false}},NET:{},T:0,Z:{kind:'town'},MODE:'play',
  makeGear(slot,il,rar,m){return {id:++n,kind:'gear',cls,slot,il,rar,m,damage:[1,39],def:5}},makeChase(){return this.makeGear('helm',100,4)},makeMythic(){return this.makeGear('helm',100,6)},
  tip424:()=>'',iconSVG:()=>'',esc:s=>s,T16:s=>s,seeded:(k,f)=>f(),eq170:()=>{}};
 const b=bones(cls),ref={skeleton:{bones:b}},mat=new THREE.MeshPhongMaterial(),stock=new THREE.BufferGeometry();
 const slots=['armor','helm','weapon'];
 const mesh=Object.fromEntries(slots.map(s=>[s,{geometry:stock,material:mat,parent:{},visible:true,skeleton:ref.skeleton}]));
 const K={finish424:mesh,parts:{kg_armor:ref,kg_helm:ref}};const r={kgc:cls};
 base.P={cls,rig:r,eq:{}};
 vm.createContext(base);vm.runInContext(code+';this.catalog=OCAK451;this.cadi=CADI452;this.finish=finish495;',base);
 return {base,mesh,K,r,b,stock};
}
function cleanGeo(g){
 const a=g.attributes,N=a.position.count;
 assert.ok(N>40&&g.index.count/3<500);
 assert.ok([a.position,a.normal,a.color].every(at=>at.array.every(Number.isFinite)));
 assert.ok(g.index.array.every(i=>i>=0&&i<N));
 g.computeBoundingBox();
 if(a.skinIndex)for(let n=0;n<N;n++)assert.ok(Math.abs(a.skinWeight.getX(n)+a.skinWeight.getY(n)-1)<1e-6);
 return g.boundingBox;
}
const orig=process.env.KM_495_COMPARE&&fs.readFileSync(process.env.KM_495_COMPARE,'utf8');
const B=files.map(n=>fs.readFileSync(path.join(root,'src/js/x',n),'utf8')).join('\n')+'\n'+(orig||source('495_konsept_isligi.js'));
const A=files.map(source).join('\n')+'\n'+source('495_konsept_isligi.js');
const cases=[
 ['sovalye','armor',20,0,null,'Nöbet Koşumu'],
 ['sovalye','helm',30,0,null,'Çentikli Tolga'],
 ['sovalye','weapon',70,0,'sword','Muhasara'],
 ['cadi','helm',20,0,null,'Midye Toka'],
 ['cadi','armor',40,4,null,'Eğri Terazi']
];
const sig=g=>g&&JSON.stringify([...Object.keys(g.attributes).map(k=>[k,...g.attributes[k].array]),[...g.index.array]]);
const resolutions={};let rolls=0,preserved=0;
for(const cls of ['sovalye','cadi']){
 const a=load(A,cls),b=load(B,cls);
 const {base:e,mesh,K,r,b:bones}=a;
 const ref={skeleton:{bones}};
 for(let i=0;i<80;i++)for(const slot of ['armor','helm','weapon']){
  const args=[slot,10*(i%10+1),i%4,slot==='weapon'?(cls==='cadi'?'staff':'sword'):undefined];
  assert.equal(JSON.stringify(e.makeGear(...args)),JSON.stringify(b.base.makeGear(...args)));rolls++;
 }
 for(const [_,slot,il,f,m,n] of cases.filter(k=>k[0]===cls)){
  const it={id:1,kind:'gear',cls,slot,il,rar:2,m};
  if(cls==='sovalye'){
   while(e.catalog.choose(it,cls).f!==f)it.id++;
  }else{
   const d=e.cadi.registry.find(q=>q.slot===slot&&q.il===il&&q.f===f);
   it.cadi452=d.id;
  }
  Object.freeze(it);e.P.eq={[slot]:it};
  e.eq170(r,K);
  const g=mesh[slot].geometry;assert.ok(g.userData.konsept495,n);
  const bounds=cleanGeo(g),aRoot=g.attributes.skinIndex?.getX(0);
  if(slot==='armor'){
   assert.equal(bones[aRoot].name,'spine_03');
   assert(bounds.min.y>1&&bounds.max.y<1.65&&bounds.max.x<.29&&bounds.min.x>-.29);
  }
  if(slot==='helm'){
   assert.equal(bones[aRoot].name,'head');
   assert(bounds.max.y<rows[cls][2]+.19&&bounds.min.y>rows[cls][2]-.08&&bounds.max.x<.16&&bounds.min.x>-.16);
  }
  if(slot==='weapon'){
   assert(!g.attributes.skinIndex&&bounds.max.z<.26&&bounds.max.x<.22);
   const d=e.catalog.choose(it,cls);
   assert.equal(e.finish(d,it.rar,ref,rows[cls],'mace'),null);
  }
  e.eq170(r,K);assert.equal(mesh[slot].geometry,g);
  if(slot==='weapon'){
   e.P.eq={[slot]:Object.freeze({...it,m:'mace'})};e.eq170(r,K);
   assert.notEqual(mesh[slot].geometry,g,'mace must not retain sword guard');
   assert.ok(!mesh[slot].geometry.userData.konsept495);
  }
  e.P.eq={};e.eq170(r,K);assert.equal(mesh[slot].geometry,a.stock);
  resolutions[n]=g.index.count/3;
 }
 if(!orig)continue;
 const catalog=cls==='sovalye'?e.catalog.designs:e.cadi.registry;
 for(const d of catalog){
  if(cases.some(([c,slot,n,f])=>c===cls&&d.slot===slot&&(d.level||d.il)===n&&d.f===f))continue;
  for(const rarity of [0,2,3]){
   const ga=e.finish(d,rarity,ref,rows[cls]);const gb=b.base.finish(d,rarity,ref,rows[cls]);
   assert.equal(sig(ga),sig(gb),d.id);if(ga)preserved++;
  }
 }
}
assert.equal(Object.keys(resolutions).length,5);
console.log({triangles:resolutions,rolls,preserved,passed:true});
