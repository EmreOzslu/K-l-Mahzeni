/* ================= 1.0.6+ · Çarpışma: katı dekor daireleri (kapı/koridor ağzında asla), oyuncu–düşman yumuşak ayırma, duvar arkasına vuruş yok ================= */
/* dekor çarpışma daireleri bölgeye kaydedilir ve 1×1 hücre ızgarasında tutulur; moveEnt sonrası daireden dışarı itilir */
const PSOLID10={coffin:.45,statue:.42,anvil:.4,crystal:.35};
function colZ10(z){if(!z.col10){z.col10=[];z.colG10=new Map();}return z;}
function isWall10(z,x,y){return cellAt(z,x,y)===1;}
function doorish10(z,x,y){if(cellAt(z,x,y)!==0)return false;return(isWall10(z,x-1,y)&&isWall10(z,x+1,y))||(isWall10(z,x,y-1)&&isWall10(z,x,y+1));}
function wallDist10(z,x,y,dx,dy){for(let i=1;i<=4;i++){if(cellAt(z,Math.floor(x+dx*i*.5),Math.floor(y+dy*i*.5))!==0)return i*.5;}return 2.5;}
/* geçidi daraltacak konumlara çarpışma koyma: kapı/koridor hücresi yakınında ya da iki yanı dar ise atla */
function colOk10(z,x,y,r){const cx=Math.floor(x),cy=Math.floor(y);if(cellAt(z,cx,cy)!==0)return false;
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(doorish10(z,cx+i,cy+j))return false;
 if(wallDist10(z,x,y,1,0)+wallDist10(z,x,y,-1,0)<2*r+1.6)return false;if(wallDist10(z,x,y,0,1)+wallDist10(z,x,y,0,-1)<2*r+1.6)return false;
 if(z.start&&Math.hypot(z.start.x-x,z.start.z-y)<1.6)return false;return true;}
function addCol10(z,x,y,r){if(!z||z.kind==='town'||!z.grid)return;if(!colOk10(z,x,y,r))return;colZ10(z);const c={x,z:y,r};z.col10.push(c);
 const x0=Math.floor(x-r),x1=Math.floor(x+r),y0=Math.floor(y-r),y1=Math.floor(y+r);for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const k=gy*4096+gx;let L=z.colG10.get(k);if(!L)z.colG10.set(k,L=[]);L.push(c);}}
{const _pm=propMesh;propMesh=function(kind,z,x,y,nx,nz){const g=_pm.apply(this,arguments);try{const r=PSOLID10[kind];if(r&&g)addCol10(z,g.position.x,g.position.z,r);}catch(e){}return g;};}
{const _bz=brazier;brazier=function(z,x,y,col){const g=_bz.apply(this,arguments);try{addCol10(z,x,y,.3);}catch(e){}return g;};}
if(typeof p2Put==='function'){const _pp=p2Put;p2Put=function(z,item,x,y,face){const g=_pp.apply(this,arguments);try{const h=item[1],mode=item[2];
  if(mode==='wall'&&h>=.5)addCol10(z,x,y,.34);else if(mode==='floor'&&h>=.6)addCol10(z,x,y,Math.min(.55,.22+h*.15));}catch(e){}return g;};}
/* çözücü: dekor dairelerinden ve sağlam kırılabilirlerden dışarı it (duvara itmez) */
function colPush10(o,r){const z=Z;if(!z||z.kind==='town')return;const ox=o.x,oz=o.z;
 if(z.colG10){const gx=Math.floor(ox),gy=Math.floor(oz);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const L=z.colG10.get((gy+j)*4096+gx+i);if(!L)continue;for(const c of L)if(!c.off)pushOut10(o,r,c.x,c.z,c.r,c);}}
 if(z.brk)for(const b of z.brk){if(b.dead||Math.abs(b.x-o.x)>1.2||Math.abs(b.z-o.z)>1.2)continue;pushOut10(o,r,b.x,b.z,(b.r||.35)*.85,b);}}
function pushOut10(o,r,cx,cz,cr,c){const dx=o.x-cx,dz=o.z-cz,mn=cr+r*.85;/* Daireye eksende bile erişemeyen aday için kök yok; sınır ve NaN eski yoldan geçer. */
 if((Math.abs(dx)>mn&&!Number.isNaN(dz))||(Math.abs(dz)>mn&&!Number.isNaN(dx)))return;const d=Math.hypot(dx,dz);if(d>=mn)return;
 /* içinde doğduysa/sıkıştıysa hapsetme: tamamen içerideyse bu daireyi bu nesne için yok say */
 if(d<cr*.45){return;}const nx=dx/d,nz=dz/d,px=cx+nx*mn,pz=cz+nz*mn;if(!blocked(px,pz,r)){o.x=px;o.z=pz;}else if(!blocked(px,o.z,r))o.x=px;else if(!blocked(o.x,pz,r))o.z=pz;}
{const _me=moveEnt;moveEnt=function(o,dx,dz,r){const hit=_me.apply(this,arguments);try{if(o&&!o.fly&&!o.dead&&(dx||dz))colPush10(o,r||.3);}catch(e){}return hit;};}
/* oyuncu–düşman yumuşak ayırma: takla ve sıçramada kapalı (içinden takla atılabilir); konuk istemcide düşman itilmez */
XTICK.push(dt=>{if(!P||P.dead||P.roll>0||P.leap||P.dashS||!Z||Z.kind==='town'||!Z.enemies)return;const pr=.32;
 for(const e of Z.enemies){if(e.dead||e.fly||e.ghost||e.pvp!=null)continue;const dx=P.x-e.x,dz=P.z-e.z;if(Math.abs(dx)>2||Math.abs(dz)>2)continue;const d=Math.hypot(dx,dz),mn=(e.r||.35)+pr;if(d>=mn||d<.001)continue;
  const ov=mn-d,nx=dx/d,nz=dz/d;const heavy=e.boss||e.lord||(e.r||0)>.6;const pe=(NET.on&&!NET.host)||heavy?0:.35;
  moveEnt(P,nx*ov*(1-pe)*Math.min(1,dt*14),nz*ov*(1-pe)*Math.min(1,dt*14),pr);if(pe)moveEnt(e,-nx*ov*pe*Math.min(1,dt*14),-nz*ov*pe*Math.min(1,dt*14),e.r||.35);}});
/* duvar arkasına vuruş yok: yalnız kaynağı oyuncunun kendisi olan vuruşlar (yakın dövüş yayları, çevresel darbeler: fx===P.x).
   Mermi ve patlamalar zaten duvarda durur; patlama merkezi duvar hücresinde olabildiği için onlara dokunulmaz. */
{const _dh=dealHit;dealHit=function(e,s,mult,o){try{if(o&&e&&!e.dead&&P&&o.fx===P.x&&o.fz===P.z&&Z&&Z.grid&&Z.kind!=='town'){const d=dist(P.x,P.z,e.x,e.z);
   if(d>.7&&d>(e.r||.4)+.35&&!losClear(P.x,P.z,e.x,e.z))return 0;}}catch(x){}return _dh.apply(this,arguments);};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){try{if(src&&src.x!=null&&!src.net&&P&&Z&&Z.grid&&Z.kind!=='town'&&Z.enemies&&Z.enemies.indexOf(src)>=0&&kind==='attack'&&dist(src.x,src.z,P.x,P.z)<4&&!losClear(src.x,src.z,P.x,P.z))return;}catch(x){}return _eh.apply(this,arguments);};}
/* güvence: kat kurulunca ulaşılabilirlik taraması; bir dekor dairesi herhangi bir alanı (köşe cebi dâhil) kesiyorsa o dairenin çarpışması kaldırılır */
function colFix10(z){if(!z||!z.col10||!z.col10.length||!z.start||!z.grid)return;const W=z.W,H=z.H,r=.3;
 const hitC=(x,y)=>{const cx=x+.5,cy=y+.5,L=z.colG10.get(y*4096+x);if(L)for(const c of L)if(!c.off&&Math.hypot(c.x-cx,c.z-cy)<c.r+r*.85-.05)return true;return false;};
 const N=W*H,free=new Uint8Array(N),decor=new Uint8Array(N),q=[];
 /* .5±.3 lands in the same grid cell with solid(). Sample once per cell,
    reuse across passes. Decor can change between searches, never inside one. */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)free[y*W+x]=cellAt(z,x,y)===0;
 const freePass=(i,x,y,col)=>{
  if(!free[i])return false;
  if(!col)return true;
  let d=decor[i];if(!d)decor[i]=d=hitC(x,y)?2:1;
  return d===1;
 };
 /* Statically free and decor-filtered searches keep their original order. */
 const label=col=>{if(col)decor.fill(0);const lab=new Int32Array(N).fill(-1),size=[];let id=0;
  for(let s=0;s<N;s++){if(lab[s]>=0)continue;const sx=s%W,sy=(s/W)|0;if(!freePass(s,sx,sy,col))continue;lab[s]=id;q.push(s);let n=0;
   while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;n++;for(let k=0;k<4;k++){const nx=x+(k===0?1:k===1?-1:0),ny=y+(k===2?1:k===3?-1:0);if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(lab[j]>=0||!freePass(j,nx,ny,col))continue;lab[j]=id;q.push(j);}}size.push(n);id++;}return{lab,size};};
 const prevZ=Z;Z=z;try{const A=label(false),best=new Int32Array(A.size.length);for(let it=0;it<6;it++){const B=label(true);
  /* Dense component IDs let us avoid a Map allocation on repeat searches. */
  best.fill(-1);for(let i=0;i<N;i++){const b=B.lab[i];if(b<0)continue;const a=A.lab[i],cur=best[a];if(cur<0||B.size[b]>B.size[cur])best[a]=b;}
  let n=0;for(let i=0;i<N;i++){const b=B.lab[i];if(b<0||b===best[A.lab[i]])continue;const x=i%W,y=(i/W)|0;
   for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){const L=z.colG10.get((y+j)*4096+x+k);if(L)for(const c of L)if(!c.off){c.off=1;n++;}}}
  if(!n)break;}}finally{Z=prevZ;}}
{const _ef=enterFloor;enterFloor=function(){const b=Z;const r=_ef.apply(this,arguments);try{if(Z!==b)colFix10(Z);}catch(e){console.warn('col10',e);}return r;};}
if(typeof enterWorld==='function'){const _ew=enterWorld;enterWorld=function(){const r=_ew.apply(this,arguments);try{colFix10(Z);}catch(e){}return r;};}
