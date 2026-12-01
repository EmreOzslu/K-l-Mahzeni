/* ================= v1.6 · 15 OYUNCU + 15 DÜŞMAN ANİMASYONU (anahtar kareli, ANIMS biçiminde) ================= */
const K=(t,o)=>[t,o];
const PANM={
 v_balyoz:[K(0,{}),K(.3,{aL:-3,aR:-3,chX:-.35,y:.08,hd:-.2,e:'out'}),K(.42,{aL:.6,aR:.6,chX:.65,fw:.25,lg:.5,y:-.1,e:'snap'}),K(1,{})],
 v_savurus:[K(0,{}),K(.25,{aR:-1.6,aRz:-.9,chY:1.1,e:'out'}),K(.45,{aR:-.3,aRz:.5,chY:-1.2,fw:.2,e:'snap'}),K(1,{})],
 v_kasirga:[K(0,{}),K(.15,{aL:-1.4,aR:-1.4,aLz:1.1,aRz:-1.1,lg:.3}),K(.85,{aL:-1.4,aR:-1.4,aLz:1.1,aRz:-1.1,sp:6.28*2,lg:.3}),K(1,{sp:6.28*2})],
 v_sicrama:[K(0,{}),K(.25,{lg:.6,y:-.12,aL:.6,aR:.6}),K(.5,{y:.9,aL:-2.8,aR:-2.8,chX:-.3,e:'out'}),K(.7,{y:0,aL:.7,aR:.7,chX:.7,lg:.7,e:'snap'}),K(1,{})],
 v_saplama:[K(0,{}),K(.25,{aR:-.2,chY:.5,fw:-.12,e:'out'}),K(.4,{aR:-1.55,aRz:0,chY:-.3,fw:.38,lg:.4,chX:.25,e:'snap'}),K(1,{})],
 v_capraz:[K(0,{}),K(.2,{aL:-2.3,aR:-2.3,aLz:.7,aRz:-.7,e:'out'}),K(.4,{aL:.4,aR:.4,aLz:-.6,aRz:.6,chX:.4,fw:.18,e:'snap'}),K(1,{})],
 v_kalkan:[K(0,{}),K(.25,{aL:-1.3,aLz:.2,chY:-.4,fw:-.1}),K(.4,{aL:-1.5,chY:.2,fw:.45,lg:.4,chX:.2,e:'snap'}),K(1,{})],
 v_nara:[K(0,{}),K(.3,{aL:-2.6,aR:-2.6,aLz:.6,aRz:-.6,chX:-.45,hd:-.5,lg:.25,e:'out'}),K(.8,{aL:-2.7,aR:-2.7,aLz:.7,aRz:-.7,chX:-.5,hd:-.55}),K(1,{})],
 v_dokuma:[K(0,{}),K(.25,{aL:-1.7,aR:-1.7,aLz:.9,aRz:-.9,chX:-.2}),K(.5,{aL:-2.4,aR:-.9,aLz:.2,aRz:-1.2,chY:.4}),K(.75,{aL:-.9,aR:-2.4,aLz:1.2,aRz:-.2,chY:-.4}),K(1,{})],
 v_yaryar:[K(0,{}),K(.3,{aR:-2.9,chX:-.3,y:.05,e:'out'}),K(.5,{aR:.9,chX:.9,lg:.9,y:-.25,fw:.2,e:'snap'}),K(.8,{aR:.9,chX:.85,lg:.85,y:-.25}),K(1,{})],
 v_firlat:[K(0,{}),K(.35,{aR:-2.6,aRz:-.4,chY:.7,fw:-.12,e:'out'}),K(.5,{aR:-.9,aRz:.3,chY:-.6,fw:.25,e:'snap'}),K(1,{})],
 v_zafer:[K(0,{}),K(.3,{aR:-3.1,aRz:-.2,aL:.3,chX:-.25,hd:-.35,e:'out'}),K(.85,{aR:-3.1,aRz:-.2,chX:-.25,hd:-.3}),K(1,{})],
 v_sendele:[K(0,{}),K(.25,{chX:-.6,fw:-.3,hd:.4,aL:.5,aR:.5,lg:.2,e:'snap'}),K(1,{})],
 v_yuklen:[K(0,{}),K(.6,{lg:.7,y:-.15,chX:.35,aL:.8,aR:.8,aLz:.5,aRz:-.5}),K(1,{lg:.2})],
 v_atilma:[K(0,{}),K(.2,{chX:.5,fw:.5,aR:-1.4,aL:.9,lg:.5,e:'snap'}),K(1,{})]};
for(const k in PANM)ANIMS[k]=PANM[k];
const EANM={
 e_isir:[K(0,{}),K(.35,{chX:-.4,fw:-.15,hd:-.4}),K(.5,{chX:.6,fw:.45,hd:.5,e:'snap'}),K(1,{})],
 e_balyoz:[K(0,{}),K(.45,{aL:-3,aR:-3,chX:-.4,y:.1,e:'out'}),K(.6,{aL:.7,aR:.7,chX:.8,y:-.12,lg:.6,e:'snap'}),K(1,{})],
 e_dongu:[K(0,{}),K(.8,{sp:6.28,aL:-1.3,aR:-1.3,aLz:1.2,aRz:-1.2}),K(1,{sp:6.28})],
 e_kukre:[K(0,{}),K(.3,{chX:-.55,hd:-.7,aL:-.8,aR:-.8,aLz:1,aRz:-1,e:'out'}),K(.8,{chX:-.6,hd:-.75,aL:-.9,aR:-.9,aLz:1.1,aRz:-1.1}),K(1,{})],
 e_sicra:[K(0,{}),K(.3,{lg:.7,y:-.15}),K(.55,{y:1,chX:-.3,e:'out'}),K(.75,{y:0,chX:.5,lg:.6,e:'snap'}),K(1,{})],
 e_geri:[K(0,{}),K(.2,{chX:-.7,fw:-.35,hd:.5,e:'snap'}),K(1,{})],
 e_sendele:[K(0,{}),K(.15,{chZ:.5,chX:-.3,fw:-.2,e:'snap'}),K(.45,{chZ:-.4,chX:-.1}),K(1,{})],
 e_kuyruk:[K(0,{}),K(.4,{chY:1.2,sp:.6}),K(.6,{chY:-1.4,sp:-.8,e:'snap'}),K(1,{})],
 e_yuklen:[K(0,{}),K(.7,{lg:.8,y:-.2,chX:.5,aL:.6,aR:.6}),K(1,{lg:.4,chX:.2})],
 e_yanadon:[K(0,{}),K(.3,{chZ:.6,fw:-.2,lg:.4}),K(1,{})],
 e_gogus:[K(0,{}),K(.2,{aL:-1.3,aR:-1.3,aLz:-.4,aRz:.4,chX:-.3}),K(.35,{aL:-.6,aR:-.6,aLz:.3,aRz:-.3}),K(.5,{aL:-1.3,aR:-1.3,aLz:-.4,aRz:.4}),K(.65,{aL:-.6,aR:-.6}),K(1,{})],
 e_siper:[K(0,{}),K(.3,{aL:-1.5,aR:-1.4,aLz:.3,aRz:-.3,lg:.4,chX:.25}),K(.85,{aL:-1.5,aR:-1.4,lg:.4,chX:.25}),K(1,{})],
 e_buyu:[K(0,{}),K(.5,{aL:-2.8,aR:-2.8,aLz:.5,aRz:-.5,chX:-.4,hd:-.4,y:.1}),K(.75,{aL:-1.4,aR:-1.4,chX:.3,e:'snap'}),K(1,{})],
 e_irkil:[K(0,{}),K(.12,{chX:-.35,hd:.3,aL:.4,aR:.4,e:'snap'}),K(1,{})],
 e_olumcirpinma:[K(0,{}),K(.2,{chX:-.8,hd:.7,aL:-2,aR:-1.6,e:'snap'}),K(.5,{chX:-.4,aL:-.8,aR:-2}),K(1,{chX:-.6})]};
for(const k in EANM)ANIMS[k]=EANM[k];
/* görsel bindirme: rig.vA etkinken animRig o anahtarla poz alır; oyun mantığındaki act değişmez */
{const _ar=animRig;animRig=function(r,dt,s){if(r&&r.vA){r.vA.t+=dt;if(r.vA.t>=r.vA.d){r.vA=null;}else{const s2=Object.assign({},s,{act:r.vA.n,actT:r.vA.t,actDur:r.vA.d});return _ar.call(this,r,dt,s2);}}return _ar.apply(this,arguments);};}
function vPlay(rig,n,d,force){if(!rig||!ANIMS[n]||rig.kind==='beast'&&!/^e_(isir|sicra|geri|kuyruk|yuklen|yanadon|irkil)/.test(n))return;if(rig.vA&&!force&&rig.vA.t<rig.vA.d*.6)return;rig.vA={n,t:0,d};}
/* oyuncu: sınıfa göre beceri → animasyon (15'in hepsi kullanılır) */
const CLSA={sovalye:{slam:'v_balyoz',circle:'v_kasirga',cone:'v_savurus',line:'v_yaryar',leap:'v_sicrama',dash:'v_atilma',buff:'v_nara',proj:'v_firlat',def:'v_kalkan'},
 cadi:{slam:'v_yaryar',circle:'v_dokuma',cone:'v_dokuma',line:'v_firlat',leap:'v_sicrama',dash:'v_atilma',buff:'v_nara',proj:'v_firlat',def:'v_dokuma'},
 avci:{slam:'v_capraz',circle:'v_kasirga',cone:'v_capraz',line:'v_saplama',leap:'v_sicrama',dash:'v_atilma',buff:'v_nara',proj:'v_firlat',def:'v_kalkan'}};
const BASIC3=['v_savurus','v_saplama','v_capraz'];let B3=0;
{const _us=useSkill;useSkill=function(i){const r=_us.apply(this,arguments);try{if(r!==false&&P.rig&&!P.rig.gm){const sk=SKILLS[P.load[i]];if(!sk)return r;const M=CLSA[P.cls]||CLSA.sovalye;let n;
 if(i===0){n=BASIC3[B3++%3];vPlay(P.rig,n,.32/(ST.aspd||1),true);return r;}
 const a=sk.a||'';const tg=sk.tags||[];n=tg.includes('warcry')||(!sk.coef&&!(skillInst(P.load[i]).total))?M.buff:/circle|nova|whirl/.test(a)?M.circle:/leap/.test(a)?M.leap:/dash|charge/.test(a)?M.dash:/proj|bolt|arrow|chain/.test(a)||tg.includes('projectile')?M.proj:/line|ground/.test(a)?M.line:/cone/.test(a)?M.cone:M.slam;
 vPlay(P.rig,n,n==='v_kasirga'?.55:n==='v_nara'?.6:.45,true);}}catch(e){}return r;};}
/* oyuncu tepkileri: büyük darbede sendele, seçkin öldürünce zafer, şarjda yüklen */
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,d,el,k){const h0=P.hp;const r=_eh.apply(this,arguments);try{if(P.rig&&!P.rig.gm&&h0-P.hp>ST.maxHp*.12)vPlay(P.rig,'v_sendele',.35,true);}catch(e){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&(e.rar>=2||e.boss||e.lord)&&P.rig&&!P.rig.gm)setTimeout(()=>vPlay(P.rig,'v_zafer',.9),180);
 if(was&&e.rig&&e.rig.kind!=='beast'&&!e.fling)vPlay(e.rig,'e_olumcirpinma',.5,true);}catch(x){}return r;};}
{let pt=0;XTICK.push(dt=>{if(!P||!P.rig||P.rig.gm)return;if((INP.hold[0]||INP.mDown)&&P.busy>0)return;if(!P.roll&&Math.hypot(INP.mv.x,INP.mv.z)<.1&&P.lastHit>6&&Z&&Z.kind!=='town'){pt+=dt;if(pt>7){pt=0;vPlay(P.rig,'v_yuklen',1.2);}}else pt=0;});}
/* düşmanlar: saldırı türüne göre varyant, saldırgan olunca kükreme/göğüs, vurulunca ırkılma/sendeleme/geri */
{const _ea=enemyAct;enemyAct=function(e,act,dur){const r=_ea.apply(this,arguments);try{if(e&&e.rig&&!e.rig.gm){const t=e.t||'';const big=e.boss||e.rar>=2;let n=null;
 if(act==='cast'||act==='shoot')n='e_buyu';else if(act==='slam')n=big?'e_balyoz':null;else if(act==='leap'||act==='jump')n='e_sicra';else if(act==='spin')n='e_dongu';else if(act==='charge'||act==='dash')n='e_yuklen';
 else if(e.rig.kind==='beast')n=chance(.6)?'e_isir':'e_kuyruk';else if(chance(.35))n=pick(['e_balyoz','e_isir','e_kuyruk','e_dongu']);
 if(n&&ANIMS[n])vPlay(e.rig,n,Math.max(.35,dur||.6),true);}}catch(x){}return r;};}
XTICK.push(dt=>{if(!Z||!Z.enemies||!P)return;for(const e of Z.enemies){if(e.dead||!e.rig||e.rig.gm)continue;if(e.aggro&&!e.roared){e.roared=1;if(dist(e.x,e.z,P.x,P.z)<16)vPlay(e.rig,e.rar>=2||e.boss?'e_kukre':pick(['e_gogus','e_kukre','e_siper']),.8);}
 else if(!e.aggro&&chance(dt*.04)&&dist(e.x,e.z,P.x,P.z)<20)vPlay(e.rig,pick(['e_yanadon','e_gogus','e_siper']),.7);}});
{const _dh=dealHit;dealHit=function(e,s,m,o){const h0=e&&e.hp;const r=_dh.apply(this,arguments);try{if(e&&!e.dead&&e.rig&&!e.rig.gm&&h0>e.hp){const p=(h0-e.hp)/(e.max||1);vPlay(e.rig,p>.2?'e_geri':p>.08?'e_sendele':'e_irkil',p>.2?.4:.28,p>.08);}}catch(x){}return r;};}
