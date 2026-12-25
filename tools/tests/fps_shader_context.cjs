/* Real Three r147 WebGL2 context restoration and cache reuse.
   The optional completion extension shim tests queue semantics, not hardware performance. */
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const cut=(s,a,b)=>{const x=s.indexOf(a),y=s.indexOf(b,x);A(x>=0&&y>x);return s.slice(x,y)};
const seg=s=>cut(s,' let FZ=0;',' /* --- ekran kartı gerçekten bitirdi mi --- */');
const pin674=s=>cut(s,'function tut674()','/* Ön ısıtma')+'\n'+(s.match(/renderer\.domElement\.addEventListener\('webglcontextrestored',\(\)=>\{P674[^\n]+/)?.[0]||'');
const source={q:seg(read('src/js/x/754_akici_yukleme.js')),p:pin674(read('src/js/x/674_perf_akis.js'))};
const legacy=process.env.KM_SHADER754_BEFORE&&{q:seg(fs.readFileSync(process.env.KM_SHADER754_BEFORE,'utf8')),p:pin674(fs.readFileSync(process.env.KM_SHADER674_BEFORE,'utf8'))};
(async()=>{const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{const run=async(code,parallel,optIn=false)=>{
 const page=await b.newPage();await page.addScriptTag({path:path.join(root,'vendor/three-r147/build/three.min.js')});
 const out=await page.evaluate(async({code,parallel,optIn})=>{
  const location={search:optIn?'?shaderqueue=1':''};const canvas=document.createElement('canvas');document.body.append(canvas);const gl=canvas.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
  const renderer=new THREE.WebGLRenderer({canvas,context:gl,antialias:false,preserveDrawingBuffer:true});renderer.setSize(128,96,false);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,128/96,.1,100);camera.position.z=4;
  scene.background=new THREE.Color(0x1a2630);const geo=new THREE.BoxGeometry(1,1,1),AK=true,S={on:0,sicak:new WeakMap(),gor:new WeakSet()},TS=new THREE.Scene(),FPS17={},lights17=()=>[],simdi=()=>performance.now(),P674={tut:0,gor:new Set()},kuyTemiz754=()=>{},MODE0='title';
  let MODE=MODE0,render=()=>renderer.render(scene,camera),ready=false,queries=0,links=0,compileMs=0;
  const ext=gl.getExtension.bind(gl),gp=gl.getProgramParameter.bind(gl),link=gl.linkProgram.bind(gl);
  if(parallel){gl.getExtension=n=>n==='KHR_parallel_shader_compile'?{COMPLETION_STATUS_KHR:0x91b1}:ext(n);gl.getProgramParameter=(p,n)=>{if(n===0x91b1){queries++;return ready;}return gp(p,n);};}
  gl.linkProgram=p=>{const t=performance.now();links++;try{return link(p);}finally{compileMs+=performance.now()-t;}};
  const hook=eval(code.q+code.p+';({tut674,gecTik,queues:()=>[KUY.length,BEKM.length],register:()=>typeof bindProgram754==="function"&&bindProgram754()})');
  const loss=gl.getExtension('WEBGL_lose_context'),wait=(name,action)=>new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error(name+' timeout')),10000);canvas.addEventListener(name,()=>{clearTimeout(timer);setTimeout(resolve,0);},{once:true});action();});
  const pixels=()=>{const a=new Uint8Array(128*96*4);gl.readPixels(0,0,128,96,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;},hash=a=>Array.from(a).reduce((v,x)=>(Math.imul(v,31)+x)>>>0,0);
  const repeat=()=>{const n=links,t=performance.now(),h=[];let first=null,equal=true;for(let i=0;i<5;i++){const m=new THREE.MeshBasicMaterial({color:0xa37534}),o=new THREE.Mesh(geo,m);scene.add(o);renderer.render(scene,camera);const px=pixels();if(!first)first=px;else equal=equal&&first.every((v,i)=>v===px[i]);h.push(hash(px));scene.remove(o);m.dispose();}return{links:links-n,ms:performance.now()-t,hashes:h,programs:renderer.info.programs.length,first,equal};};
  const initial=repeat(),initialList=renderer.info.programs,oldProp=renderer.properties,pre=renderer.info.programs.map(p=>p.usedTimes);
  // Emulate exhausted x674 pin budget and stale warm signature.
  hook.tut674();P674.tut=420;P674.gor.add('old');
  canvas.addEventListener('webglcontextlost',e=>e.preventDefault());
  await wait('webglcontextlost',()=>loss.loseContext());await new Promise(r=>setTimeout(r,100));await wait('webglcontextrestored',()=>loss.restoreContext());
  const changed=initialList!==renderer.info.programs&&oldProp!==renderer.properties;
  const after=repeat(),post=renderer.info.programs.map(p=>p.usedTimes);hook.tut674();const pinCount=P674.tut;
  const queue={disabled:!parallel};
  if(parallel){MODE='play';const tex=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);tex.needsUpdate=true;const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x3377bb,map:tex}));scene.add(mesh);const before=links;
   try{render();queue.first={links:links-before,visible:mesh.material.visible,queued:hook.queues(),error:S.hata||null};
    ready=true;render();queue.second={visible:mesh.material.visible,queued:hook.queues(),error:S.hata||null,queries};
    ready=false;const second=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0xd0a020,transparent:true,opacity:.7}));scene.add(second);render();queue.beforeLoss={visible:second.material.visible,queued:hook.queues()};
    await wait('webglcontextlost',()=>loss.loseContext());queue.onLoss={visible:second.material.visible,queued:hook.queues()};
    await new Promise(r=>setTimeout(r,100));await wait('webglcontextrestored',()=>loss.restoreContext());queue.afterRestore={visible:second.material.visible,queued:hook.queues()};
    ready=true;render();queue.final={visible:second.material.visible,error:S.hata||null,gl:gl.getError()};
   }catch(e){queue.failure=String(e);}
  }
  const exact=initial.equal&&after.equal&&initial.first.every((v,i)=>v===after.first[i]);delete initial.first;delete after.first;const result={initial,after,exact,changed,pre,post,pinCount,oldKey:P674.gor.has('old'),queue,gl:gl.getError(),compileMs};renderer.dispose();return result;
 },{code,parallel,optIn});await page.close();return out;
 };
 const report={native:await run(source,false),defaultParallel:await run(source,true,false),queue:await run(source,true,true)};
 if(legacy){report.before=await run(legacy,false);report.beforeQueue=await run(legacy,true,true);}
 console.log(JSON.stringify(report));for(const x of [report.native,report.queue,report.defaultParallel]){A(x.changed&&x.exact);A.equal(x.initial.links,1);A.equal(x.after.links,1);A.equal(x.initial.hashes[0],x.after.hashes[0]);A(x.after.hashes.every(y=>y===x.after.hashes[0]));A(!x.oldKey);A(x.pinCount>=1&&x.pinCount<420);A.equal(x.gl,0);}
 const d=report.defaultParallel.queue;A.equal(d.first.visible,true);A.deepEqual(d.first.queued,[0,0]);A.equal(d.first.error,null);A.equal(d.final.gl,0);const q=report.queue.queue;A.equal(q.first.error,null);A.equal(q.first.visible,false);A.equal(q.first.links,1);A.equal(q.second.visible,true);A.deepEqual(q.second.queued,[0,0]);A(q.second.queries>0);A.equal(q.beforeLoss.visible,false);A.equal(q.onLoss.visible,true);A.deepEqual(q.onLoss.queued,[0,0]);A.equal(q.afterRestore.visible,true);A.equal(q.final.error,null);A.equal(q.final.gl,0);
 if(legacy){A(report.before.after.links>report.native.after.links);A(report.beforeQueue.queue.first.error);}
 console.log('PASS: native context recovery, identical pixels, bounded program retention and scheduled shader queue lifecycle.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1;});
