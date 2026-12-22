'use strict';
// Local Chromium pilot; no game accounts, live hosts, or assets changed.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const {readFileSync}=require('node:fs');
const {resolve}=require('node:path');
const {gzipSync}=require('node:zlib');
const {createServer}=require('node:http');
const assert=require('node:assert/strict');
const root=resolve(process.argv[2]||resolve(__dirname,'../..'));
const names=['sovalye','cadi'];
const models=Object.fromEntries(names.map(n=>{const file=readFileSync(resolve(root,'assets/hero/'+n+'.glb'));return [n,{raw:file,gzip:gzipSync(file,{level:6})}]}));
const scripts=['build/three.min.js','examples/js/loaders/GLTFLoader.min.js','examples/js/libs/meshopt_decoder.js'];
const page='<!doctype html><canvas></canvas>'+scripts.map((_,i)=>'<script src="/lib/'+i+'"></script>').join('');
const server=createServer((req,res)=>{
 res.setHeader('Cache-Control','no-store');
 const m=/^\/m\/(raw|gzip)\/(sovalye|cadi)\//.exec(req.url);
 if(m){const b=models[m[2]][m[1]];res.setHeader('Content-Type','model/gltf-binary');res.setHeader('Content-Length',b.length);
  if(m[1]==='gzip')res.setHeader('Content-Encoding','gzip');res.end(b);return;}
 const l=/^\/lib\/([012])$/.exec(req.url);
 if(l){res.setHeader('Content-Type','application/javascript');res.end(readFileSync(resolve(root,'vendor/three-r147',scripts[+l[1]])));return;}
 if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end(page);return;}
 res.writeHead(204).end();
});
const median=(v)=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)];
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
 try{
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,
   args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--use-gl=angle']});
  const index='http://127.0.0.1:'+server.address().port, stats={};
  let pair=0;
  for(const name of names){
   const samples={raw:[],gzip:[]};
   for(let i=0;i<3;i++)for(const codec of (i%2?['gzip','raw']:['raw','gzip'])){
    const p=await b.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    await p.goto(index);const r=await p.evaluate(async ({codec,name,pair})=>{
     const url='/m/'+codec+'/'+name+'/'+pair, t0=performance.now(), f=await fetch(url), buf=await f.arrayBuffer(), fetchMs=performance.now()-t0;
     const entry=performance.getEntriesByName(new URL(url,location.href).href).at(-1);
     const load=new THREE.GLTFLoader();load.setMeshoptDecoder(MeshoptDecoder);
     const t1=performance.now(),g=await new Promise((ok,no)=>load.parse(buf,'',ok,no)),parseMs=performance.now()-t1;
     const renderer=new THREE.WebGLRenderer({canvas:document.querySelector('canvas')});renderer.setSize(140,140);
     const scene=new THREE.Scene();scene.background=new THREE.Color('#333336');scene.add(g.scene,new THREE.AmbientLight(0xffffff,.9));
     const c=new THREE.PerspectiveCamera(35,1,.01,100);c.position.set(2.5,1.3,3);c.lookAt(0,.9,0);
     renderer.render(scene,c);
     const result={encoded:entry?.encodedBodySize,decoded:buf.byteLength,fetchMs,parseMs,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,
       meshes:0,bones:0};g.scene.traverse(x=>{if(x.isSkinnedMesh)result.meshes++;if(x.isBone)result.bones++;});
     renderer.dispose();return result;
    },{codec,name,pair:++pair});
    assert.deepEqual(errors,[]);assert.ok(r.meshes>0&&r.bones>0&&r.calls>0&&r.triangles>0,JSON.stringify(r));
    assert.equal(r.decoded,models[name].raw.length);samples[codec].push(r);await p.close();
   }
   for(const x of [...samples.raw,...samples.gzip]){
    const {calls,triangles,meshes,bones}=samples.raw[0];
    assert.deepEqual([x.calls,x.triangles,x.meshes,x.bones],[calls,triangles,meshes,bones]);
   }
   stats[name]=Object.fromEntries(['raw','gzip'].map(k=>[k,{...samples[k][0],
    fetchMs:median(samples[k].map(x=>x.fetchMs)),parseMs:median(samples[k].map(x=>x.parseMs))}]));
  }
  console.log(JSON.stringify(stats));
 }finally{await b?.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
