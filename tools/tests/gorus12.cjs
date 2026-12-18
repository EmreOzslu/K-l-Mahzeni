// Run with node tools/tests/gorus12.cjs. Verify the actual render wrapper.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),T=require('../../vendor/three-r147/build/three.min.js');
const read=f=>fs.readFileSync(path.join(__dirname,'../../src/js/cekirdek',f+'.js'),'utf8');
const code=read('99zzz_perf12'),g=new T.Group(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,50);
const mesh=new T.InstancedMesh(new T.SphereGeometry(.5,24,12),new T.MeshBasicMaterial(),4);
mesh.userData.fine12=1;g.add(mesh);g.position.x=5;g.updateMatrixWorld(true);
for(let k=0;k<4;k++){
 mesh.setMatrixAt(k,new T.Matrix4().makeTranslation(6*k,0,-5));
 mesh.setColorAt(k,new T.Color(k/4,.2,.4));
}
const data=mesh.instanceMatrix.array,colors=mesh.instanceColor.array;
const context={THREE:T,camera,Z:{kind:'dungeon',group:g},renderer:{shadowMap:{enabled:false}},
 render(){
  if(context.fail)throw Error('test');
  const out=[];
  if(mesh.visible)for(let k=0;k<mesh.count;k++)
   out.push([mesh.instanceMatrix.array[16*k+12],mesh.instanceColor.array[3*k]]);
  return out;
 }};
vm.runInNewContext(code.slice(code.indexOf('const CUL12='),code.indexOf('/* --- parçalı InstancedMesh')),context);
function check(x,want){
 camera.position.x=x;
 assert.deepEqual(context.render(),want);
 assert.equal(mesh.count,4);assert.equal(mesh.visible,true);
 assert.equal(mesh.instanceMatrix.array,data);assert.equal(mesh.instanceColor.array,colors);
}
check(5,[[0,0]]);
const version=mesh.instanceMatrix.version;
check(5,[[0,0]]);assert.equal(mesh.instanceMatrix.version,version);
check(17,[[12,.5]]);check(80,[]);check(11,[[6,.25]]);
check(7.4,[[0,0]]); // object crosses the edge
mesh.setColorAt(0,new T.Color(.75,.1,.1));mesh.instanceColor.needsUpdate=true;
check(5,[[0,.75]]);
mesh.setMatrixAt(3,new T.Matrix4().makeTranslation(1,0,-7));mesh.instanceMatrix.needsUpdate=true;
check(5,[[0,.75],[1,.75]]);
context.fail=true;
assert.throws(()=>context.render(),/test/);
assert.equal(mesh.count,4);assert.equal(mesh.instanceMatrix.array,data);assert.equal(mesh.instanceColor.array,colors);
context.fail=false;mesh.visible=false;
assert.deepEqual(context.render(),[]);assert.equal(mesh.visible,false);
mesh.visible=true;mesh.castShadow=true;context.renderer.shadowMap.enabled=true;
check(11,[[0,.75],[6,.25],[12,.5],[1,.75]]);
const fps=read('99zzzzzzz_fps17');
const key=vm.runInNewContext(fps.slice(fps.indexOf('const decKeys17='),fps.indexOf('function decOk17'))+';decKey17');
const mat=new T.MeshPhongMaterial(),first=key(mat);
assert.equal(key(mat),first);mat.emissive.r=.5;assert.notEqual(key(mat),first);
mat.emissive.r=0;assert.equal(key(mat),first);mat.map=new T.Texture();assert.notEqual(key(mat),first);
console.log('Görüş, renk, dönüş, gölge, değişen malzeme ve çizim hatasında geri yükleme geçti.');

// A saved quality or anti-aliasing choice beats the mobile default.
const engine=read('03_engine'),net=fs.readFileSync(path.join(__dirname,'../../src/js/x/132_netlik.js'),'utf8');
const profile=new Function('MOBILE','SET','QREQUEST03',`
 const TV10=false,HIGH=QREQUEST03==='high',ANDROID296=false,LOW=false,renderSafe03=false;
 ${engine.slice(engine.indexOf('const autoMobile03='),engine.indexOf('let renderSafe03='))}
 ${net.slice(net.indexOf('function autoAndroid132()'),net.indexOf('function lbl132('))}
 return [autoMobile03,AA10,mode132()];
`);
assert.deepEqual(profile(true,{},'mid'),[false,true,'ultra']); // V8-15: mobilde varsayılan Ultra
assert.deepEqual(profile(true,{netlik:'dengeli'},'mid'),[true,false,'dengeli']); // Dengeli yalnız elle
assert.deepEqual(profile(false,{},'mid'),[false,true,'ultra']);
assert.deepEqual(profile(true,{},'high'),[false,true,'ultra']);
assert.deepEqual(profile(true,{netlik:'ultra'},'mid'),[false,true,'ultra']);
assert.deepEqual(profile(true,{net31:false},'mid'),[false,true,'pil']);
assert.deepEqual(profile(true,{aa10:true,netlik:'dengeli'},'mid'),[false,true,'dengeli']);
assert.deepEqual(profile(true,{netlik:'ultra',aa10:false},'mid'),[false,false,'ultra']);

const lod=read('70_perf'),rootA=new T.Group(),rootB=new T.Group();
const battle={THREE:T,camera,MODE:'play',renderer:{shadowMap:{enabled:false}},
 Z:{enemies:[{x:5,z:-5,rig:{root:rootA}},{x:95,z:-5,rig:{root:rootB}}]},
 render(){return [rootA.visible,rootB.visible];}};
camera.position.x=5;
vm.runInNewContext(lod.slice(lod.indexOf('const LOD5='),lod.indexOf('function lodCore'))+
 lod.slice(lod.indexOf('/* Birleşik iskeletler'),lod.indexOf('/* 4)')),battle);
assert.deepEqual(battle.render(),[true,false]);
assert.equal(rootB.visible,true);
camera.position.x=95;
assert.deepEqual(battle.render(),[false,true]);
rootA.visible=false;
camera.position.x=5;
assert.deepEqual(battle.render(),[false,false]);
assert.equal(rootA.visible,false);
console.log('Mobil kalite seçenekleri ve kamera hareketinde düşman görünürlüğü geçti.');
