/* NET31 · Netlik: ekranın kendi çözünürlüğüne kadar çık, 60 FPS'i bırakmadan
 Sorun: çizim tamponu profile göre tavanlanıyordu (Yüksek 1.75 · Orta 1.5 · Düşük 1.15 DPR). DPR'si 3 olan bir telefonda
 görüntü ekranın yarı çözünürlüğünde çizilip 2 kat büyütülüyordu → her şey hafif bulanık. Masaüstünde bloom zinciri
 çizimi MSAA'sız bir hedefe yapıyor, FXAA da sonradan dokuları yumuşatıyordu.
 Çözüm:
 1) Taban DPR tavanı (CAP31) ekranın kendi DPR'sinden başlar (en çok 3). FPS düşerse FGOV kademesi artmadan önce tavan
    0,25'lik adımlarla eski profil tavanına iner; ancak orada da yetmezse FGOV'un bildiği kademeler (bloom, shader, efekt) devreye girer.
    Uzun süre kararlı 60'ta tavan yeniden bir adım çıkar (her geri düşüşte bekleme ikiye katlanır, titreşim yok).
 2) Öğrenilen tavan: 45 sn sorunsuz oyundan sonraki tavan saklanır, sonraki açılış oradan başlar (açılışta takılma olmasın).
 3) Masaüstü bloom zincirinin hedeflerine 4× MSAA; MSAA varsa FXAA kapalı (dokuları yumuşatmasın).
 SET.net31===false eski tavanlara döner (Ayarlar). Kare başına iş yok: 400 ms'lik bir kontrol. */
/* Ultra kilidi (138_kilit): tavan inmez, km_net31 okunmaz/yazılmaz */
function lk138(){try{return typeof lock138==='function'&&lock138();}catch(e){return false;}}
const NET31={nat:1,min:1,cap:1,need:40,good:0,downT:0,upT:0,saveT:0,saved:false};
function natDpr31(){let d=devicePixelRatio||1;if(TV10)return null;return Math.min(d,3);}
function oldCap31(){let m=HIGH?1.75:MID?1.5:1.15;try{if(typeof AND_WEB!=='undefined'&&AND_WEB)m=Math.min(m,1.5);}catch(e){}return m;}
function netOn31(){return SET.net31!==false&&!TV10&&!LOW;}
function netInit31(){const n=natDpr31();NET31.min=Math.min(n||1,oldCap31());NET31.nat=netOn31()&&n?Math.max(NET31.min,n):NET31.min;
 let c=NET31.nat;try{const v=lk138()?0:+localStorage.getItem('km_net31');if(v>0)c=Math.max(NET31.min,Math.min(NET31.nat,v));}catch(e){}NET31.cap=c;}
netInit31();
/* taban DPR artık tavana bağlı (69_fps dprBase10'u sarmalama; düz tavan değeri döner) */
{const _db=dprBase10;dprBase10=function(){if(!netOn31())return _db.apply(this,arguments);return Math.min(devicePixelRatio||1,NET31.cap);};}
/* FGOV kademesi yükselmek üzereyken önce çözünürlük tavanı iner */
{let lv=FGOV.lv;Object.defineProperty(FGOV,'lv',{configurable:true,get(){return lv;},set(v){
 if(v>lv&&lv===0&&!SET.bat&&netOn31()&&NET31.cap>NET31.min+.01){NET31.cap=Math.max(NET31.min,NET31.cap-.25);NET31.good=0;const now=performance.now();
  if(now-NET31.upT<30000)NET31.need=Math.min(600,NET31.need*2);NET31.downT=now;return;}
 lv=v;}});}
/* geri çıkış: kademe 0'da, 59+ FPS, need×0,4 sn kesintisiz */
setInterval(()=>{if(typeof MODE==='undefined'||MODE!=='play'||document.hidden||!netOn31())return;const now=performance.now();if(now<FGOV.grace)return;
 const fps=1000/FGOV.ema*(SET.bat?2:1);
 if(FGOV.lv===0&&fps>=59&&now>FGOV.lockUp&&NET31.cap<NET31.nat-.01){if(++NET31.good>=NET31.need){NET31.good=0;NET31.cap=Math.min(NET31.nat,NET31.cap+.25);NET31.upT=now;FGOV.lockUp=now+3000;fgApply();}}
 else NET31.good=0;
 if(!NET31.saved){NET31.saveT+=.4;if(NET31.saveT>45){NET31.saved=true;try{if(!lk138())localStorage.setItem('km_net31',String(NET31.cap));}catch(e){}}}
 if(now-NET31.downT>180000&&now-NET31.upT>180000)NET31.need=40;},400);
/* öğrenilen değer düşüşten sonra güncellensin: 45 sn'lik kayıt bir kez, sonra her tavan değişiminde */
{const _fa=fgApply;fgApply=function(){const r=_fa.apply(this,arguments);try{if(NET31.saved&&!lk138())localStorage.setItem('km_net31',String(NET31.cap));}catch(e){}return r;};}
/* masaüstü bloom zinciri: 4× MSAA hedef, FXAA kapalı */
function msaa31(){try{const c=composer||FGOV.comp;if(!c||c.msaa31||!renderer.capabilities.isWebGL2||SET.aa10===false)return;
 for(const t of [c.renderTarget1,c.renderTarget2])if(t){t.samples=4;t.dispose();}c.msaa31=1;if(c.fx10)c.fx10.enabled=false;c.setSize(innerWidth,innerHeight);}catch(e){console.warn('msaa31',e);}}
{const _sc=setupComposer;setupComposer=function(){const r=_sc.apply(this,arguments);msaa31();return r;};}
msaa31();
/* ayar satırı */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${typeof t27==='function'?t27('Tam çözünürlük (FPS düşerse kendini kısar)','Full resolution (lowers itself if FPS drops)'):'Tam çözünürlük'}</span><button class="btn sm" data-net31="1">${SET.net31===false?'Kapalı':'Açık'}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-net31]');if(!b)return;SET.net31=SET.net31===false;try{saveSet();}catch(_){}b.textContent=SET.net31===false?'Kapalı':'Açık';netInit31();fgApply();});
/* açılışta bir kez uygula (33_android / 74_alpha'nın sabit 1.5/1.6'sını da ezer) */
setTimeout(()=>{try{fgApply();}catch(e){}},400);[2500,6000].forEach(t=>setTimeout(()=>{try{fgApply();}catch(e){}},t));
