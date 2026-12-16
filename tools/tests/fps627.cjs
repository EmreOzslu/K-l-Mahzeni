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
