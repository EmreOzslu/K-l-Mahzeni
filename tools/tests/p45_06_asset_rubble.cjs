/* Pure 30_tex asset prep A/B. Real generated floor from baseline game,
   exact rubble/bone matrix/color/RNG and native WebGL. BASE_ROOT or commit;
   KM_CHROMIUM required. No live network or real account data. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),base=process.env.BASE_ROOT||null,sha='68351ef218465d3f5251c1ee5ff489553d7b07dc',file='src/js/dunya/30_tex.js';
const read=(r,p)=>r?fs.readFileSync(path.join(r,p),'utf8'):require('node:child_process').execFileSync('git',['show',sha+':'+p],{cwd:root,encoding:'utf8',maxBuffer:1e8});
const original=read(base,file),candidate=read(root,file),hash2=read(base,'src/js/cekirdek/01_util.js').match(/function hash2\(x,y,s\)\{[^\n]+/)[0],chrome=process.env.KM_CHROMIUM;
assert(chrome,'KM_CHROMIUM required');
const counted=s=>s.includes('for(const[x,y]of spots){')?s.replace('for(const[x,y]of spots){','for(const[x,y]of spots){C.outer++;'):s.replace('for(let j=0;j<spots.length&&k<n;j++){','for(let j=0;j<spots.length&&k<n;j++){C.outer++;');
(async()=>{const {chromium}=require('playwright'),b=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:851,height:393},hasTouch:true,isMobile:true,serviceWorkers:'block'}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 try{
  await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='rubble.test')return r.abort();if(u.pathname==='/')return r.fulfill({body:read(base,'index.html'),contentType:'text/html; charset=utf-8'});const f=path.join(root,u.pathname);if(!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:'missing'});return r.fulfill({path:f});});await p.routeWebSocket('**/*',()=>{});
  await p.addInitScript(()=>{const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('fixture');});
  await p.goto('http://rubble.test/',{waitUntil:'domcontentloaded',timeout:70000});await p.waitForFunction(()=>typeof window.__ev==='function');
  await p.evaluate(()=>__ev("SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{d?.();return true};renderer.compile=()=>{};render=()=>{};startGame(newPlayer('sovalye','Rubble Local QA',0),true);1"));
  await p.waitForFunction(()=>__ev("MODE==='play'&&Z===TOWN&&!!P?.rig?.kg170"),null,{timeout:60000});
  await p.evaluate(()=>__ev("document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());P.reh96=1;P.ifr=999;SET.k21cin=false;K21.go=1;HAZIR297.kur(null);enterFloor(1,85401);1"));
  await p.waitForFunction(()=>__ev("Z?.kind==='dungeon'&&Z.floor===1&&!!Z.grid&&!!Z.group"),null,{timeout:60000});
  const proof=await p.evaluate(([oldCount,newCount,oldRaw,newRaw,hashSource])=>{
   const T=__ev('THREE'),actual=__ev('({W:Z.W,H:Z.H,id:Z.id,seed:Z.seed,floor:Z.floor,grid:Array.from(Z.grid)})'),gameHash=Function(hashSource+';return hash2')(),stats=()=>({outer:0,reads:0,hash:0,rng:0,args:[],picks:[],pbr:[],an:0,mapReads:0});
   function init(src,C,instrument=true){
    const maps=new Map(),texture=(n)=>{if(!maps.has(n)){const q=new T.Texture();q.name=n;maps.set(n,q);}return maps.get(n);};
    const pbr=(n,k)=>{C.pbr.push(n+'_'+k);return texture(n+'_'+k);};
    const material=(col,type='standard')=>new (type==='phong'?T.MeshPhongMaterial:type==='basic'?T.MeshBasicMaterial:T.MeshStandardMaterial)({color:col});
    const M={stone:material(0x6d7279),bone:material(0xbeb8ab)},act={floor:[material(0x777777),material(0x888888)],wall:material(0x666666)};act.floor[0].map=texture('floor0');act.floor[1].map=texture('floor1');act.wall.map=texture('wall');
    const CH={cloth:texture('cloth'),leather:texture('leather'),metal:texture('metal'),fur:texture('fur'),chain:texture('chain')};
    const hi={HIGH:false,LOW:false};let r=126561;
    const next=()=>{r=(Math.imul(r,1664525)+1013904223)>>>0;if(instrument)C.rng++;return r/4294967296;};
    const R=(a,b)=>{if(instrument)C.args.push([a,b]);return a+next()*(b-a);};
    const pick=a=>{const x=Math.floor(next()*a.length),v=a[x];if(instrument){C.args.push(['pick',a.length,x]);C.picks.push([v[0],v[1]]);}return v;};
    const hash2=(x,y,s)=>{if(instrument)C.hash++;return gameHash(x,y,s);};
    const constants={ENVPBR:{}, renderer:{capabilities:{getMaxAnisotropy(){C.an++;return 16}}},CHTEX:CH,propMats:()=>M,mkMat:c=>material(c)};
    const f=Function('THREE','R','pick','hash2','pbr','C','H','K','M','act','let {ENVPBR,renderer,CHTEX,propMats,mkMat}=K;let HIGH=H.HIGH,LOW=H.LOW;let actMats=()=>act,buildTiles=z=>z,buildRig=o=>o.rig;'+src+'\nreturn{rubble,actMats,buildTiles,buildRig,quality:(h,l)=>{HIGH=h;LOW=l;}};')(T,R,pick,hash2,pbr,C,hi,constants,M,act);
    return {f,texture,CH,act,M,material};
   }
   function fixture(d,C,instrument=true){const cells=Uint8Array.from(d.grid),grid=instrument?new Proxy(cells,{get(t,k){if(typeof k==='string'&&/^\d+$/.test(k))C.reads++;return Reflect.get(t,k,t);}}):cells;return {W:d.W,H:d.H,id:d.id,grid,kind:'dungeon',group:new T.Group(),cells};}
   const eq=(x,y,label)=>{if(x.length!==y.length)throw Error(label+' len');for(let i=0;i<x.length;i++)if(!Object.is(x[i],y[i]))throw Error(label+' diff '+i);};
   const meshInfo=m=>[m.count,m.geometry.type,m.geometry.index?.count,m.geometry.attributes.position.count,m.userData.fine12,m.material.color.toArray()];
   const dispose=g=>{g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();});};
   const sceneFixtures=[actual];for(const [W,H,mode] of [[1,1,0],[2,3,1],[8,7,0],[8,7,1],[9,9,2],[70,88,3],[190,190,3],[190,190,4]]){let seed=17;const grid=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;grid.push(mode===0?0:mode===1?1:mode===2?(x%2?0:1):mode===3?(x+y)%2:seed%100<61?0:seed%100<90?1:2);}sceneFixtures.push({W,H,id:42,grid});}
   const results=[];let rawValues=0,bytes=0,actualPair=null;
   for(const d of sceneFixtures){const A=stats(),B=stats(),a=init(oldCount,A),c=init(newCount,B),x=fixture(d,A),y=fixture(d,B);a.f.rubble(x);c.f.rubble(y);eq(x.cells,y.cells,'grid');eq(x.cells,d.grid,'original grid');if(A.rng!==B.rng||A.hash!==B.hash||JSON.stringify(A.args)!==JSON.stringify(B.args)||JSON.stringify(A.picks)!==JSON.stringify(B.picks))throw Error('rng/picks');
    if(x.group.children.length!==y.group.children.length)throw Error('batch count');
    let instances=0;for(let i=0;i<x.group.children.length;i++){const am=x.group.children[i],bm=y.group.children[i];if(JSON.stringify(meshInfo(am))!==JSON.stringify(meshInfo(bm)))throw Error('mesh info');eq(am.instanceMatrix.array,bm.instanceMatrix.array,'matrix');eq(am.instanceColor.array,bm.instanceColor.array,'color');rawValues+=am.instanceMatrix.array.length+am.instanceColor.array.length;bytes+=am.instanceMatrix.array.byteLength+am.instanceColor.array.byteLength;instances+=am.count;}
    results.push({W:d.W,H:d.H,reads:[A.reads,B.reads],outer:[A.outer,B.outer],rng:A.rng,picks:A.picks.length,instances});if(d===actual)actualPair=[x.group,y.group];else{dispose(x.group);dispose(y.group);}
   }
   // Actual baseline floor, exact fragment matrices in the native r147 renderer.
   const S=new T.Scene(),Rend=new T.WebGLRenderer({preserveDrawingBuffer:true,antialias:false});Rend.setSize(512,512);Rend.setClearColor(0x191c21);const cam=new T.OrthographicCamera(-actual.W*.55,actual.W*.55,actual.H*.55,-actual.H*.55,.1,150);cam.position.set(actual.W/2,100,actual.H/2);cam.up.set(0,0,-1);cam.lookAt(actual.W/2,0,actual.H/2);S.add(new T.AmbientLight(0xffffff,1),new T.DirectionalLight(0xffffff,1));const gl=Rend.getContext(),images=[];
   for(const g of actualPair){S.add(g);Rend.render(S,cam);const px=new Uint8Array(512*512*4);gl.readPixels(0,0,512,512,gl.RGBA,gl.UNSIGNED_BYTE,px);images.push({px,draw:Rend.info.render.calls,tri:Rend.info.render.triangles,err:gl.getError()});S.remove(g);dispose(g);}eq(images[0].px,images[1].px,'GL pixels');if(images[0].draw!==images[1].draw||images[0].tri!==images[1].tri||images[0].err||images[1].err||!images[1].px.some((v,i)=>v!==images[1].px[i%4]))throw Error('nonempty draw/GL');Rend.dispose();
   function materials(src){const C=stats(),q=init(src,C);q.f.quality(true,false);const a=q.f.actMats(0);q.f.actMats(0);const an=[a.floor[0].map.anisotropy,a.floor[1].map.anisotropy,a.wall.map.anisotropy];
    const scenes=[];for(const high of [true,false]){q.f.quality(high,false);const g=new T.Group(),old=[];for(let i=0;i<60;i++){const m=q.material(0x777777,i%3===0?'phong':i%3===1?'standard':'basic');old.push(m);const mesh=new T.InstancedMesh(new T.CylinderGeometry(.12,.2,2),m,1);g.add(mesh);}const pbr=C.pbr.length;q.f.buildTiles({kind:'town',group:g});const maps=g.children.map((o,i)=>{if(o.material===old[i]||old[i].map)throw Error('bark source mutated');return [o.material.type,o.material.map?.name,o.material.normalMap?.name,o.material.color.toArray(),o.material.version];});const identities=[new Set(g.children.map(o=>o.material.map)).size,new Set(g.children.map(o=>o.material.normalMap).filter(Boolean)).size,new Set(g.children.map(o=>o.material)).size];scenes.push({high,calls:C.pbr.length-pbr,unique:C.pbr.slice(pbr).filter((v,i,a)=>a.indexOf(v)===i),maps,identities});}
    q.f.quality(false,false);const props={root:new T.Group()},mats=[];for(let i=0;i<72;i++){const m=q.material(0x888888,i%3===0?'phong':i%3===1?'standard':'basic');let map=[q.CH.cloth,q.CH.leather,q.CH.metal,q.CH.fur,q.CH.chain,q.texture('unknown'),null][i%7];Object.defineProperty(m,'map',{configurable:true,get(){C.mapReads++;return map;},set(v){map=v;}});m.bumpMap=q.texture('bump');mats.push(m);for(let j=0;j<3;j++)props.root.add(new T.Mesh(new T.BoxGeometry(1,1,1),m));}const start=C.mapReads,pbr0=C.pbr.length;const res=q.f.buildRig({rig:props}),reads=C.mapReads-start;if(res!==props)throw Error('rig identity');const matsOut=mats.map(m=>[m.type,m.map?.name,m.normalMap?.name,m.bumpMap?.name,m.version]),rigCalls=C.pbr.slice(pbr0);const after=C.mapReads;const pbrAfter=C.pbr.length;q.f.buildRig({hero:true,rig:props});if(C.mapReads!==after||C.pbr.length!==pbrAfter)throw Error('hero skip');
    return{anCalls:C.an,an,scenes,reads,matsOut,rigCalls};
   }
   const ma=materials(oldRaw),mb=materials(newRaw);for(const k of ['an','matsOut','rigCalls'])if(JSON.stringify(ma[k])!==JSON.stringify(mb[k]))throw Error('material '+k);for(let i=0;i<ma.scenes.length;i++)for(const k of ['maps','identities','unique'])if(JSON.stringify(ma.scenes[i][k])!==JSON.stringify(mb.scenes[i][k]))throw Error('bark '+k);if(ma.anCalls<=mb.anCalls||ma.reads<=mb.reads||ma.scenes.some((x,i)=>x.calls<=mb.scenes[i].calls))throw Error('material no operation gain');
   function timed(src,d,count){const C=stats(),q=init(src,C,false);const start=performance.now();for(let i=0;i<count;i++){const z=fixture(d,C,false);q.f.rubble(z);dispose(z.group);}return performance.now()-start;}function timings(d,n){timed(oldRaw,d,3);timed(newRaw,d,3);const a=[],c=[];for(let i=0;i<9;i++){if(i%2){c.push(timed(newRaw,d,n));a.push(timed(oldRaw,d,n));}else{a.push(timed(oldRaw,d,n));c.push(timed(newRaw,d,n));}}const med=x=>[...x].sort((a,b)=>a-b)[4];return{samples:[a,c],median:[med(a),med(c)]};}
   const timing=timings(actual,20),stress=timings(sceneFixtures[sceneFixtures.length-2],5);
   return{floor:actual.floor,seed:actual.seed,fixtures:results,rawValues,rawBytes:bytes,webgl:{rgba:images[1].px.length,draws:images[1].draw,triangles:images[1].tri,err:images[1].err},materials:{anisotropy:[ma.anCalls,mb.anCalls],bark:ma.scenes.map((x,i)=>[x.calls,mb.scenes[i].calls]),rigMapReads:[ma.reads,mb.reads]},timing,stress};
  },[counted(original),counted(candidate),original,candidate,hash2]);
  assert.deepEqual(errors,[]);assert(proof.fixtures.some(x=>x.reads[1]<x.reads[0]));assert(proof.fixtures.some(x=>x.outer[1]<x.outer[0]));assert(proof.timing.median[1]<proof.timing.median[0],'actual raw timing regression');assert(proof.stress.median[1]<proof.stress.median[0],'stress raw timing regression');console.log(JSON.stringify(proof));
 }finally{await p.close();await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
