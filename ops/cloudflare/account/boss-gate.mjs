export function ashInsideSeal018(a,x,z,margin){
 if(!Number.isFinite(x)||!Number.isFinite(z)||!(a.r>margin))return false;
 const dx=x-a.x,dz=z-a.z,r=a.r-margin;
 return dx*dx+dz*dz<r*r;
}
export function patchBossGate018(s){
 // Native builds now carry this policy. Never run the legacy beta transform twice,
 // and fail packaging if only one native hook made it into the generated artifact.
 const helper='function ashInsideSeal018(a,x,z,margin){';
 const live='const A=z.arena,e=z.lordArena?z.lord?.e:(z.bossE||z.g557?.e);';
 const early='z.lordWait=0;const L=z.lord.L;';
 const oldEarly='z.lordWait=0;bossSeal(z);const L=z.lord.L;';
 const count=x=>s.split(x).length-1;
 if(count(helper)||count(live)||count(early)){
  if(count(helper)!==1||count(live)!==1||count(early)!==1||count(oldEarly))throw Error('P018 partial native gate');
  return s;
 }
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P018 gate anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("z.lordWait=0;bossSeal(z);const L=z.lord.L;","z.lordWait=0;const L=z.lord.L;");
 once(`function sealSafe57(z,b){
 const A=z.arena,l=z.lordArena?z.lord:null,e=l?.e||z.bossE||z.g557?.e;
 if(!A||P.dead||sealParty57())return false;
 if(b&&Math.hypot(P.x-A.x,P.z-A.z)>=A.r-.65)return false;
 if(!e&&!l)return false;
 // Check the actual player-to-target path after applying the proposed walls,
 // not just distance to the room's center. Keep protected phase totems in reach.
 const q=e||l;
 if(q.dead||!sealRoute57(z,b,P.x,P.z,q.x,q.z,.32))return false;
 for(const t of e?.ltot||[])if(!t.dead&&!sealRoute57(z,b,P.x,P.z,t.x,t.z,.32))return false;
 return true;
}`,ashInsideSeal018.toString()+`
function sealSafe57(z,b){
 const A=z.arena,e=z.lordArena?z.lord?.e:(z.bossE||z.g557?.e);
 if(!A||!P||P.dead||sealParty57()||!e||e.dead||e.gone||e.hidden)return false;
 // A planned spawn coordinate is not an actual required enemy. Both
 // participants (and phase objectives) must remain inside the active arena.
 if(!ashInsideSeal018(A,P.x,P.z,.65)||!ashInsideSeal018(A,e.x,e.z,Math.max(.32,Math.min(.9,e.r||.32))))return false;
 if(!sealRoute57(z,b,P.x,P.z,e.x,e.z,.32))return false;
 for(const t of e.ltot||[])if(!t.dead&&(!ashInsideSeal018(A,t.x,t.z,.2)||!sealRoute57(z,b,P.x,P.z,t.x,t.z,.32)))return false;
 return true;
}`);
 return s;
}
