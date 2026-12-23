/* 774 · Cadının temel saldırısı için ağır ses (Emre, 23 Ara 2026: "büyücünün temel saldırsının sesi oyuncak gibi geliyor daha güçlü bir ses seçer misin?")
   Eski atış 336'nın .22 saniyelik sentez tıkırtısıydı: 145 ms'de sönüyor, 90 Hz altı ve kuyruğu yoktu. Yeni ses depodaki CC0 kayıtlardan örüldü (tools/ses774.py):
   atış = gövdeli patlama + çatlak + uğultu kuyruğu (.65 sn), isabet (.76 sn), üçüncü/kritik vuruş (1.38 sn, gök gürültüsü). Dörder değişik kayıt, arka arkaya aynısı çalmaz.
   Yalnız Kıvılcım Oku. Kayıt çözülmediyse eski zincir çalar. Kapatma: SET.ses774=false ya da ?d770=0 */
const SES774=(()=>{
 const F={c774a:["@assets/snd/e8c95c2dac38d981.mp3","@assets/snd/a02a6e48fbc2a4ca.mp3","@assets/snd/f6157b54376db392.mp3","@assets/snd/8c7450ba16de3aa0.mp3"],
  c774i:["@assets/snd/edda59a46851a12e.mp3","@assets/snd/bfdb12f130062e7b.mp3","@assets/snd/3fa22cf4ff793ed0.mp3","@assets/snd/2dc424f9bb7b6489.mp3"],
  c774g:["@assets/snd/366182864397ffae.mp3","@assets/snd/042da2cee9537efe.mp3"]};
 for(const k in F)SMPB64[k]=F[k];
 const GUC={c774a:.62,c774i:.58,c774g:.78},ARA={c774a:.05,c774i:.07,c774g:.12},EN=LOW?3:5;
 const S={n:0,sayi:{}},son={},once={},at=new WeakSet(),deg=new WeakSet();
 const on=()=>DVS770.on('ses774');
 const benim=s=>!!s&&s.key==='c_kivilcim'&&P?.cls==='cadi'&&!s.cosm&&!s.call&&!NET.cosm&&!P.dead&&MODE==='play'&&on();
 const acik=()=>AU.ctx&&AU.ctx.state==='running'&&AU.m&&SET.sound&&SET.sfxVol>0&&audible10();
 const hazir=k=>typeof SMP!=='undefined'&&SMP[k]&&SMP[k].some(Boolean);
 function cal(k,g,hiz){
  const c=AU.ctx;if(!acik()||!hazir(k))return false;const t=c.currentTime;if(t-(son[k]??-9)<ARA[k])return true;if(S.n>=EN)return true;
  const L=SMP[k].map((b,i)=>b?i:-1).filter(i=>i>=0&&(i!==once[k]||SMP[k].length<2)),i=L.length?pick(L):0,b=SMP[k][i];if(!b)return false;
  try{const a=c.createBufferSource(),v=c.createGain();a.buffer=b;a.playbackRate.value=(hiz||1)*R(.96,1.04);v.gain.value=GUC[k]*g*(VOL10.ok?1:Math.min(1,+SET.sfxVol));a.connect(v);v.connect(AU.m);
   a.onended=()=>{S.n=Math.max(0,S.n-1);a.disconnect();v.disconnect();};a.start(t,.022);/* mp3 kodlayıcının baştaki sessizliği */S.n++;son[k]=t;once[k]=i;S.sayi[k]=(S.sayi[k]||0)+1;return true;}catch(_){return false;}
 }
 if(DVS770.acik){
  const o={release:FOLEY281.release,released:FOLEY281.released,contact:FOLEY281.contact,handled:FOLEY281.handled,ready:FOLEY281.ready};
  FOLEY281.ready=s=>(benim(s)&&acik()&&hazir('c774a'))||o.ready(s);
  FOLEY281.release=function(s){if(!benim(s))return o.release.apply(this,arguments);if(at.has(s))return true;if(cal('c774a',s.big||s.combo>=2?1.15:1,s.big||s.combo>=2?.9:1)){at.add(s);return true;}return o.release.apply(this,arguments);};
  FOLEY281.released=s=>!!s&&(at.has(s)||o.released(s));
  FOLEY281.handled=s=>!!s&&(deg.has(s)||o.handled(s));
  FOLEY281.contact=function(e,s,q,crit){if(!e||e.pvp!=null||!q?.cue262||!(+SET.impact>0)||!benim(s))return o.contact.apply(this,arguments);if(deg.has(s))return true;
   const agir=!!(crit||s.big||s.combo>=2);if(cal(agir?'c774g':'c774i',Math.min(1,+SET.impact))){deg.add(s);return true;}return o.contact.apply(this,arguments);};
 }
 return{F,S,on,cal,hazir};
})();
