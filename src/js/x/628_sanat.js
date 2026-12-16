/* ================= 628 · Opus A sanat/ses ilk dilimi (brif P051-P100) =================
 Her parça ayrı anahtarla kapanır: SET.s628bos=false, SET.s628adim=false (kalıcı: saveSet()).
 Adres çubuğunda ?s628=0 hepsini o oturum için kapatır. Yeni ışık, yeni asset, yeni ağ isteği yok.
 - bos  (P061 seçici kontrast, P055 görüş): mahzende gök/boşluk ve sis rengi parlaklık tavanı.
   "Sisli" gibi ruh hallerinde duvar dışı boşluk açık griye dönüp oyun alanından daha parlak kalıyordu.
   Ton korunur, yalnız parlaklık tavana çekilir; aksiyon alanı boşluktan her zaman daha aydın kalır.
 - adim (P092 ayak sesi): mahzende iki ayrı adım sesi (zaman tabanlı sfx('step') + mesafe tabanlı
   stepSnd7) aynı anda çalıyordu. Mahzende tek kaynak (yüzeyli stepSnd7) kalır; sınıf katmanı eklenir:
   Şövalye'ye ince metal şıkırtı, Cadı'ya yumuşak kumaş. Sağ/sol adım hafif stereo ayrılır.
   Şehir dokunulmaz (583 zaten tek kaynağa indiriyor). */
const S628={off:/[?&]s628=0\b/.test(location.search),tavan:.16,foot:0,n:{step:0,adim:0,katman:0}};
function on628(k){return !S628.off&&!(typeof SET!=='undefined'&&SET['s628'+k]===false);}
function dun628(){return typeof Z!=='undefined'&&Z&&Z.kind==='dungeon';}

/* --- bos: sis ve boşluk parlaklık tavanı (her kare, ucuz; 99f_light10 harmanı bunu yeni hedef olarak alır) --- */
function cap628(c,t){if(!c||!c.isColor)return;const l=.2126*c.r+.7152*c.g+.0722*c.b;if(l>t)c.multiplyScalar(t/l);}
XTICK.push(()=>{if(!on628('bos')||!dun628())return;try{cap628(scene.fog&&scene.fog.color,S628.tavan);cap628(scene.background,S628.tavan*.8);}catch(e){}});

/* --- adim: mahzende tek adım kaynağı + sınıf katmanı --- */
{const base=sfx;sfx=function(k){if(k==='step'){S628.n.step++;if(on628('adim')&&dun628()&&!P.riding)return;}return base.apply(this,arguments);};}
{const base=stepSnd7;stepSnd7=function(){S628.n.adim++;const r=base.apply(this,arguments);try{if(on628('adim')&&dun628())layer628();}catch(e){}return r;};}
function layer628(){
 if(typeof AU==='undefined'||!AU.ctx||!SET.sound||!AU.nb)return;
 const c=AU.ctx,t=c.currentTime,heavy=P.cls==='sovalye'||P.cls==='arbalet',side=(S628.foot^=1)?.09:-.09;
 const s=c.createBufferSource();s.buffer=AU.nb;const f=c.createBiquadFilter(),g=c.createGain();
 let out=g;if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=side;g.connect(p);out=p;}
 if(heavy){f.type='bandpass';f.frequency.value=R(5200,6400);f.Q.value=6;g.gain.setValueAtTime(.0001,t+.02);g.gain.linearRampToValueAtTime(.018,t+.03);g.gain.exponentialRampToValueAtTime(.0005,t+.11);}
 else{f.type='bandpass';f.frequency.value=R(650,850);f.Q.value=.8;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.022,t+.025);g.gain.exponentialRampToValueAtTime(.0005,t+.13);}
 s.connect(f);f.connect(g);out.connect(AU.m);s.start(t,Math.random()*.5);s.stop(t+.16);S628.n.katman++;
}
