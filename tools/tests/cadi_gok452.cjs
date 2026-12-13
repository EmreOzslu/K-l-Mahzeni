/* Node, no network or GPU: run against r147, Cadı's shipped skeleton, native drops + finish layers. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const hash=a=>require('node:crypto').createHash('sha256').update(a).digest('hex');
const here=path.resolve(__dirname,'../..'),root=process.env.KM_ROOT||here;
const src=file=>fs.readFileSync([path.join(here,file),path.join(here,'evidence',path.basename(file)),path.join(root,file)].find(p=>fs.existsSync(p)),'utf8');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const assertFinite=a=>assert(a.every(Number.isFinite));
async function rig(){
 vm.runInNewContext(src('vendor/three-r147/examples/js/loaders/GLTFLoader.js'),
  {THREE,console,TextDecoder,Uint8Array,ArrayBuffer,DataView,Float32Array,Uint16Array,Uint32Array,Int8Array,Int16Array,self:globalThis});
 const b=fs.readFileSync(path.join(root,'assets/hero/cadi.glb'));
 const loader=new THREE.GLTFLoader().register(parser=>({name:'geometry_only',beforeRoot(){
  // No image decoder in Node. Skip only texture loading in this in-memory parse.
  parser.json.materials=parser.json.materials.map(m=>({name:m.name}));
 }}));
 const glb=await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
 const parts={};glb.scene.traverse(o=>{if(o.isSkinnedMesh)parts[o.name]=o;});
 assert.equal(parts.kg_helm.skeleton.bones.length,53);
 const K={parts,kafes:[]},r={kgc:'cadi',weapon:new THREE.Group()};
 return {K,r};
}
const events={};
const ctx=vm.createContext({THREE,console,Math,MODE:'play',P:{cls:'cadi',eq:{}},Z:{kind:'dungeon'},LOW:false,T:5,
 FGOV:{lv:0},SET:{impact:1},FX13:{on:true},KOR182:{reduce:{matches:false}},T16:a=>a,
 makeMythic:function(){return ctx.makeGear(60,3,'armor');},makeChase:function(){return ctx.makeGear(80,3,'helm');},
 iconSVG:()=>'<old/>',ON:{add:(evt,fn,prio,name)=>{events[name]=fn;}},PERSIST:[],XTICK:[]});
const run=s=>vm.runInContext(s,ctx);
const file=p=>vm.runInContext(src('src/js/'+p+'.js'),ctx,{filename:p});
const util=src('src/js/cekirdek/01_util.js');
run(util.slice(0,util.indexOf('function shuffle(')));
const net=src('src/js/ag/12_net.js');
run(net.slice(net.indexOf('function mulberry('),net.indexOf('/* ---- signalling:')));
file('oynanis/02_data');file('oynanis/02b_data');file('oynanis/05_items');
const body=src('src/js/x/170_sovalye.js');
run(body.match(/const EQ170=.*?;/)[0]+body.slice(body.indexOf('function look170('),body.indexOf('function u170(')));
for(const m of ['222_yeni_ganimet','223_yeni_zirh','418_ganimet_temposu','424_esya_kademesi'])file('x/'+m);
const oldGear=ctx.makeGear,oldTip=ctx.tip424,oldFit=ctx.eq170;
const roll=run('(make,i,l,rar,slot)=>{UID=i;return seeded(i^0xf32da,()=>[make(l,rar,slot),Math.random()]);}');
const blocked=run('[...GEARBASE222.keys(),...Object.values(BASES).flat().map(b=>b.n),...UNI.map(x=>x.name)]');
file('x/452_cadi_gok_isligi');
const {registry,read}=run('CADI452'),samples=new Map(),slots=['helm','armor','weapon'];
assert.equal(registry.length,150);
for(const k of ['id','name'])assert.equal(new Set(registry.map(q=>q[k])).size,150);
for(const q of registry){
 assert(q.id.startsWith('cadi-'));assert(!blocked.includes(q.name),'stock name: '+q.name);
}
let pairs=0,preserved=0,standard=0;
for(const slot of slots){
 assert.equal(registry.filter(q=>q.slot===slot).length,50);
 for(let il=10;il<=100;il+=10){
  assert.equal(registry.filter(q=>q.slot===slot&&q.il===il).length,5);
  for(let rar=0;rar<4;rar++){
   let found=0;
   for(let trial=0;trial<2600&&(trial<75||found<5);trial++){
    const i=slot.length*1000000+il*10000+rar*2600+trial;
    const [before,r0]=roll(oldGear,i,il,rar,slot),[it,r1]=roll(ctx.makeGear,i,il,rar,slot);
    pairs++;
    const {cadi452,...rest}=it;
    assert.equal(r0,r1);assert.equal(JSON.stringify(before),JSON.stringify(rest));
    if(it.km222){assert(!cadi452);preserved++;}
    if(!cadi452){assert.equal(ctx.tip424(it),oldTip(it));standard++;continue;}
    if(it.unid){assert(!read(it));assert.equal(ctx.tip424(it),oldTip(it));assert.equal(ctx.iconSVG(it),'<old/>');it.unid=false;}
    const q=read(it);
    assert(q&&q.il===il&&q.slot===slot&&(!q.m||q.m===it.m));
    assert(ctx.tip424(it).includes(q.name));assert(ctx.iconSVG(it).includes('<svg'));
    const key=q.id+':'+rar;
    if(!samples.has(key)){samples.set(key,JSON.parse(JSON.stringify(it)));found++;}
   }
   assert.equal(found,5,slot+' '+il+' '+rar);
  }
 }
}
assert.equal(samples.size,600);
for(const cls of ['cadi','sovalye','rahip']){
 ctx.P.cls=cls;
 for(let i=0;i<240;i++){
  assert(!roll(ctx.makeGear,i,cls==='cadi'?9:65,i%4,slots[i%3])[0].cadi452);
  assert(!ctx.makeMythic().cadi452);assert(!ctx.makeChase().cadi452);
 }
}
ctx.P.cls='cadi';
const sample=samples.values().next().value;
assert.equal(read({...sample,lock:true}),read(sample));
for(const extra of [{rar:4},{rar:5},{bound:true},{fate:{}},{set:'zzz'},{uid:'n_buz'},{shop47:true},{chase:'u'},{quest:true},{cls:'avci'},{cadi452:'bad'},{il:0},{slot:'boots'}])
 assert(!read({...sample,...extra}));
async function check(onPiece){
 const {K,r}=await rig();ctx.P.rig=r;r.kg170=K;
 const unique=new Set(),icons=new Set(),summaries=[];
 let max=0,bytes=0,draws=0;
 for(const [id,it] of samples){
  const q=read(it),slot=q.slot;
  ctx.P.eq={[slot]:it};
  oldFit(r,K);
  const m=K.finish424[slot],stock=m.geometry,plain=m.material;
  assert(m.visible);
  const children=m.parent.children.length;
  const rnd=run('seeded(333,()=>{eq170(P.rig,P.rig.kg170);return Math.random()})');
  assert.equal(rnd,run('seeded(333,()=>Math.random())'));
  const g=m.geometry,mat=m.material;
  assert(g!==stock&&mat!==plain&&m.visible&&mat.isMeshStandardMaterial&&!mat.transparent);
  assert.equal(children,m.parent.children.length);draws++;
  const pos=g.attributes.position.array,ix=g.index.array;
  const digest=hash(pos);
  assert(!unique.has(digest),'Repeated mesh '+id);unique.add(digest);
  for(const a of Object.values(g.attributes)){assertFinite(a.array);bytes+=a.array.byteLength;}
  bytes+=ix.byteLength;
  if(slot!=='weapon'){
   const a=g.attributes.skinIndex.array,w=g.attributes.skinWeight.array;
   assert(g.attributes.skinWeight.normalized&&m.isSkinnedMesh&&m.skeleton===K.parts['kg_'+slot].skeleton);
   assert(a.every(j=>j>=0&&j<m.skeleton.bones.length));
   for(let j=0;j<w.length;j+=4)assert.equal(w[j]+w[j+1]+w[j+2]+w[j+3],255);
  }
  assert(ix.every(i=>i<pos.length/3));assert(ix.length%3===0&&ix.length>0);
  for(let i=0;i<ix.length;i+=3){
   const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3;
   const x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2],
    X=pos[c]-pos[a],Y=pos[c+1]-pos[a+1],Z=pos[c+2]-pos[a+2];
   assert(Math.hypot(y*Z-z*Y,z*X-x*Z,x*Y-y*X)>1e-10,'empty triangle '+id);
  }
  max=Math.max(max,ix.length/3);g.computeBoundingBox();
  if(slot==='armor')assert(g.boundingBox.max.y<1.73&&g.boundingBox.min.y>.92);
  if(slot==='helm')assert(g.boundingBox.max.y<2.01&&g.boundingBox.min.y>1.5);
  if(slot==='weapon')assert(g.boundingBox.max.z<(q.m==='wand'?.59:q.m==='staff'?1.16:.31));
  if(it.rar===3){
   icons.add(ctx.iconSVG(it));
   summaries.push({...q,vertices:pos.length/3,triangles:ix.length/3,geometrySHA256:digest});
   if(onPiece)onPiece(q,g,mat);
  }
  ctx.eq170(r,K);assert(m.geometry===g&&m.material===mat);
  if(slot==='weapon'){
   ctx.T+=1;events.cadi452({}, {},1,false,{local272:true});ctx.T+=.025;
   ctx.eq170(r,K);assert(mat.emissiveIntensity>0);
   ctx.LOW=true;ctx.eq170(r,K);assert.equal(mat.emissiveIntensity,0);ctx.LOW=false;
   ctx.T+=1;events.cadi452({}, {},0,false,{local272:true});ctx.eq170(r,K);assert.equal(mat.emissiveIntensity,0);
  }
  const {cadi452,...plainItem}=it;ctx.P.eq={[slot]:plainItem};ctx.eq170(r,K);
  assert(m.geometry===stock&&m.material===plain&&m.visible);
  ctx.P.eq={[slot]:it};ctx.eq170(r,K);assert(m.geometry===g);
  ctx.P.eq={};ctx.eq170(r,K);assert(!m.visible&&m.geometry===stock&&m.material===plain);
 }
 assert.equal(icons.size,150);
 const report={pairs,preserved222:preserved,standardUnchanged:standard,drawsChecked:draws,distinctGeometry:unique.size,
  catalogue:registry.length,icons:icons.size,bytes,peakTriangles:max,kit:'20 staff, 20 wand, 10 orb'};
 for(const m of ['staff','wand','orb'])assert.equal(registry.filter(q=>q.m===m).length,m==='orb'?10:20);
 console.log(JSON.stringify(report,null,2));return {report,summaries};
}
module.exports=check;
if(require.main===module)check().catch(e=>{console.error(e);process.exitCode=1;});
