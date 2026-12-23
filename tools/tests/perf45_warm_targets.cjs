/* r147 native shader target regression: exact x674/x138/fps17 wrappers, WebGL.
   KM_CHROMIUM=/path/to/chrome node tools/tests/perf45_warm_targets.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),assets=process.env.KM_ASSET_SOURCE||root;
const read=(p,r=assets)=>fs.readFileSync(path.join(r,p),'utf8');
const cut=(s,a,b)=>{const x=s.indexOf(a),y=s.indexOf(b,x);assert(x>=0&&y>x);return s.slice(x,y)};
const warm=cut(read('src/js/cekirdek/99zzzzzzz_fps17.js'),'function lights17()','{const _br=buildRig;');
const mobile=cut(read('src/js/x/138_kilit.js'),'{const _rr=renderer.render;','/* kare başı: composer');
const candidate=cut(read('src/js/x/674_perf_akis.js',root),'function donus674()','/* Kare hızı düşünce');
const previous=process.env.KM_BASE_SOURCE?cut(read('src/js/x/674_perf_akis.js',process.env.KM_BASE_SOURCE),"if(!P674.off&&typeof renderer!=='undefined'&&renderer){const C0=renderer.compile;","/* Kare hızı düşünce"):
`if(!P674.off&&typeof renderer!=='undefined'&&renderer){const C0=renderer.compile;
 renderer.compile=function(){const h=typeof composer!=='undefined'&&composer&&composer.renderTarget1;if(!h)return C0.apply(this,arguments);
 const eski=renderer.getRenderTarget();renderer.setRenderTarget(h);try{return C0.apply(this,arguments);}finally{renderer.setRenderTarget(eski);}};}
if(!P674.off&&typeof warm17==='function'&&typeof renderer!=='undefined'&&renderer){const w0=warm17;
 warm17=function(){const h=typeof composer!=='undefined'&&composer&&composer.renderTarget1;if(!h)return w0.apply(this,arguments);
 const eski=renderer.getRenderTarget(),t=P674.kucuk||(P674.kucuk=new THREE.WebGLRenderTarget(4,4,{encoding:h.texture.encoding,type:h.texture.type}));renderer.setRenderTarget(t);
 try{return w0.apply(this,arguments);}finally{renderer.setRenderTarget(eski);}};}`;
(async()=>{const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{const page=await b.newPage();await page.addScriptTag({path:path.join(assets,'vendor/three-r147/build/three.min.js')});
const summary=await page.evaluate(({warm,mobile,previous,candidate})=>{
const W=240,H=144;
function run(profile,shader){
 const canvas=document.createElement('canvas'),gl=canvas.getContext(profile==='webgl1'?'webgl':'webgl2',{antialias:false,preserveDrawingBuffer:true});
 const times={},counts={},viewports=[],scissors=[],renderTargets=[];for(const k of ['compileShader','linkProgram','getProgramParameter','getActiveUniform','getUniformLocation','viewport','scissor']){
 const f=gl[k].bind(gl);gl[k]=function(){const t=performance.now();const o=f(...arguments);counts[k]=(counts[k]||0)+1;times[k]=(times[k]||0)+performance.now()-t;if(k==='viewport')viewports.push([...arguments]);if(k==='scissor')scissors.push([...arguments]);return o;};}
 const renderer=new THREE.WebGLRenderer({canvas,context:gl,antialias:false,preserveDrawingBuffer:true});
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.setSize(W,H,false);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x202b3b);const camera=new THREE.PerspectiveCamera(40,W/H,.1,50);camera.position.set(0,2,8);camera.lookAt(0,0,0);
 scene.add(new THREE.HemisphereLight(0xd7dbe8,0x332211,2));const light=new THREE.DirectionalLight(0xffe6ca,2);light.position.set(1,3,4);scene.add(light);
 const materials=[new THREE.MeshStandardMaterial({color:0x998877}),new THREE.MeshStandardMaterial({color:0x554499,transparent:true,opacity:.8}),new THREE.MeshLambertMaterial({color:0xbe6543}),new THREE.MeshPhongMaterial({color:0x4466bb,flatShading:true}),new THREE.MeshBasicMaterial({color:0x543499,transparent:true,opacity:.6}),new THREE.MeshStandardMaterial({color:0x675432,emissive:0x201010,side:THREE.DoubleSide})];
 for(let i=0;i<materials.length;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.85,.85,.85),materials[i]);m.position.set((i%3-1)*1.25,Math.floor(i/3)*1.25-.65,0);scene.add(m);}
 const hidden=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.4),new THREE.MeshPhongMaterial({color:0x448800,transparent:true,opacity:.6}));hidden.visible=false;scene.add(hidden);
 const target=profile==='webgl1'?null:new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType});
 const composer=profile==='composer'?{renderTarget1:target}:null,P674={off:false},FPS17={},KL138={rt:target,busy:false};
 const autoMobile03=profile.startsWith('auto'),SET={q:autoMobile03?'auto':'high'},renderSafe03=false,mode132=()=>autoMobile03?'dengeli':'ultra',kv138=()=>10,cv138=()=>40;let use138=profile==='mobile'||profile==='auto-on';const on138=()=>use138,mob138=()=>profile==='mobile'||autoMobile03,px138=()=>{},uni138=()=>{},s2l138=c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);
 KL138.qs=new THREE.Scene();KL138.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);KL138.mu={};
 if(target){KL138.mu.tDiffuse={value:target.texture};const m=new THREE.ShaderMaterial({uniforms:KL138.mu,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 vUv;void main(){gl_FragColor=texture2D(tDiffuse,vUv);}',depthTest:false,depthWrite:false,toneMapped:false});const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);KL138.qs.add(quad);}
 const nativeSet=renderer.setRenderTarget;renderer.setRenderTarget=function(t){renderTargets.push(t?[t.width,t.height,t.texture.encoding,t.texture.type]:null);return nativeSet.apply(this,arguments);};
 // Direct eval in one lexical scope so warm17 retains its real game source.
 const execute=eval(warm+'\n'+mobile+'\n'+shader+'\n(()=>{renderer.compile(scene,camera);const compileN=renderer.info.programs.length;warm17();return {compileN,afterWarm:renderer.info.programs.length}})');
 const {compileN,afterWarm}=execute(),warmCounts={...counts},warmTimes={...times},warmTargets=renderTargets.slice(),warmViewports=viewports.slice(),warmScissors=scissors.slice();
 const restored=renderer.getRenderTarget()===null&&renderer.getScissorTest()===false&&hidden.visible===false;
 if(profile==='composer'){renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(KL138.qs,KL138.qc);}else renderer.render(scene,camera);
 const p=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,p);
 const afterLive=renderer.info.programs.length,liveLinks=counts.linkProgram-warmCounts.linkProgram;
 let switchedLinks=null,switchedQueries=null,switchedPixels=null;
 if(autoMobile03){use138=!use138;const n=counts.linkProgram,q=counts.getProgramParameter;renderer.render(scene,camera);switchedLinks=counts.linkProgram-n;switchedQueries=counts.getProgramParameter-q;switchedPixels=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,switchedPixels);}
 // Warm should restore the active render target and all scene visibility, including for explicit preview compile.
 if(profile==='mobile'||autoMobile03){const preview=new THREE.WebGLRenderTarget(19,17,{encoding:THREE.sRGBEncoding});renderer.setRenderTarget(preview);renderer.compile(scene,new THREE.PerspectiveCamera());if(renderer.getRenderTarget()!==preview)throw Error('preview target changed');renderer.setRenderTarget(null);preview.dispose();}
 const out={profile,compileN,afterWarm,afterLive,liveLinks,switchedLinks,switchedQueries,switchedPixels,warmCounts,warmTimes,warmTargets,warmViewports,warmScissors,restored,p,err:gl.getError()};
 renderer.dispose();renderer.forceContextLoss();return out;
}
return ['mobile','auto-on','auto-off','composer','webgl1'].map(profile=>{const a=run(profile,previous),b=run(profile,candidate);let diff=0,nonblank=0;for(let i=0;i<a.p.length;i++){if(a.p[i]!==b.p[i])diff++;if(a.p[i]!==a.p[i%4])nonblank++;}let switchDiff=0;if(a.switchedPixels)for(let i=0;i<a.switchedPixels.length;i++)if(a.switchedPixels[i]!==b.switchedPixels[i])switchDiff++;delete a.p;delete b.p;delete a.switchedPixels;delete b.switchedPixels;return{profile,a,b,diff,switchDiff,nonblank};});
},{warm,mobile,previous,candidate});
console.log(JSON.stringify(summary,null,2));
for(const x of summary){assert.equal(x.diff,0);assert(x.nonblank>50);assert(x.a.restored&&x.b.restored);assert.equal(x.a.err,0);assert.equal(x.b.err,0);if(x.profile==='mobile'){assert(x.b.afterWarm<x.a.afterWarm);assert.equal(x.b.liveLinks,0);assert(x.b.warmCounts.linkProgram<x.a.warmCounts.linkProgram);assert(x.b.warmTargets.some(x=>x?.[0]===4&&x?.[1]===4));assert(!x.b.warmTargets.some(x=>x?.[0]===240));}else if(x.profile.startsWith('auto')){assert.equal(x.b.liveLinks,0);assert.equal(x.b.switchedLinks,0);assert.equal(x.switchDiff,0);assert.equal(x.b.switchedQueries,0);assert(x.b.warmScissors.some(s=>s[2]===1&&s[3]===1));assert(x.b.warmTargets.some(x=>x?.[0]===4&&x?.[1]===4));assert(!x.b.warmTargets.some(x=>x?.[0]===240));}else assert.equal(x.b.afterWarm,x.a.afterWarm);}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
