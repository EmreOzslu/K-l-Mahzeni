/* Native r147: triple-axis smoothing, all six Euler orders, custom callbacks,
   callback replacement and exact output. Timings are scoped, not device FPS. */
const fs=require('fs'),path=require('path'),assert=require('assert'),{performance}=require('perf_hooks');
const root=path.join(__dirname,'../..'),THREE=require(root+'/vendor/three-r147/build/three.min.js'),scene=new THREE.Scene();
const src=fs.readFileSync(root+'/src/js/paket/77_r2.js','utf8');
const blend=new Function('THREE','scene',src.slice(src.indexOf('const ROT7='),src.indexOf('function bones7('))+';return blendRot7')(THREE,scene);
const old=(r,L,pv,k)=>{for(let i=0;i<L.length;i++){const o=L[i].rotation,p=pv[i];o.x=p[0]+(o.x-p[0])*k;o.y=p[1]+(o.y-p[1])*k;o.z=p[2]+(o.z-p[2])*k;}};
const orders=['XYZ','YXZ','ZXY','ZYX','YZX','XZY'],make=()=>{const L=[],pv=[];for(let i=0;i<360;i++){const o=new THREE.Group();o.rotation.set(Math.sin(i)*2,Math.cos(i)*2,i%3===0?-0:.4,orders[i%6]);L.push(o);pv.push([Math.cos(i*.1),i%2?-0:.1,Math.sin(i*.3)]);}return {L,pv,r:{}}};
const a=make(),b=make();
function snap(n){return [n.rotation.x,n.rotation.y,n.rotation.z,n.rotation.order,...n.quaternion.toArray(),...n.matrix.elements];}
function same(a,b){for(let i=0;i<a.L.length;i++){a.L[i].updateMatrix();b.L[i].updateMatrix();assert.deepStrictEqual(snap(a.L[i]),snap(b.L[i]),'pose '+i);}}
const events=[[],[]];
function custom(n,log){const o=n.rotation,cb=o._onChangeCallback;o._onChange(()=>{cb();log.push([o.x,o.y,o.z]);});}
custom(a.L[13],events[0]);custom(b.L[13],events[1]);
for(let j=0;j<32;j++){if(j===10){custom(a.L[19],events[0]);custom(b.L[19],events[1]);}const k=1-Math.exp(-(j%3?1/60:.035)/.03);
 old(a.r,a.L,a.pv,k);blend(b.r,b.L,b.pv,k);same(a,b);assert.deepStrictEqual(events[0],events[1]);}
// Per-instance custom quaternion setter must keep all three native callbacks.
const extra=[[],[]];for(const [i,obj] of [a,b].entries()){const n=obj.L[25],f=n.quaternion.setFromEuler;n.quaternion.setFromEuler=function(e,u){extra[i].push([e.x,e.y,e.z]);return f.call(this,e,u);};}
old(a.r,a.L,a.pv,.45);blend(b.r,b.L,b.pv,.45);same(a,b);assert.deepStrictEqual(extra[0],extra[1]);assert.strictEqual(extra[0].length,3);
const q=THREE.Quaternion.prototype.setFromEuler;let calls=0;THREE.Quaternion.prototype.setFromEuler=function(){calls++;return q.apply(this,arguments)};
let u=make(),v=make();calls=0;for(let j=0;j<10;j++)old(u.r,u.L,u.pv,.35);const before=calls;calls=0;for(let j=0;j<10;j++)blend(v.r,v.L,v.pv,.35);const after=calls;same(u,v);assert.strictEqual(before,10800);assert.strictEqual(after,3600);THREE.Quaternion.prototype.setFromEuler=q;
const runs=[];const time=(f,o)=>{const t=performance.now();for(let j=0;j<600;j++)f(o.r,o.L,o.pv,.35);return performance.now()-t;};
for(let i=0;i<6;i++){const x=make(),y=make();time(old,x);time(blend,y);let a,b;if(i%2){b=time(blend,y);a=time(old,x);}else{a=time(old,x);b=time(blend,y);}same(x,y);runs.push([a,b]);}
console.log(JSON.stringify({poses:360*32,callbacks:events[0].length,quaternionCalls:[before,after],runs}));
