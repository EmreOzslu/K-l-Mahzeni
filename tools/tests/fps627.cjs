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
