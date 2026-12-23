(()=> {
'use strict';
const current=document.currentScript?.dataset.release;
const valid=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
if(!valid(current))return;
const meta=new URL('version.json',document.currentScript.src);
let running=false,last=-Infinity,timer=0,watch=0,bar=null,paint=null;
const visible=()=>!document.hidden&&navigator.onLine!==false;
function stopPoll(){clearTimeout(timer);timer=0;}
function schedule(ms=60000){stopPoll();if(visible()&&!bar&&!running)timer=setTimeout(()=>{timer=0;void probe();},ms);}
function stopWatch(){clearInterval(watch);watch=0;}
function watchBar(){stopWatch();if(!visible()||!bar)return;paint();watch=setInterval(paint,500);}
function mayReload(){
 try {
  const title=document.getElementById('startO');
  const loading=document.getElementById('kmWellLoad297');
  // Fail closed during incomplete boot, play, character creation, offline and queued saves.
  return visible()&&MODE==='title'&&!!title&&!title.classList.contains('hide')&&
   (!loading||loading.hidden)&&!SV5.d&&!document.querySelector('dialog[open]');
 } catch {return false;}
}
async function probe(){
 if(running||!visible()||bar)return;
 const now=Date.now(),remain=15000-(now-last);if(remain>0){if(!timer)schedule(remain);return;}
 stopPoll();running=true;last=now;let timeout=0;
 try {
  const controller=typeof AbortController==='function'?new AbortController():null;
  if(controller)timeout=setTimeout(()=>controller.abort(),8000);
  const r=await fetch(meta,{cache:'no-store',credentials:'same-origin',...(controller?{signal:controller.signal}:{})});
  if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))return;
  const {release}=await r.json();
  if(!valid(release)||release===current||!visible())return;
  const tr=!document.documentElement.lang.toLowerCase().startsWith('en');
  const el=document.createElement('aside');
  el.id='km-site-release';
  Object.assign(el.style,{position:'fixed',zIndex:'2147483647',top:'max(12px,env(safe-area-inset-top))',left:'50%',transform:'translateX(-50%)',color:'#f8e8d4',background:'#24150e',border:'1px solid #784420',padding:'10px',borderRadius:'7px',display:'flex',alignItems:'center',gap:'8px',maxWidth:'92vw',font:'14px system-ui'});
  const status=document.createElement('span');status.setAttribute('role','status');
  const open=document.createElement('button');
  open.textContent=tr?'Yenile':'Reload';open.type='button';
  paint=()=>{
   const ready=mayReload();
   const message=ready?(tr?'Yeni sürüm hazır.':'New version ready.'):
    (tr?'Yeni sürüm hazır. Oyuna devam edebilirsin; yenilemek için önce kaydedip ana menüye dön.':
     'New version ready. Keep playing, or save and return to the main menu to reload.');
   if(open.disabled===ready)open.disabled=!ready;
   if(status.textContent!==message)status.textContent=message;
  };
  open.onclick=()=>{
   if(!mayReload()){paint();return;}
   if(window.confirm(tr?'Kayıt tamamlandıysa yeni sürümü aç.':'Open the new version after saving your game.')&&mayReload())window.location.reload();
  };
  const later=document.createElement('button');later.type='button';
  later.textContent=tr?'Sonra':'Later';
  later.onclick=()=>{if(bar!==el)return;stopWatch();last=Date.now()+120000;el.remove();bar=null;paint=null;schedule(135000);};
  el.append(status,open,later);document.body.append(el);bar=el;watchBar();
 } catch {} finally {clearTimeout(timeout);running=false;if(!bar)schedule();}
}
function wake(){if(!visible()){stopPoll();stopWatch();if(bar)paint();return;}if(bar)watchBar();else if(!running)return probe();}
schedule();document.addEventListener('visibilitychange',wake);window.addEventListener('online',wake);window.addEventListener('offline',wake);window.addEventListener('load',probe,{once:true});
})();
