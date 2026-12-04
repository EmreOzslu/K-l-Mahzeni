/* ================= V1-14 · Kasaba sakinleri: piyon yerine insan silueti + iş döngüleri (prosedürel) =================
 Kale halkı (29_halk, 71 sakin) ve 98_town10 aktörleri kutu piyondu. Kahraman gövdesi 16 görünür sakinde FPS'i yerdi;
 bunun yerine düşman gövdelerindeki (dus35) kurulum anı geometri değişimi kullanılır: yuvarlak/incelen uzuv, torna gövde,
 boyun, köprücük, çene, kaş, dirsek, diz, ayak burnu. Parça sayısı az artar, 29_halk yine tek renk-köşe ağına birleştirir:
 çizim çağrısı değişmez. Üstüne sakin başına kıyafet çeşidi: saç ya da şapka, sakal, deri önlük, kadınlarda etek, yaşlıda kambur.
 98_town10 işçileri: çekiç (vuruş anı gövde öne + kıvılcım) ya da süpürge; tezgâhta pazarlık eli; ateşte el ovuşturma;
 nöbetçi kalça-el duruşu; yakın iki boşta sakin yüz yüze sohbet. Kare başına new yok. Kapatma: SET.town35=false. */
function tn35on(){return !(typeof SET!=='undefined'&&SET.town35===false);}
/* buildRig'i dus35 geometri değişimiyle sar (rig29 ve tlMk10 içinde) */
function tnWrap35(fn,o){if(!tn35on()||typeof K35==='undefined'||K35.mesh!=null)return fn();K35.t='halk35';K35.rig='hum';K35.mesh=mesh;mesh=mesh35;K35.civ=o||{};
 try{return fn();}finally{mesh=K35.mesh;K35.mesh=null;K35.t=null;K35.rig=null;K35.civ=null;}}
K35.T.halk35=function(r,o,M,S,D){const c=K35.civ||{},k=(c.k!=null?c.k:c.i||0)|0,f=c.g==='f',hd=r.head,ch=r.chest;if(!hd||!ch)return;
 const cov=o.helm!=null||o.hood!=null;
 if(!cov){if(k%5===1){add35('cyl',D,hd,0,.15,0,.3,.018,.3);add35('cyl',D,hd,0,.21,0,.16,.11,.16);}/* geniş kenarlı şapka */
  else{add35('sph',D,hd,0,.06,-.035,.2,f?.2:.17,.2);if(f)add35('sph',D,hd,0,-.02,-.16,.08,.16,.06);}}/* saç / topuz */
 if(!f&&k%3===0)add35('rb',D,hd,0,-.13,.1,.12,.08,.07);/* sakal */
 if(k%4===2&&!f)add35('rb',D,ch,0,.08,.2,.3,.52,.025);/* deri önlük */
 if(f&&r.hips)add35('coneO',M,r.hips,0,-.25,0,.32,.55,.28);/* etek */
 if(c.old||k%11===7){ch.rotation.x+=.18;hd.position.z+=.04;}/* yaşlı kamburu */};
if(typeof rig29==='function'){const _r=rig29;rig29=function(o){if(o&&o.rig)return _r.apply(this,arguments);const a=arguments;return tnWrap35(()=>_r.apply(this,a),{k:o&&o.k,g:o&&o.g,old:o&&/yasli|ihtiyar|nine|dede/.test(o.job||'')});};}
{const _mk=tlMk10;tlMk10=function(def,i,z){const a=arguments,K=def&&def[0];const o=(K==='guard'||K==='work'||K==='ref')?tnWrap35(()=>_mk.apply(this,a),{i,g:i%3===1?'f':'m'}):_mk.apply(this,a);
 try{if(tn35on()&&o&&o.rig&&o.kind==='work'&&!o.carry&&o.rig.handR){o.job35=i%2?'sweep':'hammer';
   if(!TN35.tw){TN35.tw=mkMat(0x5a3e22);TN35.tm=mkMat(0x5a5a62,{m:.7,r:.4});}
   if(o.job35==='hammer'){add35('cyl',TN35.tw,o.rig.handR,0,-.62,.12,.018,.38,.018,Math.PI/2);add35('rb',TN35.tm,o.rig.handR,0,-.62,.32,.07,.07,.14);}
   else{add35('cyl',TN35.tw,o.rig.handR,0,-.62,0,.018,1.3,.018);add35('cone',TN35.tw,o.rig.handR,0,-1.3,0,.1,.22,.06,Math.PI);}}}catch(e){}return o;};}
const TN35={tw:null,tm:null};
function tnFace35(r,x,z,o,dt){const f=Math.atan2(x-o.x,z-o.z);r.yaw.rotation.y+=angDiff(f,r.yaw.rotation.y)*Math.min(1,dt*3);}
{const _st=tlStep10;tlStep10=function(o,dt){_st.apply(this,arguments);if(!tn35on()||o.h29)return;try{const r=o.rig;if(!r||!r.armR||!r.chest)return;const k=o.kind;if(k!=='work'&&k!=='ref'&&k!=='guard')return;
  if(o.st!=='idle'&&o.st!=='post')return;const Tt=T+o.ph;
  if(k==='guard'){if(o.st==='post'){r.armR.rotation.x=-.35;r.armR.rotation.z=-.15;r.armL.rotation.x=.1;r.armL.rotation.z=.55;r.chest.rotation.z=Math.sin(Tt*.3)*.04;}return;}
  if(o.tag==='work'||o.tag==='dock'){const j=o.job35||'lift';
   if(j==='hammer'){const c=(Tt*1.1)%1,up=c<.62?c/.62:1-(c-.62)/.38*1.6,a=Math.max(0,Math.min(1,up));r.armR.rotation.x=-.4-2.2*a*a;r.armL.rotation.x=-.6;r.chest.rotation.x=.12+(c>.62&&c<.72?.22:0)-.1*a;
    if(c>.62&&c<.68){if(!o.sp35&&o.root.visible&&typeof sparks==='function'){o.sp35=1;try{sparks(o.x+Math.sin(r.yaw.rotation.y)*.5,.55,o.z+Math.cos(r.yaw.rotation.y)*.5,[[1,.6,.2]],4,1.4,.35,.04);}catch(_){}}}else if(c<.5)o.sp35=0;}
   else if(j==='sweep'){const s=Math.sin(Tt*2.4);r.armR.rotation.x=-.7;r.armL.rotation.x=-.9;r.armR.rotation.z=-.2;r.armL.rotation.z=.3;r.chest.rotation.y=s*.35;r.chest.rotation.x=.25;}
   else{const c=(Tt*.45)%1,a=c<.5?Math.sin(c*2*Math.PI):0;r.body.position.y=-.28*a;if(r.legL){r.legL.rotation.x=-.9*a;r.legR.rotation.x=-.9*a;}r.chest.rotation.x=.5*a;r.armR.rotation.x=r.armL.rotation.x=-.9-.5*a;}}
  else if(o.tag==='stall'||o.tag==='market'){const g=Math.sin(Tt*1.7);r.armR.rotation.x=-.8+g*.35;r.armR.rotation.z=-.3+Math.sin(Tt*2.9)*.2;r.armL.rotation.x=-.2;if(r.head)r.head.rotation.x=Math.sin(Tt*.9)*.1;}
  else if(o.tag==='fire'){const s=Math.sin(Tt*7)*.12;r.armL.rotation.z=.25+s;r.armR.rotation.z=-.25+s;r.chest.rotation.x=.08;}
  else if(k==='ref'){let m=null;for(const q of TL10.act){if(q===o||!q.rig||q.h29||q.kind==='dog'||q.kind==='horse')continue;if(q.st!=='idle'||Math.abs(q.x-o.x)+Math.abs(q.z-o.z)>2.6)continue;m=q;break;}
   if(m){tnFace35(r,m.x,m.z,o,dt);if(Math.sin(Tt*.5)>0){r.armR.rotation.x=-.6+Math.sin(Tt*3.1)*.3;r.armR.rotation.z=-.2;}else{r.armL.rotation.z=.5;r.armR.rotation.z=-.5;r.armL.rotation.x=r.armR.rotation.x=-.15;}}}
 }catch(e){}};}
