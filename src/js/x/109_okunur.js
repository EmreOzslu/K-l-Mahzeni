/* ===== x109 · N15 + V3-14 · Okunurluk 2. tur: küçük yazı netliği, 3 renk körü paleti, sade hasar sayısı =====
   1) N15 "Okunaklı küçük yazı" (SET.ok109, varsayılan açık): etkin boyu ~9 px ve altında kalan metin kümeleri
      (mobilde %75 ölçekli paneller/diyalog/günlük, HUD sayaçları, <small>, düğme kısayol harfleri) oyunun yazı tipini (KMCinzel)
      KORUYARAK büyür (boy tabanı). Sistemin sade yazı tipi ayrı ve isteğe bağlı: SET.okf109 "Sade yazı tipi" (varsayılan kapalı). Tamamen CSS (src/css/109_okunur.css), kare maliyeti 0.
      Ölçüm/kapı: python3 tools/okunur.py (≤9 px Cinzel metin sayısı 0 olmalı).
   2) V3-14 renk körü paletleri (SET.cb109: '' | deu | pro | tri): nadirlik değişkenleri (--r0…--r5), can/mana çubuğu,
      hasar sayısı renkleri (DNC) palete göre; nadirlik şekil önekleri (◆▲★✦❖, a11y12) her palette açık.
      Eski tek ayar (SET.cb12 / P.opt.cb) "deu" sayılır. Kontrast: python3 tools/okunur.py --kontrast --palet deu|pro|tri.
   3) Hasar sayısı "Sade" kipi (SET.dn67='sade'): 67'nin birleştirme penceresi 0,45 → 0,9 sn, ekranda en çok 6 sayı. */
const OK109={dnc:null,
 pal:{
  deu:{fire:'#e69f00',cold:'#56b4e9',light:'#f0e442',hurt:'#ff8c1a',gold:'#f0c040'},
  pro:{fire:'#ffb000',cold:'#4fa8ff',light:'#f5e050',hurt:'#ffd21a',gold:'#f0c040'},
  tri:{fire:'#ff6a4a',cold:'#20c8d8',light:'#ff9fb4',hurt:'#ff3a3a',gold:'#ffb0a0'}},
 nm:{'':['Kapalı','Off'],deu:['Döteranopi','Deuteranopia'],pro:['Protanopi','Protanopia'],tri:['Tritanopi','Tritanopia']}}

function lang109(a){return (typeof LANG12!=='undefined'&&LANG12==='en')?a[1]:a[0]}
function cbMode109(){const v=SET.cb109
if(v===''||v==='deu'||v==='pro'||v==='tri')return v
return (SET.cb12||(typeof P!=='undefined'&&P&&P.opt&&P.opt.cb))?'deu':''
}
function okApply109(){const b=document.body
if(!b)return
b.classList.toggle('ok109',SET.ok109!==false)
b.classList.toggle('okf109',SET.okf109===true)
 const m=cbMode109()
for(const k of ['deu','pro','tri'])b.classList.toggle('cb109'+k,m===k)
/* şekil önekleri her palette */
b.classList.toggle('cb12',!!m)
try{if(typeof DNC!=='undefined'){if(!OK109.dnc)OK109.dnc=Object.assign({},DNC)
Object.assign(DNC,OK109.dnc,m?OK109.pal[m]:{})
}}catch(e){}
}
if(typeof a11yApply12==='function'){const _aa=a11yApply12
a11yApply12=function(){const r=_aa.apply(this,arguments)
try{okApply109()
}catch(e){}return r
}}
if(document.body)setTimeout(okApply109,0)
else addEventListener('DOMContentLoaded',okApply109)

/* ---- sade hasar sayısı: 67'nin birleştirmesini uzatır, ekrandaki sayıyı 6'ya indirir (kare başına iş yok, yalnız vuruşta) ---- */
{const _dn=dmgNum
dmgNum=function(x,z,v,type,crit){if(SET.dn67!=='sade')return _dn.apply(this,arguments)
try{if(typeof DNM67!=='undefined'&&typeof v==='number'){const o=DNM67.get(dnKey67(x,z)+'|'+type)
if(o&&o.t<.9&&o.t>=.45)o.t=.44
}}catch(e){}
 const r=_dn.apply(this,arguments)
while(DNS.length>6){const o=DNS.shift()
try{o.el.remove()
}catch(e){}}
return r
}}

/* ---- ayar satırı (Ayarlar → Erişilebilirlik sekmesi; set15 metinle eşlediği için sekme burada sabitlenir) ---- */
{const _rp=renderPanel
renderPanel=function(){const r=_rp.apply(this,arguments)
try{if(PANEL==='set'){const w=$('#pBody .ok109row')
if(w)w.dataset.t14='erisim'
}}catch(e){}return r
}}
{const _sh=setHTML
setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw ok109row">${okRow109()}</div>`}}
function okRow109(){const en=typeof LANG12!=='undefined'&&LANG12==='en',m=cbMode109(),on=SET.ok109!==false
 const bt=(a,k,v,l,act)=>`<button type="button" class="btn sm${act?' pri':''}" data-${a}="${k}">${l}</button>`
return `<div class="row">${en?'Legible small text':'Okunaklı küçük yazı'} ${bt('ok109',on?'0':'1','',on?(en?'On':'Açık'):(en?'Off':'Kapalı'),on)}</div>
 <div class="row">${en?'Plain font for small text':'Küçük yazıda sade yazı tipi'} ${bt('okf109',SET.okf109?'0':'1','',SET.okf109?(en?'On':'Açık'):(en?'Off':'Kapalı'),!!SET.okf109)}</div>
 <div class="row">${en?'Colour-blind palette':'Renk körü paleti'} ${['','deu','pro','tri'].map(k=>bt('cb109',k||'x','',lang109(OK109.nm[k]),m===k)).join('')}</div>
 <div class="row">${en?'Simple damage numbers':'Sade hasar sayıları'} ${bt('dn109',SET.dn67==='sade'?'0':'1','',SET.dn67==='sade'?(en?'On':'Açık'):(en?'Off':'Kapalı'),SET.dn67==='sade')}</div>
 <small>${en?'Small text grows but keeps the game font; the plain font option switches it to a simple sans face. Palettes recolour rarities, bars and damage numbers.':'Küçük yazı oyunun yazı tipini koruyarak büyür; sade yazı tipi seçeneği onu düz bir yazı tipine çevirir. Paletler nadirlik, çubuk ve hasar renklerini değiştirir.'}</small>`
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ok109],[data-okf109],[data-cb109],[data-dn109]')
if(!b)return
if(b.dataset.ok109!=null)SET.ok109=b.dataset.ok109==='1'
else if(b.dataset.okf109!=null)SET.okf109=b.dataset.okf109==='1'
else if(b.dataset.cb109!=null){SET.cb109=b.dataset.cb109==='x'?'':b.dataset.cb109
SET.cb12=false
try{if(P&&P.opt)P.opt.cb=false
}catch(x){}}
else if(b.dataset.dn109!=null)SET.dn67=b.dataset.dn109==='1'?'sade':'bir'
try{saveSet()
}catch(x){}okApply109()
 const w=b.closest('.ok109row')
if(w)w.innerHTML=okRow109()
try{sfx('ui_tab')
}catch(x){}})
/* ---- N15 küçük yazı büyütme: oyunun yazı tipi korunur ----
   Etkin boy = kendi font-size × üst zincirdeki zoom (mobil paneller %75). 10 px altındaysa satır içi boy, oranı korunarak 10 px'e çıkar.
   Ölçülen öğe data-b109 ile işaretlenir, bir daha ölçülmez (yeniden çizilen DOM yeni öğedir, yeniden ölçülür).
   Çalışma: panel/diyalog çizildikten hemen sonra bir kez + HUD kökleri 0,5 sn'de bir (yalnız işaretsiz yeni öğeler; kare başı iş yok). */
const B109={min:10,acc:0,roots:['#panel','#lootlog','#pst10','#tl77','#ml17','#xhud2','#gl14','#xqt','#dlg','#tip','#xtip','#ntm10','#ntc10','#msgs','#hud .dia','#hud .cd','body > .dia','.modal','#oz121','#startO','#gate11','#labels','#ctx'],skip:'script,style,svg,canvas,textarea,input,select,h1,h2,h3,#pTitle'}
function zoom109(e){let z=1
for(let p=e;p&&p.nodeType===1;p=p.parentElement){const v=parseFloat(getComputedStyle(p).zoom)
if(v>0&&v!==1)z*=v}return z}
function bump109(root){if(!root||SET.ok109===false)return
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 let n=0
while(tw.nextNode()){const t=tw.currentNode,e=t.parentElement
if(!e||e.dataset.b109||!t.nodeValue.trim())continue
e.dataset.b109='0'
if(e.closest(B109.skip))continue
 const px=parseFloat(getComputedStyle(e).fontSize)
if(!(px>0))continue
 const eff=px*zoom109(e)
if(eff<B109.min-.05){e.style.setProperty('font-size',(px*B109.min/eff).toFixed(2)+'px','important')
e.dataset.b109='1'}
if(++n>600)break}}
function bumpAll109(){if(SET.ok109===false)return
for(const s of B109.roots)document.querySelectorAll(s).forEach(r=>{if(r.offsetParent!==null||getComputedStyle(r).position==='fixed')bump109(r)})}
function unbump109(){document.querySelectorAll('[data-b109]').forEach(e=>{if(e.dataset.b109==='1')e.style.removeProperty('font-size')
delete e.dataset.b109})}
{const _rp=renderPanel
renderPanel=function(){const r=_rp.apply(this,arguments)
queueMicrotask(()=>{try{bump109(document.getElementById('panel'))}catch(e){}})
return r}}
XTICK.push(dt=>{if((B109.acc+=dt)<.5)return
B109.acc=0
try{bumpAll109()}catch(e){}})
{const _oa=okApply109
okApply109=function(){const r=_oa.apply(this,arguments)
try{if(SET.ok109===false)unbump109()
else bumpAll109()}catch(e){}return r}}
/* sık yeniden yazılan HUD kökleri: yalnız EKLENEN düğümler ölçülür (gözlemci mikro görev; kare döngüsüne iş eklemez) */
{const OB=new MutationObserver(L=>{if(SET.ok109===false)return
for(const m of L)for(const n of m.addedNodes){if(n.nodeType===1)bump109(n)
else if(n.nodeType===3&&n.parentElement)bump109(n.parentElement)}})
 const hook=()=>{for(const id of ['xhud2','lootlog','xqt','ctx']){const e=document.getElementById(id)
if(e&&!e._ob109){e._ob109=1
OB.observe(e,{childList:true,subtree:true})
bump109(e)}}}
setInterval(hook,2000)}
