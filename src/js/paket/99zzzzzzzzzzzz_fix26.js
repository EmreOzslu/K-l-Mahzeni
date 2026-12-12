/* ================= FIX26 · Emre'nin bildirdikleri (oynanış hissi) =================
   S1  Beceri basışı kaybolmasın: kısa dokunuş/tık/tuş 450 ms kuyrukta bekler; karakter vuruş animasyonunda,
       takla atarken ya da bekleme bitmek üzereyken basılsa bile hazır olur olmaz çıkar (yarım saniye basılı tutmak gerekmez).
       Dokunmatikte basılı tutma eşiği 110 → 70 ms. */
/* ---------- S1 beceri kuyruğu ---------- */
const TQ26={i:-1,t:0};
function tq26(i){
 if(MODE!=='play'||PANEL||!P||P.dead||!Z||Z.kind==='town'||!P.load[i])return;
 TQ26.i=i;TQ26.t=performance.now();TQ26.p=P;TQ26.z=Z;TQ26.key=P.load[i];
}
{const _us=useSkill;useSkill=function(i){const r=_us.apply(this,arguments);if(r!==false&&r!=null&&i===TQ26.i){TQ26.i=-1;if(typeof INB10!=='undefined'&&INB10.sk===i)INB10.sk=-1;}return r;};}
XTICK.push(()=>{if(TQ26.i<0)return;if(!P||P.dead||TQ26.p!==P||TQ26.z!==Z||TQ26.key!==P.load[TQ26.i]||performance.now()-TQ26.t>450){TQ26.i=-1;return;}if(PANEL||Z.kind==='town'){TQ26.i=-1;return;}const i=TQ26.i;try{if(useSkill(i))TQ26.i=-1;}catch(e){TQ26.i=-1;}});
{const D={};
 addEventListener('pointerdown',e=>{const b=e.target&&e.target.closest&&e.target.closest('#s0,#s1,#s2,#s3,#s4');if(!b)return;const i=+b.id.slice(1);D[e.pointerId]={i,x:e.clientX,y:e.clientY,t:performance.now(),stamp:P?.actStamp||0, key:P?.load?.[i]};
  if(e.pointerType==='mouse')tq26(i);
  else if(i>0)setTimeout(()=>{if(D[e.pointerId]&&typeof AIMO!=='undefined'&&AIMO.i===i&&!AIMO.on&&!INP.hold[i]){INP.hold[i]=true;b.classList.add('on');}},70);},true);
 const up=e=>{const d=D[e.pointerId];if(!d)return;delete D[e.pointerId];if(e.type==='pointercancel'||e.pointerType==='mouse'||(d.key&&d.stamp!==(P?.actStamp||0)&&P?.actSk===SKILLS[d.key]))return;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<18&&performance.now()-d.t<400)tq26(d.i);};
 addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);}
addEventListener('keydown',e=>{if(e.repeat||MODE!=='play'||PANEL)return;const t=e.target&&e.target.tagName;if(/^(INPUT|TEXTAREA|SELECT)$/.test(t)||e.target?.isContentEditable)return;const i={Space:0,Digit1:1,Digit2:2,Digit3:3,Digit4:4}[e.code];if(i!=null)tq26(i);});
addEventListener('blur',()=>{TQ26.i=-1;});
document.addEventListener('visibilitychange',()=>{if(document.hidden)TQ26.i=-1;});
/* ---------- S2 düşmana bakış: gövde değil yalnız kafa (±80°, arkaya dönmez) ----------
   cmb23 yakın düşman varken tüm gövdeyi ona çeviriyordu. Artık yürürken gövde hareket yönüne bakar;
   kilitli düşmana yalnız kafa döner, en çok 80° (1,4 rad). Düşman tam arkadaysa kafa öne döner. Animasyonun yazdığı değerin üstüne eklenir. */
cmbFace23=function(mx,mz){return Math.atan2(mx,mz);};
const HL26={t:null,o:0};
function hlTgt26(){let t=HL26.t;if(t&&(t.dead||!Z||Z.enemies.indexOf(t)<0||dist(t.x,t.z,P.x,P.z)>11))t=null;
 if(!t){let bd=9;for(const e of (Z&&Z.enemies)||[]){if(e.dead)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;t=e;}}}return HL26.t=t;}
let HLT26=0;
XTICK.push(dt=>{const r=P&&P.rig;if(!r||!r.head)return;HLT26-=dt;if(HLT26<=0){HLT26=.2;hlTgt26();}const t=HL26.t;let want=0;
 if(t&&!P.dead&&!(P.busy>0)){let a=Math.atan2(t.x-P.x,t.z-P.z)-P.face;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<2.3)want=Math.max(-1.4,Math.min(1.4,a));}
 HL26.o+=(want-HL26.o)*(1-Math.exp(-dt*7));});
{const _rr=renderer.render;renderer.render=function(){try{const r=MODE==='play'&&P&&P.rig;if(r&&r.head){const h=r.head.rotation;const base=(h.y===r.hw26)?h.y-(r.ho26||0):h.y;const o=HL26.o;h.y=base+o;r.hw26=h.y;r.ho26=o;}}catch(e){}return _rr.apply(this,arguments);};}
/* ---------- S3 kaldırılanlar ----------
   "Derinleş ya da çık" (78_r3 dv8): her kat başı çıkan DERİNLEŞTİN kartı ve üstteki ⬇n · ¤kese çipi kaldırıldı; mekanik kapalı
   (kese birikmez, ganimet ×, XP × yok). Eski kayıtta kesede altın varsa bir kez oyuncuya verilir.
   Kasabada karakterin üstündeki "Yol göster" düğmesi (ar15 çipi) kaldırıldı; yerdeki 3B ok efekti kalır. */
const DV26=Object.freeze({n:0,kese:0});
/* hooks:kasıtlı: dövüş kartı kapatıldı */ dvCard8=function(){};dvHud8=function(){const h=document.getElementById('dv8h');if(h)h.remove();};
XTICK.push(()=>{if(P&&P.dv8!==DV26){const d=P.dv8;if(d&&d.kese>0){P.gold+=d.kese;try{msg('Kese kaldırıldı · içindeki '+d.kese.toLocaleString('tr-TR')+' altın çantana eklendi');}catch(e){}}P.dv8=DV26;
 for(const id of ['dv8c','dv8h']){const x=document.getElementById(id);if(x)x.remove();}}});
{const st=document.createElement('style');st.textContent='#dv8c,#dv8h,#ar15{display:none!important}';document.head.appendChild(st);}
/* ---------- S4 mobil görüntü netliği (60 FPS korunarak) ----------
   Sorun: çözünürlüğü üç sistem yönetiyordu (12c DRS, 38 W2DR, 69 FGOV); DRS ile FGOV ayrı ayrı setPixelRatio çağırıp tuvali sık sık
   yeniden boyutluyordu (titreme/yırtılma hissi). FGOV ilk kademeden itibaren çözünürlüğü düşürüyordu ve öğrenilen kademe (25) önceki
   oturumun en kötü anını (kademe 3 = %75) açılışa taşıyordu → telefonda sürekli bulanık görüntü.
   Çözüm: tek yetki FGOV (DRS kapalı). Hafif kademeler (1–2) çözünürlüğe neredeyse dokunmaz [1,1,.95], önce bloom/gölge/shader/efekt
   tavanı kaldıraçları çalışır; ağır kademeler (3–5) eskisi gibi kalır (FPS kurtarma). Öğrenilen kademe en çok 2'den başlar.
   Ölçüm (yazılım çizici): taban [1,.95,.9,.85,.8,.75] + 0,85 piksel tabanı zindanda 217 → 137 kare yaptı, bu yüzden bırakıldı. */
drsTick=function(){};
FG_PR[1]=1;FG_PR[2]=.95;
try{const v=+localStorage.getItem('km_fg25');if(v>2)localStorage.setItem('km_fg25','2');}catch(e){}
/* ---------- S5 küçük ekranda karakter yaratma ----------
   Önceki katmanlar (73 cr5, r3 adım şeridi) dar ekranda üst üste biniyordu: sabit başlık adım şeridine, alt isim plakası
   "Tek Can" ve başlat düğmesine biniyor, 3B karakter kartların altında kalıyordu.
   Yeni düzen (genişlik ≤ 760 ya da yükseklik ≤ 500, body.sm26):
   · Dikey: üstte yatay kaydırmalı sınıf kartları, ortada 3B karakter görünür, altta kaydırılabilir alt sayfa + sabit "Maceraya başla" çubuğu.
   · Yatay (alçak): solda sınıf listesi, ortada karakter, sağda kaydırılabilir bilgi paneli + sabit alt çubuk.
   Sabit başlık ve isim plakası yalnız bu düzende gizlenir. */
function sm26(){const s=innerWidth<=760||innerHeight<=500;document.body.classList.toggle('sm26',s);document.body.classList.toggle('smp26',s&&innerHeight>innerWidth);}
sm26();addEventListener('resize',sm26);addEventListener('orientationchange',()=>setTimeout(sm26,250));
{const st=document.createElement('style');st.textContent=`
body.sm26 #createO .cr5h,body.sm26 #createO .cr5p,body.sm26 #createO .cl>h1{display:none!important}
body.sm26 #createO.hide{display:none!important}body.sm26 #createO:not(.hide){display:flex!important;flex-direction:row;gap:8px;padding:calc(var(--st,0px) + 8px) calc(var(--sr,0px) + 8px) calc(var(--sb,0px) + 8px) calc(var(--sl,0px) + 8px)!important;background:transparent!important;box-sizing:border-box;position:fixed!important;inset:0!important;height:auto!important;width:auto!important;align-items:stretch;margin:0!important}
body.sm26 #createO .cl,body.sm26 #createO .cr{min-height:0}body.sm26 #createO .cl{padding-top:38px!important}
body.sm26 #createO .cl,body.sm26 #createO .cr{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;box-sizing:border-box;margin:0!important;max-height:100%!important;padding:10px!important;background:rgba(14,9,6,.9)!important;border-radius:12px}
body.sm26 #createO .cl{width:230px!important;flex:0 0 230px}
body.sm26 #createO .cr{width:300px!important;flex:0 0 300px;margin-left:auto!important;display:flex;flex-direction:column}
body.sm26 #createO #clsCards{display:flex!important;flex-direction:column;gap:6px;height:auto!important;max-height:none!important;overflow:visible!important}
body.sm26 #createO #clsCards>*{margin:0!important;padding:7px 9px!important;min-height:0!important}
body.sm26 #createO .cr .cgo{position:sticky;bottom:-10px;margin:auto -10px -10px!important;padding:8px 10px 10px!important;background:linear-gradient(180deg,rgba(14,9,6,0),rgba(14,9,6,.97) 30%)!important;display:flex;gap:8px;z-index:2}
body.sm26 #createO .cr .cgo #cGo{flex:1}
body.sm26 #createO .cr .skr,body.sm26 #createO .cr .sub{display:none!important}
body.sm26 #createO .cr #clsInfo p{margin:2px 0 6px;font-size:12px}
body.sm26 #createO .cr .cbars{font-size:11px}
body.sm26 #createO #cCloak{display:flex;flex-wrap:wrap;gap:6px}
body.sm26 #createO #cCloak>*{width:30px!important;height:30px!important;flex:0 0 30px}
body.smp26 #createO{flex-direction:column}
body.smp26 #createO .cl{width:auto!important;flex:0 0 auto;padding:8px!important}
body.smp26 #createO #clsCards{flex-direction:row;overflow-x:auto!important;overflow-y:hidden!important;scroll-snap-type:x mandatory;padding-bottom:4px}
body.smp26 #createO #clsCards>*{flex:0 0 150px;scroll-snap-align:start}
body.smp26 #createO .cr{width:auto!important;flex:0 1 auto;max-height:48vh!important;margin:auto 0 0!important}
body.smp26 #createO .cl{overflow:hidden}body.smp26 #createO .cl{padding-top:8px!important;margin-top:30px!important}`;document.head.appendChild(st);}
/* dikey ekranda karakter sahnesi: kamera biraz geri ve yukarı, model kartların arasında bütün görünsün */
{const _rr=renderer.render;renderer.render=function(sc,cam){try{if(MODE==='create'&&!window.CR150&&document.body.classList.contains('smp26')&&cam===camera){camera.position.set(30.2,2.0,33.4+7.5);camera.lookAt(30.2,.12,33.4);}}catch(e){}return _rr.apply(this,arguments);};}
/* ---------- S6 ekonomi: daha az bonkör, 30. seviyeden sonra yavaş yavaş açılır; mitik iki kat nadir ----------
   eco26: sıradan/büyülü düşman ganimeti (eşya, para birimi, altın yığını) düşme olasılığı: Sv ≤ 30 → %60, 70'te %100 (doğrusal).
          Nadir/elit düşmanlar %80'den başlar; patronlar kısılmaz.
   Altın yığını miktarı: Sv ≤ 30 → %70, 70'te %100.
   Mitik kapısı: dünyaya düşen her mitik/tanrısal eşya (rar ≥ 5) Sv < 30'da %25, 30–60 arası %25 → %50 olasılıkla kalır,
   kalmazsa aynı seviyede Eşsiz olur. Önceki oran en iyi durumda bile yarıya iner (1 saatte 2 → ~1, erken oyunda ~0,5).
   Bilinçli yollar etkilenmez: mitik parça ile üretim, görev/sezon/sefer ödülleri çantaya doğrudan girer (dropItem'dan geçmez). */
function lv26(){return P?P.lvl||1:1;}
function eco26(){const l=lv26();return l<=30?.6:Math.min(1,.6+.4*(l-30)/40);}
function gold26(){const l=lv26();return l<=30?.7:Math.min(1,.7+.3*(l-30)/40);}
function myKeep26(){const l=lv26();return l<30?.25:Math.min(.5,.25+.25*(l-30)/30);}
{const _dl=dropLoot;dropLoot=function(x,z,rar,boss){if(!boss){const k=rar===2?Math.min(1,eco26()+.2):eco26();if(Math.random()>k)return;}return _dl.apply(this,arguments);};}
{const _dg=dropGold;dropGold=function(n,x,z){return _dg.call(this,Math.max(1,Math.round(n*gold26())),x,z);};}
{const _di=dropItem;dropItem=function(it,x,z){try{if(it&&it.rar>=5&&!it.ok26){if(Math.random()>myKeep26()){const il=it.il||it.lvl||(Z&&Z.alvl)||lv26();it=makeGear(il,4);}else it.ok26=1;}}catch(e){}return _di.call(this,it,x,z);};}
/* ---------- S7 kendi bulduklarım ----------
   a) Mobilde kasabadaki "Bugünün hedefleri" kartı (gl14) ☰ çekmece düğmesinin altına biniyordu (hud.py kalıcı çakışma) → kart düğmenin altına iner. */
{const st=document.createElement('style');st.textContent='body.mob #gl14{top:calc(var(--st,0px) + 122px)!important}';document.head.appendChild(st);}
/* ================= S8 · Emek ×1,5: 100. seviyeye kadar kazanılan XP ⅔'e iner.
   Beceri, aura ve 20–50 arası güç/sistem açılışları seviyeye bağlı olduğundan hepsi %50 daha geç gelir. ================= */
{const _gx=gainXp;gainXp=function(n){if(P&&P.lvl<100&&typeof n==='number'&&n>0){n=n/1.5;}return _gx.call(this,n);};}
