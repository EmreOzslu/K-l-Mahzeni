/* 181 · Site dosyaları yenilenir; kayıt/ayar/hesap depolarına dokunulmaz. */
function webText181(tr,en){return typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;}
async function webRefresh181(button){
 button.disabled=true;button.textContent=webText181('Yenileniyor…','Refreshing…');
 if(MODE==='play')try{save();}catch(_){}
 try{
  const scope=await navigator.serviceWorker.getRegistration(location.href);
  const worker=scope?.active;
  if(worker){
   const channel=new MessageChannel();
   await new Promise(ok=>{
    const timeout=setTimeout(ok,1600);
    channel.port1.onmessage=()=>{clearTimeout(timeout);ok();};
    try{worker.postMessage({type:'KM_REFRESH_WEB'},[channel.port2]);}
    catch(_){clearTimeout(timeout);ok();}
   });
   channel.port1.close();
  }
  if(scope)scope.update().catch(()=>{});
 }catch(_){}
 const u=new URL(location.href);u.searchParams.set('web',Date.now().toString(36));location.replace(u.href);
}
{const _panel=renderPanel;renderPanel=function(){
 const result=_panel.apply(this,arguments);
 if(PANEL!=='set'||!('serviceWorker' in navigator)||!location.hostname.endsWith('.github.io'))return result;
 const p=$('#pBody');if(!p||p.querySelector('[data-web181]'))return result;
 const b=document.createElement('button');b.type='button';b.dataset.web181='';b.className='btn';
 b.textContent=webText181('Yayın dosyalarını yenile','Refresh game files');
 b.title=webText181('Oyun dosyalarını yeniler; kayıt ve ayarlar silinmez.','Refreshes game files without deleting saves or settings.');
 b.onclick=()=>webRefresh181(b);p.append(b);return result;
};}
