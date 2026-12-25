const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const root=path.resolve(__dirname,'../..'),M=require(root+'/vendor/three-r147/examples/js/libs/meshopt_decoder.js');
const s=fs.readFileSync(root+'/src/js/x/kulsoy1135/1135a_iskelet.js','utf8'),part=s.slice(s.indexOf('function coz('),s.indexOf(' function doku('));
const old=part.replace("I=M.n>65535?new Uint32Array(D(5,M.f0+M.f1,4,'INDICES')):new Uint16Array(D(5,M.f0+M.f1,2,'INDICES'));","I=new Uint32Array(D(5,M.f0+M.f1,4,'INDICES'));");assert.notEqual(old,part);
const make=s=>new Function('MeshoptDecoder',s+';return coz;')(M),A=make(old),B=make(part);
(async()=>{await M.ready;const dir=root+'/assets/kulsoy1135',L=fs.readdirSync(dir).filter(n=>n.endsWith('.bin')).sort().map(n=>{const b=fs.readFileSync(dir+'/'+n);return[n,b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)]});let bytes=0,vertices=0,oldIndex=0,newIndex=0,oldGpuCopies=0,newGpuCopies=0;
for(const [k,b] of L){const a=A(k,b),c=B(k,b);assert.deepStrictEqual(a.M,c.M);vertices+=a.M.n;for(const f of Object.keys(a.A)){const one=Buffer.from(a.A[f].buffer),two=Buffer.from(c.A[f].buffer);assert(one.equals(two),k+' '+f);bytes+=one.length;}assert.equal(a.I.length,c.I.length);for(let i=0;i<a.I.length;i++){assert.equal(a.I[i],c.I[i]);assert(a.I[i]<a.M.n);}const narrow=a.M.n>65535?a.I:new Uint16Array(a.I);assert(Buffer.from(narrow.buffer).equals(Buffer.from(c.I.buffer)));bytes+=c.I.byteLength;oldIndex+=a.I.byteLength;newIndex+=c.I.byteLength;if(a.M.n<=65535)oldGpuCopies+=c.I.byteLength;}
const bench=f=>{let sum=0;const t=performance.now();for(let j=0;j<3;j++)for(const [k,b] of L)sum+=f(k,b).A.position.length;return[performance.now()-t,sum]};
for(let j=0;j<3;j++){bench(A);bench(B)};const times=[[],[]];for(let j=0;j<12;j++)for(const k of j%2?[1,0]:[0,1])times[k].push(bench(k?B:A)[0]);
console.log(JSON.stringify({models:L.length,bytes,vertices,oldIndex,newIndex,oldGpuCopies,newGpuCopies,times}));})().catch(e=>{console.error(e);process.exitCode=1;});
// Beyond Uint16 range: keep the 32-bit decoder and index value intact.
const wideMeta=Buffer.from(JSON.stringify({n:65537,f0:3,f1:0,s:[0,0,0,0,0,0],ol:1})),wide=Buffer.alloc(4+wideMeta.length);wide.writeUInt32LE(wideMeta.length);wideMeta.copy(wide,4);
const fake={decodeGltfBuffer(t,count,stride,src,mode){if(mode==='INDICES'){assert.equal(stride,4);new Uint32Array(t.buffer).set([65536,0,1]);}}};
const W=new Function('MeshoptDecoder',part+';return coz;')(fake)('wide',wide.buffer.slice(wide.byteOffset,wide.byteOffset+wide.byteLength));assert(W.I instanceof Uint32Array);assert.deepStrictEqual([...W.I],[65536,0,1]);console.log('Wide synthetic index fallback: exact');
