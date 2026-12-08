/* ===== x118 · V3-09 · Kaçış şarjları: takla düğmesinde ince dolum halkası + şarj noktaları =====
   Şarj sistemi 16_fun'da (RCH2: 2 + "dash" aynası, her biri 1,2 sn'de dolar; rollCd varken şarj harcanır).
   R2 kusursuz kaçış ve 90_flow10 girdi tamponu aynı doRoll zincirinden geçer: bu modül yalnız gösterir, kuralı değiştirmez.
   Halka: dolmakta olan şarjın ilerlemesi (stroke-dashoffset); noktalar: hazır şarj sayısı. Sıfır şarjda düğme soluk.
   60 FPS: değer %5 adımlarla nicelenir; DOM yalnız değer değişince yazılır (dolum sırasında saniyede ≤ 17 yazım, dolunca 0). */
const KC118={el:null,c:null,pips:null,k:'',C:100}
function kcBuild118(){const b=document.getElementById('sR')
if(!b||KC118.el)return !!KC118.el
const w=document.createElement('div')
w.className='kc118'
w.setAttribute('aria-hidden','true')
w.innerHTML=`<svg viewBox="0 0 44 44"><rect class="t" x="1.5" y="1.5" width="41" height="41" rx="7" pathLength="100"/><rect class="p" x="1.5" y="1.5" width="41" height="41" rx="7" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><i></i>`
b.appendChild(w)
KC118.el=w
KC118.c=w.querySelector('.p')
KC118.pips=w.querySelector('i')
return true}
XTICK.push(()=>{if(typeof RCH2==='undefined'||!P)return
if(!KC118.el&&!kcBuild118())return
const max=2+(typeof mir==='function'?(mir('dash')||0):0),n=Math.max(0,Math.min(max,RCH2))
const p=n>=max?1:Math.max(0,Math.min(1,1-(RCHT2||0)/1.2))
const q=Math.round(p*20)
const k=n+'/'+max+':'+q
if(k===KC118.k)return
const n0=KC118.k?+KC118.k.split('/')[0]:-1,m0=KC118.k?+KC118.k.split(/[/:]/)[1]:-1
KC118.k=k
KC118.c.setAttribute('stroke-dashoffset',(KC118.C*(1-q/20)).toFixed(1))
KC118.el.classList.toggle('full',n>=max)
if(n!==n0||max!==m0){KC118.pips.innerHTML='<b></b>'.repeat(n)+'<u></u>'.repeat(max-n)
KC118.el.classList.toggle('empty',n<=0)
const b=document.getElementById('sR')
if(b)b.classList.toggle('kc118e',n<=0)}})
