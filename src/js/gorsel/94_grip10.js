/* ================= 1.0.6+ · Silah tutuşları: dik asa, yay çekişi/bırakış, iki elli arbalet nişanı + geri tepme + kurma, iki elli silahta sol el sapta; Ateş Topu şarjı ================= */
const GRIP10={k:{staffTilt:.22,twoX:.92,twoZ:.62,twoE:.55}};
{const _sw=setWeapon;setWeapon=function(r,m,col){_sw.apply(this,arguments);try{r.wm10=m||'sword';if(r.weapon)r.weapon.userData.rx10=r.weapon.rotation.x;if(r.knee10&&r.bowHand)r.bowHand=false;/* 10_main beklemede sol kolu ezmesin; tutuşu 94 yönetir */}catch(e){}};}
const TWOH10={great:1,axe:1,scythe:1,hammer:1,spear:1};
/* iki kemikli düzlemsel IK: göğüs-yerel hedef [x,y,z] → omuz eğimi (x), yana açılım (z), dirsek bükümü; kol 0,3 + ön kol 0,3 */
function ik10(r,arm,elb,T){if(!T||!arm||!elb)return;const sx=arm.position.x,sy=arm.position.y,sz=arm.position.z;const lx=T[0]-sx,f=T[2]-sz,d=sy-T[1];
 const D=Math.min(.595,Math.max(.12,Math.hypot(f,d,lx))),a=.3,b=.3;const eps=Math.acos(clamp((a*a+b*b-D*D)/(2*a*b),-1,1)),al=Math.acos(clamp((a*a+D*D-b*b)/(2*a*D),-1,1));
 const beta=Math.atan2(f,Math.max(.001,Math.hypot(d,0)))+(d<0?0:0);const phi=Math.atan2(f,d)-al;arm.rotation.set(-phi,0,Math.asin(clamp(lx/D,-.9,.9)));elb.rotation.set(-(Math.PI-eps),0,0);}
/* silahın dünya yönünü göğse kilitle: kol nasıl dönerse dönsün arbalet yatay/ileri, yay dik kalır */
const GQ10={c:new THREE.Quaternion(),p:new THREE.Quaternion(),w0:new THREE.Quaternion(),e:new THREE.Euler()};
function gripLock10(r,W){if(!W.parent)return;/* r147 getWorldQuaternion iki üst zinciri zaten günceller. */r.chest.getWorldQuaternion(GQ10.c);W.parent.getWorldQuaternion(GQ10.p);
 GQ10.w0.setFromEuler(GQ10.e.set(W.userData.rx10||0,0,0));W.quaternion.copy(GQ10.p.invert().multiply(GQ10.c).multiply(GQ10.w0));}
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
 /* --- yay ve arbalet: silahın yönü kola değil gövdeye (göğüs) kilitli; eller iki kemikli IK ile hedef noktaya gider (beklerken, yürürken, atarken) --- */
 else if(m==='bow'||m==='xbow'){const sw=s.spd>0?Math.sin(r.ph||0):0,a2=clamp((s.spd||0)/2.4,0,1);let L,Rt;
  if(m==='xbow'){/* dipçik sağ omuz boşluğunda, sağ el kabzada, sol el kundağın altında; atışta omuz tepmesi, sonra sol elle kurma */
   const release=act&&(!local||MODE!=='play'||SKILLPOSE279.release(P.cls,P.actSk)!==false);
   const kick=release&&t>.3&&t<.55?Math.sin((t-.3)/.25*Math.PI):0,rl=release&&t>.6&&t<.95?Math.sin((t-.6)/.35*Math.PI):0,low=act?0:.06+a2*.04;
   Rt=[.15,.5-low+kick*.05,.16-kick*.06];L=rl>0?[.02,.34-rl*.12,.3]:[.07,.48-low+kick*.05,.44-kick*.06];r.chest.rotation.x-=kick*.14;}
  else{/* sol kol yayı ileri uzatır; atışta sağ el kirişi çene hizasına çeker, bırakışta geri teper */
   const draw=act&&shootAct10(act)?(t<.3?smooth(t/.3):t<.36?1:Math.max(0,1-(t-.36)/.2)):0,rel=act&&t>=.36&&t<.6?Math.sin((t-.36)/.24*Math.PI):0;
   L=draw>0||act?[-.14,.56,.56]:[-.2,.12+sw*.03,.2];Rt=draw>0?[lerp(.1,.04,draw),lerp(.4,.66,draw),lerp(.42,.1,draw)-rel*.08]:(act?[.12,.45,.35]:null);if(draw>0)r.chest.rotation.y+=.3*draw;}
  ik10(r,r.armL,r.elbowL,L);if(Rt)ik10(r,r.armR,r.elbowR,Rt);gripLock10(r,W);}
 else W.rotation.x=rx0;
 }catch(e){if(!r.err94){r.err94=1;console.warn('grip94',e);}}};}

/* ================= Şarjlı ateş: Ateş Topu. Tek dokunuş = kibrit, asa meşale olur (999); basılı tut = şarj, bırakınca atılır. 1 sn tam şarj = 2,8× hasar, delici, büyük patlama.
   Art arda basarak atılamadığı için tam şarjın payı 2×'ten 2,8×'e çıktı. ?c999=0: kısa basış eski normal atış ================= */
const CHG10={on:false,i:-1,t:0,c:0,fire:false,orb:null,snd:0,q:null};
const CHGSK10={c_atestopu:1};
const mes10=()=>typeof MES999!=='undefined'&&MES999.AK;
function chgMult10(c){return 1+(mes10()?1.8:1)*smooth(clamp((c-.15)/.85,0,1));}
{const _us=useSkill;useSkill=function(i){try{const key=P&&P.load&&P.load[i];
  if(!CHG10.fire&&key&&CHGSK10[key]&&!(typeof DIKIS870!=='undefined'&&DIKIS870.at)/* dikiş kendi taşıyıcısını atar: şarj da kibrit de değil */&&!CHG10.on&&!P.dead&&!(P.roll>0)&&Z&&Z.kind!=='town'){
   if(chgHeld10(i)){if(!(P.busy>0)){chgStart10(i,null);return false;}}
   else if(mes10()&&!P.riding){MES999.kibrit();return false;}}
  if(CHG10.on&&!CHG10.fire)return false;}catch(e){}return _us.apply(this,arguments);};}
/* düğme hâlâ basılı mı: tuş/gamepad, sağ tık (1. yuva), sol tık (0. yuva) ya da dokunmatik düğmenin kendi hareketi (60_final q) */
function chgHeld10(i){return CHG10.q?AIMO.grab===CHG10.q:!!(INP.hold[i]||i===1&&INP.rDown||i===0&&(INP.auto0||INP.mDown&&INP.forceAtk));}
function chgStart10(i,q){CHG10.on=true;CHG10.i=i;CHG10.t=0;CHG10.c=0;CHG10.q=q;}
/* parmak kalktı: kısa basış kibrit, uzun basış atış */
function chgRelease10(){if(mes10()&&CHG10.t<MES999.ESIK){chgEnd10();MES999.kibrit();return false;}return chgFire10();}
function chgFire10(){const i=CHG10.i,c=CHG10.c;chgEnd10();const sk=SKILLS[P.load[i]];if(!sk)return;const k=chgMult10(c),full=c>=.95;
 const m0=sk.mult,p0=sk.p,np=Object.assign({},p0);if(full){np.pierce=Math.max(np.pierce||0,3);}if(np.expl)np.expl=p0.expl*(1+.5*smooth(clamp(c,0,1)));
 sk.mult=m0*k;sk.p=np;let r=false;CHG10.fire=true;try{r=useSkill(i);}finally{sk.mult=m0;sk.p=p0;CHG10.fire=false;}
 if(full&&r!==false){try{shake(.18);flashFx(P.x,1.2,P.z,0xffa040,1.4,.2);sfx('crit');}catch(e){}}return r;}
function chgEnd10(){CHG10.on=false;CHG10.q=null;CHG10.i=-1;CHG10.t=0;CHG10.c=0;if(CHG10.orb)CHG10.orb.visible=false;}
XTICK.push(dt=>{if(!CHG10.on)return;if(!P||P.dead||P.roll>0||panelOpen()||!Z||Z.kind==='town'){chgEnd10();return;}
 CHG10.t+=dt;CHG10.c=Math.min(1.1,CHG10.t);if(!chgHeld10(CHG10.i)){if(CHG10.q)chgEnd10();else chgRelease10();return;}if(CHG10.i===0&&CHG10.c>=1){chgFire10();return;}
 if(mes10()&&CHG10.t<.12)return;/* dokunuş olabilir: şarj görseli henüz çıkmaz */
 /* asa ucunda büyüyen ışık çekirdeği */
 if(!CHG10.orb){CHG10.orb=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:0xff9a40,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(CHG10.orb);}
 const o=CHG10.orb,W=P.rig&&P.rig.weapon;o.visible=true;if(W){W.updateMatrixWorld(true);o.position.set(0,0,1.2).applyMatrix4(W.matrixWorld);}else o.position.set(P.x,1.4,P.z);
 const c=Math.min(1,CHG10.c),pul=1+Math.sin(T*22)*.08*c;o.scale.setScalar((.06+.22*c)*pul);o.material.color.setHex(c>=.95?0xffe0a0:0xff9a40);
 CHG10.snd-=dt;if(CHG10.snd<=0&&AU.ctx&&SET.sound){CHG10.snd=.11;try{tone(200+520*c,.12,'sine',.035+.03*c);}catch(e){}}
 if(c>=.95&&!CHG10.full){CHG10.full=1;try{sparks(o.position.x,o.position.y,o.position.z,[[1,.85,.5]],8,2,.3,.06);}catch(e){}}else if(c<.95)CHG10.full=0;});
{const _ms=mSpeed;mSpeed=function(){return _ms.apply(this,arguments)*(CHG10.on?.6:1);};}
