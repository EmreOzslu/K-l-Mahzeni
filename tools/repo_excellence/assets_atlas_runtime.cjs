// CPU-only actual r147 Texture/Source and authored atlas functions, no renderer.
const assert=require('node:assert/strict'),vm=require('node:vm'),cp=require('node:child_process');
const repo=process.argv[2],ref=process.argv[3];
const blob=p=>cp.execFileSync('git',['-C',repo,'show',ref+':'+p],{maxBuffer:8*1024*1024}).toString();
const source=blob('src/js/arayuz/99zzz_ic12.js');
const context=vm.createContext({console,location:{search:''},performance:{now:()=>0},setTimeout:()=>1,clearTimeout(){},Image:class {
 set src(u){this.url=u;this.naturalWidth=640;this.naturalHeight=640;this.onload?.()}
},addEventListener(){}});
const code=blob('vendor/three-r147/build/three.min.js')+'\n'+blob('src/js/cekirdek/01d_gorsel744.js')+'\n'
 +source.match(/^const IC12=[\s\S]*?\}\};/m)[0]+'\n'
 +source.match(/^const QT12=.*$/m)[0]+'\n'
 +source.match(/^function banTex12.*$/m)[0]+'\n'
 +source.match(/^const KP12=.*$/m)[0]+'\n'
 +source.match(/^function ic12Css.*$/m)[0]+'\n'
 +'globalThis.api={THREE,GORSEL744,IC12,QT12,qTex12,banTex12,ic12Css};';
vm.runInContext(code,context);
const {THREE:T,GORSEL744:G,IC12, qTex12,banTex12,ic12Css}=context.api;
assert.equal(T.REVISION,'147');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
let samples=0,tiles=0;
for(const [factory,n,cols,rows] of [[qTex12,25,5,5],[banTex12,20,5,4]]){
 const textures=Array.from({length:n},(_,i)=>factory(i));
 for(let i=0;i<n;i++){
   const t=textures[i];assert.equal(t.source,textures[0].source);assert.equal(t.image,textures[0].image);
   assert.equal(t.encoding,T.sRGBEncoding);assert.equal(t.wrapS,T.ClampToEdgeWrapping);assert.equal(t.wrapT,T.ClampToEdgeWrapping);
   assert.equal(t.magFilter,T.LinearFilter);assert.equal(t.minFilter,T.LinearMipmapLinearFilter);assert.equal(t.flipY,true);assert.equal(t.generateMipmaps,true);
   near(t.repeat.x,1/cols);near(t.repeat.y,1/rows);t.updateMatrix();
   for(const [u,v] of [[0,0],[1,0],[0,1],[1,1],[.5,.5],[.25,.75]]){
      const vec=new T.Vector2(u,v);t.transformUv(vec);
      near(vec.x,(i%cols+u)/cols);near(vec.y,(Math.floor(i/cols)+1-v)/rows);samples++;
   } tiles++;
 }
 assert.equal(new Set(textures.map(t=>t.uuid)).size,n);
 const other=textures[1];const old=other.offset.x;textures[0].offset.x=.1;near(other.offset.x,old);
}
assert.equal(qTex12(20),qTex12(20));assert.notEqual(banTex12(0),banTex12(0));assert.notEqual(qTex12(0).source,banTex12(0).source);
let cssCells=0;
for(const [k,[rows,cols]] of Object.entries(IC12.m))for(let i=0;i<rows*cols;i++){
 const a=ic12Css(k,i).match(/background-size:([\d.]+)% ([\d.]+)%;background-position:([\d.]+)% ([\d.]+)%/).slice(1).map(Number);
 const K=k==='sk1'?1.45:0;
 near((a[0]/100-1)*a[2]/100,(i%cols*24+K)/(24-2*K));
 near((a[1]/100-1)*a[3]/100,(Math.floor(i/cols)*24+K)/(24-2*K));cssCells++;
}
console.log(JSON.stringify({revision:T.REVISION,tiles,uvSamples:samples,cssCells,distinctTintAndUV:true,sharedImageAndSourcePerAtlas:true,actualRenderer:false}));
