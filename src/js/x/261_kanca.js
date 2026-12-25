/* KANCA261 · V8-02 · Kanca göçü ve 'floor' olayı
 (1) 16_fun.js'teki 9 öldürme sarmalayıcısı (killEnemy zinciri) buraya ON.add('kill') dinleyicisi olarak taşındı. Davranış aynı;
     tek fark: dinleyici yalnız düşman bu çağrıda gerçekten öldüyse çalışır (eğitim kuklası gibi canlanan hedefte artık çalışmaz).
     Öncelik 100: eski sarmalayıcılar zincirin içinde olduğu için sonradan eklenen dinleyicilerden önce çalışırlardı; sıra korunur.
 (2) Yeni olay: ON.add('floor',(n,seed)=>…) enterFloor tamamlanınca (online misafirde istek gönderildiğinde de çağrılır; dinleyici guestNet() ile süzer).
 (3) ON.add('preFloor',(n,seed)=>yeniKat) enterFloor başlamadan; undefined dönmeyen ilk sonuç hedef katın yerine geçer (485: 1. bölüm kapısı).
 (4) ON.add('katTohum',n=>tohum) tohum verilmeden inilen katın tohumu; undefined ise rastgele (1105: kalıcı mahzen).
 Kural: killEnemy/dealHit/enterFloor/useSkill/enemyHitPlayer/renderPanel/switchZone'a yeni sarmalayıcı yazma; tools/kanca_gocu.py --kapi durdurur. */
{const _ef=enterFloor;enterFloor=function(f,seed){let a=arguments;if(ON.has('preFloor')){const g=ON.first('preFloor',f,seed);if(g!==undefined&&g!==f){a=[].slice.call(arguments);a[0]=f=g;}}if(seed==null&&ON.has('katTohum')){const q=ON.first('katTohum',f);if(q){a=[].slice.call(a);a[0]=f;a[1]=seed=q;}}const r=_ef.apply(this,a);if(ON.has('floor'))ON.emit('floor',f,seed);return r;};}
/* 16_fun.js:26 */ON.add('kill',e=>{X2();if(inDungeon())P.kara+=e.boss?15:e.rar>=2?1:0;},100,'fun16-kara');
/* 16_fun.js:41 */ON.add('kill',e=>{if(inDungeon())CALL=Math.min(100,CALL+(e.rar>=2?8:2.5)*(1+mir('call')*.15));},100,'fun16-cagri');
/* 16_fun.js:91 */ON.add('kill',e=>{if(!e.afx||!e.afx.includes('patla'))return;const x=e.x,z=e.z;tele({shape:'circle',x,z,r:2.4,delay:.9,dmg:e.dmg*1.6,el:'fire',own:'e',src:null,net:1,col:0xffb040,onRes:()=>{fireBurst(x,.5,z,1.3);sfx('boom');}});},100,'fun16-patlayan');
/* 16_fun.js:99 */ON.add('kill',e=>{if(!e.legion||guestNet())return;if(chance(.35))dropItem(makeGear(Z.alvl,rollRarity(.8)),e.x,e.z);else if(chance(.4))dropCur(rollCurrency(),e.x,e.z);},100,'fun16-lejyon');
/* 16_fun.js:105 */ON.add('kill',e=>{if(!inDungeon()||!Z.storm)return;Z.cin=(Z.cin||0)+(e.rar>=2?3:1);},100,'fun16-firtina');
/* 16_fun.js:120 */ON.add('kill',e=>{if(!P.merc)return;const b=mLv(P.merc);P.mercXp[P.merc]=(P.mercXp[P.merc]||0)+(e.rar>=2?6:1);if(mLv(P.merc)>b){NOTICE638.routine('merc-level',MERCS[P.merc].n,'Seviye '+mLv(P.merc));sfx('lvl');}},100,'fun16-parali');
/* 16_fun.js:138 */ON.add('kill',e=>{X2();if((e.boss||e.champ)&&chance(.12)){const lk=Object.keys(PETS).filter(k=>!P.pets[k]);if(lk.length){const k=pick(lk);P.pets[k]=1;banner('Yeni evcil: '+PETS[k].n,'Gardıroptan seç');sfx('myth');}}},100,'fun16-evcil');
/* 16_fun.js:145 */ON.add('kill',e=>{if(!inDungeon())return;const now=performance.now();KC.push(now);while(KC.length&&now-KC[0]>6000)KC.shift();
 if(KC.length>=5&&!Z.enemies.some(o=>!o.dead&&o!==e&&Math.hypot(o.x-P.x,o.z-P.z)<14)){KC.length=0;hitstop(.25);camPunch(0,0,.3);bigMsg('TEMİZ!','#ffe0a8');sfx('elitekill');}},100,'fun16-seri');
/* 16_fun.js:158 */ON.add('kill',e=>{if(!e.mimic)return;for(let k=0;k<3;k++)after(.2*k,()=>dropItem(makeGear(Z.alvl+1,Math.max(2,rollRarity(1.2))),e.x+R(-1,1),e.z+R(-1,1)));dropGold(Math.round(R(80,140)*(1+Z.alvl*.5)),e.x,e.z);},100,'fun16-taklitci');
