/* Show actual party connectivity, not global presence. */
{
 const base=bindNet;
 bindNet=function(){
  const out=base.apply(this,arguments),body=$('#pBody');
  if(!body||PANEL!=='net')return out;
  const ln=(a,b)=>T16(a,b);
  const count=NET.peers.filter(p=>p.open&&(!p.ch||p.ch.readyState==='open')).length;
  const cue=document.createElement('p');cue.className='sub ashPartyCue';cue.setAttribute('role','status');
  cue.textContent=!NET.on?ln('Partide değilsin. Çevrimiçi olmak ortak mahzen açmaz.','You are not in a party. Being online does not share your dungeon.'):
   NETUI.busy?ln('Parti bağlantısı kuruluyor…','Connecting to party…'):
   count?ln('Parti bağlı · '+(count+1)+' oyuncu','Party connected · '+(count+1)+' players'):
   NET.host?ln('Oda açık · Bağlı takım arkadaşı yok','Room open · No teammate connected'):
   ln('Parti bağlantısı henüz doğrulanmadı','Party connection not verified yet');
  if(!body.querySelector('.ashPartyCue'))body.prepend(cue);
  const input=body.querySelector('#nCode'),join=body.querySelector('[data-net=rjoin]');
  if(input&&join){
   input.setAttribute('aria-label',ln('5 karakterli parti kodu','Five-character party code'));
   const update=()=>{const next=input.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);if(input.value!==next)input.value=next;join.disabled=NETUI.busy||next.length!==5;};
   input.addEventListener('input',update);update();
  }
  const share=body.querySelector('[data-net=rshare]');
  if(share&&typeof navigator.share!=='function')share.hidden=true;
  return out;
 };
}
