// Inject into the game's own closure. No polling, new damage source or save fields.
export function ashDescentSolo(){
 return MODE==='play'&&P&&!P.dead&&(P.cls==='sovalye'||P.cls==='cadi')&&
  !NET.on&&!NET.cosm&&!NET.tg&&Z?.kind==='dungeon'&&realFloor(Z)&&ashBasicEligible642(Z);
}
export function ashCreateMastery(){
 const casts=new WeakMap(),openings=new WeakMap(),locks=new WeakMap();
 function accept(s){
  if(!s)return;
  casts.delete(s);
  if(s.call||s.cosm||s.fin436||!ashDescentSolo())return;
  const knight=P.cls==='sovalye',key=s.key;
  const basic=key===(knight?'s_yarma':'c_kivilcim');
  const control=key===(knight?'s_ezici':'c_buzhalka');
  if(!basic&&!control&&key!==(knight?'s_kalkan':'c_zincir'))return;
  const weapon=P.eq?.weapon,mark=openings.get(P);
  if(!basic&&(!mark||mark.zone!==Z||mark.weapon!==weapon||T<mark.at||T-mark.at>2.1))return;
  casts.set(s,{p:P,zone:Z,weapon,at:T,basic,control,knight,mark});
 }
 function hit(e,s,damage,critical,o){
  const a=casts.get(s);
  if(!a||!(damage>0)||o?.remote||!e||e.dead||e.ally||e.puppet||e.dummy||e.dummy10||e.pvp!=null||
    a.p!==P||a.zone!==Z||T<a.at||T-a.at>2.1||a.weapon!==P.eq?.weapon||!ashDescentSolo())return;
  if(a.basic){
   casts.delete(s);
   openings.set(P,{zone:Z,weapon:a.weapon,at:T,target:e});
   return;
  }
  if(a.mark!==openings.get(P)||T-a.mark.at>2.1||T<(locks.get(P)??-Infinity))return;
  if(e===a.mark.target)a.connected=true;
  else if(!(e.rar>0)&&!e.boss&&!e.elite&&!e.champ&&!e.guard&&!e.lord&&e.ail)a.other=e;
  if(!a.connected||a.mark.target.dead)return;
  let cue;
  if(a.control){
   const flank=a.other;
   if(!flank||flank.dead)return;
   if(a.knight){
    if(!(P.cds.s_ezici>.25))return;
    P.cds.s_ezici=Math.max(.25,P.cds.s_ezici-.65);
    cue=T16('Hat yarıldı','Line broken');
   }else{
    flank.ail.cslow=Math.max(flank.ail.cslow||0,3.2);
    cue=T16('Kırağı','Rime');
   }
  }else{
   const key=a.knight?'s_ezici':'c_buzhalka';
   if(!(P.cds[key]>.25))return;
   P.cds[key]=Math.max(.25,P.cds[key]-.85);
   cue=T16('İkinci hamle','Follow through');
  }
  openings.delete(P);locks.set(P,T+4);casts.delete(s);
  dmgNum(e.x,e.z,cue,'stun',false,2);
 }
 return {accept,hit};
}
export function ashLesson(e,pair){
 if(!pair||!pair.every(k=>e.d.pat.includes(k)))return;
 const t=e.tm,n=t.lessonStep||0;
 if(!e.ph3)return n<2?pair[n]:undefined;
 if(n<2||n>=4)return;
 if(n===2)t.lessonFlip=t.previous277===pair[0]?1:0;
 return pair[(n+t.lessonFlip)%2];
}
export function ashRetryTip(a){
 if(a.k==='field'||a.kind==='aoe')return T16(' İşaretli alandan çıkıp sonra saldır.',' Leave the marked area before striking.');
 if(a.kind==='proj')return T16(' Atışa dik yönde kaç.',' Dodge across the shot.');
 if(a.k==='ignite')return T16(' Yanma sürerken iksiri erken kullan.',' Use a potion early while burning.');
 if(a.k==='second-wind')return T16(' Süre bitmeden geri çekil.',' Fall back before it expires.');
 return '';
}
export function ashAlternateFamily(pool,current,rows){
 const other=pool.filter(b=>rows[b.m]&&rows[b.m][7]!==rows[current]?.[7]);
 return other.length?other:pool;
}
export function ashLegionPrize(){
 if(!ashDescentSolo())return makeGear(Z.alvl+1,2);
 ashClassPrize=true;
 try{return makeGear(Z.alvl+1,2,'weapon');}finally{ashClassPrize=false;}
}
export function patchDescentMastery(s){
 function edit(a,b){
  const i=s.indexOf(a);
  if(i<0||s.indexOf(a,i+1)>=0)throw Error('Descent anchor: '+a);
  s=s.slice(0,i)+b+s.slice(i+a.length);
 }
 const ai='function bossAI(e,dt,d,dx,dz,slow){';
 edit(ai,[ashDescentSolo,ashCreateMastery,ashLesson,ashRetryTip,ashAlternateFamily,ashLegionPrize].join('\n')+
  "\nlet ashClassPrize=false;const ashLessons={king:['slam','rain'],nun:['ring','nova'],kok:['line','slam'],smith:['charge','rain'],bishop:['ring','pools']};\n"+ai);
 const fire='const fire=()=>{ashGearAccept030(s);';
 edit(fire,fire+'ashDescent.accept(s);');
 const pattern='const pool=e.d.pat;let p=pick(pool);';
 edit(pattern,pattern+"const lesson=ashSoloBoss017(e)&&ashStoryBoss028(Z,e,ACTS[Z.act]?.boss,FLOORS_PER_ACT,realFloor(Z))&&ashLesson(e,ashLessons[e.t]);if(lesson)p=lesson;");
 edit('t.previous277=p;t.retry277=false;', 'if(lesson&&p===lesson)t.lessonStep=(t.lessonStep||0)+1;t.previous277=p;t.retry277=false;');
 edit('ashTerminal53={p:P,z:Z,k:', 'ashTerminal53={p:P,z:Z,kind,k:');
 edit('{z:Z,k:a.k,n:a.n,el:a.el}', '{z:Z,k:a.k,n:a.n,el:a.el,kind:a.kind}');
 edit('node.textContent=text;if(node!==body.firstChild)body.prepend(node);','node.textContent=text+ashRetryTip(a);if(node!==body.firstChild)body.prepend(node);');
 const pool="let pool=BASES[slot];if(slot==='weapon'&&P&&P.cls&&chance(.75))";
 edit(pool,pool.replace('chance(.75)','(ashClassPrize||chance(.75))'));
 edit("if(tp.length)pool=tp;const B=wpick(pool,", "if(tp.length)pool=tp;if(ashClassPrize&&slot==='weapon')pool=ashAlternateFamily(pool,P.eq?.weapon?.m,tap030);const B=wpick(pool,");
 edit("label:'Mührü kır · 8 sn çift hasar · Nadir eşya'", "get label(){return T16('Mührü kır · ','Break seal · ')+group.left+T16(' düşman · 8 sn ×2 hasar · ',' foes · 8s ×2 damage · ')+(ashDescentSolo()?T16('Nadir sınıf silahı','Rare class weapon'):T16('Nadir eşya','Rare gear'));}");
 edit("dropItem(makeGear(Z.alvl+1,2),e.x,e.z);banner('Lejyon temizlendi','Nadir eşya düştü');",
 "dropItem(ashLegionPrize(),e.x,e.z);banner(T16('Lejyon temizlendi','Legion cleared'),ashDescentSolo()?T16('Nadir sınıf silahı düştü','Rare class weapon dropped'):T16('Nadir eşya düştü','Rare gear dropped'));");
 const clear='r.sk17=null;r.s17=null;r.skel17=null;const i=FPS17.rigs.indexOf(r);';
 edit(clear,'r.skel17?.dispose?.();'+clear);
 const emit='if(Math.abs(e.x-P.x)>16||Math.abs(e.z-P.z)>14)continue;e.a+=dt;';
 edit(emit,emit.replace('e.a+=dt;', "if(ashPressure.busy&&SET.q==='auto'&&(e.k==='flame'||e.k==='mist')&&((e.x-P.x)**2+(e.z-P.z)**2>64))continue;e.a+=dt;"));
 const i=s.lastIndexOf('})();\n</script>');
 if(i<0)throw Error('Missing game closure');
 return s.slice(0,i)+`
const ashDescent=ashCreateMastery();
ON.add('hit',ashDescent.hit,-2,'ash-descent');
{
 const original=tipHTML;
 tipHTML=function(it){
  const html=original.apply(this,arguments);
  if(it?.kind!=='gear'||it.slot!=='weapon'||!ashDescentSolo())return html;
  const hint=P.cls==='sovalye'?
   T16('Yarma → Ezici Darbe ile iki hedefi hizala. Bekleme kısalır.','Cleave → line up two foes with Crushing Blow to shorten recovery.'):
   T16('Kıvılcım → Buz Halkası ile iki hedef yakala. İkincisi yavaşlar.','Spark Bolt → catch two foes in Frost Ring to slow the second.');
  return html+'<p class="w626sub">'+hint+'</p>';
 };
}
`+s.slice(i);
}
