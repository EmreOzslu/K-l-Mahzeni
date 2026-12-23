/* ================= 1.0.6+ · Animasyon: kırbaç zinciri (kalça → göğüs → kol → dirsek faz kayması) ve sınıfa özel takla ================= */
/* hazırlıkta dirsek kurulur, patlamada açılır (kırbaç), takipte yumuşar; kalça göğüsten ~80 ms önce döner. Hepsi zarflı: başta/sonda sıçrama yok. */
const WHIP10={two:{}};
function twoH10(k){let v=WHIP10.two[k];if(v==null){const ks=ANIMS[k];v=WHIP10.two[k]=!!(ks&&ks.some(f=>f[1]&&f[1].aL!==undefined&&f[1].aL<-1.3));}return v;}
function whipElbow10(t){if(t<.22)return 1.05*smooth(t/.22);if(t<.36)return lerp(1.05,.02,1-Math.pow(1-(t-.22)/.14,3));return lerp(.02,.22,(t-.36)/.64);}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!r||!r.knee10||!dt)return;try{
 /* --- kırbaç --- */
 if(s.act&&ANIMS[s.act]&&s.actDur>0){const t=clamp(s.actT/s.actDur,0,1);const w=t>.88?(1-t)/.12:1;
  const keys=ANIMS[s.act],foot=Number.isFinite(s.actFeetT)?clamp(s.actFeetT/s.actDur,0,1):t;
  const lead=Math.min(1,foot+.08/s.actDur),fw=foot>.88?(1-foot)/.12:1;
  let hl=0;if(lead!==foot){const cy=poseAt(keys,foot,'chY')||0,ly=poseAt(keys,lead,'chY')||0;hl=(ly-cy)*.45*fw;}
  r.hips.rotation.y+=hl;r.chest.rotation.y-=hl*.75;
  const e=whipElbow10(t);const bR=-r.elbowR.rotation.x;r.elbowR.rotation.x=-(bR+(e-bR)*w);
  if(twoH10(s.act)){const bL=-r.elbowL.rotation.x;r.elbowL.rotation.x=-(bL+(e*.85-bL)*w);}}
 /* --- sınıfa özel takla (yalnız yerel oyuncu; Avcı klasik akrobatik perendeyi korur) --- */
 const local=typeof P!=='undefined'&&P&&r===P.rig;
 if(local&&P.roll>0&&!r.gm){const cls=P.cls;if(cls==='avci')return;
  const rk=clamp(1-P.roll/.34,0,1),tk=Math.sin(rk*Math.PI),w=Math.min(1,rk/.15,(1-rk)/.22);const B=r.body,Y=r.yaw;
  B.rotation.x=0;B.scale.set(1,1,1);Y.position.set(0,0,0);
  const to=(o,k,v)=>{o[k]=o[k]+(v-o[k])*w;};
  if(cls==='sovalye'){/* omuz atılması: alçak, sol omuz önde, kollar toplu */
   to(r.chest.rotation,'y',-.75);to(r.chest.rotation,'x',.42);to(r.armL.rotation,'x',-.35);to(r.armL.rotation,'z',.15);to(r.armR.rotation,'x',.35);
   to(r.kneeL.rotation,'x',.55);to(r.kneeR.rotation,'x',.4);Y.position.y=.04*tk;}
  else if(cls==='cadi'){/* faz kayması: yerden hafif kalkıp süzülür, kollar geride */
   to(r.chest.rotation,'x',-.12);to(r.armL.rotation,'x',.85);to(r.armR.rotation,'x',.85);to(r.armL.rotation,'z',.55);to(r.armR.rotation,'z',-.55);
   to(r.legL.rotation,'x',.18);to(r.legR.rotation,'x',.26);to(r.kneeL.rotation,'x',.35);to(r.kneeR.rotation,'x',.45);Y.position.y=.2*tk;to(r.hips.rotation,'x',-.11);to(r.head.rotation,'x',.075);}
  else if(cls==='rahip'){/* gölge süzülmesi: öne eğik, kollar açık geride, gövde basık */
   to(r.chest.rotation,'x',.5);to(r.armL.rotation,'x',.7);to(r.armR.rotation,'x',.7);to(r.armL.rotation,'z',.75);to(r.armR.rotation,'z',-.75);
   to(r.kneeL.rotation,'x',.57);to(r.kneeR.rotation,'x',.54);to(r.hips.rotation,'x',.15);to(r.head.rotation,'x',-.26);}
  else if(cls==='arbalet'){/* geri tepmeli kayma: ayaklar önde, gövde geride, arbalet yukarıda */
   to(r.chest.rotation,'x',-.42);to(r.legL.rotation,'x',-1.05);to(r.kneeL.rotation,'x',.12);to(r.legR.rotation,'x',-.35);to(r.kneeR.rotation,'x',1.15);
   to(r.armL.rotation,'x',-1);to(r.armR.rotation,'x',-1.1);Y.position.y=-.2*tk;}
  r.tr10=(r.tr10||0)-dt;if(r.tr10<=0&&typeof smoke==='function'&&cls!=='sovalye'){r.tr10=.06;smoke(P.x,cls==='cadi'?.5:.25,P.z,2,cls==='cadi'?[.25,.4,.85]:cls==='rahip'?[.14,.02,.05]:[.12,.1,.08],.45,.5);}}
 }catch(e){if(!r.err93){r.err93=1;console.warn('anim93',e);}}};}
