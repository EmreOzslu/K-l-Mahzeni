/* Exact native r147 neutral wrist reset including external pose changes,
   signed zero, non-default order and callback overrides. */
const fs=require('fs'),path=require('path'),assert=require('assert'),{performance}=require('perf_hooks');
const root=path.join(__dirname,'../..'),THREE=require(root+'/vendor/three-r147/build/three.min.js'),scene=new THREE.Scene();
const src=fs.readFileSync(root+'/src/js/x/760_yontu.js','utf8');
const {cb,zero}=new Function('THREE','scene',src.slice(src.indexOf('const ZHAND760='),src.indexOf('const QA=new THREE.Quaternion()'))+';return {cb:cbHand760,zero:zeroHand760}')(THREE,scene);
const orders=['XYZ','YXZ','ZXY','ZYX','YZX','XZY'];
function make(i){const n=new THREE.Group();if(i%8===0)n.rotation.set(-0,0,0);else if(i%8===1)n.rotation.set(.4,-.2,1.3);else if(i%8===2)n.quaternion.set(.2,.1,.3,.6);else if(i%8===3)n.rotation.set(0,0,0,orders[i%6]);else if(i%8===4)n.quaternion._x=-0;return n;}
function snap(n){n.updateMatrix();return [n.rotation.x,n.rotation.y,n.rotation.z,n.rotation.order,...n.quaternion.toArray(),...n.matrix.elements];}
let A=[],B=[],callbacks=[];
for(let i=0;i<360;i++){const a=make(i),b=make(i);A.push(a);B.push(b);callbacks.push(cb(b));}
let side=[0,0];for(const [i,L] of [A,B].entries()){const o=L[5].rotation,old=o._onChangeCallback;o._onChange(()=>{old();side[i]++;});}
for(let i=0;i<360;i++){A[i].rotation.set(0,0,0);zero(B[i],callbacks[i]);assert.deepStrictEqual(snap(A[i]),snap(B[i]));}
assert.deepStrictEqual(side,[1,1]);
let side2=[0,0];for(const [i,L] of [A,B].entries()){const q=L[6].quaternion,old=q.setFromEuler;q.setFromEuler=function(){side2[i]++;return old.apply(this,arguments)};}
for(let i=0;i<360;i++){A[i].rotation.set(0,0,0);zero(B[i],callbacks[i]);assert.deepStrictEqual(snap(A[i]),snap(B[i]));}
assert.deepStrictEqual(side2,[1,1]);
const q=THREE.Quaternion.prototype.setFromEuler;let calls=0;THREE.Quaternion.prototype.setFromEuler=function(){calls++;return q.apply(this,arguments)};
const x=Array.from({length:360},()=>new THREE.Group()),y=Array.from({length:360},()=>new THREE.Group()),cs=y.map(cb);calls=0;
for(let j=0;j<10;j++)for(const n of x)n.rotation.set(0,0,0);const before=calls;calls=0;for(let j=0;j<10;j++)for(let i=0;i<y.length;i++)zero(y[i],cs[i]);assert.strictEqual(calls,0);THREE.Quaternion.prototype.setFromEuler=q;
const old=()=>{for(let j=0;j<1000;j++)for(const n of x)n.rotation.set(0,0,0)},fast=()=>{for(let j=0;j<1000;j++)for(let i=0;i<y.length;i++)zero(y[i],cs[i])};old();fast();const time=f=>{const a=performance.now();f();return performance.now()-a};let times=[];for(let j=0;j<6;j++){let a,b;if(j%2){b=time(fast);a=time(old)}else{a=time(old);b=time(fast)}times.push([a,b]);}
// Mixed 75% already neutral, 25% actively rotated; include identical
// incoming pose writes in both measurements, not just the reset itself.
const mixOld=()=>{for(let j=0;j<600;j++)for(let i=0;i<x.length;i++){if((i+j)%4===0)x[i].rotation.x=.21;x[i].rotation.set(0,0,0);}};
const mixFast=()=>{for(let j=0;j<600;j++)for(let i=0;i<y.length;i++){if((i+j)%4===0)y[i].rotation.x=.21;zero(y[i],cs[i]);}};
mixOld();mixFast();const mixed=[];for(let j=0;j<6;j++){let a,b;if(j%2){b=time(mixFast);a=time(mixOld)}else{a=time(mixOld);b=time(mixFast)}mixed.push([a,b]);}for(let i=0;i<x.length;i++)assert.deepStrictEqual(snap(x[i]),snap(y[i]));
console.log(JSON.stringify({parity:720,callbacks:side,customQuaternion:side2,quaternionCalls:[before,0],times,mixed}));
