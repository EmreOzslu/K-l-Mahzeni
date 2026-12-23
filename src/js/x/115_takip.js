/* ===== x115 · V3-12 · Görev takibi: sağ üstte en çok 3 satır, satıra dokun → hedefe otomatik yol =====
   #xqt (14_more günlük izleyici) genişler: 1. satır yön hedefi (99y_nav11 navGoal11 ile aynı hedef:
   kalede Geçit Taşı, zindanda görülmüş kat çıkışı/patron kapısı; görülmemişse "Keşfet" → en yakın keşfedilmemiş kenar),
   2–3. satır bitmemiş günlük görevler. Satıra dokununca 10b_click yol bulucusuyla oraya yürünür (x114 mapGo114).
   Başlık dokunuşu eski gibi katlar/açar. Mobilde de görünür (küçük, haritanın altında; hud16 çözücüsü iter).
   60 FPS: DOM yalnız metin değişince yazılır; hedef/mesafe saniyede 2 kez hesaplanır, keşif kenarı yalnız dokununca (BFS). */
const TK115={acc:0,visit:null,queue:null}
PERSIST.push('tk115')
function tkGoal115(){if(!Z)return null
try{const g=typeof navGoal11==='function'?navGoal11(Z):null
if(g&&!g.hidden&&!g.used){const gz=g.z!=null?g.z:g.y,k=Math.floor(gz)*Z.W+Math.floor(g.x)
if(Number.isFinite(g.x)&&Number.isFinite(gz)&&g.x>=0&&gz>=0&&g.x<Z.W&&gz<Z.H&&(Z.kind==='town'||!Z.seen||Z.seen[k]))return {k:'goal',x:g.x,z:gz,n:g.guide96?g.name:Z.kind==='town'?t18('Kafes','Cage'):(g.pk==='bossexit'?t18('Patron kapısı','Boss gate'):t18('Kat çıkışı','Floor exit'))}}}catch(e){}
if(Z.kind==='dungeon')return {k:'explore',n:t18('Çıkışı bul · keşfet','Find the exit · explore')}
return null
}
/* en yakın keşif kenarı: görülmüş zeminden, görülmemiş zemine komşu kare (BFS, yalnız dokununca) */
function tkFrontier115(){if(!Z||!Z.grid||!Z.seen||!P||P.dead)return null
 const W=Z.W,H=Z.H,g=Z.grid,s=Z.seen,n=W*H,st=Math.floor(P.z)*W+Math.floor(P.x)
 if(!Number.isSafeInteger(n)||n<=0||g.length<n||s.length<n)return null
 if(!Number.isFinite(P.x)||!Number.isFinite(P.z)||P.x<0||P.z<0||P.x>=W||P.z>=H||g[st]!==0)return null
 // Bounded shared scratch: retain one normal floor's queue and clear only
 // visitation. Oversized modded floors use temporary storage instead.
 const cached=n<=262144
 if(cached&&(!TK115.visit||TK115.visit.length<n)){TK115.visit=new Uint8Array(n);TK115.queue=new Int32Array(n)}
 const seen=cached?TK115.visit:new Uint8Array(n),q=cached?TK115.queue:new Int32Array(n),steps=[1,-1,W,-W]
 if(cached)seen.fill(0,0,n)
 let h=0,t=0
q[t++]=st
seen[st]=1
while(h<t){const k=q[h++],x=k%W,y=(k-x)/W
if(h>1){for(const d of steps){const n=k+d
if(n>=0&&n<W*H&&g[n]===0&&!s[n]&&Math.abs((n%W)-x)<=1)return {x:x+.5,z:y+.5}}}
for(const d of steps){const n=k+d
if(n<0||n>=W*H||seen[n]||g[n]!==0||!s[n]||Math.abs((n%W)-x)>1)continue
seen[n]=1
q[t++]=n}}
return null
}
function tkGo115(kind){if(!P||P.dead||!Z||MODE!=='play')return
 const go=(x,z)=>{if(typeof mapGo114==='function')mapGo114(x,z)
else{CLK.kind='move'
setGoal(x,z)}}
 const G=tkGoal115()
if(kind==='q'){/* günlük görev: zindanda en yakın görülen düşmana ya da hedefe, kalede Geçit Taşı'na */
if(Z.kind==='dungeon'&&Z.enemies&&Z.seen){let b=null,bd=1e9
for(const e of Z.enemies){if(e.dead||e.ally||e.hidden||e.gone||!Number.isFinite(e.x)||!Number.isFinite(e.z)||e.x<0||e.z<0||e.x>=Z.W||e.z>=Z.H)continue
 const k=Math.floor(e.z)*Z.W+Math.floor(e.x)
if(!Z.seen[k])continue
 const d=Math.hypot(e.x-P.x,e.z-P.z)
if(d<bd){bd=d
b=e}}
if(b)return go(b.x,b.z)}}
if(G&&G.k==='goal')return go(G.x,G.z)
 const f=tkFrontier115()
if(f)return go(f.x,f.z)
try{msg(t18('Bilinen keşif yolu bulunamadı','No known exploration route'))}catch(e){}
}
function tkRows115(){const G=tkGoal115()
 const max=G?2:3,L=[]
 let done=0
 if(P&&P.qd&&Array.isArray(P.qd.L))for(const q of P.qd.L){if(!q)continue;if(q.done)done++;else if(L.length<max)L.push(q)}
 const dd=G&&G.k==='goal'?Math.round(Math.hypot(G.x-P.x,G.z-P.z)/5)*5:0
 const h=(G?`<div class="tk115 g" data-tk115="g"><span>${G.k==='goal'?'➤':'◌'} ${G.n}</span><small>${G.k==='goal'?dd+' m':'…'}</small></div>`:'')
 +L.map(q=>`<div data-tk115="q"><span>${esc(q.n.replace('{x}',q.x))}</span><i style="width:${Math.round(q.p/q.x*100)}%"></i><small>${q.p}/${q.x}</small></div>`).join('')
return {h,done}}
{const _qt=qTracker
qTracker=function(){const el=$('#xqt')
 let r
if(el&&el.dataset.tk115&&P&&P.qd){X0();if(P.qd)r=undefined}/* kutu bizim: alttaki katman aynı kutuyu her çağrıda önce kendi düzeniyle, biz bir daha yazıyorduk */
else r=_qt.apply(this,arguments)
try{const e=el||$('#xqt')
if(!e||!P)return r
 const show=P.qtrack!==false,R=tkRows115(),rows=R.h,done=R.done
 const h=`<b>${t18('Takip','Tracking')} · ${t18('Günlük','Daily')} ${done}/3 ${show?'▾':'▸'}</b>`+(show?rows:'')
if(e.dataset.h!==h){e.dataset.h=h
e.innerHTML=h}
if(!e.dataset.tk115){e.dataset.tk115=1
e.onclick=ev=>{const row=ev.target.closest('[data-tk115]')
if(row){ev.stopPropagation()
tkGo115(row.dataset.tk115)
row.classList.add('hit')
setTimeout(()=>row.classList.remove('hit'),300)
try{sfx('ui_tab')}catch(x){}
return}
P.qtrack=!(P.qtrack!==false)
qTracker()}}
}catch(x){}return r
}}
/* hedef satırı: mesafe/hedef değişimi saniyede 2 kez (yalnız metin değişirse DOM yazılır) */
XTICK.push(dt=>{if((TK115.acc+=dt)<.5)return
TK115.acc=0
if(P&&P.qtrack!==false)try{qTracker()}catch(e){}})
/* ilk açılışta takip açık (eski varsayılan kapalıydı; V3-12 sağ üstte görünür takip ister) */
{let once=0
XTICK.push(()=>{if(once||!P)return
once=1
if(P.tk115==null){P.tk115=1
P.qtrack=true
try{qTracker()}catch(e){}}})}
