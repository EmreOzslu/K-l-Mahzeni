/* 274 · İlk mahzende külün rüzgârı, var olan isteğe bağlı bir çatlak duvarı işaretler. */
const ASH274=(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),dust=[.42,.36,.31];
 let zone=null,next=0,clue=null;
 // Pick a real detour: four-neighbour walking distance to the two ends of the
 // original route. Nothing painted on the collision grid, including door cells.
 function walk(z,x,y){
  const w=z.W,h=z.H,s=(Math.floor(y)*w+Math.floor(x)),g=z.grid,d=new Int32Array(w*h),q=new Int32Array(w*h);
  d.fill(-1);if(g[s]!==0)return d;
  d[s]=0;q[0]=s;let read=0,end=1;
  function add(k,n){if(d[k]===-1&&g[k]===0){d[k]=n;q[end++]=k;}}
  while(read<end){
   const k=q[read++],u=k%w,n=d[k]+1;
   if(u>0)add(k-1,n);if(u+1<w)add(k+1,n);
   if(k>=w)add(k-w,n);if(k+w<g.length)add(k+w,n);
  }
  return d;
 }
 function pick(z){
  const end=z.exitIt||z.exitRoom&&{x:z.exitRoom.cx+.5,z:z.exitRoom.cy+.5};
  if(!end||!z.grid||!z.start)return null;
  const a=walk(z,z.start.x,z.start.z),b=walk(z,end.x,end.z),main=a[Math.floor(end.z)*z.W+Math.floor(end.x)];
  if(!(main>=0))return null;
  let wall=null,score=5;
  for(const it of z.inter){
   if(it.kind!=='w3secret'||it.used||it.hidden||!it.g?.userData.w3m?.material)continue;
   const id=Math.floor(it.z)*z.W+Math.floor(it.x),detour=a[id]+b[id]-main;
   if(a[id]<8||b[id]<5||detour<score)continue;
   if(detour===score&&wall&&a[id]>=wall.from)continue;
   wall={it,from:a[id],detour,nx:Math.sin(it.g.rotation.y),nz:Math.cos(it.g.rotation.y),told:false,step:0};score=detour;
  }
  if(!wall)return null;
  const m=wall.it.g.userData.w3m.material;
  m.color.setHex(0xb09c7f);if(m.emissive)m.emissive.setHex(0x786348);
  return wall;
 }
 function gust(){
  if(AU.ctx?.state!=='running'||!AU.nb||!SET.sound||!audible10()||SET.sfxVol===0)return;
  const v=typeof VOL10!=='undefined'&&VOL10.ok?1:(SET.sfxVol??1);
  nz(.45,620,.065*v,.55,220,'lowpass');
 }
 function tick(dt){
  if(zone!==Z){zone=Z;clue=null;next=0;}
  if(!P||MODE!=='play'||!Z||!realFloor(Z)||Z.floor!==1||Z.boss||NET.on||!Z.w3s?.n)return;
  if((next-=dt)>0)return;
  next=.18;
  if(clue===null)clue=pick(Z)||false;
  if(!clue||clue.it.used||clue.it.hidden||P.dead)return;
  const c=clue,it=c.it,dx=it.x-P.x,dz=it.z-P.z,d2=dx*dx+dz*dz,
    x=it.x-c.nx*.50,z=it.z-c.nz*.50;
  if(d2>30.25||!losClear(P.x,P.z,x,z))return;
  const m=it.g.userData.w3m.material;
  m.opacity=Math.max(m.opacity,.12+(1-Math.sqrt(d2)/5.5)*.17);
  if(PANEL||DLG.on||IN27.on||Z.enemies.some(e=>!e.dead&&!e.ally&&e.aggro&&(e.x-P.x)**2+(e.z-P.z)**2<36))return;
  if(!c.told&&d2>it.r**2){
   c.told=true;
   msg(LANG12==='en'?'Ash drifts into a crack in the wall.':'Küller duvardaki çatlağa sürükleniyor.');
   gust();
  }
  if(LOW||SET.nf12||fxLv110()===0||reduced.matches)return;
  const off=(c.step++%5-2)*.18;
  PN.emit(x-c.nx*.55+c.nz*off,.85+Math.abs(off)*.6,z-c.nz*.55-c.nx*off,c.nx*.65,-.43,c.nz*.65,.68,.068,dust,.15,.28,-.12);
 }
 XTICK.push(tick);
 return {tick};
})();
