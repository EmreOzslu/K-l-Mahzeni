/* V10 C8, isolated experiment only. Official matching r148 core/addons, not production. */
const fs=require('fs'),path=require('path'),os=require('os'),http=require('http'),assert=require('node:assert/strict'),crypto=require('crypto'),{spawnSync}=require('child_process');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ash3-c8-'));
const tar=process.env.KM_THREE148_TGZ,esbuild=process.env.KM_ESBUILD;
assert(tar&&esbuild,'Set KM_THREE148_TGZ and KM_ESBUILD; use npm three@0.148.0 exact verified tarball.');
const integrity='8uzVV+qhTPi0bOFs/3te3RW6hb3urL8jYEl6irjCWo/l6sr8MPNMcClFev/MMYeIxr0gmDcoXTy/8LXh/LXkfw==';
assert.equal(crypto.createHash('sha512').update(fs.readFileSync(tar)).digest('base64'),integrity);
const run=(cmd,args)=>{const p=spawnSync(cmd,args,{stdio:'inherit'});assert.equal(p.status,0,cmd+' failed');};
run('tar',['-xzf',tar,'-C',tmp]);
assert.equal(JSON.parse(fs.readFileSync(path.join(tmp,'package/package.json'))).version,'0.148.0');
fs.mkdirSync(path.join(tmp,'node_modules'));fs.symlinkSync(path.join(tmp,'package'),path.join(tmp,'node_modules/three'),'dir');
const addons={CopyShader:'shaders',LuminosityHighPassShader:'shaders',GammaCorrectionShader:'shaders',Pass:'postprocessing',EffectComposer:'postprocessing',RenderPass:'postprocessing',ShaderPass:'postprocessing',UnrealBloomPass:'postprocessing',GLTFLoader:'loaders'};
fs.writeFileSync(path.join(tmp,'bundle-entry.js'),"import * as core from 'three';\n"+Object.entries(addons).map(([k,v])=>"import {"+k+"} from 'three/examples/jsm/"+v+"/"+k+".js';").join('\n')+"\nimport { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';\nglobalThis.THREE=Object.assign({},core,{"+Object.keys(addons).join(',')+"});globalThis.MeshoptDecoder=MeshoptDecoder;");
run(esbuild,[path.join(tmp,'bundle-entry.js'),'--bundle','--format=iife','--platform=browser','--minify','--outfile='+path.join(tmp,'candidate.js')]);
const candidate=fs.readFileSync(path.join(tmp,'candidate.js'),'utf8'),raw=fs.readFileSync(process.env.KM_C8_HTML||path.join(root,'index.html'),'utf8');
const vendor=raw.match(/<script>[\s\S]*?<\/script>/g);
assert(vendor&&vendor.length>=13&&vendor[1].includes('147'),'Expected r147 classic vendor and game scripts');
const game=vendor.findIndex(x=>x.length>1e6);assert.equal(game,12,'Expected 11 vendor scripts before game.');
assert(vendor[11].includes('MeshoptDecoder'),'Expected bundled legacy meshopt decoder');
const oldVendor=vendor.slice(1,game).join('\n'),newVendor='<script>'+candidate.replace(/<\/script/gi,'<\\/script')+'</script>';
function gamePage(old){
 const first=raw.indexOf(vendor[1]),last=raw.indexOf(vendor[game-1])+vendor[game-1].length;
 let h=raw.slice(0,first)+(old?raw.slice(first,last):newVendor)+raw.slice(last),i=h.lastIndexOf('})();');assert(i>0);
 // QA-only scene capture: pause the game rAF without blocking asset-queue rAF;
 // all real scene construction and renderer paths otherwise unchanged.
 h=h.slice(0,i)+'window.qaC8=s=>eval(s);'+h.slice(i);
 return h.replace(/requestAnimationFrame\(loop\)/g,'window.__c8Loop(loop)');
}
const pages={base:gamePage(true),candidate:gamePage(false)};
const mime={'.js':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.mp3':'audio/mpeg','.json':'application/json','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost');if(u.pathname==='/base'||u.pathname==='/candidate'){res.setHeader('Content-Type','text/html;charset=utf-8');res.end(pages[u.pathname.slice(1)]);return;}if(u.pathname==='/fixture-base'||u.pathname==='/fixture-candidate'){res.setHeader('Content-Type','text/html;charset=utf-8');res.end('<!doctype html><body>'+(u.pathname.endsWith('base')?oldVendor:newVendor)+'</body>');return;}const p=path.resolve(root,'.'+u.pathname);if(!p.startsWith(root+'/')||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.statusCode=404;res.end();return;}res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);});
const digest=v=>crypto.createHash('sha256').update(Buffer.from(v)).digest('hex');
function comparePixels(a,b){if(!a||!b||a.length!==b.length)return {comparable:false};let changed=0,max=0,total=0;for(let i=0;i<a.length;i++){const d=Math.abs(a[i]-b[i]);if(d)changed++;total+=d;max=Math.max(max,d);}return {comparable:true,channels:a.length,changed,max,mean:total/a.length,hashes:[digest(a),digest(b)]};}
const med=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
async function fixture(page,base,variant){
 await page.goto(base+'/fixture-'+variant,{waitUntil:'domcontentloaded'});
 return await page.evaluate(async()=>{
  const T=THREE,result={revision:T.REVISION,defaults:{circle:new T.CircleGeometry().attributes.position.count,ring:new T.RingGeometry().attributes.position.count,cylinder:new T.CylinderGeometry().attributes.position.count,cone:new T.ConeGeometry().attributes.position.count,torus:new T.TorusGeometry().attributes.position.count},gl:[]};
  // Real native glTF loader, exact existing armored Knight asset.
  const g=await new T.GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('/assets/hero/sovalye.glb');
  const names=[],meshes=[];let bones=0;g.scene.traverse(o=>{names.push(o.type+':'+o.name);if(o.isSkinnedMesh){bones+=o.skeleton.bones.length;meshes.push([o.name,o.geometry.attributes.position.count]);}});
  result.gltf={nodes:names,meshes,bones,clips:g.animations.map(a=>[a.name,+a.duration.toFixed(4)]),bounds:new T.Box3().setFromObject(g.scene).min.toArray().concat(new T.Box3().setFromObject(g.scene).max.toArray())};
  for(const api of ['webgl','webgl2']){
   const cv=document.createElement('canvas');cv.width=96;cv.height=72;const gl=cv.getContext(api,{preserveDrawingBuffer:true,antialias:false});assertGL(gl,api);
   const r=new T.WebGLRenderer({canvas:cv,context:gl,antialias:false,preserveDrawingBuffer:true});r.setSize(96,72,false);r.outputEncoding=T.sRGBEncoding;
   const scene=new T.Scene();scene.background=new T.Color(0x182335);const cam=new T.PerspectiveCamera(45,96/72,.1,30);cam.position.set(0,0,5);cam.lookAt(0,0,0);
   const sphere=new T.SphereGeometry(1,16,12),v=sphere.attributes.position,colors=[];for(let j=0;j<v.count;j++){const z=v.getZ(j),c=z>0?new T.Color(0xf68b4b):new T.Color(0x4bbbf6);colors.push(c.r,c.g,c.b);}sphere.setAttribute('color',new T.Float32BufferAttribute(colors,3));const mesh=new T.Mesh(sphere,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.4,side:T.DoubleSide,depthWrite:false}));scene.add(mesh);
   const frames=[],calls=[],links=[];const orig=gl.linkProgram.bind(gl);gl.linkProgram=p=>{links.push(1);return orig(p);};
   function paint(){r.render(scene,cam);gl.finish();const p=new Uint8Array(96*72*4);gl.readPixels(0,0,96,72,gl.RGBA,gl.UNSIGNED_BYTE,p);frames.push(Array.from(p));calls.push([r.info.render.calls,r.info.render.triangles]);}
   paint();cam.position.set(1,1,5);cam.lookAt(0,0,0);paint();const timings=[];for(let i=0;i<5;i++){const t=performance.now();for(let j=0;j<12;j++){r.render(scene,cam);gl.finish();}timings.push((performance.now()-t)/12);}
   const state={api,frames:frames.slice(),calls:calls.slice(),links:links.length,programs:r.info.programs.length,err:gl.getError(),timings};
   // Diagnostic compatibility restoration, not production code.
   if(T.TwoPassDoubleSide!==undefined){mesh.material.side=T.TwoPassDoubleSide;mesh.material.needsUpdate=true;frames.length=0;calls.length=0;paint();state.restored={frame:frames[0],calls:calls[0]}; }
   const rig=await new T.GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('/assets/hero/sovalye.glb');rig.scene.traverse(o=>{o.visible=!o.isMesh||['kg_base','kg_armor','kg_boots','kg_gloves','kg_helm','kg_belt'].includes(o.name);if(o.isMesh){o.frustumCulled=false;for(const m of [].concat(o.material))m.visible=true;}});const rigScene=new T.Scene();rigScene.background=new T.Color(0x18120d);rigScene.add(rig.scene);rigScene.add(new T.HemisphereLight(0xe7d9b5,0x4a3a2b,2));const light=new T.DirectionalLight(0xffffff,2);light.position.set(3,5,4);rigScene.add(light);const rigCam=new T.PerspectiveCamera(35,96/72,.1,30);rigCam.position.set(2.6,1.6,4.8);rigCam.lookAt(0,.98,0);r.render(rigScene,rigCam);gl.finish();const rigPixels=new Uint8Array(96*72*4);gl.readPixels(0,0,96,72,gl.RGBA,gl.UNSIGNED_BYTE,rigPixels);state.rig={frame:Array.from(rigPixels),calls:r.info.render.calls,triangles:r.info.render.triangles,err:gl.getError()};if(!state.rig.calls)throw Error('Armored rig did not draw');rigScene.remove(rig.scene);
   result.gl.push(state);r.dispose();r.forceContextLoss();
  }
  return result;
  function assertGL(v,api){if(!v)throw Error('No '+api);}
 });
}
async function actual(browser,base,variant,api,zone='dungeon'){
 const ctx=await browser.newContext({viewport:{width:640,height:360},deviceScaleFactor:1,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/159.0.0.0 Mobile Safari/537.36',serviceWorkers:'block'});
 const errors=[],shader=[];
 try{
  // Browser host resolver below denies all non-local DNS; no account or external request.
  const p=await ctx.newPage();p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(/Shader Error|VALIDATE_STATUS|INVALID_OPERATION|GL_INVALID|shader compilation/i.test(m.text()))shader.push(m.text().slice(0,250));});
  await p.addInitScript(({api})=>{
   localStorage.setItem('km_ver_seen','b1');localStorage.setItem('km_s1_seen','1');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,tut25:false,startLoad473:false}));
   // Force deterministic initial RNG, and pause only actual game loop scheduling.
   let seed=13579;Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
   window.__c8Loop=()=>0;
   if(api==='webgl'){const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl2'?null:get.call(this,k,...a);};}
  },{api});
  const start=Date.now();await p.goto(base+'/'+variant+'?c754=0',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>typeof window.qaC8==='function',null,{timeout:120000});
  const ev=s=>p.evaluate(s=>window.qaC8(s),s);
  const boot=await ev(`(()=>{const t=performance.now();SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{d?.();return true};seeded(13579,()=>startGame(newPlayer('sovalye','QA-C8',0),true));if('${zone}'==='dungeon')enterFloor(2,55);FGOV.grace=Infinity;for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');return {ms:performance.now()-t,mode:MODE,zone:Z.kind,rev:THREE.REVISION,webgl2:renderer.capabilities.isWebGL2};})()`);
  if(zone==='dungeon')await p.waitForFunction(()=>window.qaC8('Z.kind===\'dungeon\''),null,{timeout:90000});
  const wallUntilZoneMs=Date.now()-start;
  await p.waitForTimeout(3000); // lets real texture/model queues progress, neither game nor rendering loop running
  const capture=await ev(`(()=>{const gl=renderer.getContext();T=100;updateCamera(0,true);updatePlayerVisual(0);updateLights(0,T);for(let k=0;k<2;k++){render();gl.finish();}
   const info=()=>({calls:renderer.info.render.calls,tris:renderer.info.render.triangles,programs:renderer.info.programs.length,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures});
   const glErrors=[];for(let n=0;n<12;n++){const e=gl.getError();if(!e)break;glErrors.push(e);}
   render();gl.finish();const size=[gl.drawingBufferWidth,gl.drawingBufferHeight];let pixels=new Uint8Array(size[0]*size[1]*4);gl.readPixels(0,0,size[0],size[1],gl.RGBA,gl.UNSIGNED_BYTE,pixels);const info0=info();const times=[];
   for(let k=0;k<3;k++){const t=performance.now();render();gl.finish();times.push(performance.now()-t);}
   let objects=0,instances=0,skin=0;scene.traverse(o=>{if(o.isMesh)objects++;if(o.isInstancedMesh)instances+=o.count;if(o.isSkinnedMesh)skin++;});
   let encoded='';for(let i=0;i<pixels.length;i+=32768)encoded+=String.fromCharCode(...pixels.subarray(i,i+32768));return {pixels:btoa(encoded),size,info:info0,times,glErrors,finalError:gl.getError(),objects,instances,skin,zone:Z.kind,enemies:Z.enemies?.length||0,p:[P.x,P.z,P.lvl,P.hp],camera:camera.position.toArray(),quality:SET.q,heroReady:!!P.rig.gm};})()`);
  return {variant,api,boot,wallUntilZoneMs,wallProcedureMs:Date.now()-start,capture,errors,shaderCount:shader.length,shader:shader.slice(0,4)};
 }catch(e){return {variant,api,error:String(e),errors,shaderCount:shader.length,shader:shader.slice(0,4)};}finally{await ctx.close();}
}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost']});
 try{
  const ctx=await browser.newContext({serviceWorkers:'block'});let a,b;try{const p=await ctx.newPage();a=await fixture(p,base,'base');b=await fixture(p,base,'candidate');}finally{await ctx.close();}
  assert.equal(a.revision,'147');assert.equal(b.revision,'148');assert.deepEqual(a.gltf.bounds,b.gltf.bounds);assert.deepEqual(a.gltf.meshes.slice().sort(),b.gltf.meshes.slice().sort());
  const fixtureOut={defaults:[a.defaults,b.defaults],gltf:{nodeCounts:[a.gltf.nodes.length,b.gltf.nodes.length],nodeOrderEqual:JSON.stringify(a.gltf.nodes)===JSON.stringify(b.gltf.nodes),meshes:[a.gltf.meshes,b.gltf.meshes],bones:[a.gltf.bones,b.gltf.bones],bounds:[a.gltf.bounds,b.gltf.bounds]},native:[]};
  for(let i=0;i<a.gl.length;i++){const x=a.gl[i],y=b.gl[i];assert.equal(x.err,0);assert.equal(y.err,0);assert.equal(x.calls[0][0],2);assert.equal(y.calls[0][0],1);assert(comparePixels(x.frames[0],y.frames[0]).changed>0);assert.equal(comparePixels(x.frames[1],y.restored.frame).changed,0);assert.equal(x.rig.err,0);assert.equal(y.rig.err,0);assert.equal(x.rig.calls,y.rig.calls);assert.equal(x.rig.triangles,y.rig.triangles);assert.equal(comparePixels(x.rig.frame,y.rig.frame).changed,0);fixtureOut.native.push({api:x.api,pixels:x.frames.map((f,j)=>comparePixels(f,y.frames[j])),calls:[x.calls,y.calls],programs:[x.programs,y.programs],links:[x.links,y.links],errors:[x.err,y.err],medianMs:[med(x.timings),med(y.timings)],restored:y.restored?comparePixels(x.frames[1],y.restored.frame):null,realRig:{pixels:comparePixels(x.rig.frame,y.rig.frame),calls:[x.rig.calls,y.rig.calls],triangles:[x.rig.triangles,y.rig.triangles],errors:[x.rig.err,y.rig.err]}});}
  console.log('C8 fixture',JSON.stringify(fixtureOut));
  if(process.env.KM_C8_FIXTURE_ONLY==='1')return;
  for(const api of ['webgl2','webgl']){
   if(process.env.KM_C8_API&&process.env.KM_C8_API!==api)continue;
   const one=await actual(browser,base,'base',api,process.env.KM_C8_ZONE||'dungeon');const two=await actual(browser,base,'candidate',api,process.env.KM_C8_ZONE||'dungeon');
   const pixel=comparePixels(one.capture?Buffer.from(one.capture.pixels,'base64'):null,two.capture?Buffer.from(two.capture.pixels,'base64'):null);if(one.capture)delete one.capture.pixels;if(two.capture)delete two.capture.pixels;
   console.log('C8 real game',JSON.stringify({api,base:one,candidate:two,pixel,renderMedianMs:[one.capture?med(one.capture.times):null,two.capture?med(two.capture.times):null]}));if(!one.capture||!two.capture)process.exitCode=1;
  }
 }finally{await browser.close();server.close();fs.rmSync(tmp,{recursive:true,force:true});}
})().catch(e=>{console.error(e);server.close();fs.rmSync(tmp,{recursive:true,force:true});process.exitCode=1;});
