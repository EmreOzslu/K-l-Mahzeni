/* Cosmetic HUD hot paths. Never throttle gameplay, health warnings or input. */
const ashHudReady=[];
const ashHudNumbers=Array.from({length:3},()=>({v:NaN,s:''}));
const ashHudXP={l:NaN,ilah:NaN,x:NaN,d:NaN,s:'0%'};
const ashHudAngles=[[],[]];
function ashHudFmt(slot,n){
 const c=ashHudNumbers[slot];if(c.v!==n){c.v=n;c.s=fmtN(n);}return c.s;
}
function ashHudXp(p){
 const l=p.lvl,g=p.ilah,x=l>=100?(p.ixp||0):p.xp,d=l>=100?(g>=9?1:ilahNeed()):xpNeed(l),c=ashHudXP;
 if(c.l!==l||c.ilah!==g||c.x!==x||c.d!==d){
  c.l=l;c.ilah=g;c.x=x;c.d=d;c.s=(l>=100&&g>=9?100:x/d*100).toFixed(1)+'%';
 }
 return c.s;
}
const ashHudTenths=[];
function ashHudCooldown(cd){
 if(!(cd>0))return '';
 if(cd>=3)return Math.ceil(cd);
 const t=Math.ceil(cd*10);
 return ashHudTenths[t]||(ashHudTenths[t]=(t/10).toFixed(1));
}
function ashHudMask(f,dash){
 if(!(f>0))return 'none';
 const deg=f*360,normal=deg<=360,a=normal?Math.round(deg):-1,q=ashHudAngles[dash?1:0];
 if(normal&&q[a])return q[a];
 const str=normal?String(a):deg.toFixed(0);
 const out=dash?'conic-gradient(rgba(0,0,0,.66) '+str+'deg,transparent 0)':
  'conic-gradient(from 0deg,rgba(255,200,120,.0) 0,rgba(0,0,0,.72) 0 '+str+'deg,transparent 0)';
 if(normal)q[a]=out;
 return out;
}
function ashHudDistCheck(dx,dz,r){
 const v=dx*dx+dz*dz,t=r*r;
 return Math.abs(v-t)<1e-8?dist(dx,dz,0,0)<r:v<t;
}
function ashHudFlushReady(){
 if(!ashHudReady.length)return;
 void ashHudReady[0].offsetWidth;
 for(const e of ashHudReady)e.classList.add('ready');
 ashHudReady.length=0;
}

function enemyCountAtLeast07(list,owner,limit){let n=0;for(let i=0;i<list.length;i++){const e=list[i];if((owner?e.owner===owner:e.summon)&&!e.dead&&++n>=limit)return true;}return false;}
