/* ================= GENIS46 · Geniş mahzenler: dar koridor ve labirent hissi azaltılır =================
 Ölçüm (genişlik = 5×5 çevresi tamamen açık zemin hücresi oranı): 1. bölüm katları %14–41, 3. bölüm (Solgun Orman) %5–13.
 Sebep: 67_balance'ın ×1,3 büyütmesi açık hava bölümlerini ve uçurum düzenini atlıyor (maskeler ölçeklenemiyor);
 3. bölümde crypt 64, ring 62, maze 61 karelik küçük ızgarada kalıyor. Kemik Labirenti zaten 2 kare koridorlu gerçek labirent.
 1) Kemik Labirenti: aynı ızgara mantığı, 6 kare genişliğinde salonlar + 1 kare kemik duvar; duvar parçalarının %45'i yıkılır
    (döngüler, çıkmaz yok gibi). Yapı ve tema durur, dar koridor gider.
 2) Genişletme geçişi: üretimden sonra geniş oran %16'nın altındaysa dar zemine bitişik duvarlar açılır (en çok 2 tur, %20'ye kadar).
    Dış sınır, ev duvarları (hs9) ve sütunlar (pil) korunur; açılan hücrenin ağaç maskesi (tr9) silinir.
 Deterministik (seeded içinde, rastgele yok): çevrimiçi misafir aynı haritayı üretir. Duvar azalır → çizilecek duvar azalır (FPS'e dost). ================= */
const GEN46={on:!(typeof SET!=='undefined'&&SET.genis46===false),min:.16,tgt:.2,st:null};
function wide46(z){const W=z.W,H=z.H,g=z.grid;let open=0,wide=0;
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){if(g[y*W+x]!==0)continue;open++;let ok=1;for(let a=-2;a<=2&&ok;a++)for(let b=-2;b<=2;b++)if(g[(y+a)*W+x+b]!==0){ok=0;break;}if(ok)wide++;}
 return open?wide/open:1;}
function widen46(z){const W=z.W,H=z.H,g=z.grid,pil=z.pil||null,hs=z.hs9||null,tr=z.tr9||null,op=[];
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if((g[i]!==1&&g[i]!==2)||(pil&&pil.has(i))||(hs&&hs.has(i)))continue;
  /* dar zemine bitişik mi: 4 komşudan biri açık ve o açık hücrenin 3×3'ü tam açık değil */
  let nar=false;for(const d of [1,-1,W,-W]){const n=i+d;if(g[n]!==0)continue;const nx=n%W,ny=(n/W)|0;let full=1;for(let a=-1;a<=1&&full;a++)for(let b=-1;b<=1;b++)if(g[(ny+a)*W+nx+b]!==0){full=0;break;}if(!full){nar=true;break;}}
  if(nar)op.push(i);}
 for(const i of op){g[i]=0;if(tr)tr[i]=0;}return op.length;}
/* 1) Kemik Labirenti → geniş kemik salonları */
function mazeW46(z){const L=LG(z,64),{W}=L,C=7,K=6,N=Math.floor((W-2)/C);const vis=new Uint8Array(N*N);
 const cell=(i,j)=>{for(let a=0;a<K;a++)for(let b=0;b<K;b++)L.set(1+i*C+a,1+j*C+b,0);};
 const link=(i,j,a,b)=>{for(let s=0;s<C;s++)for(let t=0;t<K;t++){if(a!==i)L.set(1+Math.min(i,a)*C+s,1+j*C+t,0);else L.set(1+i*C+t,1+Math.min(j,b)*C+s,0);}};
 const st=[[0,0]];vis[0]=1;cell(0,0);while(st.length){const[i,j]=st[st.length-1];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[i+a,j+b]).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&!vis[b*N+a]);
  if(!nb.length){st.pop();continue;}const[a,b]=pick(nb);vis[b*N+a]=1;cell(a,b);link(i,j,a,b);st.push([a,b]);}
 /* örgü: kalan duvar parçalarının ~%45'i yıkılır */
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){if(i+1<N&&chance(.45))link(i,j,i+1,j);if(j+1<N&&chance(.45))link(i,j,i,j+1);}
 /* kemik sütunları: geniş salonların ortasında tek tük (gölge/siper) */
 const rooms=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const rm=(i+j)%3===0||i===0&&j===0||i===N-1&&j===N-1;
  if(rm)rooms.push(L.mk(1+i*C,1+j*C,K,K));else if(chance(.3))L.pil(1+i*C+3,1+j*C+3);}
 rooms.sort((a,b)=>a.cx+a.cy-b.cx-b.cy);layoutFinish(z,L,rooms,0,rooms[rooms.length-1]);}
if(GEN46.on&&typeof LGEN!=='undefined'&&LGEN.maze){LGEN.maze=mazeW46;}
/* 2) genişletme geçişi (tüm üreticilerden sonra) */
{const _gd=genDungeon;genDungeon=function(z){const r=_gd.apply(this,arguments);
 try{if(GEN46.on&&z&&z.grid&&(z.kind==='dungeon'||z.kind==='map')&&!z.world&&!z.pvp&&!z.boss){let w=wide46(z);const w0=w;let n=0;
   for(let t=0;t<2&&w<GEN46.min;t++){if(!widen46(z))break;n++;w=wide46(z);if(w>=GEN46.tgt)break;}
   if(n)GEN46.st={f:z.floor,w0:Math.round(w0*100),w:Math.round(w*100),n};}}catch(e){console.warn('genis46',e);}
 return r;};}
