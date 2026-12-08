/* ===== x119 · V3-18 · Kumanda: radyal panel menüsü + harita açıkken hareket kilidi =====
   SELECT (SHARE, düğme 8) kısa bas = eskisi gibi menü çekmecesi; 0.35 sn basılı tut = 8 dilimli panel çarkı.
   Çubuklardan biriyle dilim seç, SELECT'i bırak → panel açılır (ortada bırakırsan vazgeçilir; ○ da kapatır).
   Dilimler: Çanta · Beceri · Pasif · Harita · Kodeks · Filtre · Parti · Ayarlar.
   Çark açıkken karakter yürümez (11_pad hareket satırı INP.pad'i yazdıktan sonra XTICK'te sıfırlanır; saldırı tutmaları da bırakılır).
   Büyük harita (x114) açıkken: 31_padnav menü kipine düşer (yürüme yok), odak listesi boş döner ki ✕ yalnız "imlece git" olsun.
   Kare maliyeti: yalnız düğme 8 basılıyken ya da çark açıkken iş; çark DOM'u bir kez kurulur, seçim değişince tek sınıf değişir. */
const RM119={el:null,on:false,t0:0,sel:-1,arm:0,free:0,
 L:[['◫','Çanta','Bag',()=>togglePanel('inv')],['✦','Beceri','Skills',()=>togglePanel('skills')],['⌘','Pasif','Passive',()=>togglePanel('pas')],
  ['⌖','Harita','Map',()=>{if(typeof mapOpen114==='function'&&Z&&Z.kind!=='town'&&!Z.world)mapOpen114();else if(typeof openMap12==='function')openMap12()}],
  ['❖','Kodeks','Codex',()=>openX('codex')],['⚲','Filtre','Filter',()=>openX('filt')],['⚑','Parti','Party',()=>togglePanel('net')],['⚙','Ayarlar','Settings',()=>togglePanel('set')]]}
function rmEl119(){if(RM119.el)return RM119.el
 const d=document.createElement('div'),en=typeof LANG12!=='undefined'&&LANG12==='en',n=RM119.L.length
d.id='rm119'
d.setAttribute('role','menu')
d.innerHTML=`<div class="rm119c"><b>${en?'Panels':'Paneller'}</b><small>${en?'stick: pick · release: open':'çubuk: seç · bırak: aç'}</small></div>`+RM119.L.map((it,i)=>{const a=i/n*Math.PI*2-Math.PI/2
return `<button type="button" role="menuitem" data-rm119="${i}" style="--x:${(Math.cos(a)*100).toFixed(1)}px;--y:${(Math.sin(a)*100).toFixed(1)}px"><i>${it[0]}</i><span>${en?it[2]:it[1]}</span></button>`}).join('')+`<button type="button" class="rm119x" data-close="1" aria-label="${en?'Close':'Kapat'}">✕</button>`
d.addEventListener('click',e=>{const b=e.target.closest('[data-rm119]')
if(b){RM119.sel=+b.dataset.rm119
rmClose119(true)}else rmClose119(false)
e.stopPropagation()})
document.body.appendChild(d)
return RM119.el=d}
function rmOpen119(free){if(RM119.on||MODE!=='play'||PANEL||(P&&P.dead))return
 const e=rmEl119()
RM119.on=true
RM119.free=free?1:0
RM119.sel=-1
e.classList.add('on')
rmHl119()
try{sfx('ui_open')}catch(x){}}
function rmHl119(){const e=RM119.el
if(!e)return
e.querySelectorAll('[data-rm119]').forEach(b=>b.classList.toggle('sel',+b.dataset.rm119===RM119.sel))}
function rmClose119(go){if(!RM119.on)return
RM119.on=false
RM119.el.classList.remove('on')
try{OVC.t=0
if(PFE){PFE.classList.remove('pfoc')
PFE=null}}catch(e){}
 const i=RM119.sel
RM119.sel=-1
if(go&&i>=0&&RM119.L[i]){try{sfx('ui_tab')}catch(x){}try{RM119.L[i][3]()}catch(x){console.warn(x)}}}
/* SELECT: basınca hemen çekmece yerine bekle; kısa bırakışta çekmece, uzun tutuşta çark.
   Yalnız kumandada düğme 8 o an basılıysa ertelenir (Komuta Menüsü'ndeki "Menü çekmecesi" hemen açar). */
{const _dp=drwPadOpen32
drwPadOpen32=function(){try{const g=padGet()
if(g&&g.buttons[8]&&g.buttons[8].pressed&&!RM119.arm){RM119.arm=1
RM119.t0=performance.now()
return}}catch(e){}return _dp.apply(this,arguments)}}
function rmStick119(g){let x=g.axes[2]||0,y=g.axes[3]||0
if(Math.hypot(x,y)<.45){x=g.axes[0]||0
y=g.axes[1]||0}
 const b=i=>g.buttons[i]&&g.buttons[i].pressed
if(Math.hypot(x,y)<.45){x=(b(15)?1:0)-(b(14)?1:0)
y=(b(13)?1:0)-(b(12)?1:0)}
if(Math.hypot(x,y)<.45)return RM119.sel
 const n=RM119.L.length
return ((Math.round((Math.atan2(y,x)+Math.PI/2)/(Math.PI*2)*n)%n)+n)%n}
XTICK.push(()=>{if(!RM119.arm&&!RM119.on)return
 const g=typeof padGet==='function'?padGet():null
if(!g){RM119.arm=0
if(!RM119.free)rmClose119(false)
return}
 const held=g.buttons[8]&&g.buttons[8].pressed
if(RM119.arm&&!RM119.on){if(!held){RM119.arm=0
try{DRW10.pad=1
KUM32.i=0
drwToggle10(true)
drwHl32()}catch(e){}return}
if(performance.now()-RM119.t0>350)rmOpen119()
if(!RM119.on){if(MODE!=='play'||PANEL)RM119.arm=0
return}}
if(RM119.on){INP.pad=null
for(let i=0;i<5;i++)INP.hold[i]=false
 const s=rmStick119(g)
if(s!==RM119.sel){RM119.sel=s
rmHl119()}
if(g.buttons[1]&&g.buttons[1].pressed){RM119.sel=-1
RM119.arm=0
rmClose119(false)
return}
if(!held&&!RM119.free){RM119.arm=0
rmClose119(true)}}})
/* büyük harita açıkken odak listesi boş: ✕ ve ○ x114'ün kendi işleyicisinde (git / kapat) */
{const _fo=focusables
focusables=function(){if(typeof MAP114!=='undefined'&&MAP114.on)return []
return _fo.apply(this,arguments)}}
/* Komuta Menüsü'ne çarkın ipucu */
try{CMDS.splice(1,0,['◎','Panel çarkı','SELECT basılı',()=>{RM119.arm=0
rmOpen119(1)}])}catch(e){}
/* 31_padnav menü kipi: çark açıkken yürüme/yuvarlanma yok, ✕ odaklı dilimi açar, ○ kapatır */
try{OV_IDS.unshift('#rm119')}catch(e){}
/* START basılı: 0.45 sn'de Komuta Menüsü (31_padnav) ile 0.6 sn'de Kodeks (15_big) üst üste açılıyordu.
   Kodeks artık çarkta; START basılıyken gelen Kodeks açma isteği yok sayılır */
{const _ox=openX
openX=function(k){try{if(k==='codex'){const g=padGet()
if(g&&g.buttons[9]&&g.buttons[9].pressed)return}}catch(e){}return _ox.apply(this,arguments)}}
