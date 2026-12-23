/* DOT-POLISH-LIFE: actual r147 objects + native cleanup/timers, no live records. --baseline measures the unchanged HEAD. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const root=path.resolve(__dirname,'../..'),baseline=process.argv.includes('--baseline');
const read=p=>baseline?cp.execFileSync('git',['show','HEAD:'+p],{cwd:root,encoding:'utf8'}):fs.readFileSync(path.join(root,p),'utf8');
function between(s,a,b){let i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i,a);return s.slice(i,j);}
const perf=read('src/js/cekirdek/70_perf.js'),engine=read('src/js/cekirdek/03_engine.js'),main=read('src/js/cekirdek/10_main.js'),life=read('src/js/x/633_motor_dayanim.js');
const pool=between(perf,'/* 1) Shader','/* 3) Düşman'),warm=between(perf,'/* 5) Başlangıç','{let w=0;');
const fx=between(engine,'function fadeMat(','/* Ground overlays'),transient=between(main,'function clearTransient(', 'function switchZone(');
const lifeHook=life.includes('/* Bölge değişiminde silinen')?life.slice(life.indexOf('/* Bölge değişiminde silinen')):'';
const frost=read('src/js/x/458_buz_halkasi.js');
const setup=`
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,1,.1,50),fxl=[],PROJ=[],TIMERS=[],DL=[];
 const FXG={sph:new THREE.SphereGeometry(1,8,8)};
 const PA={clear(){}},PN={clear(){}},DUEL279={clear(){}},AIL283={clear(){}};
 const P={x:2,z:3,orbits:[]},TOWN={group:new THREE.Group()},DZ={group:new THREE.Group()},Z=TOWN;
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));function clearDebris(){}
 let calls=0,fail=false;const frames=[],renderer={compile(s){calls++;const g=s.children.at(-1);frames.push(g.children.map(x=>[x.material.uuid,x.material.color.getHex(),x.material.type,x.material.opacity,x.position.toArray()]));if(fail)throw Error('compile error');}};
 `+fx+pool+warm+transient+lifeHook;
const repeated=new Function('THREE',setup+`
 const ids=new Set(),texture=new THREE.Texture(),g=FXG.sph;let td=0,gd=0;
 texture.addEventListener('dispose',()=>td++);g.addEventListener('dispose',()=>gd++);
 for(let i=0;i<20;i++){
  const mats=[fadeMat(0xff0000,.6),fadeMat(0xffffff,.3),fadeMat(0x4466cc,.2,false,texture),fadeMat(0x00ff00,.4)];
  mats.forEach(m=>ids.add(m.uuid));const proj=new THREE.Group();proj.add(new THREE.Mesh(g,mats[0]),new THREE.Mesh(g,mats[1]));scene.add(proj);PROJ.push({m:proj});
  addFx(new THREE.Mesh(g,mats[2]),2,()=>{});const orb=new THREE.Mesh(g,mats[3]);scene.add(orb);P.orbits.push({meshes:[orb]});
  clearTransient();if(scene.children.length||PROJ.length||fxl.length||P.orbits.length)throw Error('removed scene entries did not clear');
 }
 const shared=fadeMat(0xffffff,.3),parked=new THREE.Mesh(g,shared);DZ.group.add(parked);addFx(new THREE.Mesh(g,shared),1,()=>{});
 let unrelated=0;const foreign=new THREE.MeshBasicMaterial();foreign.dispose=()=>unrelated++;addFx(new THREE.Mesh(g,foreign),1,()=>{});
 clearTransient();
 const borrowed=fadeMat(0x123456,.4),safe=borrowed!==shared;
 return {unique:ids.size,textureDisposals:td,geometryDisposals:gd,foreignDisposals:unrelated,parkedSafe:safe};`)(THREE);
const shader=new Function('THREE',setup+`
 const ICE328={draw(){}},FX13={on:true},SET={},KOR182={reduce:{matches:false}},LOW=false,NET={},T=1;
 P.cls='cadi';let dealHit=()=>0,ailTick=()=>{};
 `+frost+`
 ICE328.draw(1,0,0,3.5);const ice=fxl[0].mesh,mat=ice.material,hook=mat.onBeforeCompile;
 updateFx(.4);const normal=fadeMat(0x33cc88,.7,false);
 const genericOwn=Object.prototype.hasOwnProperty.call(normal,'onBeforeCompile');
 ICE328.draw(1,0,0,3.5);const again=fxl[0].mesh;
 const sameIce=again===ice&&again.material===mat&&again.material.onBeforeCompile===hook;
 clearTransient();const normal2=fadeMat(0xffaa22,.5,false);
 const trail=fadeMat(0xff3300,.8);trail.vertexColors=true;trail.side=THREE.FrontSide;trail.dispose();
 const ordinary=fadeMat(0xff44aa,.22),reused=ordinary===trail,clean=ordinary.vertexColors===false&&ordinary.side===THREE.DoubleSide&&ordinary.map===null;
 return {sameIce,aliased:normal===mat,aliasedAfterTransition:normal2===mat,genericOwn,reused,clean};`)(THREE);
const warming=new Function('THREE',setup+`
 for(let i=0;i<20;i++)warm5();
 const distinct=new Set(frames.flat().map(x=>x[0])).size;
 const signatures=frames.every(f=>f.length===5&&JSON.stringify(f.map(x=>x.slice(1)))===JSON.stringify(frames[0].map(x=>x.slice(1))));
 fail=true;warm5();const afterError=scene.children.length;fail=false;P.x=17;P.z=19;warm5();const updated=frames.at(-1).every(x=>x[4].join()=='17,-50,19');
 return {distinct,signatures,afterError,updated,compileCalls:calls};
 `)(THREE);
const rk=read('src/js/oynanis/99zzzzzzzzzzz_rk18.js');
const rankCode=between(rk,'function h18(){','function all18(){')+between(rk,'function seal18(', '/* ---- (6)(7) uzak oyuncu');
function ranks(caseCode){return new Function(`
 let MODE='play',P={tier:1},Z=null,NET={on:false,host:true};const RK18={rival:null},B=[],M=[],Q=[];let saves=0,now=10000;
 const Date={now:()=>now};function setTimeout(fn,ms){Q.push({fn,t:now+ms});}function advance(ms){const stop=now+ms;for(;;){Q.sort((a,b)=>a.t-b.t);if(!Q.length||Q[0].t>stop)break;const q=Q.shift();now=q.t;q.fn();}now=stop;}
 function switchZone(z){Z=z;return 74;}function tierN17(){return String(P.tier);}function banner(t,s){B.push([t,s]);}function sfx(){}function msg(t){M.push(t);}function dpX17(){return P.dp17||(P.dp17={all:0,best:0});}function dpOf17(z){return z.floor*10;}function mahzen17(z){return 'Mahzen '+z.floor;}function save(){saves++;}
 const town={kind:'town'},d={kind:'dungeon',floor:20},first=P;
 `+rankCode+caseCode)();}
const switched=ranks(`switchZone(town);switchZone(d);P={tier:4};switchZone(town);advance(5000);return {otherSeals:Object.keys(h18().seal),banners:B.length,msg:M.length};`);
const ordinary=ranks(`switchZone(town);const rv=switchZone(d);advance(4000);return {rv,seals:Object.keys(h18().seal),banners:B.length,run:h18().run.fm};`);
const tier=ranks(`switchZone(town);switchZone(d);P.tier=4;advance(4000);return {seals:Object.keys(h18().seal),banners:B.length};`);
const guest=ranks(`switchZone(town);NET.on=true;NET.host=false;switchZone(d);P={tier:2};advance(5000);return {all:dpX17().all,saves,banners:B.length};`);
const summary=ranks(`switchZone(town);switchZone(d);advance(1400);switchZone(town);P={tier:7};advance(1000);return M.length;`);
const mode=ranks(`switchZone(town);switchZone(d);advance(1400);MODE='title';advance(3000);return B.length;`);
const report={repeated,shader,warming,switched,ordinary,tier,guest,summary,mode};
console.log(JSON.stringify(report));
if(!baseline){
 assert.equal(repeated.unique,4,'four distinct fade materials settle into one steady pool');assert.equal(repeated.textureDisposals,0);assert.equal(repeated.geometryDisposals,0);assert.equal(repeated.foreignDisposals,0);assert(repeated.parkedSafe);
 assert(shader.sameIce);assert(!shader.aliased);assert(!shader.aliasedAfterTransition);assert(!shader.genericOwn);assert(shader.reused&&shader.clean);
 assert.equal(warming.distinct,5);assert(warming.signatures);assert.equal(warming.afterError,0);assert(warming.updated);assert.equal(warming.compileCalls,22);
 assert.deepEqual(switched,{otherSeals:[],banners:0,msg:0});
 assert.deepEqual(ordinary,{rv:74,seals:['1_10','1_20'],banners:1,run:20});
 assert.deepEqual(tier,{seals:['1_10','1_20'],banners:0});
 assert.deepEqual(guest,{all:0,saves:0,banners:0});assert.equal(summary,0);assert.equal(mode,0);
 console.log('polish_lifecycle: 20 transition cycles, native seal ownership, native r147 fade/ice materials, warmed shader identity and cleanup PASS.');
}
