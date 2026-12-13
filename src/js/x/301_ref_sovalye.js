/* 301 · Kül Şövalyesi: on özgün vuruş aksanı. Aktör kökü, kılıç/avuçlar,
   hedefleme ve temas olayları animasyonun mevcut sahiplerinde kalır.
   Referans videolardan iskelet / klip / poz verisi alınmamıştır. */
const REF301=(()=>{
 // One row is pitch/twist/bank at the chest and counter-pitch/twist/bank
 // at the head, radians. Negative preparation and positive follow-through
 // use manually staged keys, not an identical sine across all attacks.
 const zero=[0,0,0,0,0,0];
 const bank={
  s_ezici:['pose',[
   [.21,[-.19,.07,.05,.12,-.04,-.03]], [.46,[.28,.025,-.05,-.16,-.016,.028]], [.62,[.23,-.018,-.061,-.12,.015,.034]], [.83,[.08,0,-.021,-.045,0,.011]]]],
  s_hamle:['leap',[
   [.16,[-.13,-.09,.075,.087,.06,-.05]], [.39,[-.065,.09,-.10,.055,-.054,.067]], [.69,[.10,.06,-.053,-.077,-.04,.041]], [.91,[.26,-.01,.085,-.15,.012,-.051]]]],
  s_kasirga:['whirl',[
   [.18,[.11,-.11,-.17,-.062,.069,.086]], [.37,[.071,.123,-.112,-.045,-.069,.067]], [.62,[.088,-.068,-.14,-.056,.04,.095]], [.83,[.10,.092,-.075,-.06,-.058,.042]], [.94,[.13,.044,.072,-.087,-.031,-.036]]]],
  s_alev:['pose',[
   [.16,[-.052,-.24,-.10,.045,.156,.057]], [.31,[-.089,-.19,-.08,.061,.12,.058]], [.49,[.101,.27,.12,-.075,-.15,-.067]], [.69,[.125,.19,.14,-.081,-.11,-.081]], [.86,[.052,.044,.044,-.035,-.029,-.036]]]],
  s_kalkan:['dash',[
   [.14,[.134,-.070,-.052,-.079,.055,.035]], [.39,[.22,-.13,-.071,-.133,.077,.048]], [.61,[.16,-.078,-.048,-.104,.054,.034]], [.83,[-.04,.02,.026,.034,-.018,-.016]]]],
  s_deprem:['pose',[
   [.17,[-.14,-.069,.029,.091,.042,-.021]], [.45,[.30,.015,.015,-.167,-.013,-.01]], [.62,[.165,-.014,-.027,-.097,.01,.014]], [.78,[.118,.016,.018,-.075,-.014,-.01]], [.90,[.039,.019,.011,-.027,-.01,-.009]]]],
  s_kanli:['pose',[
   [.18,[.09,.22,-.033,-.07,-.135,.024]], [.46,[.22,-.20,-.10,-.13,.13,.065]], [.66,[.24,-.24,-.10,-.139,.16,.075]], [.84,[.09,-.081,-.04,-.060,.06,.029]]]],
  s_demir:['pose',[
   [.16,[.15,-.04,.05,-.095,.022,-.035]], [.37,[.16,-.032,.028,-.068,.029,-.023]], [.55,[-.122,.013,-.032,.045,-.014,.027]], [.82,[-.071,.019,-.012,.036,-.016,.011]]]],
  s_kilic:['pose',[
   [.17,[-.066,-.20,.076,.039,.13,-.047]], [.33,[-.106,-.24,.09,.061,.15,-.054]], [.48,[.156,.15,-.06,-.095,-.09,.048]], [.68,[.11,.13,-.044,-.067,-.075,.032]], [.83,[.032,.051,-.025,-.029,-.029,.019]]]],
  s_gok:['pose',[
   [.11,[-.15,.024,-.035,.097,-.017,.024]], [.31,[-.17,-.03,-.046,.104,.027,.035]], [.47,[.20,.06,.054,-.103,-.039,-.033]], [.66,[.28,.029,.018,-.142,-.021,-.014]], [.84,[.07,0,-.013,-.045,0,.01]]]]
 };
 Object.values(bank).forEach(row=>{row[1].unshift([0,zero]);row[1].push([1,zero]);});
 const storage=new WeakMap();
 const unit=t=>Math.max(0,Math.min(1,t));
 function phase(p,kind){
  const skill=p.actSk;if(kind!=='pose'){
   const a=kind==='dash'?p.dashS:p[kind];
   if(!a||(a.s?.sk&&a.s.sk!==skill))return NaN;
   if(kind==='dash')return 1-a.t/.24;
   if(kind==='leap')return a.t/a.dur;
   return 1-a.t/((skill.p?.dur||2.4)*(a.s?.dur||1));
  }
  if(!p.act||!Number.isFinite(p.actDur)||p.actDur<=0||p.dashS||p.whirl||p.leap)return NaN;
  const t=unit(TEMAS272.phase(p)/p.actDur);
  // Put the authored visual strike on the existing event, never the reverse.
  // A buff/instant event simply uses cast progress.
  if(p.actContactStamp07!==p.actStamp||!(p.actContact07>0))return t;
  const hit=Math.max(.065,Math.min(.90,p.actContact07/p.actDur));
  return t<=hit?t/hit*.46:.46+(t-hit)/(1-hit)*.54;
 }
 function sample(key,t,out=[]){
  const v=bank[key]?.[1]; if(!v||!Number.isFinite(t))return null;
  t=unit(t);
  let i=1;while(i<v.length-1&&t>v[i][0])i++;
  const [a,x]=v[i-1],[b,y]=v[i],u=(t-a)/(b-a),s=u*u*(3-2*u);
  for(let k=0;k<6;k++)out[k]=x[k]+(y[k]-x[k])*s;
  return out;
 }
 function clear(r){
  const q=r&&storage.get(r);if(!q?.on)return;
  q.on=false;q.ch.quaternion.copy(q.c);q.hd.quaternion.copy(q.h);
 }
 function apply(p,r){
  if(!p||r!==p.rig||p.cls!=='sovalye'||MODE!=='play'||Z?.kind!=='dungeon'||
   SET.nf12||SET.motion180===false||KOR182.reduce.matches||!r.chest||!r.head||
   p.dead||p.riding||p.hurt>.20||p.roll>0||p.jump||r.roll10||p.ail?.frozen>0||p.act==='rollstrike')return;
  const key=p.actSk?.key,v=bank[key];if(!v)return;
  const t=phase(p,v[0]);if(!(t>0&&t<1))return;
  let q=storage.get(r);
  if(q?.on)return; // canonical tick calls clear before animRig
  if(!q){q={ch:r.chest,hd:r.head,c:r.chest.quaternion.clone(),h:r.head.quaternion.clone(),v:[],on:false};storage.set(r,q);}
  const f=sample(key,t,q.v);if(!f)return;
  q.on=true;q.c.copy(q.ch.quaternion);q.h.copy(q.hd.quaternion);
  const a=q.ch.rotation,b=q.hd.rotation,scale=(p.moving||0)>2.4?.68:1;
  a.x+=f[0]*scale;a.y+=f[1]*scale;a.z+=f[2]*scale;
  b.x+=f[3]*scale;b.y+=f[4]*scale;b.z+=f[5]*scale;
 }
 return {apply,clear,sample,keys:Object.freeze(Object.keys(bank))};
})();


/* Restore before the canonical rig samples again; apply before hand IK copies its output. */
{
 const before301=updatePlayerVisual,after301=ACRO281.apply;
 updatePlayerVisual=function(){
  REF301.clear(P?.rig);
  return before301.apply(this,arguments);
 };
 ACRO281.apply=function(r,p){
  const y=after301.apply(this,arguments);
  REF301.apply(p,r);
  return y;
 };
}
