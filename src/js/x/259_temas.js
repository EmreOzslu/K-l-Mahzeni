/* Animasyon saati ayrı tutulur. Hasar, yapay zekâ ve bekleme süreleri ilerler. */
const TEMAS272=(()=>{
 const casts=new WeakMap(),dust=[.38,.31,.23];
 let active=null;
 function current(q){
  return q&&q.player===P&&q.zone===Z&&q.stamp===P.actStamp&&!P.dead&&!P.riding&&
   !P.leap&&!P.jump&&!P.roll&&!P.dashS&&!P.whirl&&!P.hurt;
 }
 function grit(e,dx,dz){
  if(LOW||!FX13.on||fxLv110()===0)return;
  for(let i=0;i<6;i++){
   const a=(i%2?1:-1)*(1+i*.21);
   PA.emit(e.x,.08,e.z,dx*.35-dz*a,.55+i*.12,dz*.35+dx*a,.16+i*.016,
    i<4?.12:.055,dust,i<4?10:3,1.4,-5);
  }
 }
 return {
  begin(s){
   const k=s.sk.a;
   if(!s.cosm&&Z?.kind==='dungeon'&&(k==='arc'||k==='line'||k==='leap'))
    casts.set(s,{player:P,zone:Z,stamp:P.actStamp,kind:P.rig?.wm10,at:null});
  },
  hit(e,s,o){
   const q=casts.get(s);
   if(!q||!o.cue262||!current(q)||e.pvp!=null||!(+SET.impact>0)||SET.nf12||KOR182.reduce.matches)return;
   const mass=q.kind==='hammer'||q.kind==='mace'||q.kind==='flail',fin=s.combo>=2||EPIC266.strong(s);
   if(!fin&&!o.landing272&&!s.big&&!(mass&&s.sk.a==='line'))return;
   const len=(mass?.061:q.kind==='spear'?.034:.048)*Math.min(1,+SET.impact);
   if(!e.boss&&!e.act&&!e.charging)e.hold272=T+len;
   if(q.at!==null)return;
   q.at=T;q.len=len;q.contact=clamp(P.actContact07||P.actT,0,P.actDur);
   if(!o.landing272&&P.actSk===s.sk)active=q;
   const x=e.x-P.x,z=e.z-P.z,d=Math.hypot(x,z)||1;
   camPunch(x,z,(MOBILE?.055:.12)*Math.min(1,+SET.impact));
   if(o.landing272||mass||fin&&q.kind==='great')grit(e,x/d,z/d);
  },
  phase(p){
   const q=active;
   if(!q||p!==q.player)return p.actT;
   if(!p.act||!current(q)){active=null;return p.actT;}
   const elapsed=T-q.at;
   if(elapsed<q.len)return q.contact;
   // Geçişi kalan toparlanmaya yay, sonraki saldırıya borç taşıma.
   const rest=Math.min(.115,p.actDur-q.contact-q.len);
   if(elapsed>=q.len+rest){active=null;return p.actT;}
   return q.contact+(p.actT-q.contact)*ease180((elapsed-q.len)/rest);
  },
  held(e){return e.hold272>T&&!e.act&&!e.boss&&!e.charging&&!e.dead;}
 };
})();
