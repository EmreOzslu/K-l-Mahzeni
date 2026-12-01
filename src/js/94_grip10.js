/* ================= 1.0.6+ · Silah tutuşları: dik asa, yay çekişi/bırakış, iki elli arbalet nişanı + geri tepme + kurma, iki elli silahta sol el sapta; Ateş Topu şarjı ================= */
const GRIP10={k:{staffTilt:.22,twoX:.92,twoZ:.62,twoE:.55}};
{const _sw=setWeapon;setWeapon=function(r,m,col){_sw.apply(this,arguments);try{r.wm10=m||'sword';if(r.weapon)r.weapon.userData.rx10=r.weapon.rotation.x;}catch(e){}};}
const TWOH10={great:1,axe:1,scythe:1,hammer:1};
function shootAct10(a){return a==='shoot'||a==='xfire'||/^k_[ab]_/.test(a||'');}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!r||!r.knee10||!r.weapon||!r.wm10)return;try{
 const m=r.wm10,W=r.weapon,K=GRIP10.k,act=s.act,t=act&&s.actDur>0?clamp(s.actT/s.actDur,0,1):0;const rx0=W.userData.rx10||0;
 const local=typeof P!=='undefined'&&P&&r===P.rig;const chg=local&&CHG10.on?CHG10.c:0;
 if(r.roll10){W.rotation.x=rx0;}
 /* --- asa: sağ elde dik bilge tutuşu; büyüde uç hafif ileri eğilir, şarjda iki el kanalize --- */
 if(m==='staff'){if(chg>0){const w=Math.min(1,chg*4);const to=(o,k,v)=>{o[k]=o[k]+(v-o[k])*w;};to(r.armR.rotation,'x',-.95);to(r.armL.rotation,'x',-1.05);to(r.armL.rotation,'z',.32);to(r.armR.rotation,'z',-.18);to(r.chest.rotation,'x',-.06);
   r.elbowR.rotation.x=-(.55);r.elbowL.rotation.x=-(.95);}
  const pitch=r.armR.rotation.x+r.elbowR.rotation.x;const fw=act?Math.sin(t*Math.PI)*.45:0;W.rotation.x=rx0+(-Math.PI/2+K.staffTilt+fw)-pitch;}
 /* --- iki elli yakın dövüş: sol el sağ elin hemen altında sapı kavrar --- */
 else if(TWOH10[m]){r.armL.rotation.x=r.armR.rotation.x*K.twoX;r.armL.rotation.z=-r.armR.rotation.z-K.twoZ;r.elbowL.rotation.x=Math.min(r.elbowR.rotation.x,-K.twoE);W.rotation.x=rx0;}
 /* --- yay (sol el): çekişte sol kol hedefe düz, sağ el kirişi çene hizasına çeker; bırakışta geri tepme --- */
 else if(m==='bow'&&act&&shootAct10(act)){const draw=t<.3?smooth(t/.3):1,rel=t<.36?0:Math.min(1,(t-.36)/.12),fol=t>.36?1-Math.min(1,(t-.36)/.64):0;
  r.armL.rotation.x=-1.52;r.armL.rotation.z=.04;r.elbowL.rotation.x=-.04;r.chest.rotation.y+=.35;
  r.armR.rotation.x=lerp(-1.25,-1.5,draw)+rel*.12;r.armR.rotation.z=lerp(-.1,-.35,draw)-rel*.25*fol;r.elbowR.rotation.x=-lerp(.6,2.05,draw)*(1-rel*.55);W.rotation.x=rx0;}
 /* --- arbalet: iki elli nişan, atışta omuz tepmesi, sonra kısa kurma --- */
 else if(m==='xbow'&&act){const kick=t>.3&&t<.55?Math.sin((t-.3)/.25*Math.PI):0,rl=t>.6&&t<.95?Math.sin((t-.6)/.35*Math.PI):0;
  r.armL.rotation.x=-1.4+kick*.28+rl*.75;r.armR.rotation.x=-1.32+kick*.3;r.armL.rotation.z=-.25;r.armR.rotation.z=.12;r.elbowL.rotation.x=-(.25+rl*.6);r.elbowR.rotation.x=-.55;r.chest.rotation.x-=kick*.16;W.rotation.x=rx0;}
 else W.rotation.x=rx0;
 }catch(e){if(!r.err94){r.err94=1;console.warn('grip94',e);}}};}

/* ================= Şarjlı ateş (basılı tut): şimdilik Ateş Topu. Kısa basış = bugünkü normal atış; 1 sn tam şarj = 2× hasar, delici, büyük patlama ================= */
const CHG10={on:false,i:-1,t:0,c:0,fire:false,orb:null,snd:0};
const CHGSK10={c_atestopu:1};
function chgMult10(c){return 1+1.0*smooth(clamp((c-.15)/.85,0,1));}
{const _us=useSkill;useSkill=function(i){try{const key=P&&P.load&&P.load[i];
  if(!CHG10.fire&&key&&CHGSK10[key]&&INP.hold[i]&&!CHG10.on&&!P.dead&&!(P.roll>0)&&Z&&Z.kind!=='town'&&!(P.busy>0)){CHG10.on=true;CHG10.i=i;CHG10.t=0;CHG10.c=0;return false;}
  if(CHG10.on&&!CHG10.fire)return false;}catch(e){}return _us.apply(this,arguments);};}
function chgFire10(){const i=CHG10.i,c=CHG10.c;chgEnd10();const sk=SKILLS[P.load[i]];if(!sk)return;const k=chgMult10(c),full=c>=.95;
 const m0=sk.mult,p0=sk.p,np=Object.assign({},p0);if(full){np.pierce=Math.max(np.pierce||0,3);}if(np.expl)np.expl=p0.expl*(1+.5*smooth(clamp(c,0,1)));
 sk.mult=m0*k;sk.p=np;CHG10.fire=true;try{useSkill(i);}finally{sk.mult=m0;sk.p=p0;CHG10.fire=false;}
 if(full){try{shake(.18);flashFx(P.x,1.2,P.z,0xffa040,1.4,.2);sfx('crit');}catch(e){}}}
function chgEnd10(){CHG10.on=false;CHG10.i=-1;CHG10.t=0;CHG10.c=0;if(CHG10.orb)CHG10.orb.visible=false;}
XTICK.push(dt=>{if(!CHG10.on)return;if(!P||P.dead||P.roll>0||panelOpen()||!Z||Z.kind==='town'){chgEnd10();return;}
 CHG10.t+=dt;CHG10.c=Math.min(1.1,CHG10.t);if(!INP.hold[CHG10.i]){chgFire10();return;}
 /* asa ucunda büyüyen ışık çekirdeği */
 if(!CHG10.orb){CHG10.orb=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:0xff9a40,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(CHG10.orb);}
 const o=CHG10.orb,W=P.rig&&P.rig.weapon;o.visible=true;if(W){W.updateMatrixWorld(true);o.position.set(0,0,1.2).applyMatrix4(W.matrixWorld);}else o.position.set(P.x,1.4,P.z);
 const c=Math.min(1,CHG10.c),pul=1+Math.sin(T*22)*.08*c;o.scale.setScalar((.06+.22*c)*pul);o.material.color.setHex(c>=.95?0xffe0a0:0xff9a40);
 CHG10.snd-=dt;if(CHG10.snd<=0&&AU.ctx&&SET.sound){CHG10.snd=.11;try{tone(200+520*c,.12,'sine',.035+.03*c);}catch(e){}}
 if(c>=.95&&!CHG10.full){CHG10.full=1;try{sparks(o.position.x,o.position.y,o.position.z,[[1,.85,.5]],8,2,.3,.06);}catch(e){}}else if(c<.95)CHG10.full=0;});
{const _ms=mSpeed;mSpeed=function(){return _ms.apply(this,arguments)*(CHG10.on?.6:1);};}
