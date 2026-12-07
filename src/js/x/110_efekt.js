/* ===== x110 · V3-07 · Efekt yoğunluğu ve ekran sarsıntısı: iki üç kademeli kaydırıcı (Ayarlar → Görsel) =====
   Efekt (SET.fxl110): 0 Sade · 1 Dengeli · 2 Tam. Varsayılan: mobil/MID/LOW → Dengeli, masaüstü HIGH → Tam.
     Sade/Dengeli: süs sprite tavanı (spr13, FX13.max × .12/.45), parçacık yayımı (PN/PA × .35/.7, sayaçla seyreltme, rastgele değil),
     süs parlamaları (flashFx) eşzamanlı efekt sayısı 8/26 üstünde atlanır. Uyarı halkaları, mermiler, düşman telgrafı DOKUNULMAZ
     (yalnız flashFx/spr13/parçacık süzülür). Kare başına iş yok: süzme yalnız efekt doğarken.
   Sarsıntı (SET.shkM, 56_flow ile ortak): 0 · %50 · %100. Eski düğme satırı gizlenir (tek kontrol). */
const FXL110={m:[.12,.45,1],pm:[.35,.7,1],cap:[8,26,1e9],n:0,nm:[['Sade','Low'],['Dengeli','Balanced'],['Tam','Full']]}
function fxLv110(){const v=SET.fxl110
if(v===0||v===1||v===2)return v
return (typeof MOBILE!=='undefined'&&MOBILE)||(typeof LOW!=='undefined'&&LOW)||(typeof MID!=='undefined'&&MID)?1:2
}
/* süs sprite'ları */
if(typeof spr13==='function'){const _sp=spr13
spr13=function(){const L=fxLv110()
if(L<2&&typeof FX13!=='undefined'&&FX13.live>=Math.max(6,Math.round(FX13.max*FXL110.m[L])))return null
return _sp.apply(this,arguments)
}}
/* parçacıklar: yayım sayacıyla seyreltme (aynı örüntü her cihazda) */
function psWrap110(ps){if(!ps||!ps.emit||ps._w110)return
 const _e=ps.emit
ps._w110=1
ps.emit=function(){const L=fxLv110()
if(L<2){FXL110.n+=FXL110.pm[L]
if(FXL110.n<1)return
FXL110.n-=1
}return _e.apply(this,arguments)
}}
try{psWrap110(typeof PN!=='undefined'?PN:null)
psWrap110(typeof PA!=='undefined'?PA:null)
}catch(e){}
/* süs parlamaları */
{const _ff=flashFx
flashFx=function(){const L=fxLv110()
if(L<2&&typeof fxl!=='undefined'&&fxl.length>FXL110.cap[L])return null
return _ff.apply(this,arguments)
}}
/* ---- ayar satırları ---- */
function fxRow110(){const en=typeof LANG12!=='undefined'&&LANG12==='en',L=fxLv110(),s=SET.shkM==null?1:SET.shkM,si=s<=0?0:s<1?1:2
 const nm=a=>en?a[1]:a[0]
return `<div class="row fx110">${en?'Effect density':'Efekt yoğunluğu'} <input type="range" min="0" max="2" step="1" value="${L}" data-fxl110="1" aria-label="${en?'Effect density':'Efekt yoğunluğu'}"><b>${nm(FXL110.nm[L])}</b></div>
 <div class="row fx110">${en?'Screen shake':'Ekran sarsıntısı'} <input type="range" min="0" max="2" step="1" value="${si}" data-shk110="1" aria-label="${en?'Screen shake':'Ekran sarsıntısı'}"><b>${['%0','%50','%100'][si]}</b></div>
 <small>${en?'Lower density keeps telegraphs and projectiles, trims sparks and flashes; helps FPS in big fights.':'Düşük yoğunluk uyarıları ve mermileri korur, kıvılcım ve parlamayı azaltır; kalabalık savaşta FPS\'e yardım eder.'}</small>`
}
{const _sh=setHTML
setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw fx110w">${fxRow110()}</div>`}}
{const _rp=renderPanel
renderPanel=function(){const r=_rp.apply(this,arguments)
try{if(PANEL==='set'){const w=$('#pBody .fx110w')
if(w)w.dataset.t14='gorsel'
}}catch(e){}return r
}}
document.addEventListener('input',e=>{const t=e.target
if(!t||!t.dataset)return
if(t.dataset.fxl110)SET.fxl110=+t.value
else if(t.dataset.shk110)SET.shkM=[0,.5,1][+t.value]
else return
try{saveSet()
}catch(x){}const w=t.closest('.fx110w')
if(w){const b=t.parentNode.querySelector('b')
if(b)b.textContent=t.dataset.fxl110?(typeof LANG12!=='undefined'&&LANG12==='en'?FXL110.nm[+t.value][1]:FXL110.nm[+t.value][0]):['%0','%50','%100'][+t.value]
}if(t.dataset.shk110&&SET.shkM>0)try{shake(.35)
}catch(x){}})
