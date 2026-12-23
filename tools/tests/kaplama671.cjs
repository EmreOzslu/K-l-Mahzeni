/* 671/628 yüzey ekleri kopyalanan malzemede iki kez uygulanmaz. node --test tools/tests/kaplama671.cjs
   Ortak malzemeli ikinci düşmanın birleşik gövdesi (fps17 px17) hazır yamayı taşır; ikinci ek "redefinition" verir ve gövde çizilmezdi. */
const assert=require('node:assert/strict'),{readFileSync}=require('node:fs'),{join}=require('node:path'),vm=require('node:vm'),{test}=require('node:test');
const KOK=join(__dirname,'../..'),oku=p=>readFileSync(join(KOK,p),'utf8');
const islev=(p,ad)=>{const s=oku(p),i=s.indexOf('function '+ad+'(');assert(i>=0,ad);const j=s.indexOf('m.needsUpdate=true;}',i);assert(j>0,ad);return s.slice(i,j+20);};
function Mat(){this.isMeshLambertMaterial=true;}
Mat.prototype.onBeforeCompile=function(){};Mat.prototype.customProgramCacheKey=function(){return this.onBeforeCompile.toString();};
function ortam(){
 const c={THREE:{Material:Mat,RepeatWrapping:1},G671:{seen:new WeakMap(),n:{mat:0},ton:{},al:{},ao:{}},OZ671:new Map(),MEMO671:new Map(),UV671:'',TAVAN671:{},GL671:{ust:'varying vec3 vW671;\n',dusman:'D;',solgun:'S;'},KR628:{u:{},set:new WeakSet()}};
 vm.createContext(c);vm.runInContext("function ozet671(t){let n=OZ671.get(t);if(n==null)OZ671.set(t,n=OZ671.size);return n;}\n"+islev('src/js/x/671_gorsel.js','yama671')+'\n'+islev('src/js/x/628_sanat.js','kenar628'),c);return c;
}
const kopya=m=>{const c=new Mat();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;return c;};
const derle=m=>{const s={uniforms:{},vertexShader:'#include <uv_vertex>\n#include <project_vertex>',fragmentShader:'#include <color_fragment>\n#include <emissivemap_fragment>\n#include <output_fragment>'};m.onBeforeCompile(s,null);return s;};
const say=(t,x)=>t.split(x).length-1;
const tek=m=>{const s=derle(m);assert.equal(say(s.vertexShader,'varying vec3 vW671;'),1);assert.equal(say(s.fragmentShader,'varying vec3 vW671;'),1);assert.equal(say(s.fragmentShader,'uniform vec3 uRim628;'),1);assert(s.uniforms.uTon671&&s.uniforms.uRim628);};
for(const [ad,A,B] of [['671 sonra 628',(c,m)=>c.yama671(m,'dusman'),(c,m)=>c.kenar628(m)],['628 sonra 671',(c,m)=>c.kenar628(m),(c,m)=>c.yama671(m,'dusman')]])
 test(ad+': kopya her eki bir kez taşır',()=>{const c=ortam(),m=new Mat();A(c,m);B(c,m);tek(m);const k=kopya(m),n=c.G671.n.mat,kanca=k.onBeforeCompile;A(c,k);B(c,k);tek(k);
  assert.equal(k.onBeforeCompile,kanca,'kopya yeniden derlenmez');assert.equal(c.G671.n.mat,n);assert.equal(c.G671.seen.get(k),'dusman');});
test('yarım kopya eksik eki alır',()=>{const c=ortam(),m=new Mat();c.yama671(m,'dusman');const k=kopya(m);c.kenar628(m);c.kenar628(k);c.yama671(k,'dusman');tek(k);});
test('araya başka kanca girse de ek yinelenmez',()=>{const c=ortam(),m=new Mat();c.yama671(m,'dusman');c.kenar628(m);const f=m.onBeforeCompile,k=kopya(m);k.onBeforeCompile=function(s,r){f.call(this,s,r);};c.yama671(k,'dusman');c.kenar628(k);tek(k);});
