/* 592 · Ses miksi (V8-18): eşzamanlı ses bütçesi + önem sırası, konuşmada müzik/efekt kısma.
   Neden: savaşta 60 düşmanla aynı karede onlarca vuruş/adım/ölüm sesi üst üste biniyor; anahtar başına sınır
   (56_flow, 90_flow10) var ama toplam sınır yok, önemli ses (patron, can uyarısı, arayüz) kalabalıkta kayboluyor.
   Seslendirmesiz yazılı konuşmada da müzik ve efekt tam açık kalıyor (yalnız ElevenLabs repliği AU.m'yi kısıyor).
   Yapılan:
   - Tek kapı: playS, tone, nz buradan geçer. Çalan ses sayısı ses saatine göre (AU.ctx.currentTime) izlenir.
   - Önem: 3 arayüz/patron/seviye/ölüm (hep çalar) · 2 kritik/darbe/patlama · 1 sıradan vuruş · 0 adım/ortam/para.
     Sınır dolarken önce 0, sonra 1 düşer; 2 yalnız tam doluyken, 3 hiç düşmez.
   - Konuşma (DLG.on, seslendirme, konuşan sentez) açıkken müzik %45'e, yeni efektler %70'e iner; bitince geri gelir.
     Açılış sinematiği (cin27) kendi kısmasını yaptığı için ona dokunulmaz.
   - Ayar: SET.mix592===false tümünü kapatır. Kare başına yalnız 150 ms'de bir durum bakışı, yeni nesne yok.
   Fonksiyonlar sarmalanır, üzerine yazılmaz. 01_util.js'e dokunulmaz (KM-AUDIO-LIFECYCLE sahipli). */
const MIX592=(()=>{
 const N=40,end=new Float64Array(N);let top=0;
 const st={pass:0,drop:0,peak:0,duck:false};
 const P3=/^(ui_|vo_|lvl|boss|phase|p_die|unique|myth|mythdrop|curr|unlock|vault|key|door|warn|err|level|bell|drink)/;
 const P2=/^(crit|hurt|slam|boom|shatter|elitekill|dc_big|roar|bgrowl|gib|shield|tele|portal|summon|leap|chest|streak|parry|block|el_)/;
 const P0=/^(step|gallop|coin|gold|drop0|drop1|growl|dc_|whinny|amb)/;
 let cur=null,sfxMul=1,bgmMul=1,acc=0;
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
  if(sfxMul!==1&&typeof v==='number'){const a=Array.prototype.slice.call(arguments);a[1]=v*sfxMul;return _p.apply(this,a);}
  return _p.apply(this,arguments);};}catch(e){}
 try{const _t=tone;tone=function(f,d,type,v){if(!on())return _t.apply(this,arguments);if(!gate(null,(d||.2)+(arguments[5]||0)))return;
  if(sfxMul!==1&&typeof v==='number'){const a=Array.prototype.slice.call(arguments);a[3]=v*sfxMul;return _t.apply(this,a);}return _t.apply(this,arguments);};}catch(e){}
 try{const _n=nz;nz=function(d,f,v){if(!on())return _n.apply(this,arguments);if(!gate(null,(d||.2)+(arguments[6]||0)))return;
  if(sfxMul!==1&&typeof v==='number'){const a=Array.prototype.slice.call(arguments);a[2]=v*sfxMul;return _n.apply(this,a);}return _n.apply(this,arguments);};}catch(e){}
 /* konuşma kısması */
 function talking(){try{
  if(typeof DLG!=='undefined'&&DLG.on)return true;
  if(typeof VOCUR!=='undefined'&&VOCUR)return true;
  if(typeof speechSynthesis!=='undefined'&&speechSynthesis.speaking)return true;}catch(e){}return false;}
 function cin(){try{return document.body.classList.contains('cin27');}catch(e){return false;}}
 function bgm(){try{if(typeof BGMG==='undefined'||!BGMG||!AU.ctx||cin())return;
  BGMG.gain.setTargetAtTime(SET.sound?.3*bgmMul:0,AU.ctx.currentTime,bgmMul<1?.35:.8);}catch(e){}}
 function apply(d){st.duck=d;sfxMul=d?.7:1;bgmMul=d?.45:1;bgm();}
 try{const _v=setBgmVol;setBgmVol=function(){const r=_v.apply(this,arguments);if(bgmMul!==1)bgm();return r;};}catch(e){}
 function tick(dt){acc+=dt||0;if(acc<.15)return;acc=0;const d=on()&&!!(SET&&SET.sound)&&talking();if(d!==st.duck)apply(d);}
 try{XTICK.push(dt=>{try{tick(dt);}catch(e){}});}catch(e){}
 return {st,pri,room,gate,tick,cap,live:()=>live(now()),reset(){top=0;st.pass=st.drop=st.peak=0;},get mul(){return {sfx:sfxMul,bgm:bgmMul};}};
})();
