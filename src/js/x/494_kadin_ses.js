/* 494 · Kadın sınıfların kayıtlı sesi. 431 Cadı, Rahibe ve Dansçı için hasar, ölüm ve nara seslerini sentezliyordu;
   bu modül onların yerine ElevenLabs ile üretilmiş kadın kayıtlarını çalar (el_fhurt, el_fdie, el_fcry).
   Kayıt henüz çözülmediyse ya da SET.slop494=false ise 431'in sentezi aynen çalışır. Erkek sınıflar değişmez.
   Sesler ElevenLabs Sound Effects (eleven_text_to_sound_v3) ile üretildi; kırpılıp mono 64 kbps yapıldı. */
const KADIN494=(()=>{
 const F={el_fhurt:["@assets/snd/00815c501e2523d3.mp3","@assets/snd/ea24fb32bfda2f0d.mp3","@assets/snd/f785887b75c9ff12.mp3"],el_fdie:["@assets/snd/8c86849688a334f5.mp3","@assets/snd/2ee6e097916b23ee.mp3"],el_fcry:["@assets/snd/226ddb6b550b7d66.mp3","@assets/snd/6a94833021b1614e.mp3"]};
 for(const k in F)if(F[k].length)SMPB64[k]=F[k];
 const on=()=>SET.slop494!==false&&typeof KADIN431!=='undefined';
 const ready=k=>typeof SMP!=='undefined'&&SMP[k]&&SMP[k].some(Boolean);
 let lastHurt=-1e9,lastDie=-1e9,lastCry=-1e9;
 const _ps=playS;
 function rec(k,v){
  const c=AU.ctx;if(!c||c.state!=='running'||!ready(k))return false;
  const now=c.currentTime;
  if(k==='el_fhurt'){if(now-lastHurt<.42)return true;lastHurt=now;}
  else if(k==='el_fdie'){if(now-lastDie<1.5)return true;lastDie=now;}
  else{if(now-lastCry<.6)return true;lastCry=now;}
  return _ps(k,v,1);
 }
 playS=function(k,v,rate){
  if((k==='el_hurt'||k==='el_die'||k==='el_warcry'||k==='el_rage')&&MODE==='play'&&on()&&KADIN431.fem()){
   if(k==='el_hurt'){if(rec('el_fhurt',Math.min(.7,v*.9)))return true;}
   else if(k==='el_die'){if(P.dead&&rec('el_fdie',Math.min(.8,v)))return true;}
   else if(rec('el_fcry',Math.min(.6,v*1.1)))return true;
  }
  return _ps.apply(this,arguments);
 };
 return {F,on,ready};
})();
