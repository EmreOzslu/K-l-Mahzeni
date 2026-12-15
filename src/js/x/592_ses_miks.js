/* 592 · Ses miksi (V8-18): eşzamanlı ses bütçesi + önem sırası, konuşmada müzik/efekt kısma.
   Neden: savaşta 60 düşmanla aynı karede onlarca vuruş/adım/ölüm sesi üst üste biniyor; anahtar başına sınır
   (56_flow, 90_flow10) var ama toplam sınır yok, önemli ses (patron, can uyarısı, arayüz) kalabalıkta kayboluyor.
   Seslendirmesiz yazılı konuşmada da müzik ve efekt tam açık kalıyor (yalnız ElevenLabs repliği AU.m'yi kısıyor).
   Yapılan:
   - Tek kapı: playS, tone, nz buradan geçer. Çalan ses sayısı ses saatine göre (AU.ctx.currentTime) izlenir.
   - Önem: 3 arayüz/patron/seviye/ölüm (hep çalar) · 2 kritik/darbe/patlama · 1 sıradan vuruş · 0 adım/ortam/para.
     Sınır dolarken önce 0, sonra 1 düşer; 2 yalnız tam doluyken, 3 hiç düşmez.
   - Konuşma kısması 99v_vol10'un müzik (AU.mus10) ve efekt (AU.sfx10) kanallarında: yazılı konuşma ya da sentez sesinde
     müzik %45, efekt %70; ElevenLabs repliğinde efekti 42_vo zaten kısıyor, yalnız müzik %45. Bitince ayardaki düzeye döner.
     Seslendirme AU.out'a gittiği için kısılmaz.
     Açılış sinematiği (cin27) kendi kısmasını yaptığı için ona dokunulmaz.
   - Ayar: SET.mix592===false tümünü kapatır. Kare başına yalnız 150 ms'de bir durum bakışı, yeni nesne yok.
   Fonksiyonlar sarmalanır, üzerine yazılmaz. 01_util.js'e dokunulmaz (KM-AUDIO-LIFECYCLE sahipli). */
const MIX592=(()=>{
 const N=40,end=new Float64Array(N);let top=0;
 const st={pass:0,drop:0,peak:0,duck:false};
 const P3=/^(ui_|vo_|lvl|boss|phase|p_die|unique|myth|mythdrop|curr|unlock|vault|key|door|warn|err|level|bell|drink)/;
 const P2=/^(crit|hurt|slam|boom|shatter|elitekill|dc_big|roar|bgrowl|gib|shield|tele|portal|summon|leap|chest|streak|parry|block|el_)/;
 const P0=/^(step|gallop|coin|gold|drop0|drop1|growl|dc_|whinny|amb)/;
 let cur=null;
 const on=()=>{try{return SET.mix592!==false;}catch(e){return true;}};
 const low=()=>{try{return typeof LOW!=='undefined'&&!!LOW;}catch(e){return false;}};
 const cap=()=>low()?10:18;
 function pri(k){
  if(k==null)return 1;k=String(k);
  if(P3.test(k))return 3;if(P2.test(k))return 2;
  try{if(typeof AMBIENT_SAMPLE_BUDGET!=='undefined'&&AMBIENT_SAMPLE_BUDGET.keys.has(k))return 0;}catch(e){}
  if(P0.test(k))return 0;return 1;}
 function now(){try{return AU.ctx?AU.ctx.currentTime:0;}catch(e){return 0;}}
 function live(t){let n=0;for(let i=0;i<top;i++)if(end[i]>t)n++;return n;}
 function room(p){const t=now(),n=live(t),c=cap();if(n>st.peak)st.peak=n;
  if(p>=3)return true;
  return n<(p===2?c:p===1?Math.floor(c*.8):Math.floor(c*.5));}
 function add(d){const t=now(),e=t+Math.max(.05,Math.min(3,d||.3));
  for(let i=0;i<top;i++)if(end[i]<=t){end[i]=e;return;}
  if(top<N){end[top++]=e;return;}
  let m=0;for(let i=1;i<N;i++)if(end[i]<end[m])m=i;end[m]=e;}
 function gate(k,d){if(!on())return true;const p=cur!=null?pri(cur):pri(k);if(!room(p)){st.drop++;return false;}st.pass++;add(d);return true;}
 function durOf(k,rate){try{const b=SMP[k];const x=b&&b[0];return (x&&x.duration||.4)/Math.max(.25,rate||1);}catch(e){return .4;}}
 /* sarmalayıcılar */
 try{const _s=sfx;sfx=function(k){const o=cur;cur=k;try{return _s.apply(this,arguments);}finally{cur=o;}};}catch(e){}
 try{const _p=playS;playS=function(k,v,rate){if(!on())return _p.apply(this,arguments);
  if(!gate(k,durOf(k,rate)))return true;/* yutuldu: çağıran sentez yedeğine düşmesin */
  return _p.apply(this,arguments);};}catch(e){}
 try{const _t=tone;tone=function(f,d,type,v){if(!on())return _t.apply(this,arguments);if(!gate(null,(d||.2)+(arguments[5]||0)))return;return _t.apply(this,arguments);};}catch(e){}
 try{const _n=nz;nz=function(d,f,v){if(!on())return _n.apply(this,arguments);if(!gate(null,(d||.2)+(arguments[6]||0)))return;return _n.apply(this,arguments);};}catch(e){}
 /* konuşma kısması: 99v_vol10 müziği (AU.mus10) ve efekti (AU.sfx10) ayrı kanala alıyor; tek yazıcısı volApply10.
    Kısma bu iki kanalda, volApply10 sarmalanarak yapılır: ayar kaydırıcısı değişse de kısma korunur. Seslendirme AU.out'a gider, kısılmaz. */
 let acc=0,km=1,ks=1;
 function talking(){try{
  if(typeof VOCUR!=='undefined'&&VOCUR)return 2;
  if(typeof DLG!=='undefined'&&DLG.on)return 1;
  if(typeof speechSynthesis!=='undefined'&&speechSynthesis.speaking)return 1;}catch(e){}return 0;}
 function cin(){try{return document.body.classList.contains('cin27');}catch(e){return false;}}
 function busOk(){try{return typeof VOL10!=='undefined'&&VOL10.ok&&AU.ctx&&AU.sfx10&&AU.mus10;}catch(e){return false;}}
 function cl(v){v=+v;return v>=0&&v<=1?v:v>1?1:0;}
 function write(){if(!busOk())return;try{const t=AU.ctx.currentTime,tc=km<1?.25:.6;
  AU.mus10.gain.setTargetAtTime(.34*cl(SET.musVol)*km,t,tc);AU.sfx10.gain.setTargetAtTime(cl(SET.sfxVol)*ks,t,tc);}catch(e){}}
 try{const _va=volApply10;volApply10=function(){const r=_va.apply(this,arguments);if(km!==1||ks!==1)write();return r;};}catch(e){}
 /* yazılı/sentez konuşma: müzik %45, efekt %70 · ElevenLabs repliği efekti (AU.m) zaten kısıyor: yalnız müzik %45 */
 function target(){if(!on()||cin())return [1,1];const t=talking();return t===2?[.45,1]:t===1?[.45,.7]:[1,1];}
 function tick(dt){acc+=dt||0;if(acc<.15)return;acc=0;if(!busOk())return;const[m,f]=target();if(m===km&&f===ks)return;
  km=m;ks=f;st.duck=m<1||f<1;write();}
 try{XTICK.push(dt=>{try{tick(dt);}catch(e){}});}catch(e){}
 return {st,pri,room,gate,tick,cap,live:()=>live(now()),get lvl(){return {mus:km,sfx:ks};},reset(){top=0;st.pass=st.drop=st.peak=0;}};
})();
