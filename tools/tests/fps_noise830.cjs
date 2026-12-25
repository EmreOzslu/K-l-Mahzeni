/* Real r147 texture factory: deterministic bytes, settings, identity, UUID RNG. */
const fs=require('fs'),path=require('path'),assert=require('assert'),{performance}=require('perf_hooks'),crypto=require('crypto');
const root=path.resolve(__dirname,'../..'),THREE=require(root+'/vendor/three-r147/build/three.min.js');
const oldSrc=`let nz=null;
 function gurultu(){if(nz)return nz;const n=128,d=new Uint8Array(n*n*4);let s=9173;const r=()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296;};
  const kat=(f)=>{const g=new Float32Array(f*f);for(let i=0;i<f*f;i++)g[i]=r();return(x,y)=>{const u=x*f,v=y*f,i=Math.floor(u),j=Math.floor(v);let a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const G=(p,q)=>g[((q%f+f)%f)*f+((p%f+f)%f)];return(G(i,j)*(1-a)+G(i+1,j)*a)*(1-b)+(G(i,j+1)*(1-a)+G(i+1,j+1)*a)*b;};};
  const fb=(f0,o)=>{const L=[];for(let i=0;i<o;i++)L.push(kat(f0<<i));return(x,y)=>{let v=0,a=.5,t=0;for(const l of L){v+=l(x,y)*a;t+=a;a*=.5;}return v/t;};};
  const A=fb(4,4),B=fb(16,3),R=[kat(5),kat(10),kat(20)];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n,o=(y*n+x)*4;const c=(z,a,b)=>Math.max(0,Math.min(255,((z-a)/(b-a))*255));
   d[o]=c(A(u,v),.18,.82);d[o+1]=c(B(u,v),.2,.8);let rg=0,am=.6;for(const l of R){rg+=(1-Math.abs(l(u,v)*2-1))*am;am*=.45;}d[o+2]=c(rg,.35,1.02);d[o+3]=r()*255;}
  nz=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);nz.wrapS=nz.wrapT=THREE.RepeatWrapping;nz.magFilter=THREE.LinearFilter;nz.minFilter=THREE.LinearMipmapLinearFilter;nz.generateMipmaps=true;nz.needsUpdate=true;nz.userData={cache12:1};return nz;}`;
const src=fs.readFileSync(root+'/src/js/x/sabah830/830_ortak.js','utf8');
const newSrc=src.slice(src.indexOf(' let nz=null;'),src.indexOf(' /* bölge paleti'));
const factory=s=>new Function('THREE',s+';return gurultu;')(THREE);
const snap=t=>({width:t.image.width,height:t.image.height,format:t.format,type:t.type,wrapS:t.wrapS,wrapT:t.wrapT,mag:t.magFilter,min:t.minFilter,mips:t.generateMipmaps,version:t.version,cache:t.userData,bytes:Buffer.from(t.image.data)});
const originalRandom=Math.random;let calls=0;
const one=s=>{const f=factory(s);calls=0;Math.random=()=>{calls++;return .123456;};try{const t=f(),first=calls;assert.strictEqual(f(),t);assert.equal(calls,first);return {snap:snap(t),calls:first};}finally{Math.random=originalRandom}};
const a=one(oldSrc),b=one(newSrc);assert.deepStrictEqual(a,b);assert.equal(a.snap.bytes.length,65536);const sha=crypto.createHash('sha256').update(a.snap.bytes).digest('hex');
function bench(s){const f=Array.from({length:32},()=>factory(s));const t=performance.now();for(const x of f)x();return (performance.now()-t)/f.length;}
bench(oldSrc);bench(newSrc);const rows=[];for(let i=0;i<8;i++){let a,b;if(i%2){b=bench(newSrc);a=bench(oldSrc);}else{a=bench(oldSrc);b=bench(newSrc);}rows.push([a,b]);}
const med=a=>a.sort((x,y)=>x-y)[a.length>>1];
const medians=[med(rows.map(r=>r[0])),med(rows.map(r=>r[1]))];assert(medians[1]<medians[0],JSON.stringify(rows));
console.log(JSON.stringify({bytes:65536,sha,uuidRng:a.calls,rows,medians}));
