export function ashFrostPace004(state,z,t){
 return state&&state.z===z&&t>=state.at&&t<state.until?1.15:1;
}
export function ashFrostPosture004(before){
 return Number.isFinite(before)&&before>=0&&before<.82?Math.min(.82,before+.085):before;
}
export function patchFrostExit004(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P004 frost anchor '+a.slice(0,130));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once('function mSpeed(){return (P.rushT>0?1.25:1)*(P.buff.avatar?1.15:1);}',
 `const ashFrostExit004=new WeakMap();
 ${ashFrostPace004}
 ${ashFrostPosture004}
 function mSpeed(){return (P.rushT>0?1.25:1)*(P.buff.avatar?1.15:1)*(P.cls==='cadi'&&!P.dead&&!P.riding&&!NET.on?ashFrostPace004(ashFrostExit004.get(P),Z,T):1);}`);
 once('function hitArea(x,z,r,s,mult,o){let n=0;for(const e of Z.enemies.slice())if(!e.dead&&inRadius07b(e.x,e.z,x,z,r+e.r))dealHit(e,s,mult,Object.assign({fx:x,fz:z,kb:2.5,noLuck:n++>3},o||{}));breakAt(x,z,r);return n;}',
 `function hitArea(x,z,r,s,mult,o){let n=0;for(const e of Z.enemies.slice()){
  if(e.dead)continue;const dx=e.x-x,dz=e.z-z,lim=r+e.r;if(Math.abs(dx)>lim||Math.abs(dz)>lim)continue;const d=Math.hypot(dx,dz);if(!(d<lim))continue;
  const dealt=dealHit(e,s,mult,Object.assign({fx:x,fz:z,kb:2.5,noLuck:n++>3},o||{}));
  if(o?.ashBuz004&&o.ashBuz004.close<2&&dealt>0&&d<=2.35+e.r&&!e.dead&&!e.gone&&!e.ally&&!e.dummy&&!e.dummy10&&e.pvp==null&&!e.boss&&!e.lord&&e.rar!==3&&losClear(x,z,e.x,e.z))o.ashBuz004.close++;
 }breakAt(x,z,r);return n;}`);
 once(' if(p.cold>0)A.frz+=p.cold/(controlLife07(e)*(e.boss?1.3:.4))*s.frz*(ordinary?.35:1);',
 ` if(p.cold>0){
  if(o.ashBuz004&&(e.boss||e.lord||e.rar===3))A.stunB=ashFrostPosture004(A.stunB);
  else A.frz+=p.cold/(controlLife07(e)*(e.boss?1.3:.4))*s.frz*(ordinary?.35:1);
 }`);
 once(' hitArea(x,z,r,s,mult,{kb:2,cue262:voiced});}',
 ` const direct004=voiced===true&&s.key==='c_buzhalka'&&!s.call&&!s.cosm&&P.cls==='cadi'&&!NET.on&&!NET.cosm&&ashBasicEligible642(Z);
 const mark=direct004?{close:0}:null;
 hitArea(x,z,r,s,mult,mark?{kb:2,cue262:voiced,ashBuz004:mark}:{kb:2,cue262:voiced});
 if(mark?.close===2&&!P.dead){
  const old=ashFrostExit004.get(P);
  if(!old||old.z!==Z||old.at>T||old.lock<=T)ashFrostExit004.set(P,{z:Z,at:T,until:T+.72,lock:T+3.8});
 }}`);
 return s;
}
