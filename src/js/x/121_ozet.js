/* ===== x121 · V3-02 · Oturum sonu özet kartı =====
   Oyuna girişte (startGame) anlık görüntü alınır. Çıkışta (ana menüye/slot ekranına dönüş → showTitle) kart açılır:
   süre, kazanılan altın, seviye, öldürme/patron, en derin kat, toplanan eşya + en iyi parça, yarın için bir hedef.
   Mobilde çoğu kişi uygulamayı kapatır: sayfa gizlenince özet yerel kayda yazılır, bir sonraki girişte (≥10 dk sonra)
   "Geçen oturumun" kartı olarak bir kez gösterilir. Kart atlanabilir (Tamam / ○ / dışına dokun), "bir daha gösterme" SET.oz121=0.
   Kare maliyeti yok: yalnız giriş, eşya alma ve çıkışta iş. */
const OZ121={s:null,it:0,cu:0,best:null,k:'km_oz121'}
function ozSnap121(){if(!P)return
 const S=P.stt||{}
OZ121.s={t:Date.now(),gold:P.gold||0,lvl:P.lvl||1,kills:S.kills||0,boss:S.bosses||0,el:S.elites||0,fl:P.maxFloor||0,q:S.quests||0,n:P.name||''}
OZ121.it=0
OZ121.cu=0
OZ121.best=null}
function ozNow121(){const s=OZ121.s
if(!s||!P)return null
 const S=P.stt||{}
return {min:Math.max(0,Math.round((Date.now()-s.t)/60000)),gold:Math.max(0,(P.gold||0)-s.gold),lvl:(P.lvl||1)-s.lvl,lv:P.lvl||1,kills:Math.max(0,(S.kills||0)-s.kills),boss:Math.max(0,(S.bosses||0)-s.boss),el:Math.max(0,(S.elites||0)-s.el),
 fl:P.maxFloor||0,dfl:Math.max(0,(P.maxFloor||0)-s.fl),q:Math.max(0,(S.quests||0)-s.q),it:OZ121.it,cu:OZ121.cu,best:OZ121.best,goal:ozGoal121(),n:P.name||s.n,t:Date.now()}}
function ozGoal121(){try{if(typeof goals14==='function'){const L=goals14()
 const g=L.find(x=>!/ok|✓|hazır|ready/.test(String(x[2])))||L[0]
if(g)return (g[0]+' '+g[1]+(g[2]?' · '+String(g[2]).replace(/<[^>]+>/g,''):'')).trim()}}catch(e){}
 const f=(P&&P.maxFloor||1)+1
return t18(`⚔ ${f}. kata in`,`⚔ Reach floor ${f}`)}
function ozWorth121(o){return o&&(o.min>=2||o.it>0)&&(o.kills>0||o.it>0||o.gold>0||o.dfl>0)}
function ozHTML121(o,old){const T=t18,r=(i,a,b)=>b?`<div class="oz121r"><b>${i}</b><span>${a}</span><em>${b}</em></div>`:''
 const fm=v=>typeof gFmt11==='function'?gFmt11(v):String(v)
 const bc=o.best?(['#c8c8c8','#7fa8ff','#ffd36a','#ff8a24','#b07aff','#ff5a4a'][o.best.r]||'#e8d6b3'):''
return `<div class="oz121c" role="dialog" aria-label="${T('Oturum özeti','Session summary')}">
 <h3>${old?T('Geçen oturumun','Your last session'):T('Oturum özeti','Session summary')}<small>${esc(o.n||'')} · ${o.min} ${T('dk','min')}</small></h3>
 ${r('¤',T('Altın','Gold'),o.gold?'+'+fm(o.gold):'')}
 ${r('▲',T('Seviye','Level'),o.lvl>0?`+${o.lvl} → ${o.lv}`:'')}
 ${r('⚔',T('Öldürme','Kills'),o.kills?o.kills+(o.el?` · ${o.el} ${T('elit','elite')}`:'')+(o.boss?` · ${o.boss} ${T('patron','boss')}`:''):'')}
 ${r('▼',T('En derin kat','Deepest floor'),o.dfl?`${o.fl} (+${o.dfl})`:'')}
 ${r('◫',T('Eşya','Items'),o.it?o.it+(o.cu?` · ${o.cu} ${T('küre','orbs')}`:''):o.cu?o.cu+' '+T('küre','orbs'):'')}
 ${o.best?`<div class="oz121b" style="--c:${bc}">★ ${esc(o.best.n)}</div>`:''}
 ${r('✓',T('Görev','Quests'),o.q||'')}
 <div class="oz121g"><small>${T('Yarın için hedef','Goal for tomorrow')}</small><b>${esc(o.goal||'')}</b></div>
 <div class="oz121a"><label><input type="checkbox" data-oz121n="1"> ${T('Bir daha gösterme','Don\'t show again')}</label><button type="button" class="btn pri" data-oz121ok="1">${T('Tamam','OK')}</button></div></div>`}
function ozShow121(o,old){if(!o||SET.oz121===0)return
 let e=document.getElementById('oz121')
if(e)e.remove()
e=document.createElement('div')
e.id='oz121'
e.innerHTML=ozHTML121(o,old)
e.addEventListener('click',ev=>{const t=ev.target
if(t===e||t.closest('[data-oz121ok]')){const n=e.querySelector('[data-oz121n]')
if(n&&n.checked){SET.oz121=0
try{saveSet()}catch(x){}}e.remove()
try{OVC.t=0}catch(x){}}})
document.body.appendChild(e)
try{OVC.t=0
sfx('ui_open')}catch(x){}}
/* giriş: anlık görüntü; yerel kayıtta geçen oturum varsa bir kez göster */
{const _sg=startGame
startGame=function(){const r=_sg.apply(this,arguments)
try{ozSnap121()
 const raw=localStorage.getItem(OZ121.k)
if(raw){localStorage.removeItem(OZ121.k)
 const o=JSON.parse(raw)
if(o&&Date.now()-o.t>6e5&&o.n===(P.name||'')&&ozWorth121(o)){let n=0
 const w=setInterval(()=>{n++
if(n>40||MODE!=='play'){clearInterval(w)
return}if(document.querySelector('.modal,#kmnew,#dly5,#s1intro,#w4intro,#boonO:not(.hide)')||PANEL)return
clearInterval(w)
ozShow121(o,true)},800)}}}catch(e){}return r}}
/* eşya ve küre sayımı */
{const _pu=pickup
pickup=function(o){const ni=P&&P.inv?P.inv.length:0,isc=o&&o.kind==='cur',ck=isc?(P.cur[o.ck]||0):0
 const r=_pu.apply(this,arguments)
try{if(o&&o.kind==='item'&&P.inv.length>ni){OZ121.it++
 const it=o.it,rr=it.rar||0
if(it.kind==='gear'&&(!OZ121.best||rr>OZ121.best.r))OZ121.best={r:rr,n:labelText(it)}}
else if(isc&&(P.cur[o.ck]||0)>ck&&o.ck!=='splinter')OZ121.cu++}catch(e){}return r}}
/* çıkış: ana menü / slot ekranı */
{const _stt=showTitle
showTitle=function(){const was=!!OZ121.s,o=was?ozNow121():null
 const r=_stt.apply(this,arguments)
if(was){OZ121.s=null
try{localStorage.removeItem(OZ121.k)}catch(e){}if(ozWorth121(o))ozShow121(o,false)}return r}}
/* sayfa gizlenince (uygulama kapanır/arka plana alınır) özeti sakla; geri gelince yeniden yazılır */
function ozStore121(){try{if(typeof MODE==='undefined'||MODE!=='play'||!OZ121.s)return
 const o=ozNow121()
if(ozWorth121(o))localStorage.setItem(OZ121.k,JSON.stringify(o))}catch(e){}}
addEventListener('pagehide',ozStore121)
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')ozStore121()
else try{localStorage.removeItem(OZ121.k)}catch(e){}})
try{OV_IDS.unshift('#oz121')}catch(e){}
