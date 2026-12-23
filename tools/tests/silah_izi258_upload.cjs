// x258: test actual r147 trace rail/draw. CPU host contract, not FPS/mobile proof.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=process.env.ASH_TRACE_ROOT||path.resolve(__dirname,'../..');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const src=fs.readFileSync(process.env.TRACE258_SRC||path.join(root,'src/js/x/258_silah_izi.js'),'utf8');
const legacy='a.pos.needsUpdate=true;a.uv.needsUpdate=true;a.m.geometry.setDrawRange(0,j);';
const range='a.pos.updateRange.offset=0;a.pos.updateRange.count=j*3;a.uv.updateRange.offset=0;a.uv.updateRange.count=j*2;';
assert.equal(src.split(range+legacy).length,2,'x258 bounded upload exact anchor');
const oldSrc=src.replace(range+legacy,legacy);
function load(source){
 const marker=' function armed(r)';
 assert.equal(source.split(marker).length,2,'actual x258 rail/draw boundary');
 const code=source.split(marker)[0]+'\n return {rail,draw};})();globalThis.trace=TRACE271;';
 const scene=new THREE.Scene(),ctx=vm.createContext({THREE,scene,clamp:(x,a,b)=>Math.min(Math.max(x,a),b),T:1,CMB750:{izRengi:x=>x^0x123456}});
 vm.runInContext(code,ctx);return ctx;
}
function fill(r,n,head){
 r.n=n;r.head=head;
 for(let k=0;k<n;k++){
  const q=r.data[(head+32-n+k)%32];q.t=1-.18*(n-1-k)/Math.max(1,n-1);
  q.p.set(k*.07,1,Math.sin(k*.1));q.q.set(k*.08,1.2,.8+Math.sin(k*.1));
 }
}
function compare(old,now,a,b,cfg){
 const v0=a.pos.version,v1=b.pos.version;
 old.trace.draw(a,cfg);now.trace.draw(b,cfg);
 assert.equal(a.m.visible,b.m.visible);assert.deepEqual(a.m.geometry.drawRange,b.m.geometry.drawRange);
 assert.deepEqual(a.pos.array,b.pos.array);assert.deepEqual(a.uv.array,b.uv.array);
 assert.equal(a.m.material.uniforms.tint.value.getHex(),b.m.material.uniforms.tint.value.getHex());assert.equal(a.m.material.uniforms.punch.value,b.m.material.uniforms.punch.value);
 assert.equal(a.pos.version-v0,b.pos.version-v1);
 if(!a.m.visible){assert.equal(a.pos.version,v0);return 0;}
 const count=b.m.geometry.drawRange.count;
 assert.equal(b.pos.updateRange.offset,0);assert.equal(b.uv.updateRange.offset,0);
 assert.equal(b.pos.updateRange.count,count*3);assert.equal(b.uv.updateRange.count,count*2);
 assert.equal(a.pos.updateRange.count,-1);assert.equal(a.uv.updateRange.count,-1);
 return (b.pos.updateRange.count+b.uv.updateRange.count)*4;
}
let cases=0,oldBytes=0,newBytes=0;
for(const kind of [0,1,2,3,4])for(const fin of [false,true])for(const n of [2,5,16,32])for(const head of [0,7]){
 const old=load(oldSrc),now=load(src),a=old.trace.rail(0),b=now.trace.rail(0),cfg={kind,fin,confirmed:true,impact:.9};
 fill(a,n,head);fill(b,n,head);
 newBytes+=compare(old,now,a,b,cfg);oldBytes+=a.pos.array.byteLength+a.uv.array.byteLength;cases++;
}
assert.equal(cases,80);
assert.equal(oldBytes,595200);assert.equal(newBytes,146880);
// The nine observed in-game sample counts from actual pinned 91dedc Yarma.
// This sequential fixture replays the topology/range budget, not the captured
// positions: native proof (actual WebGL2 readback + PNG) is a separate archive.
const old=load(oldSrc),now=load(src),a=old.trace.rail(0),b=now.trace.rail(0),cfg={kind:0,fin:false,confirmed:true,impact:.9};
let oldUpdate=0,newUpdate=0,allocation=0;
const counts=[6,18,30,42,54,66,78,84,84];
for(const [k,count] of counts.entries()){
 fill(a,count/6+1,(k*2+5)%32);fill(b,count/6+1,(k*2+5)%32);
 const bytes=compare(old,now,a,b,cfg);assert.equal(b.m.geometry.drawRange.count,count);
 if(!k)allocation=a.pos.array.byteLength+a.uv.array.byteLength;else{oldUpdate+=a.pos.array.byteLength+a.uv.array.byteLength;newUpdate+=bytes;}
 // Match r147 WebGLAttributes bufferSubData reset between frames.
 b.pos.updateRange.count=b.uv.updateRange.count=-1;
}
assert.equal(allocation,7440);assert.equal(oldUpdate,59520);assert.equal(newUpdate,9120);
// Shrinking then expired trail: only the new visible prefix is submitted;
// no dirty GPU attribute when the trail is invisible.
fill(a,3,1);fill(b,3,1);assert.equal(compare(old,now,a,b,cfg),240);
old.T=now.T=2;assert.equal(compare(old,now,a,b,cfg),0);assert.equal(b.m.visible,false);
console.log('PASS x258 actual r147 rail/draw: 80 equivalence cases; nine observed topology counts; planned update bytes 59520→9120; shrink/expiry. Host only.');
