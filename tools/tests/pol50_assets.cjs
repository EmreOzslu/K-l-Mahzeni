/* Active r147 asset path: native atlas A/B (actual images and pixel readback) and stalled PBR queue lifecycle. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),g='src/js/cekirdek/01d_gorsel744.js',a='src/js/dunya/22_assets.js',base=process.env.KM_BASE||'4a0cb231';
const gs=read(g),before=execFileSync('git',['show',base+':'+g],{cwd:root,encoding:'utf8'}),assetBefore=execFileSync('git',['show',base+':'+a],{cwd:root,encoding:'utf8'}),T=require(path.join(root,'vendor/three-r147/build/three.min.js'));
function pbr(){
 const starts=[],pending=[],timers=new Map(),events={},removed=[],balance={start:0,end:0,error:0};let i=0;
 class Img{set src(u){this.url=u;}}
 const c=vm.createContext({console:{warn(){}},performance:{now:()=>0},Image:Img,setTimeout:(f,ms)=>{timers.set(++i,{f,ms});return i;},clearTimeout:k=>timers.delete(k),addEventListener:(k,f)=>events[k]=f,removeEventListener:(k,f)=>{assert.equal(events[k],f);removed.push(k);delete events[k];},ASSET_BASE:'assets/',PBRT:{},
 THREE:{...T,DefaultLoadingManager:{resolveURL:u=>u,itemStart:()=>balance.start++,itemEnd:()=>balance.end++,itemError:()=>balance.error++},ImageLoader:class{constructor(manager){this.manager=manager;}load(u,ok,_p,no){this.manager.itemStart(u);const im={complete:false,naturalWidth:32,removeAttribute:k=>{assert.equal(k,'src');im.aborted=true;no(new Error('abort'));this.manager.itemError(u);this.manager.itemEnd(u);}};starts.push(u);pending.push({im,ok:()=>{im.complete=true;ok(im);this.manager.itemEnd(u);},no:()=>{im.complete=true;no(Error('offline'));this.manager.itemError(u);this.manager.itemEnd(u);}});return im;}}}});
 const source=read(a);vm.runInContext(gs+'\n'+source.slice(source.indexOf('const DOKUQ='),source.indexOf('\n',source.indexOf('function pbr(')))+'\nthis.Q=DOKUQ;this.G=GORSEL744;this.pbr=pbr;',c);
 const textures=Array.from({length:8},(_,n)=>c.pbr('p'+n,'diff'));const gate=[...timers.values()].find(t=>t.ms===4000);assert(gate);events.pointerdown();assert.equal(c.Q.n,6);assert.deepEqual(removed,['pointerdown']);assert(![...timers.values()].includes(gate));assert.equal(starts.length,6);
 const watchdog=[...timers].find(([,t])=>t.ms===20000);assert(watchdog);timers.delete(watchdog[0]);watchdog[1].f();assert(pending[0].im.aborted);assert.equal(starts.length,7);assert.equal(c.Q.n,6);assert.deepEqual(balance,{start:7,end:1,error:1});
 pending[0].ok();assert.equal(textures[0].image,null);assert.deepEqual(balance,{start:7,end:1,error:1});
 for(let j=1;j<pending.length;j++)pending[j].ok();assert.equal(c.Q.n,0);assert.equal(c.Q.L.length,0);events.online();pending.at(-1).ok();assert.equal(textures[0].image,pending.at(-1).im);assert.equal(starts.length,9);assert.equal(balance.start,balance.end);assert.equal(balance.error,1);assert.equal(timers.size,0);console.log('PBR: held 6 slots, abort releases queued 7th, real manager balanced, late success inert, retry recovers all 8; no dangling gate/watchdog.');
}
async function materials(){
 const make=source=>{const c=vm.createContext({THREE:T,HIGH:false,LOW:false,scene:{environment:true},GORSEL744:{},window:{}});
 vm.runInContext(source.slice(source.indexOf('const ASSET_BASE='),source.indexOf('/* bir GLB'))+'\nthis.fix=fixMat;this.cache=GLBC;this.ready=GLBW;this.load=loadGLB;this.loader=L=>GLTFL=L;',c);
 const refs=[],live=[];for(let n=0;n<200;n++){const m=new T.MeshStandardMaterial({color:0x325588,metalness:.7});const fixed=c.fix(m);assert.equal(c.fix(m),fixed);assert.equal(fixed.color.getHex(),live[0]?.color.getHex()??fixed.color.getHex());refs.push(new WeakRef(m));live.push(fixed);}
 return {c,refs,live};};
 const old=make(assetBefore),now=make(read(a));assert.equal(now.c.cache.constructor,undefined);assert.equal(now.c.ready.toString,undefined);
 const mesh=new T.Mesh(new T.BoxGeometry(1,2,1),new T.MeshStandardMaterial());const model=new T.Group();model.add(mesh);
 now.c.GORSEL744.yol=u=>u;now.c.GORSEL744.iste=(key,run,finish)=>run(finish,e=>{throw e;});
 now.c.loader({load:(u,ok)=>{assert.equal(u,'assets/constructor.glb');ok({scene:model});}});
 const own=await now.c.load('constructor');assert.equal(own.scene,model);assert.equal(await now.c.load('constructor'),own);
 if(typeof global.gc!=='function')throw Error('run test with --expose-gc');
 for(let n=0;n<8;n++){await new Promise(r=>setImmediate(r));global.gc();}
 const count=x=>x.refs.filter(r=>r.deref()).length;const o=count(old),q=count(now);assert.equal(o,200);assert.equal(q,0);
 assert.deepEqual(old.live.map(m=>m.color.getHex()),now.live.map(m=>m.color.getHex()));console.log('PHMAT: actual converted r147 materials retained, old source keys reachable '+o+'→'+q+' after GC; prototype names do not masquerade as cached GLBs.');
}
async function web(){
 const {chromium}=require('playwright'),b=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/tmp/v10-chrome/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const run=async code=>{const p=await b.newPage({viewport:{width:960,height:640}});try{
 await p.route('http://assets.test/**',r=>{const u=new URL(r.request().url());const f=path.join(root,u.pathname);return r.fulfill({status:200,contentType:u.pathname.endsWith('.webp')?'image/webp':'text/html',body:u.pathname.endsWith('.webp')?fs.readFileSync(f):'<html></html>'});});
 await p.goto('http://assets.test/');await p.addScriptTag({content:read('vendor/three-r147/build/three.min.js')});await p.addScriptTag({content:code+'\nwindow.G=GORSEL744;'});
 return await p.evaluate(async()=>{
  const R=new THREE.WebGLRenderer({preserveDrawingBuffer:true,antialias:false});R.setSize(600,420);const gl=R.getContext(),S=new THREE.Scene(),C=new THREE.OrthographicCamera(0,10,7,0,.1,10);C.position.z=2;
  const geom=new THREE.PlaneGeometry(.97,.97),tiles=[];let uploads=0,bytes=0;for(const k of ['texImage2D','texSubImage2D']){const original=gl[k].bind(gl);gl[k]=(...a)=>{const x=a.at(-1);if(x instanceof HTMLImageElement){uploads++;bytes+=x.naturalWidth*x.naturalHeight*4;}return original(...a);};}
  function add(u,i,cols,rows,x,y,sampler=false){const t=G.doku(u);t.repeat.set(1/cols,1/rows);t.offset.set(i%cols/cols,1-(Math.floor(i/cols)+1)/rows);t.encoding=THREE.sRGBEncoding;if(sampler)t.magFilter=THREE.NearestFilter;
   const m=new THREE.Mesh(geom,new THREE.MeshBasicMaterial({map:t}));m.position.set(x+.5,y+.5,0);S.add(m);tiles.push({t,m});return t;}
  // Both real atlases with all craft and banner tile UV regions, plus a distinct sampler.
  for(let i=0;i<25;i++)add('assets/ic12/craft.webp',i,5,5,i%10,Math.floor(i/10));
  for(let i=0;i<10;i++)add('assets/ic12/ban.webp',i,5,4,i,3);
  const initial=tiles.length;await new Promise((resolve,reject)=>{let n=0;const wait=()=>tiles.every(x=>x.t.image?.complete)?resolve():++n>500?reject(Error('atlas wait')):setTimeout(wait,10);wait();});
  const capture=()=>{R.render(S,C);const pixels=new Uint8Array(600*420*4);gl.readPixels(0,0,600,420,gl.RGBA,gl.UNSIGNED_BYTE,pixels);let h=2166136261;for(let i=0;i<pixels.length;i++)h=Math.imul(h^pixels[i],16777619);return {hash:h>>>0,textures:R.info.memory.textures,uploads,bytes,draws:R.info.render.calls,err:gl.getError()};};
  const start=capture();const config=tiles.map(({t})=>({repeat:t.repeat.toArray(),offset:t.offset.toArray(),encoding:t.encoding,magFilter:t.magFilter,minFilter:t.minFilter,generateMipmaps:t.generateMipmaps,wrapS:t.wrapS,wrapT:t.wrapT,width:t.image.naturalWidth,height:t.image.naturalHeight}));add('assets/ic12/craft.webp',8,5,5,0,4);const late=capture();add('assets/ic12/craft.webp',21,5,5,1,4,true);const sampler=capture();
  S.remove(tiles[0].m);tiles[0].t.dispose();tiles[0].m.material.dispose();const removed=capture();
  for(const {m,t} of tiles){S.remove(m);t.dispose();m.material.dispose();}const disposed=R.info.memory.textures;geom.dispose();R.dispose();
  return{initial,start,late,sampler,removed,disposed,config};
 });}finally{await p.close();}};
 try{const old=await run(before),sharedOnly=await run(gs.replace("String(THREE.REVISION)==='147'&&t.source?.data===i&&t.source.version>0",'false')),now=await run(gs);for(const k of ['start','late','sampler','removed']){assert.equal(old[k].hash,now[k].hash,k);assert.equal(old[k].draws,now[k].draws,k);assert.equal(now[k].err,0,k);}assert.deepEqual(now.config,old.config);assert.equal(now.disposed,old.disposed);assert.equal(now.disposed,0);assert(now.start.textures<old.start.textures);assert.equal(now.late.uploads,now.start.uploads);assert.equal(sharedOnly.late.uploads,sharedOnly.start.uploads+1);assert.equal(sharedOnly.late.hash,now.late.hash);assert.equal(now.sampler.textures,now.late.textures+1);delete old.config;delete sharedOnly.config;delete now.config;console.log(JSON.stringify({old,sharedOnly,now},null,2));
 const p=await b.newPage();let first=true,requests=0;try{
 await p.route('http://pbr.test/**',async r=>{const u=new URL(r.request().url());if(u.pathname==='/')return r.fulfill({body:'<html></html>',contentType:'text/html'});if(u.pathname.includes('/tex/')){requests++;if(first&&u.pathname.includes('p0_diff')){first=false;await new Promise(t=>setTimeout(t,400));try{await r.abort();}catch(_){}return;}}return r.fulfill({body:fs.readFileSync(path.join(root,'assets/ic12/craft.webp')),contentType:'image/webp'});});
 await p.goto('http://pbr.test/');await p.addScriptTag({content:read('vendor/three-r147/build/three.min.js')});await p.addScriptTag({content:gs});
 await p.evaluate(()=>{const native=setTimeout;window.setTimeout=(f,ms,...a)=>native(f,ms===20000?120:ms===1500?100:ms,...a);window.ASSET_BASE='assets/';window.PBRT={};window.counts=[0,0,0];const lm=THREE.DefaultLoadingManager;for(const [k,i] of [['itemStart',0],['itemEnd',1],['itemError',2]]){const fn=lm[k];lm[k]=function(...a){counts[i]++;return fn.apply(this,a);};}});
 const s=read(a);await p.addScriptTag({content:s.slice(s.indexOf('const DOKUQ='),s.indexOf('\n',s.indexOf('function pbr(')))+'\nwindow.Q=DOKUQ;window.pbr=pbr;'});
 await p.evaluate(()=>{window.tex=Array.from({length:8},(_,i)=>pbr('p'+i,'diff'));window.dispatchEvent(new PointerEvent('pointerdown'));});
 await p.waitForFunction(()=>window.tex.every(t=>t.image?.naturalWidth>0),null,{timeout:5000});
 const r=await p.evaluate(()=>({pending:Q.n,queued:Q.L.length,counts,imgs:tex.map(t=>t.image.naturalWidth)}));assert.deepEqual(r.counts,[9,9,1]);assert.equal(r.pending,0);assert.equal(r.queued,0);assert.equal(requests,9);assert(r.imgs.every(x=>x>0));console.log('Native r147 ImageLoader: stalled request retried, all 8 real images decoded, 9 start/end + one error, no queued or active leftovers (120ms/100ms scaled test timers).');
 }finally{await p.close();}
 }
 finally{await b.close();}
}
(async()=>{pbr();await materials();await web();})().catch(e=>{console.error(e);process.exitCode=1;});
