/* 627 · sabit nesnede matris atlama: sonuç three'nin kendi yoluyla aynı mı */
const fs=require('fs'),path=require('path'),assert=require('assert');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const SET={};
new Function('THREE','SET',fs.readFileSync(path.join(__dirname,'../../src/js/x/627_fps_kokten.js'),'utf8'))(THREE,SET);
const near=(a,b)=>a.elements.every((v,i)=>Math.abs(v-b.elements[i])<1e-9);
const ref=o=>{const m=new THREE.Matrix4().compose(o.position,o.quaternion,o.scale);return o.parent?new THREE.Matrix4().multiplyMatrices(ref(o.parent),m):m;};
const s=new THREE.Scene(),a=new THREE.Group(),b=new THREE.Group(),c=new THREE.Mesh();
s.add(a);a.add(b);b.add(c);a.position.set(1,2,3);b.rotation.y=.7;c.scale.set(2,1,1);
s.updateMatrixWorld();assert(near(c.matrixWorld,ref(c)),'ilk kare');
s.updateMatrixWorld();assert.strictEqual(c.matrixWorldNeedsUpdate,false,'değişmeyen nesne yeniden kurulmaz');
a.position.x=5;s.updateMatrixWorld();assert(near(c.matrixWorld,ref(c)),'ebeveyn değişince çocuk güncellenir');
c.rotation.z=1.1;s.updateMatrixWorld();assert(near(c.matrixWorld,ref(c)),'kendi dönüşü');
const d=new THREE.Group();d.position.set(-4,0,0);s.add(d);s.updateMatrixWorld();d.add(c);s.updateMatrixWorld();assert(near(c.matrixWorld,ref(c)),'başka ebeveyne taşınınca');
SET.fk627=false;c.matrix.identity();s.updateMatrixWorld();assert(near(c.matrixWorld,ref(c)),'kapalıyken three yolu');
console.log('fps627 tamam');
/* çözünürlük varsayılanı */
{const src=fs.readFileSync(path.join(__dirname,'../../src/js/x/627_fps_kokten.js'),'utf8');
 const run=(set,android)=>new Function('THREE','SET','andr',`let mode132=function(){let m=SET.netlik;if(m==='ultra'||m==='dengeli'||m==='pil'||m==='oto'&&andr)return m;return SET.net31===false?'pil':andr?'oto':'ultra';};
  const autoAndroid132=()=>andr,netInit31=()=>{},fgApply=()=>{};${src};return mode132();`)(THREE,set,android);
 assert.strictEqual(run({},false),'dengeli','bilgisayar/iPhone varsayılanı Dengeli');
 assert.strictEqual(run({netlik:'ultra'},false),'ultra','elle seçilen Ultra korunur');
 assert.strictEqual(run({netlik:'pil'},false),'pil','Pil korunur');
 assert.strictEqual(run({},true),'oto','Android Otomatik kalır');
 assert.strictEqual(run({net31:false},false),'pil','eski Pil ayarı');
 console.log('fps627 çözünürlük tamam');}

/* Packed cache must preserve Float64 conversion, invalidation and forced updates.
   Two independent real three instances; baseline uses the former cache layout. */
{
 const vm=require('vm'),three=fs.readFileSync(path.join(__dirname,'../../vendor/three-r147/build/three.min.js'),'utf8');
 const src=fs.readFileSync(path.join(__dirname,'../../src/js/x/627_fps_kokten.js'),'utf8');
 function realm(legacy){
  const ctx=vm.createContext({console,SET:{}});
  vm.runInContext(three,ctx);
  vm.runInContext(legacy?src.replace('[0,0,0,0,0,0,0,0,0,0]','new Float64Array(10)'):src,ctx);
  return ctx;
 }
 const a=realm(true),b=realm(false);
 function both(code){return [vm.runInContext(code,a),vm.runInContext(code,b)];}
 both(`var root=new THREE.Scene(), g1=new THREE.Group(),g2=new THREE.Group(), nodes=[];
 root.add(g1,g2);for(let i=0;i<128;i++){let o=new THREE.Object3D();nodes.push(o);g1.add(o);o.position.set(i/13,3,-i/9);}
 var rseed=627;function rng(){rseed=(Math.imul(rseed,1664525)+1013904223)>>>0;return rseed/4294967296;}
 function snap(){return JSON.stringify({n:DEG627.n,m:nodes.map(o=>[o.matrix.elements,o.matrixWorld.elements,o.matrixWorldNeedsUpdate,Array.from(o._t627)]),p:nodes.map(o=>o.parent===g1)});}
 root.updateMatrixWorld(true);`);
 for(let i=0;i<400;i++){
   const code=`var t=${i},o=nodes[t%128];if(t%3===0)o.position.x=rng();if(t%5===0)o.rotation.set(rng(),rng(),rng());
    if(t%7===0)o.scale.set(rng(),rng(),rng());if(t%11===0)(o.parent===g1?g2:g1).add(o);
    if(t%13===0)g1.position.z=rng();SET.fk627=t%17!==0;root.updateMatrixWorld(t%23===0);snap();`;
   const [x,y]=both(code);assert.strictEqual(x,y,'step '+i);
 }
 // Direct values exercising typed numeric conversion and strict cache comparisons.
 for(const value of ['undefined','null','"2"','NaN','Infinity','-0','3.5']){
   const [x,y]=both(`nodes[0].position.x=${value};SET.fk627=true;root.updateMatrixWorld();root.updateMatrixWorld();snap();`);
   assert.strictEqual(x,y,'conversion '+value);
 }
 assert.strictEqual(vm.runInContext('Array.isArray(nodes[2]._t627)',b),true);
 console.log('fps627 packed cache: 400 scene steps, 128 objects, 7 edge conversions exact');
}
