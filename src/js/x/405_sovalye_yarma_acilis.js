/* 405 · Kül Şövalyesi, Yarma'nın ikinci temas sonrası dönüşü.
   Atölye 355 ağır son hareketinin yalnız ortak omuz/baş dönüş hattı:
   gerçek editör GLB'sinden ölçülen yerel quaternionlar, mocap değil.
   214 hâlâ iki avuca sahip. Boy, büküm, erişim veya ekipman değişmez. */
const YARMA405=(()=>{
 // faz × 100; 3 omur, sağ/sol köprücük, boyun, baş; XYZW × 32767.
 const samples=[
  [44,8872,758,269,31533,-4607,810,278,32430,-513,2418,514,32670,508,-2667,24592,21484,624,2532,-24608,21478,7323,-679,-47,31931,-4368,-1241,63,32451],
  [48,8969,1121,312,31494,-4506,841,298,32443,837,3282,321,32590,497,-2628,24573,21511,604,2494,-24591,21503,7254,-709,-61,31946,-4787,-1529,83,32379],
  [52,9178,1357,361,31424,-4255,919,347,32475,1982,3885,254,32474,469,-2529,24525,21577,555,2399,-24548,21564,7083,-782,-99,31983,-5261,-1792,51,32292],
  [56,9331,1378,402,31377,-3934,1017,408,32512,2480,4004,404,32424,433,-2404,24465,21661,492,2278,-24493,21641,6864,-876,-147,32028,-5584,-1942,-23,32229],
  [60,9434,1350,437,31347,-3622,1111,465,32544,2780,4015,588,32396,397,-2282,24405,21741,430,2162,-24439,21715,6653,-968,-195,32069,-5834,-2059,-103,32178],
  [64,9443,1277,459,31347,-3399,1176,504,32565,2788,3919,768,32403,371,-2196,24363,21798,386,2079,-24401,21767,6502,-1033,-230,32098,-5939,-2108,-168,32155],
  [67,9380,1203,461,31369,-3340,1194,514,32570,2580,3785,870,32434,364,-2173,24352,21813,374,2057,-24390,21781,6462,-1051,-239,32105,-5893,-2087,-193,32165],
  [71,9256,1041,422,31412,-3394,1060,481,32570,2173,3308,837,32516,376,-2156,24364,21801,385,2051,-24399,21772,6502,-956,-215,32100,-5726,-1868,-177,32208],
  [75,9125,787,339,31459,-3524,737,401,32566,1734,2426,611,32625,407,-2114,24393,21772,413,2035,-24419,21750,6600,-727,-158,32087,-5508,-1429,-123,32269],
  [79,8958,468,234,31514,-3680,340,298,32557,1189,1327,327,32717,444,-2062,24429,21736,448,2016,-24445,21723,6721,-447,-89,32067,-5228,-891,-61,32335],
  [84,8730,87,120,31582,-3842,-82,186,32540,468,61,64,32764,483,-2007,24467,21697,484,1996,-24471,21694,6849,-151,-19,32043,-4866,-295,-4,32402],
  [88,8600,-82,79,31618,-3892,-217,149,32534,67,-444,36,32764,496,-1990,24480,21685,496,1990,-24480,21685,6890,-57,3,32034,-4683,-77,10,32431],
  [94,8430,-63,38,31664,-3990,-77,73,32523,-442,-226,50,32763,550,-2051,24475,21683,550,2051,-24475,21683,6890,-57,3,32034,-4567,-24,3,32447],
  [100,8315,0,0,31694,-4089,63,-2,32511,-788,82,10,32757,603,-2111,24469,21682,603,2111,-24469,21682,6890,-57,3,32034,-4513,0,0,32455]
 ];
 const joints=['spine_01','spine_02','spine_03','clavicle_r','clavicle_l','neck_01','head'];
 const q=new THREE.Quaternion(),tmp=new THREE.Quaternion();
 const goal=new THREE.Vector3(),toe=new THREE.Vector3(),pole=new THREE.Vector3();
 function prepare(K){
  const body=joints.map(j=>K.bones.find(e=>e.n===j)?.b);
  if(body.some(e=>!e?.parent)||K.sole?.length!==2)return null;
  const legs=K.sole.map(o=>leg180(K,o.f.name==='foot_l'?'l':'r'));
  if(legs.some((L,i)=>!L||L.f!==K.sole[i].f))return null;
  return {body,legs,from:Array.from({length:4},()=>new THREE.Quaternion()),ready:false,pin:new THREE.Vector3(),foot:-1,stamp:-1,active:false,w:0};
 }
 function pose(m,u,w){
  let i=0;while(i+2<samples.length&&u>samples[i+1][0])i++;
  const a=samples[i],b=samples[i+1],f=unit180((u-a[0])/(b[0]-a[0]));
  for(let j=0;j<joints.length;j++){
   const k=1+j*4;
   quat173(q,a,k).slerp(quat173(tmp,b,k),f);
   m.body[j].quaternion.slerp(q,w);
  }
  m.body[0].updateWorldMatrix(false,true);
 }
 function support(K,m,p,t,w){
  const F=K.sole;
  if(m.stamp!==p.actStamp){
   m.stamp=p.actStamp;m.foot=-1;m.ready=false;
   if(t>.13)return;
   let y=Infinity;
   for(let i=0;i<2;i++){
    toe.copy(F[i].fl).applyMatrix4(F[i].f.matrixWorld);
    if(toe.y<y){y=toe.y;m.foot=i;m.pin.copy(toe);}
   }
  }
  if(m.foot<0||!w)return;
  const o=F[m.foot],L=m.legs[m.foot];
  toe.copy(o.fl).applyMatrix4(o.f.matrixWorld).sub(m.pin);
  const d=toe.length(),gain=w*(1-ease180((d-.123)/.14));
  if(!(gain>0)||d<.002)return;
  goal.setFromMatrixPosition(o.f.matrixWorld).sub(toe);
  pole.setFromMatrixPosition(L.l.matrixWorld).sub(toe.setFromMatrixPosition(L.u.matrixWorld));
  solveLeg180(L,goal,gain,.129,pole);
 }
 // Mevcut Kül Kılıcı'nın, kombo bittiği ilk gerçek karedeki uyluk ve
 // diz dönüşleri. Sonunda ayaklar birbirini geçip bir karede ayrılmasın.
 const exit=[
  new THREE.Quaternion(.943843,.092114,-.256596,-.186638).normalize(),
  new THREE.Quaternion(.963201,-.025853,.264449,.040523).normalize(),
  new THREE.Quaternion(.215472,.247216,-.050335,.943357).normalize(),
  new THREE.Quaternion(.276623,-.241638,.070933,.927394).normalize()
 ];
 function floor(K){
  let y=Infinity;
  for(const f of K.sole)y=Math.min(y,toe.copy(f.fl).applyMatrix4(f.f.matrixWorld).y);
  return y;
 }
 function returnFeet(K,m,v,t){
  const q=m.from;
  if(t<=.33){
   for(const L of m.legs){
    const s=L.f.name==='foot_l'?0:1;
    q[s].copy(L.u.quaternion);q[s+2].copy(L.l.quaternion);
   }
   m.ready=t>.18&&v>.96;m.start=t;
   return;
  }
  if(!m.ready||!(v>0))return;
  const u=unit180((t-m.start)/(.988-m.start)),w=lerp(u,ease180(u),.27);
  const h=floor(K);
  for(let i=0;i<2;i++){
   const L=m.legs[i],s=L.f.name==='foot_l'?0:1;
   L.u.quaternion.slerp(tmp.copy(q[s]).slerp(exit[s],w),v);L.l.quaternion.slerp(tmp.copy(q[s+2]).slerp(exit[s+2],w),v);
   L.u.updateWorldMatrix(false,true);
  }
  const up=K.s.parent.matrixWorld.elements[5];
  if(up>.4){K.s.position.y+=clamp((h-floor(K))/up,-.105,.105);K.s.updateWorldMatrix(false,true);}
 }
 function step(r,K,p){
  let m=K.yarma405;if(m){m.w=0;m.active=false;}
  if(p!==P||p.rig!==r||!p.act||p.combo!==1||p.actSk!==SKILLS.s_yarma||
    r.m215?.stamp!==p.actStamp||r.m215.view?.act!=='c17_267_sword_1'||!DUEL279.owns()||
    !gate180(p,r)||SET.nf12||KOR182.reduce.matches||r.gm||p.hurt>0||CHG10.on||
    Z.kind!=='dungeon'||!CLS17.on||p.actContactStamp07!==p.actStamp||r.whiff324?.on||
    r.vA&&!BASIC3.includes(r.vA.n)||r.wm10!=='sword'||p.eq?.weapon?.base!=='Kül Kılıcı'||
    !r.weapon?.visible||r.weapon.parent!==r.handR||r.shield?.visible||r.book2?.visible||r.weaponL10?.visible||
    !K.s?.visible||K!==r.kg170||VK72.cur||VK72.preview)return;
  const hit=currentCast271;
  if(!hit?.confirmed||hit.fin||hit.stamp!==p.actStamp||hit.r!==r||hit.z!==Z||hit.w!==r.weapon||
   hit.cast?.sk!==p.actSk||hit.cast.combo!==1||!TRACE271.will(hit.cast))return;
  const at=p.actContact07,span=p.actDur-at,t=(p.actT-at)/span;
  if(!(at>0&&span>.19&&t>=0&&t<1))return;
  if(m===undefined)m=K.yarma405=prepare(K);
  if(!m||m.stamp!==p.actStamp&&t>.13)return;
  const v=T>hit.impact?1-ease180(((p.moving||0)-.35)/1.1):0;
  const w=.92*v*ease180((t-.019)/.215)*(1-ease180((t-.60)/.37));
  if(t<=.33)support(K,m,p,t,v*ease180((t-.032)/.17));
  returnFeet(K,m,v,t);
  if(t>.33&&t<.57)support(K,m,p,t,.74*v*(1-ease180((t-.33)/.24)));
  if(!(w>0))return;
  pose(m,44+56*unit180((TEMAS272.phase(p)-at)/span),w);
  m.active=true;m.w=w;
 }
 return {step};
})();
{const before405=applyStance180;applyStance180=function(r,K,p=P){
 const out=before405.apply(this,arguments);
 if(p?.cls==='sovalye'&&K?.bones&&r&&(p.actSk===SKILLS.s_yarma||K.yarma405))YARMA405.step(r,K,p);
 return out;
};}
