// Actual r147 material shader hook regression, no GL/device claim.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.ASH_SHADER_ROOT||process.cwd();
const THREE=require(root+'/vendor/three-r147/build/three.min.js');
const read=p=>fs.readFileSync(root+'/'+p,'utf8');
const src=process.env.SRC671?fs.readFileSync(process.env.SRC671,'utf8'):read('src/js/x/671_gorsel.js');
const cut=process.env.CUT671?fs.readFileSync(process.env.CUT671,'utf8'):read('ops/cloudflare/account/occlusion-cutout.js');
const w=read('src/js/dunya/99zzz_tex12.js');
const wuv=w.slice(w.indexOf('const WUVN12='),w.indexOf('{const _tz=txZone12;'));
assert(wuv.includes('function wuv12('));
const ctx=vm.createContext({THREE,location:{search:''},LOW:false,SET:{},console});
vm.runInContext(`const scene=new THREE.Scene(),MODE='test';const WUV12=new WeakSet(),TX12={qb:1,q:{value:1},gao:{value:null},gsz:{value:new THREE.Vector2(1,1)},shade613:{value:0}};\n`+
src.split('const YM671=')[0]+'\n'+cut+'\n'+wuv+'\n'+`
globalThis.ops={yama671,cut:ashCut.material,tex:wuv12,TX12,G671};`,ctx);
const {yama671,cut:clone,tex,TX12,G671}=ctx.ops;
function compile(m,lib){const s={uniforms:THREE.UniformsUtils.clone(lib.uniforms),vertexShader:lib.vertexShader,fragmentShader:lib.fragmentShader};m.onBeforeCompile(s,{});return s;}
function decl(s,v,f,c){assert.equal((s.vertexShader.match(/varying vec3 vW671;/g)||[]).length,v);assert.equal((s.fragmentShader.match(/varying vec3 vW671;/g)||[]).length,f);assert.equal((s.vertexShader.match(/varying vec4 ashCutClip;/g)||[]).length,c);if(v)assert.equal(s.uniforms.uTon671,G671.ton);if(c)for(const k of ['ashCutUV','ashCutDepth','ashCutFront'])assert(s.uniforms[k]);}
let count=0;
for(const [Ctor,lib] of [[THREE.MeshLambertMaterial,THREE.ShaderLib.lambert],[THREE.MeshPhongMaterial,THREE.ShaderLib.phong],[THREE.MeshStandardMaterial,THREE.ShaderLib.standard]]){
 for(const order of [0,1]){
  let base=new Ctor(),m;
  if(order===0){yama671(base,'duvar');m=clone(base);yama671(m,'duvar');}else{m=clone(base);yama671(m,'duvar');}
  assert.equal(clone(m),m);const a=compile(m,lib),b=compile(m,lib);decl(a,1,1,1);decl(b,1,1,1);assert.equal(a.vertexShader,b.vertexShader);assert.equal(a.fragmentShader,b.fragmentShader);count++;
  const alias=new Ctor();alias.onBeforeCompile=m.onBeforeCompile;alias.customProgramCacheKey=m.customProgramCacheKey;const hook=alias.onBeforeCompile,key=alias.customProgramCacheKey();yama671(alias,'solgun');assert.equal(alias.onBeforeCompile,hook);assert.equal(alias.customProgramCacheKey(),key);decl(compile(alias,lib),1,1,1);count++;
  const unknown=new Ctor(),prior=m.onBeforeCompile;unknown.onBeforeCompile=function(s,r){prior.call(this,s,r);s.uniforms.foreign={value:7};};unknown.customProgramCacheKey=()=>key+'-foreign';yama671(unknown,'duvar');const z=compile(unknown,lib);decl(z,1,1,1);assert.equal(z.uniforms.foreign.value,7);count++;
 }
 const keyMat=(k)=>{const m=new Ctor();m.onBeforeCompile=function(s){s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n// color '+k);};m.customProgramCacheKey=()=>k;yama671(m,'duvar');return clone(m);};
 const a=keyMat('same'),b=keyMat('same'),c=keyMat('different');assert.equal(a.customProgramCacheKey(),b.customProgramCacheKey());assert.notEqual(a.customProgramCacheKey(),c.customProgramCacheKey());assert.notEqual(compile(a,lib).fragmentShader,compile(c,lib).fragmentShader);count++;
 for(const order of [0,1]){
  const t=new THREE.DataTexture(new Uint8Array([160,120,100,255]),1,1),m=new Ctor({map:t});let n;
  if(order===0){tex(m,.5,t,[1,1,1],1);yama671(m,'duvar');n=clone(m);}else{tex(m,.5,t,[1,1,1],1);n=clone(m);yama671(n,'duvar');}
  const keys=[],state=[];
  for(const qb of [1,.5,1]){TX12.qb=qb;const s=compile(n,lib);decl(s,1,1,1);keys.push(n.customProgramCacheKey());state.push(s.fragmentShader.includes('#define LITE12 1'));}
  assert.equal(keys[0],keys[2]);assert.notEqual(keys[0],keys[1]);assert.deepEqual(state,[false,true,false]);count++;
 }
}
console.log('PASS shader671 actual Three r147 hook/alias/cache/WUV dynamic checks:',count);
let extra=0;
for(const [Ctor,lib] of [[THREE.MeshLambertMaterial,THREE.ShaderLib.lambert],[THREE.MeshPhongMaterial,THREE.ShaderLib.phong],[THREE.MeshStandardMaterial,THREE.ShaderLib.standard]]){
 const m=new Ctor();
 m.userData.prefix='x';m.onBeforeCompile=function(s){s.uniforms.prev={value:1};};m.onBeforeCompile.kr628=1;
 m.customProgramCacheKey=function(){return this.userData.prefix;};
 yama671(m,'duvar');const n=clone(m);
 assert.equal(m.onBeforeCompile.y671,'duvar');assert.equal(n.onBeforeCompile.y671,'duvar');assert.equal(n.onBeforeCompile.kr628,1);assert.equal(G671.seen.get(n),'duvar');extra++;
 const a=compile(n,lib);assert.equal(a.uniforms.uAl671,G671.al);assert.equal(a.uniforms.uAo671,G671.ao);assert.equal(a.uniforms.prev.value,1);decl(a,1,1,1);extra++;
 const k=n.customProgramCacheKey();n.userData.prefix='y';assert.notEqual(n.customProgramCacheKey(),k);n.userData.prefix='x';assert.equal(n.customProgramCacheKey(),k);extra++;
 const m2=new Ctor();m2.onBeforeCompile=n.onBeforeCompile;m2.customProgramCacheKey=n.customProgramCacheKey;m2.userData.prefix='x';yama671(m2,'solgun');assert.equal(m2.onBeforeCompile,n.onBeforeCompile);assert.equal(m2.customProgramCacheKey(),k);decl(compile(m2,lib),1,1,1);extra++;
}
console.log('PASS current visual uniforms, tagged clone, dynamic this/key and alias checks:',extra,'total',count+extra);

// Real x689 material constructor: LOW/HIGH callbacks have identical source
// text but deliberately different GLSL and custom program keys.
const s689=read('src/js/x/689_zirh_ihtisam.js');
const stop689=s689.indexOf(' const ozet=s=>');
assert(stop689>0);
function make689(low){
 const api=new Function('THREE','LOW','SET','location',s689.slice(0,stop689)+'\nreturn {malzeme,doku};})();return ZIRH689;')(THREE,low,{},location689);
 api.doku.value=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1,THREE.RGBAFormat);return api;
}
const location689={search:''};
let armorCount=0;
for(const cls of ['sovalye','cadi'])for(const order of [0,1]){
 const high=make689(false).malzeme(cls,6,0),low=make689(true).malzeme(cls,6,0);
 assert.equal(high.onBeforeCompile.toString(),low.onBeforeCompile.toString());
 assert.notEqual(high.customProgramCacheKey(),low.customProgramCacheKey());
 const wrap=m=>{if(order){m=clone(m);yama671(m,'dusman');return m;}yama671(m,'dusman');return clone(m);};
 const a=wrap(high),b=wrap(low);
 const lib=THREE.ShaderLib.standard,sa=compile(a,lib),sb=compile(b,lib);
 decl(sa,1,1,1);decl(sb,1,1,1);
 assert(sa.fragmentShader.includes('vec3 sx6=dFdx'));assert(!sb.fragmentShader.includes('vec3 sx6=dFdx'));
 assert.notEqual(a.customProgramCacheKey(),b.customProgramCacheKey(),'actual armor high/LOW programs must not collide');
 for(const u of ['metal689','kenar689','kumas689','deri689','isik689','p689','t689','lag689','doku689']){assert(sa.uniforms[u]&&sb.uniforms[u],u);}
 const alias=new THREE.MeshStandardMaterial();alias.onBeforeCompile=a.onBeforeCompile;alias.customProgramCacheKey=a.customProgramCacheKey;
 yama671(alias,'solgun');assert.equal(alias.onBeforeCompile,a.onBeforeCompile);assert.equal(alias.customProgramCacheKey(),a.customProgramCacheKey());
 armorCount++;
}
console.log('PASS actual 689 low/high and clone-order key distinction:',armorCount,'total',count+extra+armorCount);
