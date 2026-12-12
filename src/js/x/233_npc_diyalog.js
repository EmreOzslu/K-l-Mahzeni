/* 233 · Etkileşim NPC'lerinin küçük kartı. Mevcut diyalog kuyruğu ve tuşlar aynen çalışır. */
const QPOR233=['barlas','ilyas','mira','kerem','sevda','dogan'];
function npcPortrait233(name){
 if(!name)return "";
 for(const k of QPOR233){
  const n=QG10[k]?.n;
  if(n&&(name===n||(typeof EN14S!=='undefined'&&name===EN14S.n?.[n])))return k;
 }
 return '';
}
{const next=dlgNext;
 dlgNext=function(){
  const r=next.apply(this,arguments),el=$('#dlg');
  if(!el)return r;
  const town=!!(DLG.on&&Z&&Z.kind==='town'&&!el.classList.contains('thin146'));
  el.classList.toggle('npcD233',town);
  if(!town)return r;
  const key=npcPortrait233(el.querySelector(':scope > b')?.textContent);
  const old=el.querySelector(':scope > .npcP233');if(old)old.remove();
  if(key){
   const img=document.createElement('img');
   img.className='npcP233';img.src='assets/ui/npc-dialog/'+key+'.png';
   img.alt='';img.draggable=false;img.width=48;img.height=60;img.decoding='async';
   img.onerror=()=>img.remove();el.prepend(img);
  }
  return r;
 };
}
