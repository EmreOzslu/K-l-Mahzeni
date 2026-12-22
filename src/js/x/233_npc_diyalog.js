/* 233 · Canonical illustrated NPC roster. Game/saves keep their existing internal IDs. */
const ROLES233={
 vardek:'Wall Commander Vardek',edrun:'Blind Bard Edrun',myrwen:'Wounded Scout Myrwen',kerrick:'Kerrick the Woodcutter',ysolt:'Alchemist Ysolt',dorn:'Hunter Dorn',
 garrod:'Smith Garrod',wenna:'Alchemist Wenna',morwen:'Occultist Morwen',ziska:'Gambler Ziska',halvard:'Stablemaster Halvard',brann:'Innkeeper Brann',
 ilka:'Cloth Merchant Ilka',rurik:'Spice Merchant Rurik',holt:'Gravedigger Holt',svala:'Gardener Svala',bjorvek:'Boatman Bjorvek',vesla:'Smuggler Vesla',
 signe:'Archivist Signe',mord:'Lamplighter Mord',lenna:'Washer Lenna',rillik:'Street Messenger Rillik',kell:'Veteran Kell',aric:'Wandering Bard Aric',
 sigrun:'Oracle Sigrun',thyra:'Thyra',aldrek:'Smith Aldrek',velkren:'Steward Velkren',aldis:'Watcher Aldis',ilse:'Sister Ilse'
};
const ALIAS233={barlas:'vardek',ilyas:'edrun',bjorn:'bjorvek',nedim:'velkren'};
function npcPortrait233(name){
 if(!name)return '';
 const words=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z]+/g)||[];
 for(const word of words){const key=ALIAS233[word]||word;if(Object.prototype.hasOwnProperty.call(ROLES233,key))return key;}
 return '';
}
function npcImg233(key,cls,w,h){
 const img=document.createElement('img');img.className=cls;img.src='assets/ui/npc-dialog-arc1/'+key+'.png';
 img.alt='';img.draggable=false;img.width=w;img.height=h;img.decoding='async';img.onerror=()=>img.remove();
 return img;
}
function npcEnglish233(node,key){
 if(node&&key&&typeof LANG12!=='undefined'&&LANG12==='en')node.textContent=ROLES233[key];
}
{const next=dlgNext;
 dlgNext=function(){
  const r=next.apply(this,arguments),el=$('#dlg');
  if(!el)return r;
  const town=!!(DLG.on&&Z&&Z.kind==='town'&&!el.classList.contains('thin146'));
  el.classList.toggle('npcD233',town);
  if(!DLG.on)return r;
  const title=el.querySelector(':scope > b'),key=npcPortrait233(title?.textContent);
  const old=el.querySelector(':scope > .npcP233');if(old)old.remove();
  if(key){npcEnglish233(title,key);el.prepend(npcImg233(key,'npcP233',48,60));}
  return r;
 };
}
{const draw=renderPanel;renderPanel=function(){
 const r=draw.apply(this,arguments),title=$('#pTitle');
 if(!title||!(PANEL==='npc'||PANEL==='x'&&(XK==='kahya'||XK==='tav')))return r;
 const key=npcPortrait233(title.textContent)||(PANEL==='x'&&XK==='tav'?'brann':'');
 if(key&&!title.querySelector('.npcService233')){if(XK!=='tav'||PANEL==='npc')npcEnglish233(title,key);title.prepend(npcImg233(key,'npcService233',26,32));}
 return r;
};}
{const resident=show29;show29=function(o,txt){
 const r=resident.apply(this,arguments),header=$('#halk29 header'),key=npcPortrait233(o?.n);
 if(header&&key)header.prepend(npcImg233(key,'npcLocal233',32,40));
 return r;
};}
{const ship=shipShow176;shipShow176=function(){
 const r=ship.apply(this,arguments),caption=$('#shipIntro176 .shipCaption176');
 if(caption)caption.prepend(npcImg233('thyra','npcShip233',32,40));
 return r;
};}
