// DOT-316 · real Three.js transforms and production sampler, no WebGL required.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const root=path.join(__dirname,'../..'),read=f=>fs.readFileSync(path.join(root,'src/js/x',f),'utf8');
const env={THREE,T:0,updatePlayerVisual(){},ACRO281:{apply(){},undo(){}},applyStance180(){},renderer:{render(){}}};
vm.createContext(env);
const src=read('258_silah_izi.js').replace(' function spearPoint(', ' globalThis.sample316=sample;\n function spearPoint(');
vm.runInContext(src+'\n'+read('314_bekci_zincir_hatti.js')+'\nglobalThis.head316=CHAIN314;',env);
const v=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),q=()=>new THREE.Group(),z0=v(),wp=q();
wp.position.set(4,1,-2);wp.rotation.y=.62;wp.scale.setScalar(1.22);
const make=()=>{
 const w=q();w.position.set(.27,.13,.37);w.rotation.set(.2,-.18,.37);wp.add(w);return w;
};
const mesh=(w,z,size=.04)=>{
 const o=new THREE.Mesh(new THREE.BoxGeometry(size,size,size),new THREE.MeshBasicMaterial());
 o.position.z=z;w.add(o);return o;
};
const rail=w=>({w,head:0,n:0,m:{visible:true},data:Array.from({length:32},()=>({p:v(),q:v(),t:0}))});
const now=a=>a.data[(a.head+31)%32];
const near=(a,b,eps=.000002)=>assert(a.distanceTo(b)<=eps, a.toArray()+' != '+b.toArray());
const draw=(a,w,type,wide=false)=>{env.T+=1/60;env.sample316(a,w,type,wide);return now(a);};
const ring=make(),handle=mesh(ring,.19,.44),hinge=mesh(ring,.39,.21);
ring.kor182={kit:{base:'Zincirli Gürz'},chain:hinge};
const r=rail(ring),opt=v();
for(let i=0;i<5;i++){
 hinge.rotation.set(.22+i*.16,i*.20,.09*i);
 hinge.updateWorldMatrix(true,false);let marker=hinge.localToWorld(v(0,0,.396)),d=draw(r,ring,1);
 near(d.q,marker);near(d.p,marker.clone().lerp(ring.getWorldPosition(v()),.59));
 assert(env.head316.traceHead(ring,opt));near(opt,marker);assert.equal(hinge.parent,ring);
}
assert(r.n>=4);
const posPrev=now(r).q.clone();hinge.rotation.y+=.004;draw(r,ring,1);hinge.updateWorldMatrix(true,false);
assert(posPrev.distanceTo(hinge.localToWorld(v(0,0,.396)))<=.035);
const cage=make(),cageChain=mesh(cage,.39,.21),core=mesh(cageChain,.419,.03);core.position.y=.027;
cage.kor182={kit:{base:'Kafes Gürzü'},chain:cageChain,core};cageChain.rotation.set(.66,-.48,0);
const rc=rail(cage),cc=draw(rc,cage,1,true);near(cc.q,core.getWorldPosition(v()));
near(cc.p,cc.q.clone().lerp(cage.getWorldPosition(v()),.85));
const legacy=make(),cover={weapon:legacy},player={eq:{weapon:{base:'Zincirli Gürz'}}};
for(let i=0;i<13;i++)mesh(legacy,i===0?.18:i===1?.45:i===6?.72:.57,.02);
const ball=legacy.children[6],pivot=env.head316.hinge(cover,player),rL=rail(legacy);
pivot.rotation.set(.20,-.63,.25);near(draw(rL,legacy,1).q,ball.getWorldPosition(v()));
// Ordinary profiles still sample root-local weapon geometry exactly as before.
const check=(type,z,width,wide=false)=>{
 const w=make(),o=mesh(w,z,.04);w.updateWorldMatrix(true,true);
 const pos=o.geometry.attributes.position;let p=v(),best=-Infinity;
 for(let i=0;i<pos.count;i++)if(pos.getZ(i)>best){best=pos.getZ(i);p.fromBufferAttribute(pos,i).add(o.position);}
 const expectQ=w.localToWorld(p.clone()),expectP=w.localToWorld(p.clone().lerp(z0,width));
 const a=rail(w),d=draw(a,w,type,wide);
 near(d.q,expectQ);near(d.p,expectP);return d;
};
check(0,.8,.59);check(0,.95,.85,true);check(3,1.14,.36);check(3,1.14,.55,true);
const right=check(4,.46,.59),left=check(4,.54,.59);assert(right.q.distanceTo(left.q)>.06);
assert(!env.head316.traceHead(make(),opt));
console.log('DOT-316: attached flail heads follow active hinge, starter layout unchanged, ordinary sword/spear/two blades parity passed.');
