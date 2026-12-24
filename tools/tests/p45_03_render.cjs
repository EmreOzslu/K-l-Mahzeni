/* P45-03 native Chromium + actual r147 source, no physical FPS claims.
   KM_CHROMIUM=/path/chrome node tools/tests/p45_03_render.cjs */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base='5dcf095cf3125657491ef61df9f1f64c0f853bd6';
const files=['src/js/x/99_canli.js','src/js/x/702_tarama.js'];
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),old=f=>cp.execFileSync('git',['show',base+':'+f],{cwd:root,encoding:'utf8'});
const slice=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<i)throw Error(a);return s.slice(i,j);};
const f17=read('src/js/cekirdek/99zzzzzzz_fps17.js'),pool=slice(f17,'const BAR17=','function bars17('),flat=slice(f17,'function flat17(','function sk17(').split('\nfunction ')[0],decor=slice(f17,'const DEC17=','function dec17(');
const B=files.map((p,i)=>[old(p),read(p)].map(s=>i?s:slice(s,'const BL99=','if(typeof bars17')));
const protectedHtml=process.env.P45_RENDER_PROTECTED_HTML;if(protectedHtml){const h=fs.readFileSync(protectedHtml,'utf8');B[0].push(slice(h,'function ashDrawPrefix(','const ashFrameWindow=')+slice(h,'const BL99=','if(typeof bars17'));}
async function main(){
 const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const pg=await b.newPage();await pg.addScriptTag({path:path.join(root,'vendor/three-r147/build/three.min.js')});
  const out=await pg.evaluate(({B,pool,flat,decor})=>{
   const makeRenderer=()=>new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});
   const cam=()=>{const c=new THREE.OrthographicCamera(-8,8,8,-8,.1,30);c.position.z=15;c.updateMatrixWorld();return c;};
   const pixels=(r,s,c)=>{r.setSize(128,128,false);r.render(s,c);const a=new Uint8Array(128*128*4),gl=r.getContext();gl.readPixels(0,0,128,128,gl.RGBA,gl.UNSIGNED_BYTE,a);if(gl.getError())throw Error('GL error');return {bytes:Array.from(a),draw:[r.info.render.calls,r.info.render.triangles]};};
   const shadow=(code,mode)=>new Function('makeRenderer','cam','pixels',`
    const scene=new THREE.Scene(),camera=cam(),Z={},FPS17={L:31},blobMat=new THREE.MeshBasicMaterial({color:0xaaaaaa,transparent:true,opacity:.65,depthWrite:false});
    ${pool}
    ${code}
    const geo=new THREE.PlaneGeometry(.52,.52),geo2=new THREE.CircleGeometry(.35,12);
    let reads=0;const u=geo.uuid;Object.defineProperty(geo,'uuid',{get(){reads++;return u;}});let objects=[];
    function make(i,g=geo){const m=new THREE.Mesh(g,blobMat);m.position.set((i%8)-3.5,Math.floor(i/8)-3.5,0);m.updateMatrixWorld(true);scene.add(m);objects.push(m);return m;}
    if('${mode}'==='grow'){
     const previous=barPool17(geo,blobMat,0,1),mat=new THREE.Matrix4();for(let i=0;i<64;i++)previous.setMatrixAt(i,mat.makeTranslation(i,1,2));previous.count=64;
     make(0);make(1);blobs99();const p=BAR17.P.get(u+'|'+blobMat.uuid),v=p.instanceMatrix.array;
     return {count:p.count,first:v[12],lastOriginal:v[63*16+12],firstShadow:v[64*16+12],lastShadow:v[65*16+12]};
    }
    if('${mode}'==='mixed'){
     for(let i=0;i<6;i++)make(i,i%2?geo2:geo);blobs99();const counts=[...BAR17.P.values()].map(p=>p.count);
     const R=makeRenderer(),actual=pixels(R,scene,camera);for(const p of BAR17.A)scene.remove(p);for(const m of objects)m.layers.set(0);const direct=pixels(R,scene,camera);R.dispose();R.forceContextLoss();return {counts,actual,direct};
    }
    if('${mode}'==='time'){
     for(let i=0;i<48;i++)make(i);
     const run=n=>{for(let f=0;f<n;f++){for(const p of BAR17.A)p.count=0;objects[0].position.x=-3.5+(f%60)*.001;blobs99();}};
     run(1800);return ()=>{const t=performance.now();run(7200);return performance.now()-t;};
    }
    if('${mode}'==='prefix'){
     for(let i=0;i<6;i++)make(i,i%2?geo2:geo);const R=makeRenderer(),gl=R.getContext(),sub=gl.bufferSubData.bind(gl);let bytes=0,images=[],ranges=[];
     gl.bufferSubData=function(target,offset,src,...extra){if(target===gl.ARRAY_BUFFER&&ArrayBuffer.isView(src))bytes+=(extra.length>=2?extra[1]:src.length)*src.BYTES_PER_ELEMENT;return sub(target,offset,src,...extra);};
     for(let f=0;f<8;f++){for(const p of BAR17.A)p.count=0;objects[0].position.x=-3.5+f*.01;blobs99();ranges.push(BAR17.A.map(p=>p.instanceMatrix.updateRange.count));images.push(pixels(R,scene,camera));if(!f)bytes=0;}
     R.dispose();R.forceContextLoss();return {bytes,images,ranges};
    }
    if('${mode}'==='switch'){
     const a=make(0),b=make(1);a.layers.enable(3);camera.layers.enable(3);blobs99();const p=BAR17.A[0];p.count=0;a.material=new THREE.MeshBasicMaterial({color:0x00ffff});b.layers.set(2);blobs99();
     return {aLayer:a.layers.mask,aMarker:!!a.userData.bp99,bLayer:b.layers.mask,bMarker:!!b.userData.bp99,poolTotal:BAR17.A.reduce((n,p)=>n+p.count,0)};
    }
    for(let i=0;i<48;i++)make(i);let versions=0,matrices=[];
    for(let f=0;f<60;f++){for(const p of BAR17.A)p.count=0;const prior=BAR17.A[0]?.instanceMatrix.version||0;objects[0].position.x=-3.5+f*.001;blobs99();const p=BAR17.A[0];versions+=p.instanceMatrix.version-prior;if(p.count!==48)throw Error('shadow count '+p.count);matrices.push(Array.from(p.instanceMatrix.array.subarray(0,48*16)));}
    const R=makeRenderer(),image=pixels(R,scene,camera);R.dispose();R.forceContextLoss();return {reads,versions,matrices,image};
   `)(makeRenderer,cam,pixels);
   const merge=(code,mode)=>new Function('makeRenderer','cam','pixels',`
    let now=0;const performance={now:()=>now+=2};let MODE='play';const location={search:''},SET={dec17:true},XTICK=[],FPS17={L:31},AKICI754={S:{on:false}};
    const scene=new THREE.Scene(),camera=cam(),decalGeo=new THREE.PlaneGeometry(.2,.2);
    let Z={group:new THREE.Group(),dec17:[{dummy:true}],enemies:[],decals:[]};scene.add(Z.group);
    const opaque=new THREE.MeshBasicMaterial({color:0x8b885a}),G=new THREE.PlaneGeometry(.35,.35),mark={child:0,staticChild:0,rigChild:0,rig:0,keys:0,filters:0};
    ${flat}
    ${decor}
    function dec17(z){mark.fallback=(mark.fallback||0)+1;}
    const key0=decKey17;decKey17=function(m){mark.keys++;return key0(m);};
    const oldFilter=Array.prototype.filter;Array.prototype.filter=function(){mark.filters++;return oldFilter.apply(this,arguments);};
    function countNode(o,rig=false){let C=o.children,sk=o.isSkinnedMesh;Object.defineProperty(o,'children',{get(){mark.child++;if(rig)mark.rigChild++;else mark.staticChild++;return C},set(a){C=a}});Object.defineProperty(o,'isSkinnedMesh',{get(){if(rig)mark.rig++;return sk}});return o;}
    function makeGroup(i,n,rig=false){const top=countNode(new THREE.Group(),rig);Z.group.add(top);
     if(rig){const sp=countNode(new THREE.Sprite(new THREE.SpriteMaterial({color:0x555555})),true);sp.position.x=30;top.add(sp);}
     for(let j=0;j<n;j++){const m=countNode(new THREE.Mesh(G,opaque),rig);m.position.set(.1+(i%4)*1.9+j*.21,.1+Math.floor(i/4)*1.2,0);top.add(m);}return top;}
    ${code}
    const step=()=>{for(const f of XTICK)f(1/60)},drain=()=>{let n=0;while(window.__km702().is&&n++<1000)step();if(n>=1000)throw Error('not drained');};
    function groups(){return Z.dec17.filter(v=>v.L).map(c=>({size:c.L.length,flags:[c.mesh.castShadow,c.mesh.receiveShadow,c.mesh.renderOrder],coords:c.L.map(r=>r.m.position.toArray()),matrix:c.L.map(r=>Array.from(r.e))}));}
    try{
     if('${mode}'==='normal'){
      for(let i=0;i<12;i++)makeGroup(i,8);for(let i=12;i<15;i++)makeGroup(i,30,true);scene.updateMatrixWorld(true);mark.child=mark.staticChild=mark.rigChild=mark.rig=mark.keys=mark.filters=0;
      dec17(Z);drain();const counts={...mark};const grp=groups(),r=makeRenderer(),image=pixels(r,scene,camera);r.dispose();r.forceContextLoss();return {counts,grp,image,state:window.__km702()};
     }
     if('${mode}'==='stale'){
      const A=makeGroup(0,3),B=makeGroup(1,3);scene.updateMatrixWorld(true);dec17(Z);step();step();
      A.children[0].material=null;A.children[1].renderOrder=9;B.children[0].position.x=35;B.children[1].castShadow=true;
      drain();return {groups:groups(),hata:window.__km702().hata,invalid:[A.children[0].layers.mask,A.children[1].layers.mask,B.children[0].layers.mask,B.children[1].layers.mask]};
     }
     if('${mode}'==='flags'){
      const A=makeGroup(0,3),B=makeGroup(1,3);scene.updateMatrixWorld(true);dec17(Z);step();step();
      A.children[0].renderOrder=9;B.children[0].position.x=35;B.children[1].castShadow=true;
      drain();return {groups:groups().map(g=>g.size),invalid:[A.children[0].layers.mask,B.children[0].layers.mask,B.children[1].layers.mask]};
     }
     if('${mode}'==='disable'||'${mode}'==='title'||'${mode}'==='warm'){
      makeGroup(0,4);makeGroup(1,4);scene.updateMatrixWorld(true);dec17(Z);step();dec17(Z);
      if('${mode}'==='disable')SET.dec17=false;else if('${mode}'==='title') MODE='title';else AKICI754.S.on=true;drain();return {groups:groups().length,is:window.__km702().is};
     }
     if('${mode}'==='swap'){
      makeGroup(0,2);dec17(Z);step();scene.remove(Z.group);Z.group=new THREE.Group();scene.add(Z.group);makeGroup(1,3);scene.updateMatrixWorld(true);dec17(Z);drain();return {groups:groups().map(g=>g.size),n:window.__km702().n};
     }
     if('${mode}'==='equal'){
      const A=makeGroup(0,2),B=makeGroup(1,2);scene.updateMatrixWorld(true);dec17(Z);drain();now=5000;dec17(Z);drain();let n0=window.__km702().n;now=12000;Z.group.remove(A);makeGroup(2,3);scene.updateMatrixWorld(true);dec17(Z);drain();return {n0,n:window.__km702().n,groups:groups().map(g=>g.size)};
     }
    }finally{Array.prototype.filter=oldFilter;}
   `)(makeRenderer,cam,pixels);
   function processTiming(B){const A=[],C=[],a=shadow(B[0][0],'time'),c=shadow(B[0][1],'time');for(let i=0;i<7;i++){if(i&1){C.push(c());A.push(a());}else{A.push(a());C.push(c());}}return [A,C];}
   return {timing:processTiming(B),shadow:B[0].map(c=>shadow(c,'normal')),grow:B[0].map(c=>shadow(c,'grow')),mixed:B[0].map(c=>shadow(c,'mixed')),switch:B[0].map(c=>shadow(c,'switch')),
     prefix:B[0].length===3?[shadow(B[0][1],'prefix'),shadow(B[0][2],'prefix')]:[],merge:B[1].map(c=>merge(c,'normal')),stale:B[1].map(c=>merge(c,'stale')),flags:B[1].map(c=>merge(c,'flags')),disable:B[1].map(c=>merge(c,'disable')),title:B[1].map(c=>merge(c,'title')),warm:B[1].map(c=>merge(c,'warm')),swap:B[1].map(c=>merge(c,'swap')),equal:B[1].map(c=>merge(c,'equal'))};
  },{B,pool,flat,decor});
  const [a,c]=out.shadow;A.deepEqual(a.matrices,c.matrices);A.deepEqual(a.image,c.image);A.ok(c.reads<a.reads);A.equal(a.versions,48*60);A.equal(c.versions,60);
  console.log('Shadow CPU 7200 calls ms paired',out.timing);
  console.log('Shadow native exact 60 frames matrices + RGBA/draw',a.reads,'→',c.reads,a.versions,'→',c.versions,a.image.draw);
  A.equal(out.grow[0].count,2);A.deepEqual(out.grow[1],{count:66,first:0,lastOriginal:63,firstShadow:-3.5,lastShadow:-2.5});
  A.deepEqual(out.mixed[1].counts,[3,3]);A.deepEqual(out.mixed[0].counts,[6]);A.deepEqual(out.mixed[1].actual.bytes,out.mixed[1].direct.bytes);A.notDeepEqual(out.mixed[0].actual.bytes,out.mixed[0].direct.bytes);
  A.equal(out.switch[1].aLayer,9);A.equal(out.switch[1].aMarker,false);A.equal(out.switch[1].bLayer,4);A.equal(out.switch[1].bMarker,false);A.equal(out.switch[1].poolTotal,0);
  const [ma,mc]=out.merge;A.deepEqual(ma.grp,mc.grp);A.deepEqual(ma.image,mc.image);A.ok(mc.counts.child<ma.counts.child);A.ok(mc.counts.staticChild<ma.counts.staticChild);A.ok(mc.counts.rig<ma.counts.rig);A.ok(mc.counts.keys<ma.counts.keys);A.ok(mc.counts.filters<ma.counts.filters);
  console.log('Decor native exact RGBA/draw/group/matrices',ma.counts,'→',mc.counts,ma.image.draw);
  A.ok(out.stale[0].hata);A.equal(out.stale[1].hata,null);A.deepEqual(out.stale[1].invalid,[1,1,1,1]);A.deepEqual(out.flags[1].invalid,[1,1,1]);A.ok(out.flags[0].invalid.some(x=>x!==1));
  for(const key of ['disable','title','warm']){A.ok(out[key][0].groups>0);A.equal(out[key][1].groups,0);A.equal(out[key][1].is,false);}
  A.equal(out.swap[0].groups.length,0);A.deepEqual(out.swap[1].groups,[3]);A.equal(out.equal[0].n,out.equal[0].n0);A.equal(out.equal[1].n,out.equal[1].n0+1);
  if(out.prefix.length){const [plain,priv]=out.prefix;A.deepEqual(plain.images,priv.images);A.ok(priv.bytes<plain.bytes);A.deepEqual(priv.ranges,Array.from({length:8},()=>[48,48]));console.log('Protected emitted draw prefix',plain.bytes,'→',priv.bytes,'actual GL bytes, all 8 native frames exact');}
  for(const k of ['grow','switch','stale','flags','disable','title','warm','swap','equal'])console.log(k,JSON.stringify(out[k]).slice(0,1000));console.log('mixed pool counts',out.mixed.map(v=>v.counts),'new RGBA exact unbatched reference');
 }finally{await b.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1});
