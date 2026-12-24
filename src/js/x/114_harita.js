/* ===== x114 · V3-11 · Mini harita etkileşimi: dokun → büyük harita, haritaya dokun → otomatik yürü =====
   Mini haritaya (#mm) dokun/tıkla: ortada büyük harita açılır (bölgenin keşfedilen tamamı, sığdırılmış).
   Büyük haritada bir noktaya dokun/tıkla: 10b_click'in yol bulucusu (setGoal/A*) ile karakter oraya kendiliğinden yürür,
   harita kapanır, hedefte küçük işaret kalır. Joystick/klavye girdisi yürümeyi keser (10_main mevcut davranış).
   Kapatma: ✕, haritanın dışına dokun, Esc (M dünya haritasıdır, 99zzz_ic12). Kumanda: hedef imleci sol çubuk/yön tuşları, ✕ git, ○ kapat (31_padnav ile uyumlu: düğmeler odaklanabilir).
   60 FPS: büyük harita yalnız açıkken ve saniyede 4 kez çizilir; kapalıyken hiç iş yok. */
const MAP114={el:null,cv:null,cx:null,on:false,acc:0,s:1,ox:0,oy:0,cur:null,pad:null,zone:null,owner:null,padId:null,padIndex:null,pb0:true,pb1:true}
function mapBuild114(){if(MAP114.el)return
 const w=document.createElement('div')
w.id='map114'
w.innerHTML=`<div class="m114"><div class="m114h"><b>${t18('Harita','Map')}</b><small>${t18('Gitmek istediğin yere dokun','Tap where you want to go')}</small><button type="button" class="btn sm" data-m114="x" aria-label="${t18('Kapat','Close')}">✕</button></div><div class="m114t"></div><canvas></canvas><div class="m114f"><button type="button" class="btn sm" data-m114="go">${t18('Seçili yere git','Go to marker')}</button><button type="button" class="btn sm" data-m114="stop">${t18('Yürümeyi durdur','Stop walking')}</button></div></div>`
document.body.appendChild(w)
MAP114.el=w
MAP114.cv=w.querySelector('canvas')
MAP114.cx=MAP114.cv.getContext('2d')
w.addEventListener('pointerdown',e=>{if(e.target===w){mapClose114()
e.preventDefault()}})
MAP114.cv.addEventListener('pointerdown',e=>{if(e.isPrimary===false||e.button!==0)return
e.preventDefault()
e.stopPropagation()
 const r=MAP114.cv.getBoundingClientRect()
 if(!MAP114.on||MAP114.owner!==P||MAP114.zone!==Z||!(r.width>0&&r.height>0&&MAP114.s>0))return
 const wx=((e.clientX-r.left)*MAP114.cv.width/r.width-MAP114.ox)/MAP114.s,wz=((e.clientY-r.top)*MAP114.cv.height/r.height-MAP114.oy)/MAP114.s
mapGo114(wx,wz)})
w.addEventListener('click',e=>{const tk=e.target.closest('[data-tk115]')
if(tk&&typeof tkGo115==='function'){mapClose114()
tkGo115(tk.dataset.tk115)
return}
 const b=e.target.closest('[data-m114]')
if(!b)return
 const k=b.dataset.m114
if(k==='x')mapClose114()
else if(k==='stop'){try{CLK.kind=null}catch(x){}mapClose114()}
else if(k==='go'&&MAP114.cur)mapGo114(MAP114.cur.x,MAP114.cur.z)})
}
function mapOpen114(){if(MODE!=='play'||!Z||!Z.grid||!P||P.dead)return
if(MAP114.on&&(MAP114.owner!==P||MAP114.zone!==Z))mapClose114()
if(MAP114.owner!==P||MAP114.zone!==Z)MAP114.dest=null
MAP114.owner=P;MAP114.zone=Z
mapBuild114()
MAP114.on=true
MAP114.cur={x:P.x,z:P.z}
MAP114.el.classList.add('on')
MAP114.el.classList.toggle('pad',!!MAP114.pad)
document.body.classList.add('map114')
try{const t=MAP114.el.querySelector('.m114t')
t.innerHTML=typeof tkRows115==='function'?tkRows115().h:''}catch(e){}
mapSize114()
mapDraw114()
try{sfx('ui_open')}catch(e){}
}
function mapSize114(){
 const cv=MAP114.cv
 const width=cv.getBoundingClientRect().width
 if(!(width>0&&Number.isFinite(width)))return false
 const px=Math.max(1,Math.round(width*Math.min(2,devicePixelRatio||1)))
 if(cv.width===px&&cv.height===px)return false
 cv.width=cv.height=px
 return true
}
addEventListener('resize',()=>{if(MAP114.on&&mapSize114())mapDraw114()})
function mapClose114(){if(!MAP114.on)return
MAP114.on=false
MAP114.padId=null;MAP114.padIndex=null;MAP114.pb0=MAP114.pb1=true
MAP114.el.classList.remove('on')
document.body.classList.remove('map114')
try{sfx('ui_close')}catch(e){}
}
function mapGo114(x,z){if(MODE!=='play'||!P||P.dead||!Z||!Z.grid||!Z.seen||!Number.isFinite(x)||!Number.isFinite(z))return
if(MAP114.on&&(MAP114.owner!==P||MAP114.zone!==Z)){mapClose114();return}
x=Math.max(.5,Math.min(Z.W-.5,x))
z=Math.max(.5,Math.min(Z.H-.5,z))
/* görülmemiş ya da duvar: en yakın görülmüş zemin karesine çek */
 const ok=(tx,tz)=>{const k=tz*Z.W+tx
return tx>=0&&tz>=0&&tx<Z.W&&tz<Z.H&&Z.grid[k]===0&&Z.seen[k]}
 let gx=Math.floor(x),gz=Math.floor(z)
if(!ok(gx,gz)){let bx=0,bz=0,bd=Infinity
// A failed smaller radius proves the interior has no candidate. The outer
// perimeter preserves original dz/dx tie order without re-reading cells.
for(let r=1;r<=6&&bd===Infinity;r++)for(let dz=-r;dz<=r;dz++){
 const step=Math.abs(dz)===r?1:r*2
 for(let dx=-r;dx<=r;dx+=step){if(!ok(gx+dx,gz+dz))continue
  const d=dx*dx+dz*dz
  if(d<bd){bd=d;bx=gx+dx;bz=gz+dz}
 }
}
if(bd===Infinity){try{msg(t18('Oraya yol bilinmiyor','No known way there'))}catch(e){}return}
gx=bx
gz=bz}
 const tx=gx+.5,tz=gz+.5
// Avoid replacing an active itinerary (or walking straight into a wall) when
 // the native pathfinder cannot reach a surveyed cell. Leave the map open.
 let path=null
 try{path=astar(P.x,P.z,tx,tz)}catch(e){}
 // The optional surveyed atlas has already proved its own path. Preserve its
 // confirmed itinerary even when the native search cap is exhausted.
 if(!path&&typeof CART854!=='undefined'&&CART854.on&&CART854.zone===Z&&CART854.path?.end?.x===tx&&CART854.path?.end?.z===tz)path=CART854.path.points
 if(!path){try{msg(t18('Oraya yol bilinmiyor','No known way there'))}catch(e){}return}
 CLK.kind='move';CLK.goal={x:tx,z:tz};CLK.path=path;CLK.pi=0;CLK.repath=.28
 try{ringFx(tx,tz,0x7fe0ff,.12,.7,.6)}catch(e){}
 MAP114.owner=P;MAP114.zone=Z;MAP114.dest={x:tx,z:tz}
 mapClose114()
}
function mapDraw114(){const c=MAP114.cx,cv=MAP114.cv
if(!c||!Z||!Z.grid||!Z.seen||!P||P.dead||MAP114.owner!==P||MAP114.zone!==Z)return
 const W=Z.W,H=Z.H,cw=cv.width
 if(!(W>0&&H>0&&cw>0))return
 const s=Math.min(cw/W,cw/H)*.96
MAP114.s=s
MAP114.ox=(cw-W*s)/2
MAP114.oy=(cw-H*s)/2
 const ox=MAP114.ox,oy=MAP114.oy
c.fillStyle='#070504'
c.fillRect(0,0,cw,cw)
c.fillStyle='rgba(150,132,108,.7)'
for(let y=0;y<H;y++){let run=-1
for(let x=0;x<=W;x++){const k=y*W+x,f=x<W&&Z.seen[k]&&Z.grid[k]===0
if(f&&run<0)run=x
else if(!f&&run>=0){c.fillRect(ox+run*s,oy+y*s,(x-run)*s+.6,s+.6)
run=-1}}}
for(const it of Z.inter){if(it.used||it.hidden||!Number.isFinite(it.x)||!Number.isFinite(it.z)||it.x<0||it.z<0||it.x>=W||it.z>=H)continue
 const k=Math.floor(it.z)*W+Math.floor(it.x)
if(!Z.seen[k])continue
c.fillStyle=it.kind==='portal'||it.kind==='bossexit'?'#3fe0cc':it.kind==='shrine'?'#ffe080':it.kind==='wp'?'#7fe0ff':'#f1c15a'
 const X=ox+it.x*s,Y=oy+it.z*s,r=Math.max(3,s*.7)
c.beginPath()
c.moveTo(X,Y-r)
c.lineTo(X+r,Y)
c.lineTo(X,Y+r)
c.lineTo(X-r,Y)
c.fill()}
try{const g=typeof navGoal11==='function'?navGoal11(Z):null
if(g&&!g.hidden){const r=Math.max(6,s*1.6)*(1+.25*Math.sin(performance.now()/180))
c.strokeStyle='#7fe0ff'
c.lineWidth=2
c.beginPath()
c.arc(ox+g.x*s,oy+(g.z!=null?g.z:g.y)*s,r,0,6.283)
c.stroke()}}catch(e){}
if(MAP114.dest&&MAP114.owner===P&&MAP114.zone===Z&&CLK&&CLK.kind==='move'&&CLK.goal&&CLK.goal.x===MAP114.dest.x&&CLK.goal.z===MAP114.dest.z){c.fillStyle='#7fe0ff'
c.fillRect(ox+MAP114.dest.x*s-3,oy+MAP114.dest.z*s-3,6,6)}
if(MAP114.cur&&MAP114.pad){c.strokeStyle='#ffe0a8'
c.lineWidth=2
 const X=ox+MAP114.cur.x*s,Y=oy+MAP114.cur.z*s
c.beginPath()
c.moveTo(X-9,Y)
c.lineTo(X+9,Y)
c.moveTo(X,Y-9)
c.lineTo(X,Y+9)
c.stroke()}
 const X=ox+P.x*s,Y=oy+P.z*s,r=Math.max(5,s*1.2)
c.save()
c.translate(X,Y)
c.rotate(-P.face+Math.PI)
c.fillStyle='#fff4d8'
c.strokeStyle='#000'
c.beginPath()
c.moveTo(0,-r)
c.lineTo(r*.7,r*.8)
c.lineTo(0,r*.4)
c.lineTo(-r*.7,r*.8)
c.closePath()
c.fill()
c.stroke()
c.restore()
}
XTICK.push(dt=>{if(!MAP114.on)return
if(MODE!=='play'||!P||P.dead||PANEL||MAP114.owner!==P||MAP114.zone!==Z){mapClose114()
return}
/* kumanda: sol çubuk/yön tuşları hedef imlecini gezdirir */
let gp
try{const pads=navigator.getGamepads&&navigator.getGamepads();if(pads)for(let i=0;i<pads.length;i++){const g=pads[i];if(g&&g.connected){gp=g;break}}
if(gp){const ax=Math.abs(gp.axes[0])>.2?gp.axes[0]:0,az=Math.abs(gp.axes[1])>.2?gp.axes[1]:0
 const bx=(gp.buttons[15]&&gp.buttons[15].pressed?1:0)-(gp.buttons[14]&&gp.buttons[14].pressed?1:0),bz=(gp.buttons[13]&&gp.buttons[13].pressed?1:0)-(gp.buttons[12]&&gp.buttons[12].pressed?1:0)
 const vx=ax+bx,vz=az+bz
if(vx||vz){if(!MAP114.pad)MAP114.el.classList.add('pad')
MAP114.pad=1
 const sp=Math.max(Z.W,Z.H)*.45*dt
MAP114.cur.x=Math.max(0,Math.min(Z.W,MAP114.cur.x+vx*sp))
MAP114.cur.z=Math.max(0,Math.min(Z.H,MAP114.cur.z+vz*sp))
MAP114.acc=1}}}catch(e){}
if((MAP114.acc+=dt)>=.25){MAP114.acc=0;mapDraw114()}
 // Use the same snapshot for axes and edges. A newly attached/changed pad's
 // held button is not a new click; wait for its release before accepting it.
 if(!gp){MAP114.padId=null;MAP114.padIndex=null;MAP114.pb0=MAP114.pb1=true;return}
 try{
  const a=!!(gp.buttons[0]&&gp.buttons[0].pressed),b=!!(gp.buttons[1]&&gp.buttons[1].pressed),id=gp.id
  if(MAP114.padId===id&&MAP114.padIndex===gp.index){
   if(a&&!MAP114.pb0&&MAP114.pad&&MAP114.cur)mapGo114(MAP114.cur.x,MAP114.cur.z)
   if(b&&!MAP114.pb1)mapClose114()
  }
  if(MAP114.on){MAP114.padId=id;MAP114.padIndex=gp.index;MAP114.pb0=a;MAP114.pb1=b}
 }catch(e){}
})
/* mini haritaya dokun/tıkla → aç (mini harita kabındaki başka düğmeler etkilenmez) */
document.addEventListener('pointerup',e=>{const t=e.target
if(e.isPrimary===false||e.button!==0||!t||!t.closest||MAP114.on)return
if(!t.closest('#mmc')||t.closest('button'))return
if(typeof PANEL!=='undefined'&&PANEL)return
e.preventDefault()
mapOpen114()},true)
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test((e.target&&e.target.tagName)||''))return
if(MAP114.on&&e.code==='Escape'){mapClose114()
e.preventDefault()
e.stopImmediatePropagation()}},true)
