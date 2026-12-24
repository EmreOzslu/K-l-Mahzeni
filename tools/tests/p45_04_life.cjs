const assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process'),vm=require('node:vm'),T=require('../..//vendor/three-r147/build/three.min.js');
const f='src/js/cekirdek/99zzz_perf12.js',base='b512585f8d8863bfd924a645886d96d63821fcc1';
const read=s=>s.slice(s.indexOf('const PF12='),s.indexOf('/* --- r128'));
const old=read(cp.execFileSync('git',['show',base+':'+f],{encoding:'utf8'})),now=read(fs.readFileSync(f,'utf8'));
function fixture(src, exceptional=false){
 const scene=new T.Scene(),Z={group:new T.Group(),enemies:[],ground:[]},DZ={group:new T.Group()},TOWN={group:new T.Group()},P={rig:{root:new T.Group()}},ret={group:new T.Group(),enemies:[],ground:[]};
 scene.add(Z.group,P.rig.root);let visits=0,field=0,nested=0,singletons=0;
 const mat=new T.MeshBasicMaterial(),geom=new T.BoxGeometry();Object.defineProperty(mat,'audit',{enumerable:true,get(){field++;return null}});
 const nodes=[];for(let i=0;i<80;i++){let m=new T.Mesh(geom,mat);ret.group.add(m);nodes.push(m);if(i%2===0)ret.enemies.push({rig:{root:m}});else ret.ground.push({g:m});}
 const orig=ret.group.traverse;ret.group.traverse=function(cb){return orig.call(this,o=>{visits++;cb(o)});};
 for(const n of nodes){const tr=n.traverse;n.traverse=function(cb){nested++;return tr.call(this,o=>{visits++;cb(o)});}}
 const counts={};function on(o,k){counts[k]=0;o.addEventListener('dispose',()=>counts[k]++);return o;}
 const keepG=on(new T.BoxGeometry(),'parkG'),keepM=on(new T.MeshBasicMaterial(),'parkM'),keepTex=on(new T.Texture(),'parkT');keepM.map=keepTex;DZ.group.add(new T.Mesh(keepG,keepM));ret.group.add(new T.Mesh(keepG,keepM));
 const liveG=on(new T.BoxGeometry(),'liveG'),liveM=on(new T.MeshBasicMaterial(),'liveM');scene.add(new T.Mesh(liveG,liveM));ret.group.add(new T.Mesh(liveG,liveM));
 const canvas=on(new T.Texture({width:32,height:32}),'canvas');const unique=on(new T.MeshBasicMaterial({map:canvas}),'unique');ret.group.add(new T.Mesh(new T.BoxGeometry(),unique));
 if(exceptional){const errmat=new T.MeshBasicMaterial();errmat.dispose=()=>{throw Error('forced')};ret.group.children.unshift(new T.Mesh(new T.BoxGeometry(),errmat));ret.group.add(new T.Mesh(new T.BoxGeometry(),[null,unique]));}
 const outside=new T.Group(),stale=new T.Group(),deep=new T.Group();ret.group.add(stale);stale.add(deep);const CUL12={L:[deep,outside]};scene.add(outside);const arr=CUL12.L;
 const tasks=new Map();let id=0,ran=0;const c={scene,Z,DZ,TOWN,P,CUL12,RG:{},window:{},console:{warn(){}},disposeZone(){},setTimeout(fn){tasks.set(++id,fn);return id},clearTimeout(i){tasks.delete(i)}};vm.createContext(c);
 vm.runInContext(src+';this.free=freeZone12;this.sk=freeZoneSk12;this.stats=PF12.stats;',c);
 const parkedBefore={...counts};c.free(DZ);const parkedGuard=JSON.stringify(counts)===JSON.stringify(parkedBefore);
 c.free(ret);const perf={visits,field,nested};
 c.disposeZone(ret);c.disposeZone(ret);const pending=tasks.size,stable=CUL12.L===arr,removed=!CUL12.L.includes(deep);
 for(const fn of tasks.values()){ran++;fn();}
 return {perf,counts,pending,ran,stable,removed,parkedGuard};
}
const A=fixture(old),B=fixture(now);console.log({A,B});
assert(B.perf.visits<A.perf.visits);assert(B.perf.field<A.perf.field);assert(B.perf.nested<A.perf.nested);assert.equal(B.pending,1);assert.equal(A.pending,2);assert(B.stable&&!A.stable);assert(B.removed&&!A.removed);assert(B.parkedGuard);assert.equal(B.counts.parkG,0);assert.equal(B.counts.parkM,0);assert.equal(B.counts.parkT,0);assert.equal(B.counts.liveG,0);assert.equal(B.counts.liveM,0);assert(B.counts.canvas>0);const C=fixture(now,true);assert(C.counts.unique>0);
console.log('PASS actual THREE resource ownership, overlapping traversal, timer and CUL lifetime');
function skeleton(src){
 const scene=new T.Scene(),Z={group:new T.Group()},DZ={group:new T.Group()},TOWN={group:new T.Group()},P={rig:{root:new T.Group()}},ret={group:new T.Group(),enemies:[]};
 let traversals=0;for(let i=0;i<48;i++){
  const root=new T.Group(),b=new T.Bone(),sk=new T.Skeleton([b]),mesh=new T.SkinnedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial());root.add(b,mesh);mesh.bind(sk);sk.computeBoneTexture();
  ret.group.add(root);ret.enemies.push({rig:{root}});
  const tr=root.traverse;root.traverse=function(cb){traversals++;return tr.call(this,cb)};
 }
 const c={scene,Z,DZ,TOWN,P,window:{},console,disposeZone(){}};vm.createContext(c);vm.runInContext(src+';this.free=freeZoneSk12;this.stats=PF12.stats;',c);
 c.free(ret);return {traversals,freed:c.stats.boneFreed};
}
const SA=skeleton(old),SB=skeleton(now);assert.equal(SA.freed,48);assert.equal(SB.freed,48);assert.deepEqual([SA.traversals,SB.traversals],[96,48]);console.log({SA,SB});
// A browser without ImageBitmap must not treat plain procedural images as ImageBitmap.
function fallback(src){const c={console,window:{},TOWN:{group:{traverse(){}}},Z:null,P:null,RG:{},disposeZone(){}};vm.createContext(c);return vm.runInContext(src+`;let n=0;const tex={isTexture:true,image:{width:16,height:16},dispose(){n++}};const g={traverse(f){f({material:{map:tex,dispose(){}}})}};freeZone12({group:g});n;`,c)}
assert.deepEqual([fallback(old),fallback(now)],[0,1]);console.log('PASS missing ImageBitmap fallback; actual same-realm plain procedural image disposal');
