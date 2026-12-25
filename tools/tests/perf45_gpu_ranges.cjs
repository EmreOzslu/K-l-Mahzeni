/* Real r147 WebGL1/2 buffer upload and pixel parity proof for enemy markers and weather footprints.
   KM_CHROMIUM=/path/to/chrome-headless-shell node tools/tests/perf45_gpu_ranges.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base=process.env.KM_BASE_SOURCE,assetroot=process.env.KM_ASSET_SOURCE||root;
const rel=['src/js/x/772_dovus_okunur.js','src/js/x/908_islak.js'];
const matrixOnly=process.env.KM_MATRIX_ONLY==='1';if(matrixOnly)assert(base,'KM_MATRIX_ONLY requires previous source checkout');
const cand=rel.map(p=>fs.readFileSync(path.join(root,p),'utf8'));
// The checked-in regression test keeps the pre-optimization behavior as a test-only source transform.
function legacy(s,i){
 if(i===0)return s.replaceAll('.onUpload(PSys.uploaded)','').replace('im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);','').replace('iz4(aR,n,','aR.setXYZW(n,').replace('iz4(aP,n,','aP.setXYZW(n,').replace(/if\(hi>lo\)PSys\.dirty\(im\.instanceMatrix,lo\*16,hi\*16\);|if\(n\)PSys\.dirty\(im\.instanceMatrix,0,n\*16\);/,'if(n){im.instanceMatrix.needsUpdate=true;aR.needsUpdate=true;aP.needsUpdate=true;}');
 return s.replaceAll('.onUpload(PSys.uploaded)','').replace('if(n)PSys.dirty(S.pud.instanceMatrix,0,n*16);','S.pud.instanceMatrix.needsUpdate=true;').replace('PSys.dirty(S.ft.instanceMatrix,16*i,16*(i+1));','S.ft.instanceMatrix.needsUpdate=true;').replace('PSys.dirty(bt,i,i+1);','bt.needsUpdate=true;');
}
const old=base?rel.map(p=>fs.readFileSync(path.join(base,p),'utf8')):cand.map(legacy);
let engine=fs.readFileSync(path.join(assetroot,'src/js/cekirdek/03_engine.js'),'utf8');
const s=engine.indexOf(' static uploaded()'),e=engine.indexOf(' syncSlots(',s);
assert(s>=0&&e>s);
const helpers='class PSys{'+engine.slice(s,e)+'}';
(async()=>{const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.addScriptTag({path:path.join(assetroot,'vendor/three-r147/build/three.min.js')});
 const result=await page.evaluate(({old,cand,helpers})=>{
  const frames=90,W=192,H=128;
  function run(code,i,ver){
   const canvas=document.createElement('canvas'),gl=canvas.getContext(ver===1?'webgl':'webgl2',{preserveDrawingBuffer:true,antialias:false});
   if(!gl)throw Error('No WebGL'+ver);
   let bytes=0,fullBytes=0,uploads=0;const sub=gl.bufferSubData.bind(gl),data=gl.bufferData.bind(gl);
   gl.bufferSubData=function(target,dst,src,srcOffset,length){bytes+=length!==undefined?length*src.BYTES_PER_ELEMENT:src.byteLength;uploads++;return sub(...arguments)};
   gl.bufferData=function(target,src,usage){fullBytes+=typeof src==='number'?src:src.byteLength;return data(...arguments)};
   const renderer=new THREE.WebGLRenderer({canvas,context:gl,antialias:false,preserveDrawingBuffer:true});
   renderer.setSize(W,H,false);const scene=new THREE.Scene();scene.background=new THREE.Color(0x263540);
   const camera=new THREE.PerspectiveCamera(48,W/H,.1,100);camera.position.set(0,8,9);camera.lookAt(0,0,0);
   const PSys=eval(helpers+'\nPSys'),XTICK=[],SET={q:'high'},P={x:0,z:0,dead:false},Z={kind:'dungeon',enemies:[]};
   const GOK902={S:{k:'yagmur'},on:()=>true},ISLAK697={on:()=>false};
   const DVS770={acik:true,on:()=>true},G671={pr:{}},KR628={set:new Set(),u:{value:new THREE.Color(0)}};
   let T=0,MODE='play',kenar628=()=>{},kenarE628=()=>{},dmgNum=()=>{},ON={add(){}},DNS=[];
   const clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),gY10=()=>0;
   const initialRandom=Math.random;let rng=71237,randCalls=0;Math.random=()=>{randCalls++;rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
   const module=eval(code+'\n'+(i?'ISLAK908':'OKU772'));
   const rows=[],pics=[],state=[];let errors=[];
   for(let f=0;f<frames;f++){
    T=f*.2;
    if(!i){
     const n=f===40?0:(f<15?7:f<35?29:f<55?3:64);
     Z.enemies=Array.from({length:n},(_,k)=>({dead:k===8&&f%2===0,gone:false,ally:false,rig:{root:{visible:true,traverse(){}}},x:-4+k%8+((f%5===0)?f*.006:0),z:-4+Math.floor(k/8),aggro:k%3===0,rar:k%7===0?2:0,ail:k%5===0?{frozen:f%7===0?1:0}:{},act:f%2===0,hitDone:false,actT:f%6*.03,actDur:1}));
    }else{
     // Generate multiple stamps without a render, wrap the ring and force a fresh puddle region.
     P.x+=.7;P.z=(f%2===0?.2:-.2);if(f===18||f===51)Z.kind='town';if(f===20||f===53)Z.kind='dungeon';
     if(f===24)GOK902.S.k='kar';if(f===55)GOK902.S.k='yagmur';if(f===74)P.dead=true;if(f===77)P.dead=false;
     camera.position.set(P.x,8,9+P.z);camera.lookAt(P.x,0,P.z);
    }
    for(const tick of XTICK)tick(.2);
    if((f>=3&&f<=5)||(f>=70&&f<=73))continue;
    const before=bytes,beforeFull=fullBytes,beforeU=uploads;renderer.render(scene,camera);
    const a=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,a);pics.push(a);
    rows.push({f,b:bytes-before,full:fullBytes-beforeFull,uploads:uploads-beforeU,draw:renderer.info.render.calls,tri:renderer.info.render.triangles});
    const err=gl.getError();if(err)errors.push(err);
    state.push([randCalls,i?module.S.fi:module.S.iz,module.S.err||0,scene.children.map(m=>[m.visible,m.count])]);
   }
   Math.random=initialRandom;renderer.dispose();renderer.forceContextLoss();return{rows,pics,state,errors};
  }
  const summary=[];
  for(const ver of [1,2])for(const i of [0,1]){
   const a=run(old[i],i,ver),b=run(cand[i],i,ver);let diff=0,visible=0;let baselineBytes=0,newBytes=0;
   if(a.pics.length!==b.pics.length)throw Error('render count');
   for(let j=0;j<a.pics.length;j++){const x=a.pics[j],y=b.pics[j];for(let k=0;k<x.length;k++){if(x[k]!==y[k])diff++;if(x[k]!==a.pics[0][k])visible++;}}
   for(let j=0;j<a.rows.length;j++){const x=a.rows[j],y=b.rows[j];if(x.draw!==y.draw||x.tri!==y.tri||x.full!==y.full)throw Error('draw/triangle/initial allocation mismatch '+JSON.stringify({x,y}));baselineBytes+=x.b;newBytes+=y.b;}
   summary.push({ver,module:i?'908':'772',frames:a.rows.length,channels:a.rows.length*W*H*4,diff,visible,baselineBytes,newBytes,drop:1-newBytes/baselineBytes,exactState:JSON.stringify(a.state)===JSON.stringify(b.state),errors:a.errors.concat(b.errors),samples:a.rows.slice(0,5).map((x,j)=>[x.f,x.b,b.rows[j].b])});
  }
  return summary;
 },{old,cand,helpers});
 console.log(JSON.stringify(result,null,2));assert.deepEqual(errors,[]);
 for(const row of result){assert.equal(row.diff,0);assert(row.visible>0);assert(row.exactState);assert.deepEqual(row.errors,[]);if(matrixOnly){if(row.module==='772')assert(row.drop>0);else assert.equal(row.drop,0);}else assert(row.drop>.35);}
} finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
