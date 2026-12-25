/* Native r147: new direct Float32 read and old accessors agree for normal, normalized, interleaved and custom attributes. */
const fs=require('fs'),path=require('path'),assert=require('assert'),{performance}=require('perf_hooks');
const root=path.join(__dirname,'../..'),THREE=require(root+'/vendor/three-r147/build/three.min.js');
const src=fs.readFileSync(root+'/src/js/x/168_duru.js','utf8');
const body=src.slice(src.indexOf('function capFit168('),src.indexOf('function caps168('));
const a=body.indexOf('  const B=THREE.BufferAttribute.prototype'),b=body.indexOf('else for(let i=0,c=A.count;i<c;i++)');
assert(a>=0&&b>a);
const old=body.slice(0,a)+body.slice(b+5);
const get=s=>new Function('THREE',s+';return capFit168;')(THREE),A=get(old),B=get(body);
const values=new Float32Array(1800);for(let i=0;i<600;i++){values[3*i]=Math.sin(i*.17)*.13;values[3*i+1]=(i%23-11)*.007;values[3*i+2]=Math.cos(i*.37)*.12}
function f(k){
 const par=new THREE.Group(),ch=new THREE.Group(),mat=new THREE.MeshStandardMaterial({color:0x777777}),m2=new THREE.MeshStandardMaterial({color:0x889900}),cap=new THREE.Mesh(new THREE.SphereGeometry(.05),mat);
 ch.add(cap);ch.position.y=.021;
 for(let i=0;i<5;i++){
 let attr;
 if(k===1)attr=new THREE.BufferAttribute(new Int16Array(Array.from(values,v=>Math.round(v*30000))),3,true);
 else if(k===2)attr=new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Float32Array(Array.from({length:800},(_,j)=>j%4===3?99:values[(j>>2)*3+j%4])),4),3,0,false);
 else{attr=new THREE.BufferAttribute(values.slice(),3);if(k===3){const old=attr.getY;attr.getY=function(i){return old.call(this,i)+.05}}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',attr);const mesh=new THREE.Mesh(geo,i%2?m2:mat);mesh.userData.ol=true;mesh.position.set(i*.01,i*.006,.002*i);(i%2?par:ch).add(mesh);
 }return {par,ch,cap,mat};
}
for(let k=0;k<4;k++){let {par,ch,cap,mat}=f(k);const orig=cap.scale.clone();for(let j=0;j<32;j++){ch.position.y=j*.004-.03;A(cap,par,ch,ch.position.y);const s=cap.scale.toArray(),m=cap.material;cap.scale.copy(orig);cap.material=mat;B(cap,par,ch,ch.position.y);assert.deepStrictEqual(cap.scale.toArray(),s);assert.strictEqual(cap.material,m);cap.scale.copy(orig);cap.material=mat;} }
const O=Array.from({length:12},()=>f(0)),run=fn=>{for(let i=0;i<100;i++)for(const {cap,par,ch} of O)fn(cap,par,ch,ch.position.y)},times=[[],[]];run(A);run(B);
for(let i=0;i<8;i++)for(const j of i%2?[1,0]:[0,1]){const t=performance.now();run(j?B:A);times[j].push(performance.now()-t)}
console.log(JSON.stringify({cases:128,times}));
