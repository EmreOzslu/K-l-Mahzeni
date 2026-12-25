/* 830 · Sabah paketi ortak çekirdeği (23 Ara 2026): Mahzen artık bir uçurumun üstünde asılı.
   830 ortak · 831 gölge ve göz · 832 uçurum · 833 canlı ateş · 834 mimari · 835 ezilen kül · 836 uçuruma atma · 837 kuyu · 838 çöken arena · 839 dipteki · 840 küle dönüş
   Kapatma: ?s830=0 hepsi, ?d831=0 tek modül, SET.sabah830=false (Ayarlar). Düşük kalitede ağır katmanlar kurulmaz. Not: docs/plan/not/SABAH-830.md */
const SB830=(()=>{
 const q=new URLSearchParams(location.search),acik=n=>q.get('s830')!=='0'&&q.get('d'+n)!=='0';
 const on=()=>SET.sabah830!==false;
 /* döşenebilir gürültü: r yumuşak bulut · g ince bulut · b sırt (çatlak) · a tek başına benek. Bir kez üretilir. */
 let nz=null;
 function gurultu(){if(nz)return nz;const n=128,d=new Uint8Array(n*n*4);let s=9173;const r=()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296;};
  /* Native 128² grid: precompute the periodic lattice indices and smoothstep
     weights once per frequency, not four modular lookups per sample/pixel.
     Keep interpolation arithmetic and local RNG iteration exactly as before. */
  const eksen=new Map();
  function axis(f){let X=eksen.get(f);if(X)return X;const a=new Float64Array(n),lo=new Int32Array(n),hi=new Int32Array(n),row=new Int32Array(n),next=new Int32Array(n);
   for(let x=0;x<n;x++){const u=x/n*f,i=Math.floor(u),v=u-i;a[x]=v*v*(3-2*v);lo[x]=((i%f+f)%f);hi[x]=(((i+1)%f+f)%f);row[x]=lo[x]*f;next[x]=hi[x]*f;}
   X={a,lo,hi,row,next};eksen.set(f,X);return X;}
  const kat=f=>{const g=new Float32Array(f*f);for(let i=0;i<g.length;i++)g[i]=r();const X=axis(f);
   return(x,y)=>{const a=X.a[x],b=X.a[y],i=X.lo[x],j=X.hi[x],row=X.row[y],next=X.next[y];return(g[row+i]*(1-a)+g[row+j]*a)*(1-b)+(g[next+i]*(1-a)+g[next+j]*a)*b;};};
  const fb=(f0,o)=>{const L=[];let t=0,a=.5;for(let i=0;i<o;i++){L.push(kat(f0<<i));t+=a;a*=.5;}return(x,y)=>{let v=0,a=.5;for(const l of L){v+=l(x,y)*a;a*=.5;}return v/t;};};
  const A=fb(4,4),B=fb(16,3),R=[kat(5),kat(10),kat(20)];
  const c=(z,a,b)=>Math.max(0,Math.min(255,((z-a)/(b-a))*255));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const o=(y*n+x)*4;
   d[o]=c(A(x,y),.18,.82);d[o+1]=c(B(x,y),.2,.8);let rg=0,am=.6;for(const l of R){rg+=(1-Math.abs(l(x,y)*2-1))*am;am*=.45;}d[o+2]=c(rg,.35,1.02);d[o+3]=r()*255;}
  nz=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);nz.wrapS=nz.wrapT=THREE.RepeatWrapping;nz.magFilter=THREE.LinearFilter;nz.minFilter=THREE.LinearMipmapLinearFilter;nz.generateMipmaps=true;nz.needsUpdate=true;nz.userData={cache12:1};return nz;}
 /* bölge paleti: uçurumun dibi, sisi, kıvılcımı */
 const PAL=[{dip:0xff5a14,koyu:0x1a0a06,sis:0x2a1a14,kiv:0xff8a3a},{dip:0x18b8a4,koyu:0x04110f,sis:0x0c2624,kiv:0x7cf2e6},{dip:0x86c050,koyu:0x0a1008,sis:0x1a2414,kiv:0xc8ff7a},{dip:0xff3c08,koyu:0x1c0603,sis:0x341008,kiv:0xffa040},{dip:0xa050ff,koyu:0x0c0614,sis:0x1e122c,kiv:0xd8a0ff},{dip:0x2a94e0,koyu:0x04101c,sis:0x0e2030,kiv:0xbfeaff}],DK={mahzen:0,bahce:2,buz:5,kor:3,bosluk:4};/* 767 diyarları: her beş katta uçurumun rengi değişir */
 const pal=z=>pal1086(z,pal0(z)),pal0=z=>{const k=z&&z.ds767&&z.ds767.D&&DK[z.ds767.D.k];return PAL[k!=null?k:z&&z.act||0]||PAL[0];};
 const zindan=z=>!!z&&z.kind==='dungeon'&&!z.world&&!z.pvp&&!!z.grid&&!(ACTS[z.act]&&ACTS[z.act].outdoor);
 /* paylaşılan zaman: Float32Array her programda aynı bellek */
 const zaman={value:0};
 const sakin=()=>!!(SET.nf12||SET.motion180===false||(typeof KOR182!=='undefined'&&KOR182.reduce&&KOR182.reduce.matches));
 XTICK.push(dt=>{zaman.value=(zaman.value+dt)%3600;});
 /* tek malzemeli kutu yığını: çok parçalı taş işi tek geometri, tek çizim */
 class Yigin{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];}
  ekle(geo,m,col){const g=geo.index?geo.toNonIndexed():geo,P=g.attributes.position,N=g.attributes.normal,v=new THREE.Vector3(),nm=new THREE.Matrix3().getNormalMatrix(m),C=col.isColor?col:new THREE.Color(col);
   for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);this.c.push(C.r,C.g,C.b);const a=Math.abs(v.y)>.6;this.u.push(0,0);}
   if(g!==geo)g.dispose();return this;}
  geo(){const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));G.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));G.computeBoundingSphere();return G;}}
 const _e=new THREE.Euler(),_q=new THREE.Quaternion(),_p=new THREE.Vector3(),_s=new THREE.Vector3();
 const mat=(x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(_p.set(x,y,z).clone(),_q.setFromEuler(_e.set(rx,ry,rz)).clone(),_s.set(sx,sy,sz).clone());
 const rasgele=t=>{let s=(t|0)||1;return()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296;};};
 {const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="grup138"><div class="li"><span>${T16('Derin mahzen (gölge, uçurum, canlı ateş)','Deep crypt (shadows, abyss, living fire)')}</span><button type="button" class="btn sm" data-sb830="1" aria-pressed="${on()}">${on()?T16('Açık','On'):T16('Kapalı','Off')}</button></div></div>`;};}
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-sb830]');if(!b)return;SET.sabah830=!on();saveSet();b.textContent=on()?T16('Açık','On'):T16('Kapalı','Off');b.setAttribute('aria-pressed',String(on()));msg(T16('Yeni katta geçerli olur.','Takes effect on the next floor.'));});
 /* 671 taraması her saydamsız malzemede color bekler */
 const boya=m=>{m.color=new THREE.Color(0);return m;};
 return{boya,acik,on,gurultu,pal,zindan,zaman,sakin,Yigin,mat,rasgele};
})();
