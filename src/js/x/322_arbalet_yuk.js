/* 322 · Demir Arbaletçi. Cıvata'nın kısa tepkisi ve Saçma'nın daha ağır
   toparlanması gerçek oyun salımında başlar. Yalnız üst iskelet pozlanır. */
const ARBALET322={
 W:{spine_01:[.24,.10],spine_02:[.37,.24],spine_03:[.45,.55],neck_01:[-.22,-.29],head:[-.36,-.35]},
 pulse(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 type(sk){return sk===SKILLS.b_atis?1:sk===SKILLS.b_sacma?2:0;},
 profile(k,t,out){
  const heavy=k===2;
  // Salıma daha elverişli duruş; vuruş tetiklenmeden yüksek geri tepme yok.
  const ready=this.pulse(t,-.13,-.055,-.023,0);
  const impulse=this.pulse(t,-.012,heavy?.045:.023,heavy?.088:.037,heavy?.218:.111);
  const returnW=this.pulse(t,.065,heavy?.146:.105,heavy?.205:.135,heavy?.330:.207);
  out[0]=(heavy?.057:.023)*ready-(heavy?.217:.079)*impulse+(heavy?.084:.033)*returnW;
  out[1]=(heavy?.037:.014)*ready+(heavy?.054:.017)*impulse-(heavy?.037:.012)*returnW;
  out[2]=-(heavy?.087:.024)*impulse+(heavy?.030:.011)*returnW;
 },
 render(r,K,p){
  if(r.blast322)r.blast322.on=false;
  if(r!==p?.rig||p.cls!=='arbalet'||r.wm10!=='xbow'||MODE!=='play'||Z?.kind!=='dungeon'||!p.act||
    !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||
    p.dead||p.riding||p.hurt>0||p.roll>0||p.jump||p.leap||p.whirl||p.dashS||p.ail?.frozen||r.roll10||r.gm||CHG10.on||
    p.actContactStamp07!==p.actStamp||!(p.actContact07>0)||!(p.actDur>p.actContact07))return;
  const k=this.type(p.actSk);if(!k)return;
  // Düşük profilde doğal atış maskesi korunur; sendeleme/dönüş maskesiyle karışma.
  if(r.vA&&(k===1?!BASIC3.includes(r.vA.n):r.vA.n!=='v_savurus'))return;
  const t=TEMAS272.phase(p)-p.actContact07;if(!(t>-.13&&t<(k===2?.33:.207)))return;
  let S=r.blast322;if(!S||S.K!==K)S=r.blast322={K,v:new Float64Array(3),bones:K.bones.filter(b=>this.W[b.n]).map(b=>[b.b,this.W[b.n]])};
  S.on=true;S.tag=k;
  this.profile(k,t,S.v);
  const v=S.v,s=1-.29*ease180((p.moving||0)/2.4);
  for(const [bone,w] of S.bones){bone.rotateX(v[0]*w[0]*s);bone.rotateY(v[1]*w[1]*s);bone.rotateZ(v[2]*w[1]*s);}
 }
};
{const old322=applyBody180;applyBody180=function(r,K,p=P){
 const result=old322.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='arbalet')ARBALET322.render(r,K,p);
 return result;
};}
