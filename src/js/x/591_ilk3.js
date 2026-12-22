/* 591 · İlk üç dakika: Thyra rehberi (96) numaralı tek adım gösterir: "Adım 3/6 · Düşmana yaklaş." Can yarının altına düşünce
   araya "İksir iç" adımı girer. Ayarlar'da rehber anahtarı (SET.tut25) ve "baştan başlat". 96'ya dokunulmaz, yalnız sarmalanır.
   Mobil panel: açık panelin üst şeridini kapatan sürüm/pil/duyuru şeritleri panel açıkken gizlenir; ✕ başlık satırında kalır (591_ilk3.css). */
const ILK591={steps:['walk','well','attack','guard','chest','portal'],potAt:.5};
function L591(tr,en){return typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;}
function step591(key){const i=ILK591.steps.indexOf(String(key||'').split(':')[0]);return i<0?0:i+1;}
function potHint591(dev,touch){return touch?L591('Sağdaki iksir şişesine dokun.','Tap the potion flask on the right.'):dev==='pad'?L591('LB / L1’e bas.','Press LB / L1.'):L591('Q’ya bas.','Press Q.');}
{const old=rehBox96;rehBox96=function(key,label,line,control,action,actionFn){
 const n=step591(key);
 if(n)label=L591('Adım ','Step ')+n+'/'+ILK591.steps.length+' · '+label;
 return old.call(this,key,label,line,control,action,actionFn);
};}
{const old=rehTick96;rehTick96=function(){
 const r=old.apply(this,arguments);
 try{
  if(REH96.on&&REH96.el&&!REH96.el.hidden&&P&&!P.dead&&inDungeon()&&Z.floor===1&&P.fl&&P.fl[0]>0&&P.hp<ST.maxHp*ILK591.potAt){
   const dev=dev131(),touch=dev==='ptr'&&tch131();
   rehBox96('pot:'+dev,L591('Canın azaldı, iksir iç.','Low health, drink a potion.'),potHint591(dev,touch),touch?'f0':null);
  }
 }catch(_){}
 return r;
};}
/* Ayarlar: rehberi aç/kapat, baştan başlat */
function setRow591(){
 const on=SET.tut25!==false,b=(v,t,a)=>`<button type="button" class="btn${a?' on':''}" data-r591="${v}">${t}</button>`;
 return `<div class="sub">${L591('Rehber','Guide')}</div><div class="row">${L591('İlk adımlar rehberi (Thyra)','First steps guide (Thyra)')} ${b('on',L591('Açık','On'),on)}${b('off',L591('Kapalı','Off'),!on)}${b('reset',L591('Baştan başlat','Restart'),0)}</div>`;
}
if(typeof setHTML==='function'){const old=setHTML;setHTML=function(){const h=old.apply(this,arguments);return typeof h==='string'?h+setRow591():h;};}
function setClick591(v){
 if(v==='off')SET.tut25=false;
 else{SET.tut25=true;if(v==='reset'&&P){P.reh96=0;try{save();}catch(_){}}}
 try{saveSet();}catch(_){}
 try{if(typeof rehClear96==='function')rehClear96();}catch(_){}
 try{renderPanel();}catch(_){}
}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',ev=>{const t=ev.target&&ev.target.closest&&ev.target.closest('[data-r591]');if(t)setClick591(t.dataset.r591);});
