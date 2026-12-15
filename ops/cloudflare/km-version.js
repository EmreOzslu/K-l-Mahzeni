(()=> {
'use strict';
const current=document.currentScript?.dataset.release;
const valid=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
if(!valid(current))return;
const meta=new URL('version.json',document.currentScript.src);
let running=false,last=0;
function mayReload(){
 try {
  const title=document.getElementById('startO');
  const loading=document.getElementById('kmWellLoad297');
  // MODE and SV5 are global lexical bindings of the classic game script.
  // Fail closed during incomplete boot, play, character creation and queued saves.
  return MODE==='title'&&!!title&&!title.classList.contains('hide')&&
   (!loading||loading.hidden)&&!SV5.d&&!document.querySelector('dialog[open]');
 } catch {return false;}
}
async function probe(){
 if(running||document.hidden||Date.now()-last<15000||document.getElementById('km-site-release'))return;
 running=true;last=Date.now();
 try {
  const r=await fetch(meta,{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(8000)});
  if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))return;
  const {release}=await r.json();
  if(!valid(release)||release===current)return;
  const tr=!document.documentElement.lang.toLowerCase().startsWith('en');
  const bar=document.createElement('aside');
  bar.id='km-site-release';
  Object.assign(bar.style,{position:'fixed',zIndex:'2147483647',top:'max(12px,env(safe-area-inset-top))',left:'50%',transform:'translateX(-50%)',color:'#f8e8d4',background:'#24150e',border:'1px solid #784420',padding:'10px',borderRadius:'7px',display:'flex',alignItems:'center',gap:'8px',maxWidth:'92vw',font:'14px system-ui'});
  const status=document.createElement('span');status.setAttribute('role','status');
  
  const open=document.createElement('button');
  open.textContent=tr?'Yenile':'Reload';open.type='button';
  const paint=()=>{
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
  const later=document.createElement('button');later.textContent=tr?'Sonra':'Later';later.type='button';
  later.onclick=()=>{clearInterval(watch);last=Date.now()+120000;bar.remove();};
  bar.append(status,open,later);document.body.append(bar);
  paint();const watch=setInterval(paint,500);
 } catch {} finally {running=false;}
}
setInterval(probe,60000);
document.addEventListener('visibilitychange',probe);window.addEventListener('online',probe);window.addEventListener('load',probe,{once:true});
})();
