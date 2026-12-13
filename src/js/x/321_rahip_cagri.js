/* 321 · İskelet çağrıları aynı omuz vuruşunu paylaşmaz. Tırpanın iki eli,
   kalça/ayaklar ve canlı çağrı saati bu GLB katmanının dışında kalır. */
const RITUAL321={
 weight:{spine_01:[.25,.16],spine_02:[.36,.32],spine_03:[.48,.52],neck_01:[-.25,-.31],head:[-.32,-.39]},
 kind(sk){return sk===SKILLS.r_iskelet?1:sk===SKILLS.r_buyucu?2:0;},
 env(t,a,b,c,d){return ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));},
 pose(k,t,v){
  // Çağrı motoru anında tetiklenir. Oyuncuyu bekletmeden yalnız bedendeki
  // ağırlık dalgasını ilk çizimlerden sonra yükselt.
  const prep=this.env(t,0,.105,.18,.35),push=this.env(t,.025,k===1?.20:.32,k===1?.28:.48,k===1?.53:.69);
  const rest=this.env(t,.26,.57,.66,.98),late=this.env(t,.39,.57,.71,.98);
  if(k===1){v[0]=.082*prep+.195*push-.084*rest;v[1]=-.095*prep+.154*push-.070*late;v[2]=-.054*prep+.065*push-.018*rest;}
  else{v[0]=.044*prep-.165*push+.055*rest;v[1]=.110*prep-.124*push+.045*late;v[2]=.042*prep-.066*push+.024*rest;}
 },
 apply(r,K,p){
  if(r.ritual321)r.ritual321.on=false;
  if(r!==p?.rig||p.cls!=='rahip'||MODE!=='play'||Z?.kind!=='dungeon'||!p.act||p.act==='rollstrike'||
    !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||
    p.dead||p.riding||p.hurt>0||p.roll>0||p.jump||p.leap||p.whirl||p.dashS||p.ail?.frozen||r.roll10||r.vA||r.gm||CHG10.on||
    p.actContactStamp07!==p.actStamp||p.actContact07!==0||!(p.actDur>0))return;
  const k=this.kind(p.actSk);if(!k)return;
  const t=TEMAS272.phase(p)/p.actDur;
  if(!(t>0&&t<.98))return;
  let S=r.ritual321;
  if(!S||S.K!==K)S=r.ritual321={K,v:new Float64Array(3),bones:K.bones.filter(b=>this.weight[b.n]).map(b=>[b.b,this.weight[b.n]])};
  const v=S.v;this.pose(k,t,v);
  const w=1-.30*ease180((p.moving||0)/2.4);
  S.on=true;S.tag=k;
  for(let j=0;j<S.bones.length;j++){
   const [b,a]=S.bones[j];b.rotateX(v[0]*a[0]*w);b.rotateY(v[1]*a[1]*w);b.rotateZ(v[2]*a[1]*w);
  }
 }
};
{const base321=applyBody180;applyBody180=function(r,K,p=P){
 const o=base321.apply(this,arguments);if(r&&K?.bones&&p?.cls==='rahip')RITUAL321.apply(r,K,p);return o;
};}
