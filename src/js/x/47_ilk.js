/* ===== ILK47 · Kapalı Beta 1 · İlk 15 dakika: tek seferde tek pencere, sinematik ve dövüşte sessizlik =====
   Ölçüm (yeni karakter, telefon yatay): sezon tanıtımı ve Günlük Mühür 1. seviyedeki oyuncuya sinematiğin/turun ya da
   ilk dövüşün ortasında açılabiliyordu; "Geç" sinematiği bitirmiyor, yalnız gemi bölümünü atlayıp şehir turuna sıçratıyordu.
   1) busy14 (s1intro, dly5 ve sonraki tanıtımların ortak "bekle" denetimi) artık şunlarda da bekletir: giriş sinematiği,
      yakın dövüş (zindanda 14 m içinde saldırgan düşman), az önce kapanan bir pencere (6 sn nefes), seviye eşiği
      (sezon tanıtımı Sv 3, günlük mühür Sv 2: önce oyunu oynasın).
   2) "Geç" ilk basışta gemi bölümünü atlar (eski davranış), ikinci basışta turu bitirir; düğme "Turu bitir" olur.
   3) Telefonda konuşma kutusu açıkken üstteki eğitim kartı, ganimet kaydı ve mini harita çekilir (çakışma yok);
      sürüm düğmesi yalnız kalede görünür. CSS: src/css/47_ilk.css. */
const ILK47={closedT:0,ids:new Set(['s1intro','dly5','kmnew','atl7','gate27','w4intro','boonO','sfres'])};
new MutationObserver(ms=>{for(const m of ms)for(const n of m.removedNodes)if(n.id&&ILK47.ids.has(n.id))ILK47.closedT=performance.now();}).observe(document.body,{childList:true});
function fight47(){try{if(!Z||Z.kind==='town'||!Z.enemies||!P)return false;for(const e of Z.enemies){if(e.dead||!e.aggro)continue;const dx=e.x-P.x,dz=e.z-P.z;if(dx*dx+dz*dz<196)return true;}}catch(e){}return false;}
function gateLvl47(){/* çağıran bekleyen tanıtım: sezon tanıtımı kmnew/s1intro kontrolünden sonra gelir; Sv eşiği yalnız ilk oturumda anlamlı */
 try{if(!P)return true;const s1=!document.getElementById('s1intro')&&!localStorage.getItem('km_s1_seen');if(s1&&P.lvl<3)return true;if(P.lvl<2)return true;}catch(e){}return false;}
{const _b=busy14;busy14=function(){if(_b.apply(this,arguments))return true;try{
  if(typeof IN27!=='undefined'&&IN27.on)return true;if(document.getElementById('cin27'))return true;
  if(performance.now()-ILK47.closedT<6000)return true;if(fight47())return true;if(gateLvl47())return true;}catch(e){}return false;};}
/* Geç: 1. basış gemiyi atlar, 2. basış turu bitirir */
{const _s=skip27;skip27=function(){try{if(IN27.on&&!IN27.legend&&IN27.sk47){end27();return;}if(IN27.on&&!IN27.legend){IN27.sk47=1;setTimeout(()=>{const b=document.querySelector('#cin27 .sk');if(b)b.textContent=(typeof ti27==='function'?ti27('Turu bitir','End tour'):'Turu bitir')+' ⏭';},0);}}catch(e){}return _s.apply(this,arguments);};}
{const _i=intro27Start;intro27Start=function(){try{IN27.sk47=0;}catch(e){}return _i.apply(this,arguments);};}
/* kale/zindan gövde sınıfı (CSS bağlamı); yalnız değişince yazılır */
let ZK47='';XTICK.push(()=>{const k=!Z?'':Z.kind==='town'?'town':'dun';if(k===ZK47)return;ZK47=k;document.body.classList.toggle('town47',k==='town');document.body.classList.toggle('dun47',k==='dun');});
