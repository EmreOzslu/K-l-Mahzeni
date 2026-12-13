/* 261 · Ağırlık taşıyan kol da yürür. Kök, kemik uzunluğu, oyun saati
   ve temas değiştirilmez; el/ekipman IK'sı bu görsel pozdan sonra çalışır. */
const POSTURE277=(()=>{
 const forms={
  sovalye:[.28,.21,.16],bekci:[.23,.18,.20],rahip:[.25,.20,.15],rahibe:[.23,.20,.11],
  dansci:[.35,.26,.15],avci:[.28,.21,.11],arbalet:[.18,.14,.10],cadi:[.26,.19,.10]
 };
 // Gait: forward torso lean, shoulder counter-turn, head compensation,
 // stance width characteristic. Each is independent of mesh proportions.
 const balance={
  sovalye:[.122,.105,.84,.62],bekci:[.132,.119,.82,.82],rahip:[.094,.089,.91,.51],
  rahibe:[.079,.093,.88,.47],dansci:[.085,.143,.72,.39],avci:[.151,.101,.83,.56],
  arbalet:[.063,.079,.88,.70],cadi:[.055,.081,.91,.43]
 };
 // Chest pitch, counter-turn, lateral impulse, two elbow weights, and
 // recoil time. No layout shares another class's motion grammar.
 const strikes={
  sovalye:[.138,.181,.060,.086,.092,.55,.60], // broad two-hand sweep
  bekci:[.151,.146,.112,.178,.067,.68,.72], // delayed chain recovery
  avci:[-.035,.082,.040,.130,.028,.31,.38], // bow draw breathing space
  arbalet:[-.107,.042,.025,.103,.103,.24,.36], // short recoil into braced chest
  rahibe:[.109,.048,.037,.127,.045,.37,.45], // chest follows straight point
  dansci:[.066,.201,.166,.101,.160,.44,.34], // asymmetrical counterweight
  cadi:[-.059,.067,.062,.096,.112,.46,.58], // compact spell chamber
  rahip:[.093,.128,.091,.139,.049,.62,.64]  // staff, scythe or a retained book
 };
 const poseScratch=new Float32Array(6),isStrike=tag=>tag==='attack'||tag==='spell'||tag==='curse';
 const castTypes=new Set(['arc','line','circle','ground','cone','chain','proj','rain','summon','wall','curse','corpse','buff','orbit']);
 function crest(u,peak){
  return u<=peak?ease180(u/peak):1-ease180((u-peak)/(1-peak));
 }
 function accents(cls,t,contact,step,type,out=[]){
  const f=strikes[cls];if(!f)return null;
  t=unit180(t);contact=clamp(contact,.04,.95);
  const early=t<contact;
  const u=early?t/contact:(t-contact)/(1-contact);
  const fin=step>=2, amount=(fin?1.16:step===1?.78:.91)*Math.min(1,(early?contact:1-contact)/.17);
  const shoulder=crest(u,early?f[6]:f[5]);
  const recoil=crest(u,early?.70:Math.max(.13,f[5]-.105));
  const axis=(type==='line'||cls==='rahibe'||cls==='arbalet')?.66:1;
  const dir=step===1?-1:1;
  const q=amount*shoulder;
  out[0]=f[0]*q*(early?-.64:1);out[1]=f[1]*q*(early?.72:-1)*axis*dir;out[2]=f[2]*q*(early?.68:-1)*dir;
  out[3]=f[3]*amount*recoil*(early?-1:.78);out[4]=f[4]*amount*recoil*(early?-.63:1);out[5]=q;
  return out;
 }
 const fixed={bow:1,xbow:1,spear:1,scythe:1,great:1,axe:1,hammer:1};
 const nec={r_iskelet:'raise',r_buyucu:'raise',r_golem:'raise',
  r_mizrak:'point',r_kanmizrak:'point',r_hapis:'point',r_curume:'point',
  r_kangolu:'gather',r_dalga:'gather',r_ceset:'gather',r_kemikzirh:'gather',r_firtina:'gather'};
 function clear(r){
  const q=r?.post277;if(!q?.written)return;
  q.written=false;for(let i=0;i<q.bones.length;i++)q.bones[i].quaternion.copy(q.saved[i]);
 }
 function state(r){
  let q=r.post277;
  if(!q){const bones=[r.chest,r.head,r.armR,r.armL,r.elbowR,r.elbowL];q=r.post277={
   bones,saved:bones.map(o=>o.quaternion.clone()),written:false,z:null,speed:0,step:0,turn:0,accel:0,dash:0,side:0,push:1};}
  if(q.z!==Z){q.z=Z;q.speed=0;q.step=0;q.turn=0;q.accel=0;q.dash=0;q.side=0;q.push=1;}
  return q;
 }
 function save(q){
  q.written=true;for(let i=0;i<q.bones.length;i++)q.saved[i].copy(q.bones[i].quaternion);
 }
 function apply(r,dt){
  if(!dt||!P||r!==P.rig||!r.elbowR||!r.elbowL||!r.armR||!r.armL||!r.chest||!r.head||
    !forms[P.cls]||MODE!=='play'||P.dead||P.riding||P.roll>0||r.roll10||P.jump||P.leap||P.whirl||
    P.hurt>.20||P.ail?.frozen||SET.nf12||KOR182.reduce.matches||r.vA&&!P.dashS&&!P.act){
    if(r?.post277){r.post277.speed=0;r.post277.step=0;r.post277.accel=0;r.post277.dash=0;}
    return;
  }
  const [swing,hinge,open]=forms[P.cls],d=P.dashS,p=P.cls,m=r.wm10,grip=!!fixed[m]||m==='sword'&&p==='sovalye';
  const q=state(r),speed=unit180((P.moving||0)/3.45),frame=Math.min(dt,.05),gain=1-Math.exp(-frame*(speed>q.speed?14:11));
  const delta=speed-q.speed;q.speed+=delta*gain;
  q.accel+=(clamp(delta*1.7,-1,1)-q.accel)*(1-Math.exp(-frame*13));
  const turn=clamp(angDiff(P.face,r.yaw.rotation.y),-1,1);
  q.turn+=(turn-q.turn)*(1-Math.exp(-frame*17));
  const gait=ease180(q.speed*.97);
  const aR=r.armR.rotation,aL=r.armL.rotation,eR=r.elbowR.rotation,eL=r.elbowL.rotation,c=r.chest.rotation,h=r.head.rotation;
  const right=Math.sign(r.armR.position.x)||1,left=Math.sign(r.armL.position.x)||-right;
  if(d){
   save(q);
   const t=unit180(1-d.t/.24),press=Math.sin(Math.PI*t),drive=press*(1-.72*ease180((t-.56)/.44));
   const catchW=ease180((t-.60)/.34);
   const side=clamp(angDiff(Math.atan2(d.dx,d.dz),r.yaw.rotation.y),-1.25,1.25)*(d.back?-1:1);
   const push=d.back?-1:1;
   q.push=push;q.side=side;q.dash=1;
   c.x+=push*drive*.116-catchW*press*.053;c.z-=side*drive*.093;c.y+=side*drive*.124;
   h.x-=push*drive*.091;h.z+=side*drive*.072;h.y-=side*drive*.069;
   aR.x+=push*drive*(grip?.18:.38);aL.x+=push*drive*(grip?.12:-.25);
   aR.z+=right*(drive*.14+catchW*press*.08);aL.z+=left*drive*.12;
   eR.x=clamp(eR.x-drive*.29,-1.42,-.13);eL.x=clamp(eL.x-drive*.19,-1.42,-.13);
   return;
  }
  q.dash=Math.max(0,q.dash-frame*6.8);
  if(P.act&&!(P.actSk?.a==='dash'&&q.dash>0)){
   q.dash=0;
   const sk=P.actSk,kind=p==='rahip'&&nec[sk?.key],type=sk?.a;
   if(!castTypes.has(type)||P.act==='rollstrike'||!P.actDur||
     !sk?.tags?.some(isStrike))return;
   const phase=unit180(TEMAS272.phase(P)/Math.max(.1,P.actDur||0));
   const main=sk===SKILLS[P.load[0]];
   const stage=main?(type==='proj'?(P.pc||0):p==='rahibe'?(cue262.stage(P)??0):(P.combo||0)):0;
   const [pitch,turn,lean,bendR,bendL,wave]=accents(p,phase,impact180(P),stage,type,poseScratch);
   save(q);
   c.x+=pitch;c.y+=turn;c.z+=lean;h.x-=pitch*.79;h.y-=turn*.70;h.z-=lean*.77;
   // Ranged supports and heavy weapon palms get the smallest adjustment;
   // the final weapon IK has authority over the actual grip.
   const rightSupport=(m==='bow'||m==='xbow')?.34:grip?.57:1;
   const leftSupport=(grip||r.book2?.visible)?.34:1;
   eR.x=lerp(eR.x,clamp(eR.x+bendR*rightSupport,-1.55,-.15),Math.min(1,wave*1.8));
   eL.x=lerp(eL.x,clamp(eL.x+bendL*leftSupport,-1.56,-.16),Math.min(1,wave*1.8));
   aR.z+=right*(.067*wave*rightSupport);aL.z+=left*(.061*wave*leftSupport);
   if(!kind||grip)return;
   const w=Math.sin(Math.PI*phase)**1.15,release=ease180(phase/.41);
   const book=!!r.book2?.visible;
   const yr=kind==='point'?-1.52:kind==='raise'?-.64-release*.59:-.86-release*.31;
   const yl=book?-.58:kind==='raise'?-.67-release*.77:kind==='point'?-.84:-.77-release*.38;
   aR.x=lerp(aR.x,yr,w*.77);aL.x=lerp(aL.x,yl,w*.72);
   aR.z=lerp(aR.z,right*(kind==='point'?.18:.35),w*.83);
   aL.z=lerp(aL.z,left*(book?.23:kind==='raise'?.43:.28),w*.83);
   eR.x=lerp(eR.x,kind==='point'?-.92+release*.65:kind==='raise'?-.93+release*.37:-1.08+release*.44,w*.78);
   eL.x=lerp(eL.x,book?-.98:kind==='raise'?-.91+release*.4:-.81,w*.74);return;
  }
  if(q.speed<.024&&q.dash<=0)return;
  save(q);
  const t=r.ph||0,cycle=Math.sin(t),counter=Math.cos(t),body=balance[p];
  const legR=r.legR?.rotation.x||0,legL=r.legL?.rotation.x||0;
  const footShift=clamp((legL-legR)*1.7,-1,1);
  q.step+=(footShift-q.step)*(1-Math.exp(-frame*26));
  const catchW=q.dash*q.dash;
  const pitch=gait*body[0] + q.accel*.105*body[3]+catchW*q.push*.102;
  const spin=(q.step*body[1]+q.turn*.090)*gait+catchW*q.side*.091;
  const bank=(q.turn*.072+q.step*body[1]*.32)*gait+catchW*q.side*.117;
  c.x+=pitch;c.y+=spin;c.z-=bank;
  h.x-=pitch*body[2];h.z+=bank*.78;h.y-=spin*.69;
  aR.x+=catchW*q.push*.11;aL.x-=catchW*q.push*.085;

  // Heavy gear uses a smaller two-arm carry arc; even with both palms on
  // one handle, the shoulders and elbows counter the opposite leg.
  const width=grip?.70:1,book=p==='rahip'&&!!r.book2?.visible;
  const foot=clamp(-legR*1.9,-1,1),rest=grip?-.62:-.38;
  // Amplify the current authored arm arc, rather than layering a competing
  // oscillator on top of the animation library's foot phase.
  const carry=(aR.x-rest)*.64+foot*swing*.31*width;
  aR.x=clamp(aR.x+carry*gait,-1.38,.56);
  aR.z=lerp(aR.z,right*(open+.048*counter),gait*.44);
  eR.x=clamp(eR.x+((eR.x+.66)*.24-hinge*.18+.105*foot)*gait,-1.46,-.16);
  const other=book?.27:grip?.55:1;
  aL.x=clamp(aL.x-cycle*swing*.81*gait*other,-1.34,.53);
  aL.z=lerp(aL.z,left*(open+.031*counter),gait*(book?.25:.39));
  eL.x=clamp(eL.x-(hinge*.43-.114*counter)*gait*other,-1.47,-.19);
  c.y+=cycle*gait*.037;c.z+=counter*gait*.027;h.y-=cycle*gait*.032;h.z-=counter*gait*.021;
 }
 return {clear,apply,accents};
})();
