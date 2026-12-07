/* ================= V1-14 · Kasaba sakinleri: piyon yerine insan silueti + iş döngüleri (prosedürel) =================
 Kale halkı (29_halk, 71 sakin) ve 98_town10 aktörleri kutu piyondu. Kahraman gövdesi 16 görünür sakinde FPS'i yerdi;
 bunun yerine düşman gövdelerindeki (dus35) kurulum anı geometri değişimi kullanılır: yuvarlak/incelen uzuv, torna gövde,
 boyun, köprücük, çene, kaş, dirsek, diz, ayak burnu. Parça sayısı az artar, 29_halk yine tek renk-köşe ağına birleştirir:
 çizim çağrısı değişmez. Üstüne sakin başına kıyafet çeşidi: saç ya da şapka, sakal, deri önlük, kadınlarda etek, yaşlıda kambur.
 98_town10 nöbetçileri: kalça-el duruşu (işçi/sığınmacılar 29_halk'ta; iş hareketleri orada). Kare başına new yok. Kapatma: SET.town35=false. */
function tn35on(){return !(typeof SET!=='undefined'&&SET.town35===false);}
/* buildRig'i dus35 geometri değişimiyle sar (rig29 ve tlMk10 içinde) */
function tnWrap35(fn,o){if(!tn35on()||typeof K35==='undefined'||K35.mesh!=null)return fn();K35.t='halk35';K35.rig='hum';K35.mesh=mesh;mesh=mesh35;K35.civ=o||{};
 try{return fn();}finally{mesh=K35.mesh;K35.mesh=null;K35.t=null;K35.rig=null;K35.civ=null;}}
K35.T.halk35=function(r,o,M,S,D){const c=K35.civ||{},k=(c.k!=null?c.k:c.i||0)|0,f=c.g==='f',hd=r.head,ch=r.chest;if(!hd||!ch)return;
 const cov=o.helm!=null||o.hood!=null;
 if(!cov){if(k%5===1){add35('cyl',D,hd,0,.15,0,.3,.018,.3);add35('cyl',D,hd,0,.21,0,.16,.11,.16);}/* geniş kenarlı şapka */
  else{add35('sph',D,hd,0,.035,-.022,.183,f?.19:.16,.19);if(f)add35('sph',D,hd,0,-.02,-.16,.08,.16,.06);}}/* saç / topuz */
 if(!f&&k%3===0)add35('rb',D,hd,0,-.13,.1,.12,.08,.07);/* sakal */
 if(k%4===2&&!f)add35('rb',D,ch,0,.08,.2,.3,.52,.025);/* deri önlük */
 if(f&&r.hips)add35('coneO',M,r.hips,0,-.25,0,.32,.55,.28);/* etek */
 if(c.old||k%11===7){ch.rotation.x+=.18;hd.position.z+=.04;}/* yaşlı kamburu */};
if(typeof rig29==='function'){const _r=rig29;rig29=function(o){if(o&&o.rig)return _r.apply(this,arguments);const a=arguments;return tnWrap35(()=>_r.apply(this,a),{k:o&&o.k,g:o&&o.g,old:o&&/yasli|ihtiyar|nine|dede/.test(o.job||'')});};}
{const _mk=tlMk10;tlMk10=function(def,i,z){const a=arguments,K=def&&def[0];return (K==='guard'||K==='work'||K==='ref')?tnWrap35(()=>_mk.apply(this,a),{i,g:i%3===1?'f':'m'}):_mk.apply(this,a);};}
/* nöbetçi duruşu (98_town10 aktörlerinde artık yalnız muhafız/köpek/at var; işçi ve sığınmacılar 29_halk'a geçti, onların iş hareketleri orada) */
{const _st=tlStep10;tlStep10=function(o,dt){_st.apply(this,arguments);if(!tn35on()||o.h29||o.kind!=='guard'||o.st!=='post')return;try{const r=o.rig;if(!r||!r.armR||!r.chest)return;const Tt=T+o.ph;
  r.armR.rotation.x=-.35;r.armR.rotation.z=-.15;r.armL.rotation.x=.1;r.armL.rotation.z=.55;r.chest.rotation.z=Math.sin(Tt*.3)*.04;}catch(e){}};}
