/* ===== 64 · Yüksek yenileme (90/120 Hz) + derleme takılması önlemi =====
   1) Ekranın yenileme hızı ölçülür (ham rAF aralıklarının ortancası). "Oto" (V8-15): 90+ Hz ekranda ekranın kendi hızını dener
      (90 → 90, 120 → 120, 144 → 144; ara değer seçilmez çünkü 120 Hz'de 90 hedefi 8/8/17 ms düzensiz kare verir). LOW profil,
      pil tasarrufu ya da 60 Hz ekranda 60. Elle: 60 · 90 · 120. Kare sınırlayıcı (69_fps) FGOV.hz'i okur.
   2) Kayıpsız geri düşüş: hedef 60'ın üstündeyken kareler 2,4 sn boyunca hedefin %93'ünün altında kalırsa kalite DÜŞMEZ, hedef 60'a iner
      (kalite yöneticisi yalnız 60'ın altında devreye girer). Kalite kademesi bir kez bile inerse yüksek hedef hemen bırakılır:
      önce kalite geri gelir, sonra hız. Oto'da en çok 2 kez, 75 sn arayla yeniden denenir (ısınma/kısma sınırı); titreşim olmaz.
   3) three.js her shader derlemesinde hata günlüğünü senkron okur (getProgramInfoLog) → yeni malzeme ilk görüldüğünde GPU beklenir, kare takılır.
      Yayında kapalı; QA (webdriver) ve ?dbg ile açık kalır ki shader hataları yakalansın. */
const HZ64={disp:60,vs:0,d:[],tgt:60,r:0,low:0,fall:0,tryT:0,last:0,meas:0};
try{if(!navigator.webdriver&&!/[?&]dbg\b/.test(location.search))renderer.debug.checkShaderErrors=false;}catch(e){}
/* KM-PC-AKICI: hedef basamakları ekran hızının TAM bölenleri (144 → 144·72, 165 → 165·82,5, 240 → 240·120·80·60); kare aralığı hep eşit kalır.
   Eskiden 135 Hz üstü "144" sayılıyordu: 165/240 Hz monitörde 144 hedefi düzensiz kare atlatıyor, 144'te 60'a düşüş 2,4 oranıyla sarsıyordu.
   60 altı basamak yok (yönetici 56,5 altında kaliteyi düşürür); bölen yoksa (90 → 45) son çare eskisi gibi 60. Telefonda (85 Hz altı, 474 otomatiği yoksa) eskisi gibi 60. */
const HZL64=[48,50,60,72,75,85,90,100,110,120,144,155,160,165,170,175,180,200,240,280,300,360];
function hzLadder64(){const d=HZ64.disp,out=[];if(LOW||(typeof MOBILE==='undefined'||MOBILE)&&d<(typeof auto474==='function'&&auto474()?70:85))return d<=61?[60]:[];
 for(let k=1;k<=6;k++){const t=Math.round(d/k*10)/10;if(t<59.5)break;out.push(t);}return out;}
function hzPick64(){const s=SET.hz64||'oto';let t;
 if(SET.bat||SET.bat14)t=60;else if(s==='oto'){const L=hzLadder64();t=HZ64.r<L.length?L[HZ64.r]:60;}else t=+s||60;
 if(t!==HZ64.tgt){HZ64.tgt=t;HZ64.low=0;}FGOV.hz=HZ64.tgt;FGOV.next=0;}
function hzDown64(now){HZ64.fall++;HZ64.tryT=now+75000;HZ64.r++;HZ64.low=0;HZ64.tgt=0;hzPick64();}
/* ham rAF aralıkları: kare sınırlayıcının dışında, en dış sarmalayıcıda. vs = gerçek yenileme aralığı (ms), sınırlayıcı (69) karesini buna göre sayar */
{const _l=loop;loop=function(now){const d=now-HZ64.last;HZ64.last=now;
  if(HZ64.meas<90&&d>2.5&&d<40){HZ64.d.push(d);if(++HZ64.meas===90){const a=HZ64.d.sort((x,y)=>x-y),m=(a[40]+a[45]+a[50])/3,hz=1000/m;
    let best=0;for(const c of HZL64)if(Math.abs(hz-c)<c*.03&&(!best||Math.abs(hz-c)<Math.abs(hz-best)))best=c;
    HZ64.vs=m;HZ64.disp=best||Math.round(hz);HZ64.d=[];HZ64.r=0;hzPick64();}}
  return _l.apply(this,arguments);};}
/* hedef tutmuyorsa bir alt basamağa in (kalite korunur); Oto'da en çok 2 kez, 75 sn sonra yeniden dene */
setInterval(()=>{if(typeof MODE==='undefined'||MODE!=='play'||document.hidden)return;const now=performance.now();if(now<FGOV.grace||!FGOV.hz)return;
 const fps=1000/FGOV.ema;
 if(FGOV.hz>60&&FGOV.lv>0){hzDown64(now);return;}/* önce kalite */
 if(FGOV.hz>60){if(fps<FGOV.hz*.93){if(++HZ64.low>=6)hzDown64(now);}else HZ64.low=0;}
 else if((SET.hz64||'oto')==='oto'&&HZ64.r>0&&HZ64.fall<2&&now>HZ64.tryT&&FGOV.lv===0&&fps>=FGOV.hz*.99){HZ64.r=0;HZ64.tgt=0;hzPick64();}},400);
/* sekme dönüşü / ekran değişimi (harici monitör): yeniden ölç */
document.addEventListener('visibilitychange',()=>{if(!document.hidden){HZ64.meas=0;HZ64.d=[];}});
/* Ayarlar → Oyun: kare hızı hedefi */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.hz64'))return r;
 const d=document.createElement('div');d.className='clw hz64';d.dataset.t14='oyun';const O=[['oto','Oto'],['60','60'],['90','90'],['120','120']];
 const f=()=>{const s=SET.hz64||'oto';return `Kare hızı hedefi ${O.map(([k,l])=>`<button type="button" class="btn sm${s===k?' pri':''}" data-hz="${k}">${l}</button>`).join(' ')}<small style="display:block;color:#8a7a5a">Ekran ${HZ64.disp} Hz · şu an ${FGOV.hz||60} FPS hedef · GPU: ${esc((HZ64.gpu||'?').replace(/ANGLE \(|\)$/g,'').slice(0,60))}. Oto = desteklenen yüksek yenilemede ekranın hızını dener; tutturamazsa ya da kalite kademesi inerse görüntüden önce hızı bırakıp 60'a döner (en çok 2 deneme).</small>`;};
 d.innerHTML=f();d.onclick=ev=>{const t=ev.target.closest('[data-hz]');if(!t)return;SET.hz64=t.dataset.hz;saveSet();HZ64.fall=0;HZ64.tgt=0;hzPick64();d.innerHTML=f();};
 const p=b.querySelector('.bat14');if(p)p.after(d);else{const bar=b.querySelector('.tabs15');(bar?bar.nextSibling:b.firstChild).before(d);}}catch(e){}return r;};}
/* ===== tek geçişli çift yüz ·
   three r147 yarı saydam + DoubleSide malzemeyi her karede İKİ geçişte çizer ve her geçişte side'ı değiştirip needsUpdate=true yapar
   (ölçüm, 60 düşmanlı savaş: karede ~25 nesne → 50 çizim, 50 program doğrulaması, saydam piksel iki kez).
   Işıksız (MeshBasic) malzemede, sıranın görüntüyü değiştirmediği durumlarda (eklemeli harmanlama ya da düz geometri, derinlik yazmadan)
   malzeme FrontSide'a alınır ve ayıklama kapatılır: iki yüz tek geçişte, tek çizimde çizilir. Görüntü aynıdır (ışık yok, sıra fark etmez). */
const DS64={on:1,n:0,t:0,seen:new WeakSet()};
/* state.disable önbelleği de günceller: sonraki FrontSide malzemede three ayıklamayı kendisi geri açar */
try{const st=renderer.state,_sm=st.setMaterial;st.setMaterial=function(m){_sm.apply(this,arguments);if(m&&m.userData&&m.userData.ds64)st.disable(2884);};}catch(e){DS64.on=0;}
function flat64(g){try{if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,x=b.max.x-b.min.x,y=b.max.y-b.min.y,z=b.max.z-b.min.z,M=Math.max(x,y,z);return M>0&&Math.min(x,y,z)<M*.002;}catch(e){return false;}}
function ds64(m,g){if(DS64.seen.has(m))return;DS64.seen.add(m);
 if(!m.transparent||!m.isMeshBasicMaterial||m.userData.keep2)return;
 if(m.blending===THREE.AdditiveBlending||(m.depthWrite===false&&flat64(g))){m.userData.ds64=1;m.side=THREE.FrontSide;m.needsUpdate=true;DS64.n++;}}
/* three, iki geçiş kararından hemen önce onBeforeRender'ı çağırır: malzeme ilk çiziminde tek geçişe alınır (kısa ömürlü efektler dahil).
   Kendi onBeforeRender'ı olan nesneler etkilenmez. Kare başına maliyet: çizilen nesne başına bir karşılaştırma. */
if(DS64.on){THREE.Object3D.prototype.onBeforeRender=function(r,sc,c,g,m){if(m&&m.side===2)ds64(m,g);};}
/* ===== GPU teşhisi · yazılım WebGL uyarısı · Yüksek kalite tutmuyorsa öneri =====
   Chrome'da donanım hızlandırma kapalıysa (ya da GPU kara listedeyse) WebGL işlemcide çizilir (SwiftShader): oyun 5–15 FPS'e düşer, hiçbir ayar kurtarmaz. */
HZ64.gpu='';try{const gl=renderer.getContext(),x=gl.getExtension('WEBGL_debug_renderer_info');HZ64.gpu=String(x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)||'');}catch(e){}
HZ64.soft=/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(HZ64.gpu);
function hzNote64(id,html,btn,fn){if(document.getElementById(id))return;const d=document.createElement('div');d.id=id;
 d.style.cssText='position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:60;max-width:min(92vw,560px);background:#241a10f2;border:1px solid #c9a86a;border-radius:10px;padding:10px 14px;color:#efe4cc;font-size:13px;line-height:1.45;box-shadow:0 8px 30px #000a';
 d.innerHTML=html+`<div style="margin-top:8px;display:flex;gap:8px;justify-content:flex-end">${btn?`<button class="btn sm pri">${btn}</button>`:''}<button class="btn sm">Kapat</button></div>`;
 const b=d.querySelectorAll('button');if(btn)b[0].onclick=fn;b[b.length-1].onclick=()=>d.remove();document.body.appendChild(d);}
if(HZ64.soft&&!navigator.webdriver)setTimeout(()=>hzNote64('soft64','<b>Ekran kartı kullanılmıyor.</b> Tarayıcı grafikleri işlemciyle çiziyor; bu yüzden FPS çok düşük.<br>Chrome: <i>Ayarlar → Sistem → "Kullanılabilir olduğunda grafik hızlandırmayı kullan"</i>ı açıp tarayıcıyı yeniden başlatın. Ayrıca <i>chrome://gpu</i> sayfasında WebGL "Hardware accelerated" görünmeli.'),3000);
/* Yüksek kalite elle seçilmiş ve cihaz 60'ı tutamıyor (yönetici 2+ kademe indi): bir kez Orta önerisi (malzemeler yüklemede seçildiği için yeniden yükler) */
{let hb=0;setInterval(()=>{if(!HIGH||MODE!=='play'||document.hidden||HZ64.hiAsk)return;if(FGOV.lv>=2&&performance.now()>FGOV.grace){if(++hb>=5){HZ64.hiAsk=1;
 hzNote64('hi64','<b>Yüksek kalite bu cihazda 60 FPS tutmuyor.</b> Orta kalite aynı oyunu çok daha akıcı oynatır.','Orta\'ya geç (yeniden yükler)',()=>{SET.q='mid';saveSet();location.reload();});}}else hb=0;},2000);}
