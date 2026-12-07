/* ================= REH76 · Hızlı Rehber: yeni karakter, TUT25 'İlk adımlar' kartı bittikten sonra; yeni karakter, prologdan sonra kalede ~6 sn'lik kamera turu → mahzen girişi (wp) → 1. kat → bekçi → portal → 2. kat.
   Amaç tek cümle: "En dibe in." Her adım tek satır; yön oku (DI4 #43) + ışık izi hedefi gösterir. Her an "Geç" ile kapanır. Kare başına DOM yazımı yok (yalnız adım değişince). ================= */
PERSIST.push('reh76');
try{OV_SKIP.add('reh76');}catch(e){}
/* orta-üst kart sırası (x/60_ilk Q60): konuşma, ipucu, başarım ve İlk adımlar kartı öndeyken rehber kutusu bekler */
try{Q60.push('#reh76');}catch(e){}
const REH76={on:false,st:0,t:0,el:null,fly:null,fi:0,f0:0,
 /* duraklar ada değil işleve göre bulunur (kale düzeni ve NPC adları değişebilir) */
 stops:[[i=>i.npc==='smith','Demirci · eşyanı güçlendir, sök'],[i=>i.npc==='alch','Simyacı · iksir'],[i=>i.kind==='stash','Sandık · fazlasını sakla'],[i=>i.kind==='wp',null]]};
function wpName76(){try{const w=TOWN.inter.find(i=>i.kind==='wp');return w?String(w.label).split(' · ')[0]:'Mahzen girişi';}catch(e){return'Mahzen girişi';}}
function rehBox76(h){let e=REH76.el;if(!e){e=document.createElement('div');e.id='reh76';document.body.appendChild(e);REH76.el=e;
  e.addEventListener('click',ev=>{if(ev.target.closest('[data-reh76x]')){ev.stopPropagation();rehEnd76(true);}});}
 if(h==null){e.style.display='none';return;}e.style.display='';e.innerHTML=`<b>Hedef: en dibe in</b><span>${h}</span><button type="button" class="btn sm" data-reh76x="1">Geç</button>`;}
function rehBlk76(){const n=performance.now();if(n-(REH76.bt||0)<250)return REH76.bv;REH76.bt=n;let b=false;try{b=!!((typeof IN27!=='undefined'&&IN27.on)||document.getElementById('cin27')||(typeof fight60==='function'&&fight60())||PANEL||document.getElementById('tut25')||(typeof DLG!=='undefined'&&DLG.on)||(typeof BOON_OPEN!=='undefined'&&BOON_OPEN)||document.querySelector('.modal,#w4intro,#dly5,#kmnew,#cmdO,#s1intro,#boonO'));}catch(e){}return REH76.bv=b;}
function rehTrail76(){try{if(typeof AR15!=='undefined'&&typeof DI15D!=='undefined')AR15.trail=DI15D.trailS;}catch(e){}}
function rehStart76(){if(REH76.on||P.reh76)return;const T=TOWN&&TOWN.inter||[];
 REH76.fly=REH76.stops.map(([f,t])=>{const i=T.find(f);return i?{x:i.x,z:i.z,t:t||(wpName76()+' · mahzene buradan inilir')}:null;}).filter(Boolean);
 REH76.on=true;REH76.st=0;REH76.t=0;REH76.fi=-1;REH76.w=performance.now();try{sfx('ui_open');}catch(e){}rehBox76('Kısa tur: neyin nerede olduğu');}
function rehEnd76(skip){REH76.on=false;REH76.fly=null;P.reh76=1;rehBox76(null);try{save();}catch(e){}
 if(!skip){try{banner('REHBER TAMAM','Her katın portalı bir alta iner · en dibe in');sfx('lvl');}catch(e){}}}
function rehStep76(s,h){REH76.st=s;REH76.t=0;rehBox76(h);rehTrail76();}
/* kamera turu: yalnız kamera hedefi duraklara kayar (oyuncu yerinde kalır) */
{const _uc=updateCamera;updateCamera=function(dt,snap){const f=REH76.on&&REH76.st===0&&REH76.fly&&REH76.fly[REH76.fi];if(!f||!P)return _uc.apply(this,arguments);
  const ox=P.x,oz=P.z;P.x=f.x;P.z=f.z+1.5;try{return _uc.call(this,dt*.55,snap);}finally{P.x=ox;P.z=oz;}};}
/* rehberde yön oku: zindanda portal kapalıysa önce kat bekçisini göster */
{const _ng=navGoal11;navGoal11=function(z){const g=_ng.apply(this,arguments);try{if(REH76.on&&z&&z.kind==='dungeon'&&!g){const c=z.inter.find(i=>i.kind==='gchest'&&!i.used);if(c)return c;if(z.mid&&!z.mid.dead){if(z.mid.e&&!z.mid.e.dead)return z.mid.e;if(z.mid.x!=null)return z.mid;}const gd=z.enemies&&z.enemies.find(e=>e.guard&&!e.dead);if(gd)return gd;if(z.exitIt)return z.exitIt;}}catch(e){}return g;};}
XTICK.push(dt=>{if(!P||MODE!=='play')return;
 if(!REH76.on){if(P.reh76)return;
  if(P.lvl>2||(P.maxFloor||1)>1||(typeof NET!=='undefined'&&NET.on)){P.reh76=1;return;}/* eski karakter: rehber yok */
  if(Z!==TOWN||(typeof PRO10!=='undefined'&&(PRO10.on||PRO10.intro))||rehBlk76()){REH76.sw=0;return;}
  const nw=performance.now();if(!REH76.sw)REH76.sw=nw;if(nw-REH76.sw>(P.prolog10?1200:4000))rehStart76();return;}
 {const b=rehBlk76();if(b!==REH76.hb&&REH76.el){REH76.hb=b;REH76.el.style.visibility=b?'hidden':'';}}
 REH76.t+=dt;const s=REH76.st;
 if(s===0&&inDungeon()){REH76.fly=null;rehStep76(1,'');}
 if(REH76.st===0){const nw=performance.now();if(rehBlk76()){REH76.w+=nw-(REH76.ln||nw);REH76.ln=nw;return;}REH76.ln=nw;INP.mv.x=0;INP.mv.z=0;const i=Math.floor((performance.now()-REH76.w)/1500);if(i!==REH76.fi){REH76.fi=i;const f=REH76.fly[i];if(f)rehBox76(`<i>${i+1}/${REH76.fly.length}</i> ${f.t}`);}
  if(i>=REH76.fly.length){rehStep76(1,'Oku izle: <b>'+esc(wpName76())+'</b> noktasına git, dokun ve <b>1. Kat</b>a in');try{updateCamera(0,true);}catch(e){}}return;}
 if(s===1){if(inDungeon()){REH76.f0=Z.floor||1;rehStep76(2,'Kat bekçisini yen, <b>Bekçi Sandığı</b>nı aç → çıkış portalı açılır. Ok yolu gösterir');}return;}
 if(s===2){if(Z===TOWN){rehStep76(1,'Mahzene dönmek için <b>'+esc(wpName76())+'</b> noktasına dokun');return;}
  if(inDungeon()&&Z.exitIt&&!Z.exitIt.hidden&&!REH76.op){REH76.op=1;rehStep76(2,'Portal açıldı! İçine gir → <b>bir alt kat</b>');}
  if(inDungeon()&&(Z.floor||1)>REH76.f0)rehEnd76(false);}});
