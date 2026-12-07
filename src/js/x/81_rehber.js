/* ================= REH81 · Hızlı Rehber: yeni karakter, TUT25 'İlk adımlar' kartı bittikten sonra; yeni karakter, prologdan sonra kalede ~6 sn'lik kamera turu → mahzen girişi (wp) → 1. kat → bekçi → portal → 2. kat.
   Amaç tek cümle: "En dibe in." Her adım tek satır; yön oku (DI4 #43) + ışık izi hedefi gösterir. Her an "Geç" ile kapanır. Kare başına DOM yazımı yok (yalnız adım değişince). ================= */
PERSIST.push('reh81');
try{OV_SKIP.add('reh81');}catch(e){}
/* orta-üst kart sırası (x/60_ilk Q60): konuşma, ipucu, başarım ve İlk adımlar kartı öndeyken rehber kutusu bekler */
try{Q60.push('#reh81');}catch(e){}
const REH81={on:false,st:0,t:0,el:null,fly:null,fi:0,f0:0,
 /* duraklar ada değil işleve göre bulunur (kale düzeni ve NPC adları değişebilir) */
 stops:[[i=>i.npc==='smith',['Demirci · eşyanı güçlendir, sök','Smith · upgrade and salvage gear']],[i=>i.npc==='alch',['Simyacı · iksir','Alchemist · potions']],[i=>i.kind==='stash',['Sandık · fazlasını sakla','Stash · store the surplus']],[i=>i.kind==='wp',null]]};
function L81(tr,en){return (typeof LANG12!=='undefined'&&LANG12==='en')?en:tr;}
function wpName81(){try{const w=TOWN.inter.find(i=>i.kind==='wp');return w?String(w.label).split(' · ')[0]:L81('Mahzen girişi','Crypt entrance');}catch(e){return L81('Mahzen girişi','Crypt entrance');}}
function rehBox81(h){let e=REH81.el;if(!e){e=document.createElement('div');e.id='reh81';document.body.appendChild(e);REH81.el=e;
  e.addEventListener('click',ev=>{if(ev.target.closest('[data-reh81x]')){ev.stopPropagation();rehEnd81(true);}});}
 if(h==null){e.style.display='none';return;}e.style.display='';e.innerHTML=`<b>${L81('Hedef: en dibe in','Goal: reach the bottom')}</b><span>${h}</span><button type="button" class="btn sm" data-reh81x="1">${L81('Geç','Skip')}</button>`;}
function rehBlk81(){const n=performance.now();if(n-(REH81.bt||0)<250)return REH81.bv;REH81.bt=n;let b=false;try{b=!!((typeof IN27!=='undefined'&&IN27.on)||document.getElementById('cin27')||(typeof fight60==='function'&&fight60())||PANEL||document.getElementById('tut25')||(typeof DLG!=='undefined'&&DLG.on)||(typeof BOON_OPEN!=='undefined'&&BOON_OPEN)||document.querySelector('.modal,#w4intro,#dly5,#kmnew,#cmdO,#s1intro,#boonO'));}catch(e){}return REH81.bv=b;}
function rehTrail81(){try{if(typeof AR15!=='undefined'&&typeof DI15D!=='undefined')AR15.trail=DI15D.trailS;}catch(e){}}
function rehStart81(){if(REH81.on||P.reh81)return;const T=TOWN&&TOWN.inter||[];
 REH81.fly=REH81.stops.map(([f,t])=>{const i=T.find(f);return i?{x:i.x,z:i.z,t:t?L81(t[0],t[1]):(wpName81()+L81(' · mahzene buradan inilir',' · the way down into the crypt'))}:null;}).filter(Boolean);
 REH81.on=true;REH81.st=0;REH81.t=0;REH81.fi=-1;REH81.w=performance.now();try{sfx('ui_open');}catch(e){}rehBox81(L81('Kısa tur: neyin nerede olduğu','Quick tour: where things are'));}
function rehEnd81(skip){REH81.on=false;REH81.fly=null;P.reh81=1;rehBox81(null);try{save();}catch(e){}
 if(!skip){try{banner(L81('REHBER TAMAM','TUTORIAL DONE'),L81('Her katın portalı bir alta iner · en dibe in','Each floor portal leads one deeper · reach the bottom'));sfx('lvl');}catch(e){}}}
function rehStep81(s,h){REH81.st=s;REH81.t=0;rehBox81(h);rehTrail81();}
/* kamera turu: yalnız kamera hedefi duraklara kayar (oyuncu yerinde kalır) */
{const _uc=updateCamera;updateCamera=function(dt,snap){const f=REH81.on&&REH81.st===0&&REH81.fly&&REH81.fly[REH81.fi];if(!f||!P)return _uc.apply(this,arguments);
  const ox=P.x,oz=P.z;P.x=f.x;P.z=f.z+1.5;try{return _uc.call(this,dt*.55,snap);}finally{P.x=ox;P.z=oz;}};}
/* rehberde yön oku: zindanda portal kapalıysa önce kat bekçisini göster */
{const _ng=navGoal11;navGoal11=function(z){const g=_ng.apply(this,arguments);try{if(REH81.on&&z&&z.kind==='dungeon'&&!g){const c=z.inter.find(i=>i.kind==='gchest'&&!i.used);if(c)return c;if(z.mid&&!z.mid.dead){if(z.mid.e&&!z.mid.e.dead)return z.mid.e;if(z.mid.x!=null)return z.mid;}const gd=z.enemies&&z.enemies.find(e=>e.guard&&!e.dead);if(gd)return gd;if(z.exitIt)return z.exitIt;}}catch(e){}return g;};}
XTICK.push(dt=>{if(!P||MODE!=='play')return;
 if(!REH81.on){if(P.reh81)return;
  if(P.lvl>2||(P.maxFloor||1)>1||(typeof NET!=='undefined'&&NET.on)){P.reh81=1;return;}/* eski karakter: rehber yok */
  if(Z!==TOWN||(typeof PRO10!=='undefined'&&(PRO10.on||PRO10.intro))||rehBlk81()){REH81.sw=0;return;}
  const nw=performance.now();if(!REH81.sw)REH81.sw=nw;if(nw-REH81.sw>(P.prolog10?1200:4000))rehStart81();return;}
 {const b=rehBlk81();if(b!==REH81.hb&&REH81.el){REH81.hb=b;REH81.el.style.visibility=b?'hidden':'';}}
 REH81.t+=dt;const s=REH81.st;
 if(s===0&&inDungeon()){REH81.fly=null;rehStep81(1,'');}
 if(REH81.st===0){const nw=performance.now();if(rehBlk81()){REH81.w+=nw-(REH81.ln||nw);REH81.ln=nw;return;}REH81.ln=nw;INP.mv.x=0;INP.mv.z=0;const i=Math.floor((performance.now()-REH81.w)/1500);if(i!==REH81.fi){REH81.fi=i;const f=REH81.fly[i];if(f)rehBox81(`<i>${i+1}/${REH81.fly.length}</i> ${f.t}`);}
  if(i>=REH81.fly.length){rehStep81(1,L81('Oku izle: <b>'+esc(wpName81())+'</b> noktasına git, dokun ve <b>1. Kat</b>a in','Follow the arrow to <b>'+esc(wpName81())+'</b>, tap it and descend to <b>Floor 1</b>'));try{updateCamera(0,true);}catch(e){}}return;}
 if(s===1){if(inDungeon()){REH81.f0=Z.floor||1;rehStep81(2,L81('Kat bekçisini yen, <b>Bekçi Sandığı</b>nı aç → çıkış portalı açılır. Ok yolu gösterir','Defeat the floor guard, open the <b>Guard Chest</b> → the exit portal opens. The arrow shows the way'));}return;}
 if(s===2){if(Z===TOWN){rehStep81(1,L81('Mahzene dönmek için <b>'+esc(wpName81())+'</b> noktasına dokun','Tap <b>'+esc(wpName81())+'</b> to return to the crypt'));return;}
  if(inDungeon()&&Z.exitIt&&!Z.exitIt.hidden&&!REH81.op){REH81.op=1;rehStep81(2,L81('Portal açıldı. İçine gir → <b>bir alt kat</b>','The portal is open. Step in → <b>one floor deeper</b>'));}
  if(inDungeon()&&(Z.floor||1)>REH81.f0)rehEnd81(false);}});
