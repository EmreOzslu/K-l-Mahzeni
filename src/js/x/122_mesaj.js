/* ===== x122 · V3-13 · Hızlı mesaj çarkı: Buraya · Yardım · İksirim yok · Patron =====
   Toplanma işaretinin (99h_ntf10) yanına: kısa bas = eskisi gibi işaret; basılı tut = 4'lü çark, yön seç, bırak = gönder.
   Klavye: V basılı tut (fare yönü) · Kumanda: D-pad ◀ basılı tut (çubuk/yön tuşu) · Mobil: ⬥ düğmesine basılı tut (parmağı kaydır).
   Mesaj ağda dizin olarak gider (alıcı kendi dilinde görür); "Buraya" bir de yer işareti bırakır. Gönderim 4 sn'de bir.
   Çevrimiçi değilken de kendi ekranında görünür (deneme için). Kare maliyeti: yalnız çark açıkken; DOM bir kez kurulur. */
const QM122={el:null,on:false,sel:-1,cd:0,src:'',t0:0,ox:0,oy:0,k:0,pd:0,
 L:[['📍','Buraya','Here'],['✚','Yardım!','Help!'],['⚗','İksirim yok','Out of potions'],['☠','Patron!','Boss!']],
 col:['#7fe0ff','#7fe07f','#ff8a8a','#ffb24a']}
function qmTxt122(i){const m=QM122.L[i]
return m?(typeof LANG12!=='undefined'&&LANG12==='en'?m[2]:m[1]):''}
function qmEl122(){if(QM122.el)return QM122.el
 const d=document.createElement('div')
d.id='qm122'
d.setAttribute('role','menu')
d.innerHTML=QM122.L.map((m,i)=>{const a=i/4*Math.PI*2-Math.PI/2
return `<button type="button" role="menuitem" data-qm122="${i}" style="--x:${(Math.cos(a)*74).toFixed(1)}px;--y:${(Math.sin(a)*74).toFixed(1)}px;--c:${QM122.col[i]}"><i>${m[0]}</i><span>${qmTxt122(i)}</span></button>`}).join('')+`<button type="button" class="qm122x" data-close="1" aria-label="${t18('Kapat','Close')}">✕</button>`
d.addEventListener('click',e=>{const b=e.target.closest('[data-qm122]')
if(b){QM122.sel=+b.dataset.qm122
qmClose122(true)}else qmClose122(false)
e.stopPropagation()})
document.body.appendChild(d)
return QM122.el=d}
function qmOpen122(src){if(QM122.on||MODE!=='play'||PANEL||(P&&P.dead))return false
 const e=qmEl122()
e.querySelectorAll('[data-qm122] span').forEach((s,i)=>s.textContent=qmTxt122(i))
QM122.on=true
QM122.sel=-1
QM122.src=src||''
e.classList.add('on')
qmHl122()
try{OVC.t=0
sfx('ui_open')}catch(x){}return true}
function qmHl122(){if(QM122.el)QM122.el.querySelectorAll('[data-qm122]').forEach(b=>b.classList.toggle('sel',+b.dataset.qm122===QM122.sel))}
function qmClose122(go){if(!QM122.on)return
QM122.on=false
QM122.el.classList.remove('on')
 const i=QM122.sel
QM122.sel=-1
QM122.src=''
try{OVC.t=0
if(PFE){PFE.classList.remove('pfoc')
PFE=null}}catch(e){}if(go&&i>=0)qmSend122(i)}
function qmDir122(x,y,dead){if(Math.hypot(x,y)<dead)return QM122.sel
return ((Math.round((Math.atan2(y,x)+Math.PI/2)/(Math.PI*2)*4)%4)+4)%4}
/* gönder / göster */
function qmSend122(i){const now=performance.now()
if(now<QM122.cd){msg(t18('Mesaj için biraz bekle','Wait a moment before the next message'))
return}
QM122.cd=now+4000
 let x=P.x,z=P.z
if(i===0){if(INP&&INP.mAim&&INP.mw){x=INP.mw.x
z=INP.mw.z}else{x=P.x+Math.sin(P.face||0)*4
z=P.z+Math.cos(P.face||0)*4}}
 const m={k:'qm122',q:i,x:Math.round(x*10)/10,z:Math.round(z*10)/10,i:(typeof NET!=='undefined'&&NET.pid)||0,n:P.name,zk:zoneKey()}
qmShow122(m,true)
if(typeof NET!=='undefined'&&NET.on)try{bcast(m)}catch(e){}}
function qmShow122(m,mine){const i=m.q|0
if(!QM122.L[i])return
 const who=mine?t18('Sen','You'):(m.n||t18('Arkadaşın','Your friend'))
try{ntfMid10(`${QM122.L[i][0]} <b>${esc(who)}</b>: ${esc(qmTxt122(i))}`,QM122.col[i])}catch(e){msg(qmTxt122(i))}
try{if(AU.ctx&&SET.sound)tone([880,660,520,440][i],.1,'sine',.06)}catch(e){}
if(Z&&m.zk===zoneKey()){try{if(i===0){ringFx(m.x,m.z,0x7fe0ff,.3,1.6,1.2,.08,.9)
NTF10.pings.push({x:m.x,z:m.z,t:6,n:m.n})
if(NTF10.pings.length>4)NTF10.pings.shift()}}catch(e){}}}
{const _nr=netRecv
netRecv=function(p,m){if(m&&m.k==='qm122'){qmShow122(m,false)
if(NET.host)try{bcast(m,false,p)}catch(e){}return true}return _nr.apply(this,arguments)}}
/* klavye: V kısa = işaret (eski), V basılı 0.3 sn = çark; fare yönü seçer, bırakınca gönderir */
addEventListener('keydown',e=>{if(e.code!=='KeyV'||MODE!=='play'||PANEL||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))return
e.stopImmediatePropagation()
if(e.repeat||QM122.k)return
QM122.k=1
QM122.t0=performance.now()
QM122.ox=INP&&INP.mx!=null?INP.mx:innerWidth/2
QM122.oy=INP&&INP.my!=null?INP.my:innerHeight/2
setTimeout(()=>{if(QM122.k===1&&qmOpen122('key'))QM122.k=2},300)},true)
addEventListener('keyup',e=>{if(e.code!=='KeyV'||!QM122.k)return
 const st=QM122.k
QM122.k=0
if(st===2)qmClose122(true)
else if(MODE==='play'&&!PANEL)try{rallyPing10()}catch(x){}},true)
addEventListener('mousemove',e=>{if(!QM122.on||QM122.src!=='key')return
 const s=qmDir122(e.clientX-innerWidth/2,e.clientY-innerHeight/2,30)
if(s!==QM122.sel){QM122.sel=s
qmHl122()}},{passive:true})
/* mobil: ⬥ düğmesi kısa = işaret, basılı 0.35 sn = çark; parmağın yönü seçer */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#rpb10')
if(!b)return
e.preventDefault()
e.stopPropagation()
QM122.pd=1
QM122.ox=e.clientX
QM122.oy=e.clientY
setTimeout(()=>{if(QM122.pd===1&&qmOpen122('touch'))QM122.pd=2},350)},true)
document.addEventListener('pointermove',e=>{if(QM122.pd!==2||!QM122.on)return
 const s=qmDir122(e.clientX-QM122.ox,e.clientY-QM122.oy,24)
if(s!==QM122.sel){QM122.sel=s
qmHl122()}},true)
document.addEventListener('pointerup',e=>{if(!QM122.pd)return
 const st=QM122.pd
QM122.pd=0
if(st===2){e.preventDefault()
qmClose122(true)}else if(e.target.closest&&e.target.closest('#rpb10'))try{rallyPing10()}catch(x){}},true)
/* kumanda: D-pad ◀ basılı 0.45 sn = çark (kısa bırakış eskisi gibi işaret, 11_pad rel14); çubuk/yön seçer, bırakınca gönderir */
{let h=0
XTICK.push(()=>{const g=typeof padGet==='function'?padGet():null
if(!g){h=0
return}
 const held=g.buttons[14]&&g.buttons[14].pressed,now=performance.now()
if(held&&!QM122.on){if(!h)h=now
 const t=(now-h)/1000
if(t>.45&&t<2.5&&!QM122.src&&MODE==='play'&&!PANEL&&!(typeof VC!=='undefined'&&VC.on))qmOpen122('pad')
return}
if(!held)h=0
if(!QM122.on||QM122.src!=='pad')return
 let x=g.axes[2]||0,y=g.axes[3]||0
if(Math.hypot(x,y)<.45){x=g.axes[0]||0
y=g.axes[1]||0}
 const b=i=>g.buttons[i]&&g.buttons[i].pressed
if(Math.hypot(x,y)<.45){x=(b(15)?1:0)
y=(b(13)?1:0)-(b(12)?1:0)}
 const s=qmDir122(x,y,.45)
if(s!==QM122.sel){QM122.sel=s
qmHl122()}
if(!held)qmClose122(true)})}
/* çark açıkken kumanda 31_padnav menü kipinde: yürüme/yuvarlanma yok, ○ kapatır */
try{OV_IDS.unshift('#qm122')}catch(e){}
/* çark açıkken D-pad ◀ bırakışı ayrıca işaret atmasın */
{const _sr=saRing
saRing=function(){if(QM122.on||performance.now()<QM122.cd-3500)return
return _sr.apply(this,arguments)}}
try{CMDS.splice(2,0,['💬','Hızlı mesaj','◀ basılı',()=>qmOpen122('cmd')])}catch(e){}
