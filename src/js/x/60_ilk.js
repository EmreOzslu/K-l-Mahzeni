/* ===== ILK60 · Kapalı Beta 1 · İlk 15 dakika: tek seferde tek pencere, sinematik ve dövüşte sessizlik =====
   Ölçüm (yeni karakter, telefon yatay): sezon tanıtımı ve Günlük Mühür 1. seviyedeki oyuncuya sinematiğin/turun ya da
   ilk dövüşün ortasında açılabiliyordu; "Geç" sinematiği bitirmiyor, yalnız gemi bölümünü atlayıp şehir turuna sıçratıyordu.
   1) busy14 (s1intro, dly5 ve sonraki tanıtımların ortak "bekle" denetimi) artık şunlarda da bekletir: giriş sinematiği,
      yakın dövüş (zindanda 14 m içinde saldırgan düşman), az önce kapanan bir pencere (6 sn nefes), seviye eşiği
      (sezon tanıtımı Sv 3, günlük mühür Sv 2: önce oyunu oynasın).
   2) "Geç" ilk basışta gemi bölümünü atlar (eski davranış), ikinci basışta turu bitirir; düğme "Turu bitir" olur.
   3) Telefonda konuşma kutusu açıkken üstteki eğitim kartı, ganimet kaydı ve mini harita çekilir (çakışma yok);
      sürüm düğmesi yalnız kalede görünür. CSS: src/css/60_ilk.css. */
const ILK60={closedT:0,ids:new Set(['s1intro','dly5','kmnew','atl7','gate27','w4intro','boonO','sfres'])};
new MutationObserver(ms=>{for(const m of ms)for(const n of m.removedNodes)if(n.id&&ILK60.ids.has(n.id))ILK60.closedT=performance.now();}).observe(document.body,{childList:true});
function fight60(){try{if(!Z||Z.kind==='town'||!Z.enemies||!P)return false;for(const e of Z.enemies){if(e.dead||!e.aggro)continue;const dx=e.x-P.x,dz=e.z-P.z;if(dx*dx+dz*dz<196)return true;}}catch(e){}return false;}
function gateLvl60(){/* çağıran bekleyen tanıtım: sezon tanıtımı kmnew/s1intro kontrolünden sonra gelir; Sv eşiği yalnız ilk oturumda anlamlı */
 try{if(!P)return true;const s1=!document.getElementById('s1intro')&&!localStorage.getItem('km_s1_seen');if(s1&&P.lvl<3)return true;if(P.lvl<2)return true;}catch(e){}return false;}
{const _b=busy14;busy14=function(){if(_b.apply(this,arguments))return true;try{
  if(typeof IN27!=='undefined'&&IN27.on)return true;if(document.getElementById('cin27'))return true;
  if(performance.now()-ILK60.closedT<6000)return true;if(fight60())return true;if(gateLvl60())return true;}catch(e){}return false;};}
/* Geç: 1. basış gemiyi atlar, 2. basış turu bitirir */
{const _s=skip27;skip27=function(){try{if(IN27.on&&!IN27.legend&&IN27.sk60){end27();return;}if(IN27.on&&!IN27.legend){IN27.sk60=1;setTimeout(()=>{const b=document.querySelector('#cin27 .sk');if(b)b.textContent=(typeof ti27==='function'?ti27('Turu bitir','End tour'):'Turu bitir')+' »';},0);}}catch(e){}return _s.apply(this,arguments);};}
{const _i=intro27Start;intro27Start=function(){try{IN27.sk60=0;}catch(e){}return _i.apply(this,arguments);};}
/* kale/zindan gövde sınıfı (CSS bağlamı); yalnız değişince yazılır */
let ZK60='';XTICK.push(()=>{const k=!Z?'':Z.kind==='town'?'town':'dun';if(k===ZK60)return;ZK60=k;document.body.classList.toggle('town60',k==='town');document.body.classList.toggle('dun60',k==='dun');});
/* Orta-üst kart sırası: konuşma, "yeni açıldı", başarım, ipucu ve eğitim kartı aynı bölgede üst üste biniyordu (ölçüm: üç kart
   sahneyi örtüyordu). Aynı anda yalnız biri görünür; sıradaki, öndeki kaybolunca çıkar. Geçici kartlar kalıcı eğitim kartının önündedir.
   İpucu gizli beklediyse göründüğü an 6 sn yeniden sayar. 5 Hz denetim, DOM'a yalnız değişince yazılır. */
const Q60=['#dlg.on','#gate27','.achT','.ach5','#xtip.on','#tut25'];
const QD60=new Set(['#xtip.on','#tut25','#reh96']);let QT60=0,QV60=null,QD_ACTIVE60=false;
function qVis60(el){if(!el||!el.isConnected)return false;const cs=getComputedStyle(el);return cs.display!=='none'&&(el.classList.contains('q60')||cs.visibility!=='hidden')&&+cs.opacity>.02;}
XTICK.push(()=>{const now=performance.now();if(now<QT60)return;QT60=now+400;try{let shown=null;
 /* perf: tek aday varken ve gizlenmemişken sıralanacak bir şey yok; getComputedStyle'ın zorladığı stil hesabını atla */
 const dungeon=ZK60==='dun';
 if(dungeon&&!QD_ACTIVE60){
  // These cards are CSS-hidden in the dungeon. Drop stale queue flags once so
  // the separate waypoint can stay visible and the town has no stale flags.
  for(const e of document.querySelectorAll('#xtip.q60,#tut25.q60,#reh96.q60'))e.classList.remove('q60');
 }
 QD_ACTIVE60=dungeon;
 const F60=[];for(const s of Q60){if(dungeon&&QD60.has(s))continue;const el=document.querySelector(s);if(el)F60.push(el);}if(F60.length<2&&!(F60[0]&&F60[0].classList.contains('q60'))){QV60=F60[0]||null;return;}
 for(const el of F60){const q=el.classList.contains('q60');const v=qVis60(el);
  if(!shown&&v){shown=el;if(q){el.classList.remove('q60');if(el.id==='xtip'){clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),6000);}}continue;}
  if(v&&!q)el.classList.add('q60');else if(!v&&q)el.classList.remove('q60');}
 QV60=shown;}catch(e){}});
