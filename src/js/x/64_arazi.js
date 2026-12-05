/* ================= ARAZI64 · Yumuşak engebe: zindan zemini basamaklı teraslar yerine sürekli, yumuşak bir yükseklik alanı =================
 Eski hâl (99j_terrain10): katların %60–90'ı tamamen düz; kalanı 0,21'lik keskin basamaklarla çıkılan düz platformlar.
 Yeni hâl (yalnız yükseklik alanı ve karo biçimi değişir; tüm "zemine oturma" boru hattı (gY10) aynen kullanılır):
  1) Oda seviyeleri: odaların bir kısmı hafif yüksekte (0 / 0,26 / 0,48). Aradaki fark basamakla değil, koridor boyunca yayılan
     rampayla (difüzyon) aşılır. Büyük odaların bir kısmının ortası yumuşak bir tümsek (kürsü/höyük) olur.
  2) Doğal dalga: iki katmanlı düşük frekanslı gürültü (dalga boyu ~10 ve ~4,5 hücre). Yalnız açık alanın içinde etkilidir:
     duvar dibi, dar koridor ve kapı ağızları düz kalır (duvara 1 hücre: 0, 4 hücre ve ötesi: tam).
     Tema ölçüsü: açık hava ×1,5 · doğal mağara ×1,3 · uçurum ×1,1 · yapı (mezar, manastır, göbek, labirent) ×0,7.
  3) Düz kalan yerler: başlangıç, çıkış portalı, havuz/daire odalar, patron arenası.
  4) 3 tur yumuşatma + eğim sınırı (hücre başına en çok 0,1): keskin kat yok.
  5) Karolar kayma (shear) matrisiyle eğilir: üst yüzler köşe yüksekliklerine oturur, yüzey kesintisizdir. Eğime göre hafif ışık tonu (kuzeybatıya bakan yamaç ±%14 aydınlık/gölge;
     yapım anında bir kez). Basamak kenarlıkları ve
     kaya yığıntıları üretilmez. Duvarlar her zaman zeminden başlar (alttan boşluk kalmaz).
 Örnek sayısı artmaz (aynı karo/duvar örnekleri), kare başına iş eskisinden ucuz (gY10 tek çift-doğrusal okuma).
 Deterministik (hash2, Math.random yok): çevrimiçi herkes aynı araziyi görür. Kapatma: SET.arazi64=false. ================= */
const AR64={on:()=>!(typeof SET!=='undefined'&&SET.arazi64===false),slope:.1,amp:.3,st:null};
function th64(z){const a=ACTS[z.act];if(a&&a.outdoor)return 1.5;const L=z.layout||'';
 return L==='cave'?1.3:L==='chasm'?1.1:(L==='crypt'||L==='cloister'||L==='hub'||L==='maze')?.7:L==='rooms'?.9:1;}
const ss64=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
/* değer gürültüsü (kafes L hücre, yumuşak ara değer) */
function vn64(x,y,L,sd){const fx=x/L,fy=y/L,x0=Math.floor(fx),y0=Math.floor(fy);let tx=fx-x0,ty=fy-y0;tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);
 const h=(i,j)=>hash2(i,j,sd)*2-1;return lerp(lerp(h(x0,y0),h(x0+1,y0),tx),lerp(h(x0,y0+1),h(x0+1,y0+1),tx),ty);}
function smGen64(z){const W=z.W,H=z.H,g=z.grid,N=W*H,sd=((z.seed|0)^((z.floor|0)*7919)^0x5a64)|0;const F=k=>g[k]===0;
 /* duvar uzaklığı (4 komşu BFS, en çok 8) */
 const D=new Uint8Array(N).fill(8),q=[];for(let k=0;k<N;k++)if(!F(k)){D[k]=0;q.push(k);}
 for(let i=0;i<q.length;i++){const k=q[i],v=D[k];if(v>=7)continue;const x=k%W,y=(k/W)|0;
  if(x>0&&D[k-1]>v+1){D[k-1]=v+1;q.push(k-1);}if(x<W-1&&D[k+1]>v+1){D[k+1]=v+1;q.push(k+1);}if(y>0&&D[k-W]>v+1){D[k-W]=v+1;q.push(k-W);}if(y<H-1&&D[k+W]>v+1){D[k+W]=v+1;q.push(k+W);}}
 /* oda çapaları */
 const A=new Float32Array(N),Aw=new Float32Array(N),flat=new Float32Array(N);
 (z.rooms||[]).forEach((r,i)=>{if(!r||!r.w||!r.h)return;const hv=hash2(i,77,sd);const lv=i===0?0:hv<.45?0:hv<.8?.26:.48;
  const mound=r.w>=9&&r.h>=9&&!r.pool&&!r.circ&&hash2(i,91,sd)<.5,cx=r.x+r.w/2,cy=r.y+r.h/2,rr=Math.min(r.w,r.h)/2;
  for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){if(x<0||y<0||x>=W||y>=H)continue;const k=y*W+x;if(!F(k))continue;
   let v=lv;if(mound){const d=Math.hypot(x+.5-cx,y+.5-cy)/rr;v+=.3*ss64(1,.25,d);}A[k]=v;Aw[k]=1;if(r.pool||r.circ)flat[k]=1;}});
 /* difüzyon: odalar yumuşak çapa, koridorlar rampa */
 let h=new Float32Array(N),t=new Float32Array(N);for(let k=0;k<N;k++)h[k]=A[k];
 const avg=(src,k)=>{let s=0,n=0;const x=k%W;if(x>0&&F(k-1)){s+=src[k-1];n++;}if(x<W-1&&F(k+1)){s+=src[k+1];n++;}if(k>=W&&F(k-W)){s+=src[k-W];n++;}if(k<N-W&&F(k+W)){s+=src[k+W];n++;}return n?s/n:src[k];};
 for(let it=0;it<48;it++){for(let k=0;k<N;k++){if(!F(k)){t[k]=0;continue;}const a=avg(h,k);t[k]=Aw[k]?lerp(a,A[k],.3):a;}const s=h;h=t;t=s;}
 /* doğal dalga (açık alan içinde) */
 const amp=AR64.amp*th64(z);
 for(let k=0;k<N;k++){if(!F(k)||flat[k])continue;const x=k%W,y=(k/W)|0;const w=ss64(1,4,D[k]);if(w<=0)continue;
  const n=vn64(x,y,10,sd)+.4*vn64(x+37,y+11,4.5,sd^0x2f);h[k]+=amp*w*(n*.5+.35);}
 /* düz kalan yerler */
 const flatAt=(px,pz,R,to)=>{if(!(px>=0))return;const x0=Math.max(0,Math.floor(px-R-1)),x1=Math.min(W-1,Math.ceil(px+R+1)),y0=Math.max(0,Math.floor(pz-R-1)),y1=Math.min(H-1,Math.ceil(pz+R+1));
  const ck=Math.floor(pz)*W+Math.floor(px);const h0=to!==undefined?to:(h[ck]||0);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=y*W+x;if(!F(k))continue;const tt=ss64(R,R*.45,Math.hypot(x+.5-px,y+.5-pz));if(tt>0)h[k]=lerp(h[k],h0,tt);}};
 for(let k=0;k<N;k++)if(flat[k])h[k]=lerp(h[k],avg(h,k),.5);
 if(z.start)flatAt(z.start.x,z.start.z,4,0);
 if(z.exitIt)flatAt(z.exitIt.x,z.exitIt.z,3.2);
 if(z.arena)flatAt(z.arena.x,z.arena.z,(z.arena.r||8)+2.5);
 /* yumuşatma + eğim sınırı */
 for(let p=0;p<3;p++){for(let k=0;k<N;k++){if(!F(k)){t[k]=0;continue;}let s=h[k]*2,n=2;const x=k%W;
   for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;const xx=x+i,kk=k+j*W+i;if(xx<0||xx>=W||kk<0||kk>=N||!F(kk))continue;s+=h[kk];n++;}t[k]=s/n;}const s=h;h=t;t=s;}
 for(let it=0;it<8;it++)for(let k=0;k<N;k++){if(!F(k))continue;const x=k%W;let m=h[k];
  for(const d of [1,-1,W,-W]){const kk=k+d;if(kk<0||kk>=N||(d===1&&x===W-1)||(d===-1&&x===0)||!F(kk))continue;if(h[kk]-AR64.slope>m)m=h[kk]-AR64.slope;}h[k]=m;}
 for(let k=0;k<N;k++)h[k]=F(k)?Math.max(0,h[k]):0;
 /* köşe yükseklikleri (karo yüzeyi ve gY10 bunlardan) */
 const VW=W+1,V=new Float32Array(VW*(H+1));for(let y=0;y<=H;y++)for(let x=0;x<=W;x++){let s=0,n=0;
  for(let j=-1;j<=0;j++)for(let i=-1;i<=0;i++){const xx=x+i,yy=y+j;if(xx<0||yy<0||xx>=W||yy>=H)continue;const k=yy*W+xx;if(!F(k))continue;s+=h[k];n++;}V[y*VW+x]=n?s/n:0;}
 z.h10=h;z.v64=V;let mx=0,sum=0,c=0;for(let k=0;k<N;k++)if(F(k)){mx=Math.max(mx,h[k]);sum+=h[k];c++;}AR64.st={f:z.floor,max:+mx.toFixed(2),ort:+(sum/Math.max(1,c)).toFixed(2),tema:th64(z)};}
/* 99j_terrain10'un alanını yumuşak alanla değiştir (aynı uygunluk: zindan, patron/arena/pvp/dünya değil) */
{const _tg=terGen10;terGen10=function(z){_tg.apply(this,arguments);if(z)z.v64=null;try{if(z&&z.h10&&AR64.on())smGen64(z);}catch(e){console.warn('arazi64',e);if(z)z.v64=null;}};}
/* zemin yüksekliği: köşe ızgarasında çift doğrusal (karonun eğik yüzeyiyle aynı) */
{const _gy=gY10;gY10=function(x,z,zone){const Zn=zone||Z;if(!Zn||!Zn.v64)return _gy.apply(this,arguments);const W=Zn.W,H=Zn.H,V=Zn.v64,VW=W+1;
 const cx=Math.max(0,Math.min(W-1,Math.floor(x))),cy=Math.max(0,Math.min(H-1,Math.floor(z)));const tx=Math.max(0,Math.min(1,x-cx)),ty=Math.max(0,Math.min(1,z-cy));const i=cy*VW+cx;
 return lerp(lerp(V[i],V[i+1],tx),lerp(V[i+VW],V[i+VW+1],tx),ty);};}
/* karo eğimi + duvarlar zeminden başlar; basamak kenarlığı/kaya yığıntısı yok */
{const _te=terEdges10;terEdges10=function(z,M){if(!z||!z.v64)return _te.apply(this,arguments);
 const W=z.W,H=z.H,V=z.v64,VW=W+1,m=new THREE.Matrix4(),sh=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3(),c=new THREE.Color();
 for(const o of z.group.children){if(!o.isInstancedMesh||!o.count)continue;const pr=o.geometry&&o.geometry.parameters;const isFloor=pr&&pr.height===.6&&pr.width===1;const isWall=o.material===M.wall;
  if(!isFloor&&!isWall)continue;
  for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);m.decompose(p,q,s);const x=Math.floor(p.x),y=Math.floor(p.z);if(x<0||y<0||x>=W||y>=H)continue;
   if(isFloor){const i=y*VW+x,a0=V[i],a1=V[i+1],b0=V[i+VW],b1=V[i+VW+1],hc=(a0+a1+b0+b1)/4,ax=((a1+b1)-(a0+b0))/2,bz=((b0+b1)-(a0+a1))/2;
    p.set(x+.5,(hc-.6)/2,y+.5);s.y=(.6+hc)/.6;m.compose(p,q,s);
    sh.set(1,0,0,0, ax,1,bz,-ax*(x+.5)-bz*(y+.5), 0,0,1,0, 0,0,0,1);m.premultiply(sh);
    if(o.instanceColor&&(ax||bz)){o.getColorAt(k,c);c.multiplyScalar(Math.max(.86,Math.min(1.14,1-(ax+bz)*.8)));o.setColorAt(k,c);}}
   else{const top=p.y+s.y/2;if(top<=.2)continue;const bot=-.05;s.y=top-bot;p.y=(top+bot)/2;m.compose(p,q,s);}
   o.setMatrixAt(k,m);}
  o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true;if(o.computeBoundingSphere)o.computeBoundingSphere();}};}
