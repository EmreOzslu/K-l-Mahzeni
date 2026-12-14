(()=> {
'use strict';
const current=document.currentScript?.dataset.release;
const valid=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
if(!valid(current))return;
const meta=new URL('version.json',document.currentScript.src);
let running=false,last=0;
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
  status.textContent=tr?'Yeni sürüm hazır. Güvenli bir yerdeyken yenile.':'New version ready. Reload from a safe spot.';
  const open=document.createElement('button');
  open.textContent=tr?'Yenile':'Reload';open.type='button';
  open.onclick=()=>{if(window.confirm(tr?'Kayıt tamamlandıysa yeni sürümü aç.':'Open the new version after saving your game.'))window.location.reload();};
  const later=document.createElement('button');later.textContent=tr?'Sonra':'Later';later.type='button';
  later.onclick=()=>{last=Date.now()+120000;bar.remove();};
  bar.append(status,open,later);document.body.append(bar);
 } catch {} finally {running=false;}
}
setInterval(probe,60000);
document.addEventListener('visibilitychange',probe);window.addEventListener('online',probe);window.addEventListener('load',probe,{once:true});
})();
