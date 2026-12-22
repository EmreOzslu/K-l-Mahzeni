/* Animasyon saati ayrı tutulur. Hasar, yapay zekâ ve bekleme süreleri ilerler. */
const TEMAS272=(()=>{
 const casts=new WeakMap(),dust=[.24,.21,.18],stone=[.37,.30,.24];
 const now=()=>performance.now()*.001;
 let active=null;
 function current(q){
  return q&&q.player===P&&q.zone===Z&&q.stamp===P.actStamp&&!P.dead&&!P.riding&&
   !P.leap&&!P.jump&&!P.roll&&!P.dashS&&!P.whirl&&!P.hurt;
 }
 function grit(x,z,dx,dz,ground){
  if(SET.nf12||KOR182.reduce.matches||!FX13.on||fxLv110()===0)return;
  const m=MOBILE||document.body.classList.contains('mob');
  const n=LOW?2:m||MID?4:7, chips=LOW?0:ground?3:2;
  if((PN.sparkCount||0)+n+chips>PN.n*.035)return;
  PN.sparkCount=(PN.sparkCount||0)+n+chips;
  for(let i=0;i<n+chips;i++){
   const chip=i>=n,a=2*((i-(chip?n:0)+.5)/(chip?chips:n))-1;
   const sweep=a*(chip?2.6:1.8);
   PN.emit(x+dz*a*.32,.065,z-dx*a*.32,dx*.48+dz*sweep,chip?.92+.44*Math.abs(a):.16,
    dz*.48-dx*sweep,chip?.22:.35,chip?.074:.19,chip?stone:dust,chip?9:-.14,chip?2:3.5,chip?0:1.65,SURFACE_HAZE276);
  }
 }
 return {
  begin(s){
   const k=s.sk.a;
   if(!s.cosm&&Z?.kind==='dungeon'&&(k==='arc'||k==='line'||k==='leap'||s.key==='z_cakma'))
    casts.set(s,{player:P,zone:Z,stamp:P.actStamp,kind:P.rig?.wm10,at:null});
  },
  land(s,x,z){
   const q=casts.get(s);
   if(!current(q)||q.dusted||!(+SET.impact>0))return;
   q.dusted=true;grit(x,z,Math.sin(P.face||0),Math.cos(P.face||0),true);
  },
  hit(e,s,o){
   const q=casts.get(s);
   if(!q||!o.cue262||!current(q)||e.pvp!=null||!(+SET.impact>0)||SET.nf12||KOR182.reduce.matches)return;
   const mass=q.kind==='hammer'||q.kind==='mace'||q.kind==='flail',fin=s.combo>=2||EPIC266.strong(s);
   if(!fin&&!o.landing272&&!s.big&&!(mass&&s.sk.a==='line'))return;
   const len=(mass?.061:q.kind==='spear'?.034:.048)*Math.min(1,+SET.impact);
   if(!e.boss&&!e.act&&!e.charging)e.hold272=now()+len;
   if(q.at!==null)return;
   q.at=now();q.len=len;q.contact=clamp(P.actContact07||P.actT,0,P.actDur);
   if(!o.landing272&&P.actSk===s.sk)active=q;
   const x=e.x-P.x,z=e.z-P.z,d=Math.hypot(x,z)||1;
   camPunch(x,z,(MOBILE?.055:.12)*Math.min(1,+SET.impact));
   if(!q.dusted&&(o.landing272||mass||fin&&q.kind==='great')){q.dusted=true;grit(e.x,e.z,x/d,z/d,!!o.landing272);}
  },
  phase(p){
   const q=active;
   if(!q||p!==q.player)return p.actT;
   if(!p.act||!current(q)){active=null;return p.actT;}
   const elapsed=now()-q.at,pose=Math.max(q.contact,p.actT-.086);
   if(elapsed<q.len)return pose;
   // Geçişi kalan toparlanmaya yay, sonraki saldırıya borç taşıma.
   const rest=Math.min(.115,p.actDur-q.contact-q.len);
   if(elapsed>=q.len+rest){active=null;return p.actT;}
   return pose+(p.actT-pose)*ease180((elapsed-q.len)/rest);
  },
  held(e){return e.hold272>now()&&!e.act&&!e.boss&&!e.charging&&!e.dead;}
 };
})();
