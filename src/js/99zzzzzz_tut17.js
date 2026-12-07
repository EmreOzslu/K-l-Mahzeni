/* ================= Hızlı Rehber (tut17): yeni karakter, prologdan sonra kalede ~6 sn'lik kamera turu → Geçit Taşı → 1. kat → bekçi → portal → 2. kat.
   Amaç tek cümle: "En dibe in." Her adım tek satır; yön oku (DI4 #43) + ışık izi hedefi gösterir. Her an "Geç" ile kapanır. Kare başına DOM yazımı yok (yalnız adım değişince). ================= */
PERSIST.push('tut17');
try{OV_SKIP.add('tut17');}catch(e){}
const TUT17={on:false,st:0,t:0,el:null,fly:null,fi:0,f0:0,
 stops:[['Demirci Ruşen','Demirci · eşyanı güçlendir, kırık eşyayı sök'],['Simyacı Nergis','Simyacı · iksir ve ilk yardım'],['Sandık','Sandık · fazlasını burada sakla'],['Geçit Taşı','Geçit Taşı · mahzene buradan inilir']]};
function tutBox17(h){let e=TUT17.el;if(!e){e=document.createElement('div');e.id='tut17';document.body.appendChild(e);TUT17.el=e;
  e.addEventListener('click',ev=>{if(ev.target.closest('[data-tut17x]')){ev.stopPropagation();tutEnd17(true);}});}
 if(h==null){e.style.display='none';return;}e.style.display='';e.innerHTML=`<b>🎯 Hedef: en dibe in</b><span>${h}</span><button type="button" class="btn sm" data-tut17x="1">Geç</button>`;}
function tutBlk17(){const n=performance.now();if(n-(TUT17.bt||0)<250)return TUT17.bv;TUT17.bt=n;let b=false;try{b=!!(PANEL||(typeof DLG!=='undefined'&&DLG.on)||(typeof BOON_OPEN!=='undefined'&&BOON_OPEN)||document.querySelector('.modal,#w4intro,#dly5,#kmnew,#cmdO'));}catch(e){}return TUT17.bv=b;}
function tutTrail17(){try{if(typeof AR15!=='undefined'&&typeof DI15D!=='undefined')AR15.trail=DI15D.trailS;}catch(e){}}
function tutStart17(){if(TUT17.on||P.tut17)return;const T=TOWN&&TOWN.inter||[];
 TUT17.fly=TUT17.stops.map(([n,t])=>{const i=T.find(o=>o.label===n);return i?{x:i.x,z:i.z,t}:null;}).filter(Boolean);
 TUT17.on=true;TUT17.st=0;TUT17.t=0;TUT17.fi=-1;TUT17.w=performance.now();try{sfx('ui_open');}catch(e){}tutBox17('Kısa tur: neyin nerede olduğu');}
function tutEnd17(skip){TUT17.on=false;TUT17.fly=null;P.tut17=1;tutBox17(null);try{save();}catch(e){}
 if(!skip){try{banner('REHBER TAMAM','Her katın portalı bir alta iner · en dibe in');sfx('lvl');}catch(e){}}}
function tutStep17(s,h){TUT17.st=s;TUT17.t=0;tutBox17(h);tutTrail17();}
/* kamera turu: yalnız kamera hedefi duraklara kayar (oyuncu yerinde kalır) */
{const _uc=updateCamera;updateCamera=function(dt,snap){const f=TUT17.on&&TUT17.st===0&&TUT17.fly&&TUT17.fly[TUT17.fi];if(!f||!P)return _uc.apply(this,arguments);
  const ox=P.x,oz=P.z;P.x=f.x;P.z=f.z+1.5;try{return _uc.call(this,dt*.55,snap);}finally{P.x=ox;P.z=oz;}};}
/* rehberde yön oku: zindanda portal kapalıysa önce kat bekçisini göster */
{const _ng=navGoal11;navGoal11=function(z){const g=_ng.apply(this,arguments);try{if(TUT17.on&&z&&z.kind==='dungeon'&&!g){const c=z.inter.find(i=>i.kind==='gchest'&&!i.used);if(c)return c;if(z.mid&&!z.mid.dead){if(z.mid.e&&!z.mid.e.dead)return z.mid.e;if(z.mid.x!=null)return z.mid;}const gd=z.enemies&&z.enemies.find(e=>e.guard&&!e.dead);if(gd)return gd;if(z.exitIt)return z.exitIt;}}catch(e){}return g;};}
XTICK.push(dt=>{if(!P||MODE!=='play')return;
 if(!TUT17.on){if(P.tut17)return;
  if(P.lvl>2||(P.maxFloor||1)>1||(typeof NET!=='undefined'&&NET.on)){P.tut17=1;return;}/* eski karakter: rehber yok */
  if(Z!==TOWN||(typeof PRO10!=='undefined'&&(PRO10.on||PRO10.intro))||tutBlk17()){TUT17.sw=0;return;}
  const nw=performance.now();if(!TUT17.sw)TUT17.sw=nw;if(nw-TUT17.sw>(P.prolog10?1200:4000))tutStart17();return;}
 {const b=tutBlk17();if(b!==TUT17.hb&&TUT17.el){TUT17.hb=b;TUT17.el.style.visibility=b?'hidden':'';}}
 TUT17.t+=dt;const s=TUT17.st;
 if(s===0&&inDungeon()){TUT17.fly=null;tutStep17(1,'');}
 if(TUT17.st===0){const nw=performance.now();if(tutBlk17()){TUT17.w+=nw-(TUT17.ln||nw);TUT17.ln=nw;return;}TUT17.ln=nw;INP.mv.x=0;INP.mv.z=0;const i=Math.floor((performance.now()-TUT17.w)/1500);if(i!==TUT17.fi){TUT17.fi=i;const f=TUT17.fly[i];if(f)tutBox17(`<i>${i+1}/${TUT17.fly.length}</i> ${f.t}`);}
  if(i>=TUT17.fly.length){tutStep17(1,"Oku izle: <b>Geçit Taşı</b>'na git, dokun ve <b>1. Kat</b>'ı seç");try{updateCamera(0,true);}catch(e){}}return;}
 if(s===1){if(inDungeon()){TUT17.f0=Z.floor||1;tutStep17(2,'Kat bekçisini yen, <b>Bekçi Sandığı</b>nı aç → çıkış portalı açılır. Ok yolu gösterir');}return;}
 if(s===2){if(Z===TOWN){tutStep17(1,"Mahzene dönmek için <b>Geçit Taşı</b>'na dokun");return;}
  if(inDungeon()&&Z.exitIt&&!Z.exitIt.hidden&&!TUT17.op){TUT17.op=1;tutStep17(2,'Portal açıldı! İçine gir → <b>bir alt kat</b>');}
  if(inDungeon()&&(Z.floor||1)>TUT17.f0)tutEnd17(false);}});
{const st=document.createElement('style');st.textContent=`#tut17{position:fixed;left:50%;top:calc(64px + env(safe-area-inset-top));transform:translateX(-50%);z-index:40;max-width:min(92vw,520px);display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;
 background:rgba(14,9,6,.86);border:1px solid #7a5a32;border-radius:8px;padding:6px 10px;color:#e8d8b8;font-size:13px;box-shadow:0 2px 10px #000a;pointer-events:auto}
#tut17 b{color:#ffe0a8}#tut17>b:first-child{font-family:Cinzel,serif;letter-spacing:.04em}#tut17 i{color:#7fe0ff;font-style:normal;margin-right:4px}#tut17 .btn{padding:2px 8px;font-size:12px}@media (max-height:520px){#tut17{top:calc(46px + env(safe-area-inset-top));font-size:12px;padding:4px 8px;gap:6px}}`;document.head.appendChild(st);}
