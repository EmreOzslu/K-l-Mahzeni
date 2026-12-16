/* ================= 628 · Opus A ses ilk dilimi (brif P092) =================
 Kapatma: SET.s628adim=false (+saveSet()) ya da adreste ?s628=0 (oturumluk). Yeni asset, ışık, ağ isteği yok.
 adim: mahzende her adımda iki ayrı ses çalıyordu: 10_main'in zaman tabanlı sfx('step') (kayıtlı stepS örneği)
 ve 77_r2'nin mesafe tabanlı stepSnd7 (sentetik gürültü). Mahzende yalnız kayıtlı örnek kalır; üstüne
 ince sınıf katmanı eklenir: Şövalye/Arbaletçi'ye metal şıkırtı, diğerlerine yumuşak kumaş. Sağ/sol adım
 hafif stereo ayrılır. Şehir dokunulmaz (583 orada zaten tek kaynağa indiriyor). */
const S628={off:/[?&]s628=0\b/.test(location.search),foot:0,n:{step:0,adim:0,katman:0}};
function on628(k){return !S628.off&&!(typeof SET!=='undefined'&&SET['s628'+k]===false);}
function dun628(){return typeof Z!=='undefined'&&Z&&Z.kind==='dungeon';}

/* --- adim: mahzende tek adım kaynağı + sınıf katmanı --- */
{const base=sfx;sfx=function(k){const r=base.apply(this,arguments);if(k==='step'){S628.n.step++;try{if(on628('adim')&&dun628()&&!P.riding)layer628();}catch(e){}}return r;};}
{const base=stepSnd7;stepSnd7=function(){S628.n.adim++;if(on628('adim')&&dun628())return;return base.apply(this,arguments);};}
function layer628(){
 if(typeof AU==='undefined'||!AU.ctx||!SET.sound||!AU.nb)return;
 const c=AU.ctx,t=c.currentTime,heavy=P.cls==='sovalye'||P.cls==='arbalet',side=(S628.foot^=1)?.09:-.09;
 const s=c.createBufferSource();s.buffer=AU.nb;const f=c.createBiquadFilter(),g=c.createGain();
 let out=g;if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=side;g.connect(p);out=p;}
 if(heavy){f.type='bandpass';f.frequency.value=R(5200,6400);f.Q.value=6;g.gain.setValueAtTime(.0001,t+.02);g.gain.linearRampToValueAtTime(.018,t+.03);g.gain.exponentialRampToValueAtTime(.0005,t+.11);}
 else{f.type='bandpass';f.frequency.value=R(650,850);f.Q.value=.8;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.022,t+.025);g.gain.exponentialRampToValueAtTime(.0005,t+.13);}
 s.connect(f);f.connect(g);out.connect(AU.m);s.start(t,Math.random()*.5);s.stop(t+.16);S628.n.katman++;
}
