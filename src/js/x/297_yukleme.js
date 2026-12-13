/* Ash Well loading: let one frame paint without deferring the floor API itself. */
{
 const orig=renderPanel,wired=new WeakSet();
 let card=null,queued=false,pref=null;
 const art='assets/intro/ship2-hold.webp';
 const well=()=>MODE==='play'&&PANEL==='npc'&&NPCK==='wp';
 function open(){
  if(!card){
   card=document.createElement('aside');card.id='kmWellLoad297';card.hidden=true;
   card.setAttribute('role','status');card.innerHTML='<b aria-hidden="true"></b><span></span>';
   document.body.append(card);
  }
  card.lastElementChild.textContent=T16('Mahzen hazırlanıyor…','Preparing the crypt…');
  card.hidden=false;
 }
 function drawThen(work,valid){
  if(queued)return;
  if(document.hidden){if(valid())return work();return;}
  queued=true;open();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   try{if(valid())work();}
   catch(e){console.warn('Well loading',e);msg(T16('Mahzene inilemedi. Kuyudan yeniden dene.','Could not enter the crypt. Try the well again.'));}
   finally{queued=false;card.hidden=true;}
  }));
 }
 function bind(b){
  const click=b.onclick;if(wired.has(b)||typeof click!=='function')return;
  wired.add(b);
  b.onclick=function(e){
   if(!well()||NET.on)return click.call(this,e);
   if(queued||K21.desc)return;
   const p=P,z=Z,same=()=>P===p&&Z===z&&MODE==='play'&&!P.dead&&!NET.on;
   const cage=!K21.go&&K21.cinOn&&SET.k21cin!==false&&Z===TOWN&&K21.cage&&Math.hypot(P.x-K21.cx,P.z-K21.cz)<=11;
   if(!cage)return drawThen(()=>click.call(this,e),()=>same()&&well()&&b.isConnected);
   const result=click.call(this,e),d=K21.desc;
   if(d&&typeof d.run==='function'){const run=d.run;d.run=()=>drawThen(run,same);}
   return result;
  };
 }
 renderPanel=function(){
  const result=orig.apply(this,arguments);
  if(well()){
   if(!pref){pref=new Image();pref.decoding='async';pref.fetchPriority='low';pref.src=art;}
   document.querySelectorAll('#pBody [data-wp]').forEach(bind);
  }
  return result;
 };
}
