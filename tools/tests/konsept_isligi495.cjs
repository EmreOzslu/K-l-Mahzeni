const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.env.KM_495_ROOT||path.resolve(__dirname,'../..');
const changed=process.env.KM_495_SOURCE||path.join(root,'src/js/x');
const asset=process.env.KM_495_ASSET||path.join(root,'assets/hero');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const source=fn=>fs.readFileSync(path.join(changed,fn),'utf8');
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
 vm.createContext(base);vm.runInContext(code+';this.catalog=OCAK451;this.cadi=CADI452;',base);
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
const newCode=files.map(source).join('\n')+'\n'+source('495_konsept_isligi.js');
const oldCode=files.map(old).join('\n');
let mount=0,roll=0;
for(const cls of ['sovalye','cadi']){
 const before=load(oldCode,cls),after=load(newCode,cls);
 const {base:e,mesh,K,r,b}=after;
 const slots=['armor','helm','weapon'];
 for(let i=0;i<350;i++)for(let j=0;j<3;j++){
  const args=[slots[j],10*(i%10+1),i%7,j===2?(cls==='cadi'?'staff':'sword'):undefined];
  assert.equal(JSON.stringify(before.base.makeGear(...args)),JSON.stringify(e.makeGear(...args)));roll++;
 }
 const make=(slot,id)=>({id,kind:'gear',cls,slot,rar:3,il:100,m:cls==='cadi'&&slot==='weapon'?'staff':undefined});
 if(cls==='sovalye'){
  let id=1;while(e.catalog.choose(make('armor',id),cls).f!==4)id++;
  e.P.eq.armor=Object.freeze(make('armor',id));
 }else{
  e.P.eq.helm=Object.freeze({...make('helm',4),cadi452:'cadi-orvek-helm-100'});
  e.P.eq.weapon=Object.freeze({...make('weapon',7),cadi452:'cadi-velk-weapon-100'});
 }
 const selected=Object.keys(e.P.eq);
 e.eq170(r,K);
 for(const slot of selected){
  const g=mesh[slot].geometry;assert.equal(g.userData.konsept495,true);const bounds=cleanGeo(g);
  if(slot==='armor'){
   assert.ok(bounds.max.x>.31&&bounds.max.x<.5&&bounds.max.y<1.65&&bounds.min.y>1.12);
   const a=g.attributes.skinIndex;
   assert.ok([...a.array].includes(b.findIndex(x=>x.name==='upperarm_l')));
   assert.ok([...a.array].includes(b.findIndex(x=>x.name==='upperarm_r')));
  }else if(slot==='helm'){
   assert.ok(bounds.max.y>1.83&&bounds.max.y<1.94&&bounds.min.y>1.68&&bounds.max.x<.18);
   assert.ok(Array.from({length:g.attributes.skinIndex.count},(_,i)=>g.attributes.skinIndex.getX(i)).every(i=>i===b.findIndex(x=>x.name==='head')));
  }else assert.ok(bounds.max.z<=1&&bounds.min.z>=.42&&bounds.max.x<.18&&!g.attributes.skinWeight);
  e.eq170(r,K);assert.equal(mesh[slot].geometry,g,'reuse existing finisher');
  mount++;
 }
 e.P.eq={};e.eq170(r,K);
 for(const slot of selected)assert.equal(mesh[slot].geometry,after.stock,'restore original finishing geometry when unequipped');
}
assert.equal(mount,3);
console.log({mount,roll,passed:true});
