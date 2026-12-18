const A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(require.resolve('./draw-budget.js'),'utf8')+'\nthis.f=ashFrameWindow;',ctx);
function scene(type,frames,cap){
 const a={itemSize:16,updateRange:{offset:0,count:-1},needsUpdate:false},m={instanceMatrix:a,count:0};
 const src=new Float32Array(cap*16),oldGPU=new Float32Array(cap*16),newGPU=new Float32Array(cap*16);
 let oldTotal=0,newTotal=0;
 for(let frame=0;frame<frames;frame++){
  m.count=type==='bars'?(frame%7===0?0:3+frame%31):5+frame%51;
  for(let i=0;i<m.count*16;i++)src[i]=Math.sin(i+frame);
  ctx.ashDrawPrefix(m);if(!m.count){A.equal(a.needsUpdate,false);continue;}
  A.ok(a.needsUpdate);oldGPU.set(src);newGPU.set(src.subarray(0,a.updateRange.count));oldTotal+=src.length;newTotal+=a.updateRange.count;
  A.deepEqual(newGPU.subarray(0,m.count*16),oldGPU.subarray(0,m.count*16));
  a.needsUpdate=false;a.updateRange.count=-1;
 }
 console.log(type,'] GPU upload floats',oldTotal,'→',newTotal);
}
scene('bars',1440,128);scene('crowd',1440,128);
const f=ctx.f,zA={},zB={};f.sample(16,zA,true,true);
for(let i=1;i<=260;i++)f.sample(i,zA,true,true);
A.deepEqual(Array.from(f.read(3)),[258,259,260]);A.equal(f.read().length,240);
f.sample(1380,zA,true,true);A.equal(f.read(1)[0],1380);
f.sample(2000,zA,true,false);f.sample(15,zA,true,true);A.equal(f.read(1)[0],1380);
f.sample(15,zA,false,true);f.sample(10000,zA,true,true);A.equal(f.read().length,0);
f.sample(17,zA,true,true);A.equal(f.read(1)[0],17);
f.sample(900,zB,true,true);A.equal(f.read().length,0);
console.log('Frame diagnostics: 240 samples, 1,380 ms included, paused/hidden/transition frames excluded.');
