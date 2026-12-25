/* 1114 · Pencere tuşları. (1) Açan tuş kapatır: M L N'de eksikti; I K C P O U B zaten böyleydi, Esc değişmez.
   (2) Çanta, harita ya da kitap açıkken savaş ve yolculuk tuşları oyuna geçmez: Shift takla attırıyor,
   T kitabı okurken kaleye ışınlıyordu. Yürüme tuşları ve pencerelerin kendi tuşları serbest. */
const TUS1114={kod:null,savas:/^(Space|Digit\d|Shift(Left|Right)|Key[QEFRTHVX])$/};
function pencere1114(){const o=document.getElementById('rcO');return !!PANEL||MAP114.on||!!o&&!o.classList.contains('hide');}
addEventListener('keydown',e=>{
 if(MODE!=='play'||e.ctrlKey||e.metaKey||e.altKey)return;
 if(TUS1114.savas.test(e.code)){
  if(!pencere1114())return;
  if(e.code==='Space')e.preventDefault();/* odaktaki düğmeye yanlışlıkla ikinci kez basılmasın */
  e.stopImmediatePropagation();return;
 }
 if(e.repeat||!/^Key[MLN]$/.test(e.code))return;
 const o=document.getElementById('rcO'),acik=!!o&&!o.classList.contains('hide');
 if(e.code==='KeyM'){if(!MAP114.on)return;mapClose114();}
 else if(acik&&TUS1114.kod===e.code){TUS1114.kod=null;modalClose();}
 else{TUS1114.kod=e.code;return;}
 e.preventDefault();e.stopImmediatePropagation();
},true);
