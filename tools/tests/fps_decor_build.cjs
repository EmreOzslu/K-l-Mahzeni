/* Native Three r147, exact bytes versus the former flatten+transform path.
   Run: node tools/tests/fps_decor_build.cjs */
const fs=require('fs'),path=require('path'),assert=require('assert'),{performance}=require('perf_hooks');
const root=path.join(__dirname,'../..'),THREE=require(root+'/vendor/three-r147/build/three.min.js');
const src=fs.readFileSync(root+'/src/js/cekirdek/99zzzzzzz_fps17.js','utf8');
const flat=src.slice(src.indexOf('function flat17('),src.indexOf('/* indeksli kopya'));
const dec=src.slice(src.indexOf('const DEC17='),src.indexOf('function dec17('));
const {run,ref}=new Function('THREE',flat+dec+`
function ref(c){
 const inv=DEC17.M.copy(c.root.matrixWorld).invert(),M=new THREE.Matrix4();let n=0;
 const parts=c.L.map(s=>{const g=flat17(s.m.geometry);M.multiplyMatrices(inv,s.m.matrixWorld);g.applyMatrix4(M);n+=g.attributes.position.count;return g;});
 const vc=decKey17(c.L[0].m.material).indexOf('|vc|')>0,pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),col=vc?new Float32Array(n*3):null;let o=0;
 parts.forEach((g,j)=>{const A=g.attributes,k=A.position.count;pos.set(A.position.array,o*3);nor.set(A.normal.array,o*3);if(A.uv&&A.uv.itemSize===2)uv.set(A.uv.array,o*2);if(col){const C=c.L[j].m.material.color;for(let i=o;i<o+k;i++){col[i*3]=C.r;col[i*3+1]=C.g;col[i*3+2]=C.b;}}o+=k;g.dispose();});
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(col)G.setAttribute('color',new THREE.BufferAttribute(col,3));G.computeBoundingSphere();return G;
}
return {run:decBuild17,ref};`)(THREE);
const root3=new THREE.Group(),mat=new THREE.MeshLambertMaterial({color:0x9b7b5a});
const types=[new THREE.BoxGeometry(1,2,3),new THREE.SphereGeometry(1,30,16),new THREE.CylinderGeometry(.3,.4,1,24),new THREE.TorusGeometry(.6,.15,12,30),new THREE.PlaneGeometry(2,3,8,9).toNonIndexed()];
const entries=[];for(let j=0;j<150;j++){const m=new THREE.Mesh(types[j%types.length],mat);m.position.set(Math.sin(j)*5,j*.1,Math.cos(j)*5);m.rotation.set(j*.3,j*.4,j*.2);m.scale.set(j%2?-1.2:.7,1+j%4,.8);root3.add(m);entries.push({m});}
root3.position.set(3,1,4);root3.rotation.y=.31;root3.updateMatrixWorld(true);
const c={root:root3,L:entries,mesh:null};
const candidate=()=>{run(c);return c.mesh.geometry};
function parity(a,b){assert.deepStrictEqual(Object.keys(a.attributes),Object.keys(b.attributes));for(const k of Object.keys(a.attributes)){const x=a.attributes[k].array,y=b.attributes[k].array;assert(Buffer.from(x.buffer).equals(Buffer.from(y.buffer)),k);}assert.deepStrictEqual(a.boundingSphere,b.boundingSphere);}
let a=ref(c),b=candidate();parity(a,b);const bytes=Object.values(a.attributes).reduce((n,a)=>n+a.array.byteLength,0);a.dispose();
const times=[];for(let k=0;k<6;k++){const f=()=>{for(let n=0;n<4;n++)ref(c).dispose()},g=()=>{for(let n=0;n<4;n++)candidate()};const time=fn=>{let a=performance.now();fn();return performance.now()-a};let x,y;if(k%2){y=time(g);x=time(f)}else{x=time(f);y=time(g)}times.push([x,y]);}
// r147 normalized, interleaved, no UV fallback and a non-indexed raw part.
const norm=new THREE.BufferGeometry();norm.setAttribute('position',new THREE.BufferAttribute(new Int16Array([0,0,0,32767,0,0,0,32767,0]),3,true));norm.setAttribute('normal',new THREE.BufferAttribute(new Int16Array([0,0,32767,0,0,32767,0,0,32767]),3,true));norm.setIndex([0,1,2]);
const inter=new THREE.BufferGeometry(),buf=new THREE.InterleavedBuffer(new Float32Array([0,0,0, 0,0,1, 1,0,0, 0,0,1, 0,1,0, 0,0,1]),6);inter.setAttribute('position',new THREE.InterleavedBufferAttribute(buf,3,0));inter.setAttribute('normal',new THREE.InterleavedBufferAttribute(buf,3,3));
for(const geometry of [norm,inter,types[4]]){const m=new THREE.Mesh(geometry,mat);root3.add(m);m.position.set(-3,2,1);m.rotation.z=.66;root3.updateMatrixWorld(true);c.L.push({m});}
a=ref(c);b=candidate();parity(a,b);a.dispose();const rebuilt=c.mesh;c.L.splice(0,2);a=ref(c);b=candidate();parity(a,b);assert.strictEqual(c.mesh,rebuilt);a.dispose();
console.log(JSON.stringify({parts:153,bytes,parity:'exact incl. bounds, normalized/interleaved and rebuild',times}));
