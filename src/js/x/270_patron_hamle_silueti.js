/* Boss tell artwork. Attack ownership, telegraphs, movement and damage remain
   in doPattern/bossAI. This layer samples a different part of the existing
   animation at the authored contact, then adds pattern-specific upper poses. */
var BOSSPREP285=(()=>{
 const profiles={
  // contact seconds; chest pitch/yaw/roll; right shoulder pitch/roll;
  // left shoulder pitch/roll; head pitch. Wind-up shapes are intentionally distinct.
  cleave:[.70,-.10,.46,-.14,-.23,-.46,.38,.17,.08],
  slam:[.95,-.19,-.05,.03,-.43,-.29,-.36,.31,-.15],
  charge:[.80,.47,-.14,-.10,.27,-.23,-.62,.38,.17],
  leap:[.95,.32,.10,.07,.52,-.42,.36,.39,.14],
  line:[.85,.07,-.31,.17,-.45,-.52,.22,.15,.04],
  summon:[.50,.22,-.10,.01,.30,-.46,.27,.52,.18],
  rain:[.90,-.21,-.20,-.11,-.50,-.32,.45,.25,-.24],
  ring:[.60,-.10,.08,0,.35,-.63,.32,.61,-.12],
  spiral:[.56,-.05,.35,-.18,.27,-.39,-.39,.48,-.08],
  blink:[.35,.24,-.25,.16,.30,-.34,-.19,.36,.08],
  nova:[1,-.26,.06,0,-.36,-.48,-.33,.49,-.17],
  wave:[.50,.20,-.08,0,-.38,-.41,-.36,.39,.13],
  pools:[.90,.28,.18,.08,.29,-.40,-.44,.34,.18]
 };
 const eState=new WeakMap(),rState=new WeakMap(),models=new WeakMap(),old=doPattern;
 doPattern=function(e,k){
  const ok=old.apply(this,arguments);
  if(ok&&e.boss&&profiles[k]&&e.act)eState.set(e,{k,stamp:e.actStamp,z:Z,act:e.act});
  return ok;
 };
 const unit=x=>Math.max(0,Math.min(1,x)),ss=x=>{const t=unit(x);return t*t*(3-2*t);};
 function phase(k,t,d,act){
  const p=profiles[k];if(!p||!(d>0))return t;
  const impact=Math.max(.20,Math.min(p[0],d-.02)),load=impact*.68;
  const wind=act==='swing'?.33:act==='slam'?.46:.32,hit=act==='cast'?.63:.75;
  const a=t<load?wind*ss(t/load):t<impact?wind+(hit-wind)*ss((t-load)/(impact-load)):
   hit+(1-hit)*ss((t-impact)/(Math.max(.025,d-impact)));
  return d*a;
 }
 function current(e){
  const q=eState.get(e);
  return q&&q.z===Z&&q.stamp===e.actStamp&&q.act===e.act&&!e.dead&&
    !(e.ail.frozen>0||e.ail.stunned>0)&&!(e.stun>0)?q:null;
 }
 function clock(e){const q=current(e);return q?phase(q.k,e.actT,e.actDur,e.act):e.actT;}
 function parts(r){
  if(!r.gm)return [r.chest,r.armR,r.armL,r.head];
  const m=r.gm.obj,old=models.get(m);if(old)return old;
  let c=null,a=null,b=null,h=null;
  m.traverse(o=>{if(!o.isBone)return;const n=o.name.toLowerCase().replace(/[^a-z0-9]/g,'');
   if(n==='spine'||n==='chest'||n==='spine01')c=c||o;
   if(/(?:upperarmr|rightarm|armr|rightupperarm)$/.test(n))a=a||o;
   if(/(?:upperarml|leftarm|arml|leftupperarm)$/.test(n))b=b||o;
   if(n==='head'||n.endsWith('neck'))h=h||o;
  });
  const out=[c||m,a,b,h];models.set(m,out);return out;
 }
 function undo(r){
  const s=rState.get(r);
  if(!s?.active)return;
  s.active=false;
  for(let i=0;i<4;i++)if(s.parts[i])s.parts[i].quaternion.copy(s.q[i]);
 }
 function apply(e,r){
  const q=current(e);if(!q||!r.root.visible||TEMAS272.held(e))return;
  const p=profiles[q.k],t=e.actT,d=e.actDur,hit=Math.min(p[0],d*.97);
  if(!(t>=0&&d>0))return;
  const k=KOR182.reduce.matches?.55:1;
  const w=ss(t/(hit*.51))*(1-ss((t-hit*.66)/(hit*.40)))*k;
  const follow=ss((t-hit*.91)/(.085+hit*.04))*(1-ss((t-hit-.075)/Math.max(.11,d-hit-.03)))*k;
  const drive=q.k==='charge'?.29:q.k==='cleave'?.10:q.k==='leap'||q.k==='slam'?.24:.12;
  if(w<.0001&&follow<.0001)return;
  const host=r.gm?.obj||r;
  let s=rState.get(r);
  if(!s||s.host!==host){s={host,parts:parts(r),q:Array.from({length:4},()=>new THREE.Quaternion()),active:false};rState.set(r,s);}
  for(let i=0;i<4;i++)if(s.parts[i])s.q[i].copy(s.parts[i].quaternion);
  const [body,ar,al,head]=s.parts,rr=r.gm?.72:1;
  if(body){body.rotation.x+=rr*(p[1]*w+drive*follow);body.rotation.y+=rr*p[2]*(w-follow*.58);body.rotation.z+=rr*p[3]*w;}
  if(ar){ar.rotation.x+=p[4]*w+follow*drive*.7;ar.rotation.z+=p[5]*w;}
  if(al){al.rotation.x+=p[6]*w+follow*drive*.62;al.rotation.z+=p[7]*w;}
  if(head)head.rotation.x+=p[8]*w-follow*.08;
  s.active=true;
 }
 return {undo,apply,clock,phase};
})();
