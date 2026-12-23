/* Real Three.js Skeleton/DataTexture lifetime; no blanket material-map disposal. */
const assert=require('node:assert/strict'),{test}=require('node:test'),{readFileSync}=require('node:fs'),{join}=require('node:path'),vm=require('node:vm');
const root=join(__dirname,'../..'),T=require(join(root,'vendor/three-r147/build/three.min.js'));
const read=p=>readFileSync(join(root,p),'utf8');
const s=read('src/js/cekirdek/99zzz_perf12.js'),fps=read('src/js/cekirdek/99zzzzzzz_fps17.js');
const helpers=s.slice(s.indexOf('function ownSk12'),s.indexOf('function freeZone12'));
const unsk=fps.slice(fps.indexOf('function unsk17'),fps.indexOf('/* bir parça'));
function zone(){return {group:new T.Group(),enemies:[]};}
function rig(z){const root=new T.Group(),b=new T.Bone();root.add(b);z.group.add(root);
 const g=new T.BufferGeometry(),m=new T.MeshBasicMaterial(),mesh=new T.SkinnedMesh(g,m),sk=new T.Skeleton([b]);root.add(mesh);mesh.bind(sk);sk.computeBoneTexture();
 let disposed=0;const map=new T.Texture();m.map=map;let releasedMap=0;map.addEventListener('dispose',()=>releasedMap++);sk.boneTexture.addEventListener('dispose',()=>disposed++);
 return {root,mesh,sk,map,get disposed(){return disposed;},get releasedMap(){return releasedMap;}};}
function context(){const scene=new T.Scene(),TOWN=zone(),DZ=zone(),Z=zone(),P={rig:rig(TOWN)};scene.add(Z.group);const PF12={stats:{}},FPS17={rigs:[]},TX12={gao:{value:new T.DataTexture()}};
 const c={THREE:T,scene,TOWN,DZ,Z,P,PF12,FPS17,TX12};vm.createContext(c);vm.runInContext(helpers+unsk+'this.free=freeZoneSk12;this.unsk=unsk17;this.collect=ownSk12;',c);return c;}
test('zone replacement releases distinct own bone textures exactly once without touching retained or shared resources',()=>{
 const c=context(),old=zone(),own=rig(old),still=rig(old),foreign=rig(c.DZ),parked=rig(c.DZ);
 const alias=new T.SkinnedMesh(own.mesh.geometry,own.mesh.material);old.group.add(alias);alias.bind(own.sk);
 const shared=new T.SkinnedMesh(still.mesh.geometry,still.mesh.material);c.scene.add(shared);shared.bind(still.sk);
 const foreignAlias=new T.SkinnedMesh(foreign.mesh.geometry,foreign.mesh.material);old.group.add(foreignAlias);foreignAlias.bind(foreign.sk);
 c.free(old);c.free(old);
 assert.equal(own.disposed,1);assert.equal(own.sk.boneTexture,null);assert.equal(own.releasedMap,0);
 for(const r of [still,foreign,parked,c.P.rig]){assert.equal(r.disposed,0);assert.ok(r.sk.boneTexture);assert.equal(r.releasedMap,0);}
 assert.equal(c.PF12.stats.boneFreed,1);
});
test('dropped merged skeleton releases after its two representations leave; retained same-rig alias is protected',()=>{
 const c=context(),z=zone(),v=rig(z),o=new T.SkinnedMesh(v.mesh.geometry,v.mesh.material);v.root.add(o);o.bind(v.sk);
 const r={root:v.root,sk17:[v.mesh],s17:[],ol17:[o],skel17:v.sk};c.FPS17.rigs.push(r);c.unsk(r);
 assert.equal(v.disposed,1);assert.equal(r.sk17,null);assert.equal(v.mesh.parent,null);assert.equal(o.parent,null);assert.equal(c.FPS17.rigs.length,0);
 const w=rig(z),alias=new T.SkinnedMesh(w.mesh.geometry,w.mesh.material);w.root.add(alias);alias.bind(w.sk);
 const r2={root:w.root,sk17:[w.mesh],s17:[],skel17:w.sk};c.unsk(r2);assert.equal(w.disposed,0);assert.ok(w.sk.boneTexture);
});

test('only retired AO grid is released; current shader or parked zone grid survives',()=>{const c=context(),old=zone(),live=new T.DataTexture(),ao=new T.DataTexture();let n=0,kept=0;ao.addEventListener('dispose',()=>n++);live.addEventListener('dispose',()=>kept++);old.gao13=ao;c.TX12.gao.value=live;c.DZ.gao13=live;c.free(old);c.free(old);assert.equal(n,1);assert.equal(old.gao13,null);old.gao13=live;c.free(old);assert.equal(kept,0);assert.equal(old.gao13,live);});
