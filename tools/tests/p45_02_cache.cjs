/* P45-02: real r147 render parity, active GPU ranges and resource lifecycle.
   KM_CHROMIUM=/usr/bin/chromium node tools/tests/p45_02_cache.cjs
   KM_BASE_SOURCE/KM_GIT_BASE may select pre-change source; default uses test-only legacy transforms. */
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../..'),T=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const paths=['src/js/x/904_isik_havuzu.js','src/js/x/691_golge.js','src/js/x/633_motor_dayanim.js','src/js/dunya/99zzz_tex13.js'];
const src=p=>fs.readFileSync(path.join(root,p),'utf8'),cand=paths.map(src);
const legacy=[
 s=>s.replace('  for(const a of [S.m.instanceMatrix,S.m.instanceColor,ph,g.attributes.sn])a.onUpload(PSys.uploaded);','').replace('  for(const a of [kg.attributes.position,kg.attributes.s,kg.attributes.cc])a.onUpload(PSys.uploaded);','').replace('||!isFinite(l.z)','').replace(/S\.m\.count=n;\n  const g=S\.k\.geometry;[\s\S]*?g\.setDrawRange/,'S.m.count=n;S.m.instanceMatrix.needsUpdate=true;if(S.m.instanceColor)S.m.instanceColor.needsUpdate=true;S.m.geometry.attributes.ph.needsUpdate=sa.needsUpdate=true;const g=S.k.geometry;g.attributes.position.needsUpdate=g.attributes.s.needsUpdate=g.attributes.cc.needsUpdate=true;g.setDrawRange'),
 s=>s.replace('.onUpload(PSys.uploaded)','').replace('!e.rig?.root?.visible','!e.rig.root.visible').replace('if(S.n){PSys.dirty(S.ia,0,S.n*4);PSys.dirty(S.ib,0,S.n*4);PSys.dirty(S.ic,0,S.n*2);}','S.ia.needsUpdate=S.ib.needsUpdate=S.ic.needsUpdate=true;'),
 s=>s.replace('S.geo++;MD633.g17.delete(G);}catch(e){}','S.geo++;}catch(e){}MD633.g17.delete(G);').replace(/\/\/ Aynı geçiş dizisinde[\s\S]*?if\(typeof clearTransient/,'{const _dz=disposeZone;disposeZone=function(z){const r=_dz.apply(this,arguments);try{if(z&&(typeof TOWN===\'undefined\'||z!==TOWN))setTimeout(mdSupur633,1600);}catch(e){}return r;};}\nif(typeof clearTransient').replace(/const owned=new Set\(\),take=m=>[\s\S]*?\n for\(const p of PROJ\)/,'const owned=new Set(),scan=root=>{if(!root||root.parent!==scene)return;root.traverse(o=>{for(const m of Array.isArray(o.material)?o.material:[o.material])if(m&&m.__in5===0&&Object.prototype.hasOwnProperty.call(m,\'dispose\'))owned.add(m);});};\n for(const p of PROJ)').replace(/  \/\/ The live scene[\s\S]*?g\.traverse\(o=>/,'  for(const g of keep)if(g&&owned.size)g.traverse(o=>').replace('});}\n  for(const m of owned)','});\n  for(const m of owned)'),
 s=>s.slice(0,s.indexOf('const WTR13='))+`const WTR13={t:null,L:[]};
function water13(z){if(!TX12.on||!z||!z.group||typeof TEX==='undefined'||!TEX.water)return;z.group.traverse(o=>{const m=o.material;if(!o.isMesh||!m||!m.map||m.userData.w13)return;if(m.map.image!==TEX.water.image)return;
 m.userData.w13=1;const t=GORSEL744.doku('assets/tex/fx_water_0_diff.webp');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.copy(m.map.repeat).multiplyScalar(.5);t.encoding=THREE.sRGBEncoding;m.map=t;m.color.setHex(0x9cc4c0);m.needsUpdate=true;WTR13.L.push(t);});}
{const _sz=switchZone;switchZone=function(z,p){const r=_sz.apply(this,arguments);try{water13(z);}catch(e){}return r;};}
XTICK.push(dt=>{for(const t of WTR13.L){t.offset.x+=dt*.012;t.offset.y+=dt*.007;}if(WTR13.L.length>40)WTR13.L.splice(0,WTR13.L.length-40);});`
];
const old=paths.map((p,i)=>process.env.KM_BASE_SOURCE?fs.readFileSync(path.join(process.env.KM_BASE_SOURCE,p),'utf8'):process.env.KM_GIT_BASE?cp.execFileSync('git',['show',process.env.KM_GIT_BASE+':'+p],{cwd:root,encoding:'utf8'}):legacy[i](cand[i]));
const engine=src('src/js/cekirdek/03_engine.js'),helpers='class PSys{'+engine.slice(engine.indexOf(' static uploaded()'),engine.indexOf(' syncSlots('))+'}';
const lifeHead=`let now=0;const performance={now:()=>now};const document={hidden:false,addEventListener(){}},addEventListener=()=>{};let last=0;
 let pending=[],timeAdds=0;function setTimeout(fn,ms){timeAdds++;pending.push({fn,t:now+ms});}
 function advance(t){while(pending.length){pending.sort((a,b)=>a.t-b.t);if(pending[0].t>t)break;const x=pending.shift();now=x.t;x.fn();}now=t;}
 let visits=0,disposeCalls=0;function node(p){const x={parent:p,children:[],traverse(fn){visits++;fn(this);for(const o of this.children)o.traverse(fn);}};if(p)p.children.push(x);return x;}
 const scene=node(null);scene.isScene=true;const TOWN={group:node(null)},DZ={group:node(null)};let Z={group:node(scene)},P={orbits:[]},PROJ=[],fxl=[];
 let cleared=0;function clearTransient(){for(const x of PROJ){x.m.parent=null;scene.children=scene.children.filter(v=>v!==x.m);}PROJ.length=0;cleared++;}function loop(){}function disposeZone(){}const HZ64={disp:60};
 const FPS17={G:new Map(),rigs:[]};let gid=0,freed=[],fail=false;
 const THREE={BufferGeometry:{prototype:{dispose(){if(fail)throw Error('dispose');freed.push(this.id);}}}};
 function geo17(){return {id:++gid};}function unsk17(r){FPS17.rigs.splice(FPS17.rigs.indexOf(r),1);}
 `;
function life(code){
 return new Function(lifeHead+code+`
 const zone={group:node(null)};for(let i=0;i<20;i++)disposeZone(zone);const scheduled=pending.length,added=timeAdds;advance(1600);
 const sweep=MD633.supurme.tur;
 disposeZone(zone);advance(2000);disposeZone(zone);advance(3200);advance(3600);const tail=MD633.supurme.tur;
 const g=geo17();fail=true;mdSupur633();const retained=MD633.g17.has(g);fail=false;mdSupur633();const retried=freed.includes(g.id);
 const active={__in5:0,dispose(){disposeCalls++;}},drop={__in5:0,dispose(){disposeCalls++;}};
 const effect=node(scene);effect.material=[active,drop];PROJ.push({m:effect});
 for(let i=0;i<100;i++){node(Z.group);node(TOWN.group);node(DZ.group);}node(DZ.group).material=active;
 visits=0;clearTransient();return {scheduled,added,sweep,tail,retained,retried,visits,disposeCalls,cleared};`)();
}
const la=life(old[2]),lb=life(cand[2]);console.log('633',la,lb);
A.equal(la.scheduled,20);A.equal(lb.scheduled,1);A.equal(la.sweep,20);A.equal(lb.sweep,1);
A.equal(lb.tail,3);A.equal(lb.retained,true);A.equal(lb.retried,true);A.equal(la.disposeCalls,1);A.equal(lb.disposeCalls,1);A.equal(la.cleared,lb.cleared);A.equal(la.visits-lb.visits,101);
function water(code,stress){
 const F=new Function('THREE','stress',`
 let now=0,pending=[];function setTimeout(fn,ms){pending.push(fn);}
 function flush(){for(const f of pending.splice(0))f();} const TX12={on:true};let visits=0,disposals=0;
 const scene=new THREE.Scene(),TEX={water:new THREE.Texture({width:2,height:2})};
 let failOnce=false;const GORSEL744={doku(){if(failOnce){failOnce=false;throw Error('loader fixture');}const t=new THREE.Texture({width:2,height:2});t.addEventListener('dispose',()=>disposals++);return t;}};
 let TOWN={group:new THREE.Group()},DZ=null,Z=TOWN;const XTICK=[];function propMats(){}function buildRig(){}function setWeapon(){}
 function switchZone(z){Z=z;}function disposeZone(z){}
 function mk(n){const z={group:new THREE.Group()};for(let i=0;i<n;i++){const m=new THREE.MeshBasicMaterial({map:TEX.water.clone()});m.map.repeat.set(i+1,2);z.group.add(new THREE.Mesh(new THREE.PlaneGeometry(),m));}return z;}
 function sample(z){return z.group.children.map(m=>[m.material.map.offset.x,m.material.map.offset.y,m.material.map.repeat.x,m.material.color.getHex()]);}
 const count=()=>WTR13.L.size??WTR13.L.length;
 `+code+`
 TOWN=mk(2);switchZone(TOWN);for(let i=0;i<3;i++)XTICK[0](.016);
 const rows=[];for(let k=0;k<(stress?28:3);k++){const prev=DZ;DZ=mk(stress?3:2);switchZone(DZ);if(prev)disposeZone(prev);flush();for(let i=0;i<5;i++)XTICK[0](.016);rows.push({town:sample(TOWN),dungeon:sample(DZ),count:count()});switchZone(TOWN);for(let i=0;i<3;i++)XTICK[0](.016);}
 const shared=DZ.group.children[0].material,t=shared.map;const clone=mk(0);clone.group.add(new THREE.Mesh(new THREE.PlaneGeometry(),shared));const prev=DZ;DZ=clone;switchZone(DZ);disposeZone(prev);flush();const before=disposals;XTICK[0](.016);
 const keepShared=clone.group.children[0].material.map===t;disposeZone(TOWN);flush();const retained=count();
 const retry=mk(1);failOnce=true;switchZone(retry);const failedMap=retry.group.children[0].material.map;switchZone(retry);
 return{rows,count:retained,disposals,before,keepShared,sharedOffset:t.offset.x,retry:retry.group.children[0].material.map!==failedMap};`);
 return F(T,stress);
}
const wa=water(old[3],false),wb=water(cand[3],false),wsA=water(old[3],true),wsB=water(cand[3],true);
A.deepEqual(wa.rows.map(x=>[x.town,x.dungeon]),wb.rows.map(x=>[x.town,x.dungeon]));A.equal(wb.keepShared,true);A.equal(wa.retry,false);A.equal(wb.retry,true);A.equal(wsB.keepShared,true);A.equal(wb.count,3);A.equal(wb.disposals,5);
A.equal(wsA.rows.at(-1).count,40);A.equal(wsB.rows.at(-1).count,5);A(wsB.rows.at(-1).town[0][0]>wsA.rows.at(-1).town[0][0]);
A.equal(wsB.count,3);A.equal(wsB.disposals,83);
console.log('water', {normalExact:true,loaderRetry:[wa.retry,wb.retry],retained:[wa.count,wb.count],stress:[wsA.rows.at(-1).count,wsB.rows.at(-1).count],disposed:wsB.disposals,townOffset:[wsA.rows.at(-1).town[0][0],wsB.rows.at(-1).town[0][0]]});

(async()=>{const {chromium}=require('playwright'),browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage(),errs=[];page.on('pageerror',e=>errs.push(String(e)));await page.addScriptTag({path:path.join(root,'vendor/three-r147/build/three.min.js')});
 const rows=await page.evaluate(({old,cand,helpers})=>{
 const W=128,H=96;
 function run(code,i,ver,broken=false){
  const canvas=document.createElement('canvas'),gl=canvas.getContext(ver===1?'webgl':'webgl2',{preserveDrawingBuffer:true,antialias:false});
  if(!gl)throw Error('WebGL'+ver);let bytes=0,uploads=0,full=0;const sub=gl.bufferSubData.bind(gl),data=gl.bufferData.bind(gl);
  gl.bufferSubData=function(target,dst,src,off,len){bytes+=len===undefined?src.byteLength:len*src.BYTES_PER_ELEMENT;uploads++;return sub(...arguments)};
  gl.bufferData=function(target,src,usage){full+=typeof src==='number'?src:src.byteLength;return data(...arguments)};
  const renderer=new THREE.WebGLRenderer({canvas,context:gl,antialias:false,preserveDrawingBuffer:true});renderer.setSize(W,H,false);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(48,W/H,.1,100);scene.background=new THREE.Color(0x666666);camera.position.set(5,8,10);camera.lookAt(5,0,5);
  const XTICK=[],SET={q:'high'},MOBILE=false,LOW=false,FGOV={lv:1},CEHRE678={on:()=>true},MODE='play',INP=true,PSys=eval(helpers+'\nPSys');const gY10=()=>0;
  let now=0;const performance={now:()=>now},P={x:5,z:5,dead:false,moving:true,rig:{root:new THREE.Object3D()}};P.rig.root.position.set(5,0,5);let Z;
  function zone(n,k){return{kind:'dungeon',W:18,H:18,grid:new Array(324).fill(0),lights:Array.from({length:n},(_,j)=>({x:2+(j%7)*.9,z:2+Math.floor(j/7)*.7,y:1,c:0xffaa66,r:5,i:1})),enemies:Array.from({length:k},(_,j)=>({x:2+j%5,z:2+Math.floor(j/5),r:.4,moving:true,rig:{root:new THREE.Object3D()}}))}}
  const rand=Math.random;let rng=12345,rc=0;Math.random=()=>{rc++;rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
  let module=eval(code+'\n'+(i?'GOLGE691':'HAVUZ904'));Z=zone(5,8);
  const pictures=[],measures=[],states=[],errors=[];
  for(let f=0;f<35;f++){
   now=f*200; if(f===4)Z=zone(11,2);if(f===8)Z=zone(2,0);if(f===12)Z=zone(21,15);if(f===16)Z=zone(0,0);if(f===19)Z=zone(7,3);if(f===24)Z=zone(2,2);if(f===28)Z=zone(35,9);
   if(broken&&f===30){if(i){XTICK[0](.2);Z.enemies[0].rig=null;XTICK[0](.01);}else{Z=zone(3,3);Z.lights.push({x:1,z:NaN,r:5});}}
   P.x=5+Math.sin(f)*.2;P.rig.root.position.x=P.x;
   for(const tick of XTICK)tick(.2);
   if(f===4||f===5||f===8||f===16||f===19||f===20)continue;
   const b=bytes,u=uploads,ff=full;renderer.render(scene,camera);
   const pix=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,pix);pictures.push(pix);
   measures.push([f,bytes-b,uploads-u,full-ff,renderer.info.render.calls,renderer.info.render.triangles]);
   const e=gl.getError();if(e)errors.push(e);
   states.push([rc,module.S.err,module.S.m.visible,i?module.S.n:module.S.m.count,i?0:module.S.k.geometry.drawRange.count]);
  }
  renderer.dispose();renderer.forceContextLoss();Math.random=rand;return {pictures,measures,states,errors,broken:module.S.err,finite:i?true:[...module.S.m.instanceMatrix.array.slice(0,module.S.m.count*16)].every(Number.isFinite)};
 }
 const out=[];for(const v of [1,2])for(const i of [0,1]){
  const a=run(old[i],i,v),b=run(cand[i],i,v);let mismatch=0,visible=0;
  for(let j=0;j<a.pictures.length;j++)for(let k=0;k<a.pictures[j].length;k++){mismatch+=a.pictures[j][k]!==b.pictures[j][k];visible+=a.pictures[j][k]!==a.pictures[0][k];}
  const exact=JSON.stringify(a.states)===JSON.stringify(b.states),draws=JSON.stringify(a.measures.map(r=>r.slice(3)))===JSON.stringify(b.measures.map(r=>r.slice(3)));
  const badA=run(old[i],i,v,true),badB=run(cand[i],i,v,true);
  out.push({v,module:i?'691':'904',mismatch,visible,channels:a.pictures.length*W*H*4,exact,draws,bytes:[a.measures.reduce((s,r)=>s+r[1],0),b.measures.reduce((s,r)=>s+r[1],0)],errors:[...a.errors,...b.errors],badOld:{err:badA.broken,finite:badA.finite},badNew:{err:badB.broken,finite:badB.finite}});
 }
 return out;
 },{old,cand,helpers});
 console.log(JSON.stringify(rows,null,2));A.deepEqual(errs,[]);
 for(const r of rows){A.equal(r.mismatch,0);A(r.visible>0);A(r.exact);A(r.draws);A.deepEqual(r.errors,[]);A(r.bytes[1]<r.bytes[0]*.7);A(r.badNew.finite);A.equal(r.badNew.err,0);if(r.module==='904')A.equal(r.badOld.finite,false);else A(r.badOld.err>0);}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
