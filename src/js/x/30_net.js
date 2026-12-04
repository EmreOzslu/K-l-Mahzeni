/* NET30 · Netlik: ekranın kendi çözünürlüğüne kadar çık, 60 FPS'i bırakmadan
 Sorun: çizim tamponu profile göre tavanlanıyordu (Yüksek 1.75 · Orta 1.5 · Düşük 1.15 DPR). DPR'si 3 olan bir telefonda
 görüntü ekranın yarı çözünürlüğünde çizilip 2 kat büyütülüyordu → her şey hafif bulanık. Masaüstünde bloom zinciri
 çizimi MSAA'sız bir hedefe yapıyor, FXAA da sonradan dokuları yumuşatıyordu.
 Çözüm:
 1) Taban DPR tavanı (CAP30) ekranın kendi DPR'sinden başlar (en çok 3). FPS düşerse FGOV kademesi artmadan önce tavan
    0,25'lik adımlarla eski profil tavanına iner; ancak orada da yetmezse FGOV'un bildiği kademeler (bloom, shader, efekt) devreye girer.
    Uzun süre kararlı 60'ta tavan yeniden bir adım çıkar (her geri düşüşte bekleme ikiye katlanır, titreşim yok).
 2) Öğrenilen tavan: 45 sn sorunsuz oyundan sonraki tavan saklanır, sonraki açılış oradan başlar (açılışta takılma olmasın).
 3) Masaüstü bloom zincirinin hedeflerine 4× MSAA; MSAA varsa FXAA kapalı (dokuları yumuşatmasın).
 SET.net30===false eski tavanlara döner (Ayarlar). Kare başına iş yok: 400 ms'lik bir kontrol. */
const NET30={nat:1,min:1,cap:1,need:40,good:0,downT:0,upT:0,saveT:0,saved:false};
function natDpr30(){let d=devicePixelRatio||1;if(TV10)return null;return Math.min(d,3);}
function oldCap30(){let m=HIGH?1.75:MID?1.5:1.15;try{if(typeof AND_WEB!=='undefined'&&AND_WEB)m=Math.min(m,1.5);}catch(e){}return m;}
function netOn30(){return SET.net30!==false&&!TV10&&!LOW;}
function netInit30(){const n=natDpr30();NET30.min=Math.min(n||1,oldCap30());NET30.nat=netOn30()&&n?Math.max(NET30.min,n):NET30.min;
 let c=NET30.nat;try{const v=+localStorage.getItem('km_net30');if(v>0)c=Math.max(NET30.min,Math.min(NET30.nat,v));}catch(e){}NET30.cap=c;}
netInit30();
/* taban DPR artık tavana bağlı (69_fps dprBase10'u sarmalama; düz tavan değeri döner) */
{const _db=dprBase10;dprBase10=function(){if(!netOn30())return _db.apply(this,arguments);return Math.min(devicePixelRatio||1,NET30.cap);};}
/* FGOV kademesi yükselmek üzereyken önce çözünürlük tavanı iner */
{let lv=FGOV.lv;Object.defineProperty(FGOV,'lv',{configurable:true,get(){return lv;},set(v){
 if(v>lv&&lv===0&&!SET.bat&&netOn30()&&NET30.cap>NET30.min+.01){NET30.cap=Math.max(NET30.min,NET30.cap-.25);NET30.good=0;const now=performance.now();
  if(now-NET30.upT<30000)NET30.need=Math.min(600,NET30.need*2);NET30.downT=now;return;}
 lv=v;}});}
/* geri çıkış: kademe 0'da, 59+ FPS, need×0,4 sn kesintisiz */
setInterval(()=>{if(typeof MODE==='undefined'||MODE!=='play'||document.hidden||!netOn30())return;const now=performance.now();if(now<FGOV.grace)return;
 const fps=1000/FGOV.ema*(SET.bat?2:1);
 if(FGOV.lv===0&&fps>=59&&now>FGOV.lockUp&&NET30.cap<NET30.nat-.01){if(++NET30.good>=NET30.need){NET30.good=0;NET30.cap=Math.min(NET30.nat,NET30.cap+.25);NET30.upT=now;FGOV.lockUp=now+3000;fgApply();}}
 else NET30.good=0;
 if(!NET30.saved){NET30.saveT+=.4;if(NET30.saveT>45){NET30.saved=true;try{localStorage.setItem('km_net30',String(NET30.cap));}catch(e){}}}
 if(now-NET30.downT>180000&&now-NET30.upT>180000)NET30.need=40;},400);
/* öğrenilen değer düşüşten sonra güncellensin: 45 sn'lik kayıt bir kez, sonra her tavan değişiminde */
{const _fa=fgApply;fgApply=function(){const r=_fa.apply(this,arguments);try{if(NET30.saved)localStorage.setItem('km_net30',String(NET30.cap));}catch(e){}return r;};}
/* masaüstü bloom zinciri: 4× MSAA hedef, FXAA kapalı */
function msaa30(){try{const c=composer||FGOV.comp;if(!c||c.msaa30||!renderer.capabilities.isWebGL2||SET.aa10===false)return;
 for(const t of [c.renderTarget1,c.renderTarget2])if(t){t.samples=4;t.dispose();}c.msaa30=1;if(c.fx10)c.fx10.enabled=false;c.setSize(innerWidth,innerHeight);}catch(e){console.warn('msaa30',e);}}
{const _sc=setupComposer;setupComposer=function(){const r=_sc.apply(this,arguments);msaa30();return r;};}
msaa30();
/* ayar satırı */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${typeof t27==='function'?t27('Tam çözünürlük (FPS düşerse kendini kısar)','Full resolution (lowers itself if FPS drops)'):'Tam çözünürlük'}</span><button class="btn sm" data-net30="1">${SET.net30===false?'Kapalı':'Açık'}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-net30]');if(!b)return;SET.net30=SET.net30===false;try{saveSet();}catch(_){}b.textContent=SET.net30===false?'Kapalı':'Açık';netInit30();fgApply();});
/* açılışta bir kez uygula (33_android / 74_alpha'nın sabit 1.5/1.6'sını da ezer) */
setTimeout(()=>{try{fgApply();}catch(e){}},400);[2500,6000].forEach(t=>setTimeout(()=>{try{fgApply();}catch(e){}},t));
