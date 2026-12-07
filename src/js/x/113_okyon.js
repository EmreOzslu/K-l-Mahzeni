/* ===== x113 · V3-10 · Ekran kenarı yön okları: patron, elit, görev hedefi =====
   Ekran dışındaki hedefi, ekranın İÇ çerçevesinde (HUD şeritlerinin içinde kalan oyun alanı) bir okla gösterir:
   ☠ patron (60 m) · ◆ en yakın nadir/elit (35 m) · ➤ kat çıkışı/patron kapısı (navGoal11; yalnız zindanda).
   60 FPS: 3 düğümlük sabit havuz; konum hesabı ve DOM yazımı saniyede ~12 kez, yalnız transform/display (düzen okuması yok).
   Panel/pencere açıkken, ölüyken ve kalede gizli. Ayar: Ayarlar → Görsel → "Kenar okları" (SET.eo113). */
const EO113={el:null,a:[],acc:0,v:new THREE.Vector3(),
 K:[['boss','☠',60],['elite','◆',35],['goal','➤',400]]}
function eoBuild113(){if(EO113.el||!document.body)return
 const w=document.createElement('div')
w.id='eo113'
w.setAttribute('aria-hidden','true')
for(const[k,ic]of EO113.K){const d=document.createElement('div')
d.className='eo113 '+k
d.innerHTML=`<i></i><b>${ic}</b>`
d.style.display='none'
w.appendChild(d)
EO113.a.push({d,i:d.firstChild,on:0,tx:'',rt:''})}
document.body.appendChild(w)
EO113.el=w
}
function eoHide113(){for(const o of EO113.a)if(o.on){o.on=0
o.d.style.display='none'}}
function eoTargets113(){const out=[null,null,null]
if(!Z||Z.kind!=='dungeon'||!Z.enemies)return out
 let bd=1e9,ed=1e9
for(const e of Z.enemies){if(e.dead||e.hidden)continue
 const d=Math.hypot(e.x-P.x,e.z-P.z)
if(e.boss){if(d<60&&d<bd){bd=d
out[0]=e}}
else if((e.rar||0)>=2&&d<35&&d<ed){ed=d
out[1]=e}}
try{const g=typeof navGoal11==='function'?navGoal11(Z):null
if(g&&!out[0]){const gx=g.x,gz=g.z!=null?g.z:g.y
if(gx!=null&&gz!=null)out[2]={x:gx,z:gz}}}catch(e){}
return out
}
XTICK.push(dt=>{if((EO113.acc+=dt)<.083)return
EO113.acc=0
if(SET.eo113===false||typeof camera==='undefined'||!P||P.dead||PANEL||document.querySelector('.modal')){if(EO113.el)eoHide113()
return}
if(!Z||Z.kind!=='dungeon'){if(EO113.el)eoHide113()
return}
eoBuild113()
 const W=innerWidth,H=innerHeight,cx=W/2,cy=H/2
/* iç çerçeve: üst çubuklar/harita ve alt tuş şeridinin içinde */
 const hx=W*(W<H?.40:.42),hyT=H*(W<H?.30:.30),hyB=H*(W<H?.20:.24),m=6
 const T=eoTargets113()
for(let i=0;i<3;i++){const o=EO113.a[i],t=T[i]
if(!t){if(o.on){o.on=0
o.d.style.display='none'}continue}
 const v=EO113.v.set(t.x,1,t.z).project(camera)
 const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H
 const behind=v.z>1
if(!behind&&sx>24&&sx<W-24&&sy>24&&sy<H-24){if(o.on){o.on=0
o.d.style.display='none'}continue}
 let dx=sx-cx,dy=sy-cy
if(behind){dx=-dx
dy=-dy}
 const hy=dy<0?hyT:hyB
 const k=Math.min((hx-m)/Math.max(1,Math.abs(dx)),(hy-m)/Math.max(1,Math.abs(dy)))
 const px=Math.round(cx+dx*k),py=Math.round(cy+dy*k)
 const tx=`translate(${px}px,${py}px)`,rt=`rotate(${Math.round(Math.atan2(dy,dx)*57.3/5)*5}deg)`
if(!o.on){o.on=1
o.d.style.display='block'}
if(tx!==o.tx){o.tx=tx
o.d.style.transform=tx}
if(rt!==o.rt){o.rt=rt
o.i.style.transform=rt}}
})
/* ayar satırı */
{const _sh=setHTML
setHTML=function(){const on=SET.eo113!==false,en=typeof LANG12!=='undefined'&&LANG12==='en'
return _sh.apply(this,arguments)+`<div class="clw eo113w"><div class="row">${en?'Edge arrows (boss, elite, exit)':'Kenar okları (patron, elit, çıkış)'} <button type="button" class="btn sm${on?' pri':''}" data-eo113="1">${on?(en?'On':'Açık'):(en?'Off':'Kapalı')}</button></div></div>`}}
{const _rp=renderPanel
renderPanel=function(){const r=_rp.apply(this,arguments)
try{if(PANEL==='set'){const w=$('#pBody .eo113w')
if(w)w.dataset.t14='gorsel'}}catch(e){}return r}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-eo113]')
if(!b)return
SET.eo113=SET.eo113===false
try{saveSet()}catch(x){}
 const on=SET.eo113!==false,en=typeof LANG12!=='undefined'&&LANG12==='en'
b.classList.toggle('pri',on)
b.textContent=on?(en?'On':'Açık'):(en?'Off':'Kapalı')
if(!on)eoHide113()})
