/* 607 · Su rotası: noktalı mini harita ve tek uçlu şeffaf yön halkası. */
const WATER607=(()=>{
 let zone=null,goal=null,owner=null,last=0,px=0,pz=0,points=[],halo=null;
 const gold=0xffdc91,teal=0x87e9dc;
 /* aynı soru, bütün belgeyi seçiciyle gezmeden: canlı listeler ve kimlikler */
 const MD=document.getElementsByClassName('modal'),DG=document.getElementsByTagName('dialog'),el=id=>document.getElementById(id);
 function acikVar(){let e;if(MD.length||el('cin27')||el('shipIntro176')||(e=el('rcO'))&&!e.classList.contains('hide')||(e=el('rcV'))&&!e.classList.contains('hide')||(e=el('map114'))&&e.classList.contains('on')||(e=el('rest457'))&&e.classList.contains('on'))return true;for(const d of DG)if(d.open)return true;return false;}
 let katT=-1e9,kat=false;/* belge taraması 120 ms'de bir: hem halka hem harita sorar */
 function katman(){const n=performance.now();if(n-katT>120){katT=n;kat=acikVar();}return kat;}
 function active(){
  return MODE==='play'&&!!Z&&!!P&&!P.dead&&!PANEL&&!BOON_OPEN&&!document.hidden&&
   !PRO10.on&&!PRO10.intro&&!IN27.on&&!(DLG.on&&!dlgPassive146())&&
   !katman();
 }
 function objective(){
  if(Z!==TOWN)return navGoal11(Z);
  if(GUIDE){if(Math.hypot(GUIDE.x-P.x,GUIDE.z-P.z)>.72)return GUIDE;GUIDE=null;}
  if(REH96.on&&REH96.goal?.zn===Z&&!REH96.el?.hidden)return REH96.goal;
  return Z.wellEntry21?{x:K21.cx,z:K21.cz}:null;
 }
 function route(now){
  if(!active())return [];
  const g=objective();if(!g||!Number.isFinite(g.x+g.z))return [];
  const changed=zone!==Z||owner!==P||goal?.x!==g.x||goal?.z!==g.z;
  if(!changed&&now<last&&Math.hypot(P.x-px,P.z-pz)<.75)return points;
  zone=Z;owner=P;goal=g;px=P.x;pz=P.z;last=now+700;
  const target=g.way||g;
  const path=walkLine(px,pz,target.x,target.z)?[target]:(astar(px,pz,target.x,target.z)||[]);
  points=[];let x=px,z=pz;
  for(const q of path.slice(0,8)){
   if(!Number.isFinite(q.x+q.z)||!walkLine(x,z,q.x,q.z))break;
   if(Math.hypot(q.x-x,q.z-z)<.45)continue;
   points.push(q);x=q.x;z=q.z;
  }
  return points;
 }
 function dotMap(ox,oy,s){
  const list=route(performance.now());if(!list.length)return;
  mmc.save();mmc.fillStyle=Z===TOWN?'#ffdc91':'#87e9dc';
  let x=100,y=100,next=9,n=0;
  for(const q of list){
   const u=ox+q.x*s,v=oy+q.z*s,dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
   if(len<=.01)continue;
   for(;next<=len&&n<20;next+=6.4){
    const a=x+dx*next/len,b=y+dy*next/len;
    if(Math.hypot(a-100,b-100)>80){mmc.restore();return;}
    mmc.globalAlpha=Math.min(.9,.42+n*.065);
    mmc.beginPath();mmc.arc(a,b,n<3?1.35:1.7,0,Math.PI*2);mmc.fill();n++;
   }
   next-=len;x=u;y=v;if(n>=20)break;
  }
  mmc.restore();
 }
 function make(){
  const g=new THREE.RingGeometry(.54,.61,64),a=g.attributes.position;
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),r=Math.hypot(x,y),direction=Math.max(0,y/r);
   const tip=direction**19,shoulder=direction**5;
   a.setXYZ(i,x*(1+.12*shoulder),y+(r/.61)*(.30*shoulder+.28*tip),0);
  }
  g.computeBoundingSphere();
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:gold,transparent:true,opacity:.32,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  m.rotation.order='YXZ';m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);return m;
 }
 let nextCheck=0,turn=0,following=null,visualZone=null,visualOwner=null;
 function paint(dt){
  // Modal lookup/path refresh is throttled; direct gameplay guards still hide immediately.
  if(MODE!=='play'||!Z||!P||P.dead||PANEL||document.hidden||P.leap||P.roll>0||P.dashS){if(halo)halo.visible=false;following=null;nextCheck=0;return;}
  const now=performance.now();
  if(now>=nextCheck||visualZone!==Z||visualOwner!==P){visualZone=Z;visualOwner=P;nextCheck=now+100;following=route(now)[0]||null;}
  const q=following,d=q?Math.hypot(q.x-P.x,q.z-P.z):0;
  if(d<.65){if(halo)halo.visible=false;return;}
  if(!halo)halo=make();
  const a=Math.atan2(P.x-q.x,P.z-q.z);
  turn=halo.visible?turn+Math.atan2(Math.sin(a-turn),Math.cos(a-turn))*Math.min(1,dt*13):a;
  halo.position.set(P.x,.072+(typeof gY10==='function'?gY10(P.x,P.z,Z):0),P.z);halo.rotation.y=turn;
  halo.material.color.setHex(Z===TOWN?gold:teal);halo.visible=true;
 }
 const visual=updatePlayerVisual;
 updatePlayerVisual=function(dt){const out=visual.apply(this,arguments);paint(dt);return out;};
 const old=mmX;mmX=function(ox,oy,s){const out=old.apply(this,arguments);dotMap(ox,oy,s);return out;};
 const draw=render;
 render=function(){if(halo&&(MODE!=='play'||document.hidden))halo.visible=false;return draw.apply(this,arguments);};
 const style=document.createElement('style');
 style.textContent='#thyraPin96 i{display:none}#thyraPin96:not(.edge) span{bottom:4px}';
 document.head.append(style);
 return {route,dotMap};
})();
