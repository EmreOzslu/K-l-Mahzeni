const NAV015_SIDE=9,NAV015_N=81,NAV015_ROOT=40;
const navQ015=new Int16Array(NAV015_N),navFrom015=new Int16Array(NAV015_N);
const navDX015=[0,1,0,-1],navDZ015=[1,0,-1,0];
export function ashNearestLine015(sx,sz,allowed,visible){
 navFrom015.fill(-1);navFrom015[NAV015_ROOT]=NAV015_ROOT;
 let head=0,tail=1;navQ015[0]=NAV015_ROOT;
 while(head<tail){
  const at=navQ015[head++],gx=at%NAV015_SIDE,gz=(at/NAV015_SIDE)|0,x=sx+gx-4,z=sz+gz-4;
  if(at!==NAV015_ROOT&&visible(x,z)){
   const steps=[];let back=at;
   while(back!==NAV015_ROOT){steps.push(sx+back%NAV015_SIDE-4,sz+((back/NAV015_SIDE)|0)-4);back=navFrom015[back];}
   return {steps,visited:head};
  }
  if(head>=56)return null;
  for(let d=0;d<4;d++){
   const ax=gx+navDX015[d],az=gz+navDZ015[d];
   if(ax<0||az<0||ax>=NAV015_SIDE||az>=NAV015_SIDE)continue;
   const n=az*NAV015_SIDE+ax;
   if(navFrom015[n]!==-1||!allowed(x,z,sx+ax-4,sz+az-4))continue;
   navFrom015[n]=at;navQ015[tail++]=n;
  }
 }
 return null;
}
export function patchRangedSight015(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P015 ranged anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function basicAI(e,dt,d,dx,dz,slow){",`
const NAV015_SIDE=9,NAV015_N=81,NAV015_ROOT=40;
const navQ015=new Int16Array(NAV015_N),navFrom015=new Int16Array(NAV015_N);
const navDX015=[0,1,0,-1],navDZ015=[1,0,-1,0];
`+ashNearestLine015.toString()+`
let sightZone015=null,sightNext015=0;
function repositionRanged015(e,tg,dt,slow){
 if(NET.on||tg!==P||e.d.ai!=='ranged'||e.guard||e.boss||e.summon||e.rar>=2||Z.floor>5||
    !realFloor(Z)||!ashBasicEligible642(Z))return false;
 let a=e.sightRoute015;const tx=tg.x,tz=tg.z;
 if(a&&(a.z!==Z||a.tg!==tg||T>a.until||(tx-a.tx)**2+(tz-a.tz)**2>.81)){
  a=e.sightRoute015=null;
 }
 if(!a){
  if(sightZone015!==Z){sightZone015=Z;sightNext015=0;}
  if(T<sightNext015||T<(e.sightTry015||0))return false;
  sightNext015=T+.05;e.sightTry015=T+.31;
  const sx=Math.floor(e.x),sz=Math.floor(e.z),r=e.r;
  const n=ashNearestLine015(sx,sz,(x,z,nx,nz)=>{
   const px=x===sx&&z===sz?e.x:x+.5,pz=x===sx&&z===sz?e.z:z+.5;
   return !blocked(nx+.5,nz+.5,r)&&!blocked((px+nx+.5)*.5,(pz+nz+.5)*.5,r);
  },(x,z)=>{
   const dx=x+.5-tx,dz=z+.5-tz,d=dx*dx+dz*dz;
   return d>9&&d<86.49&&losClear(x+.5,z+.5,tx,tz);
  });
  if(!n)return false;
  a=e.sightRoute015={z:Z,tg,tx,tz,until:T+1.2,steps:n.steps,next:n.steps.length-2};
 }
 if(a.next<0){e.sightRoute015=null;return false;}
 const x=a.steps[a.next]+.5,z=a.steps[a.next+1]+.5,dx=x-e.x,dz=z-e.z,d=Math.hypot(dx,dz);
 if(blocked(x,z,e.r)||blocked(e.x+dx*.48,e.z+dz*.48,e.r)){e.sightRoute015=null;return false;}
 if(d<.15){
  a.next-=2;
  if(a.next<0){
   e.sightRoute015=null;e.tm.lt=0;
  }
  return true;
 }
 const q=Math.min(d,e.spd*dt*slow);
 moveEnt(e,dx/d*q,dz/d*q,e.r);
 return true;
}
function basicAI(e,dt,d,dx,dz,slow){`);
 once("else{chase(e,dx,dz,d,e.spd*slow*dt,los);spd=e.spd;}return spd;}",
      "else{if(los||!repositionRanged015(e,tg,dt,slow))chase(e,dx,dz,d,e.spd*slow*dt,los);spd=e.spd;}return spd;}");
 return s;
}
