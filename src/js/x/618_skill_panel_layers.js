/* 618 · Önce takılı beceriler, destekler ve açılmamış seçenekler gerektiğinde. */
queueMicrotask(()=>{
 const style=document.createElement('style');
 style.textContent=`
 #panel #pBody .sk618{min-width:0;margin:3px 0 7px}
 #panel #pBody .sk618 .skOpen618{padding:7px 0;margin:0;color:#e4cda2;font:650 14px/1.2 var(--ft76),Cinzel,serif}
 #panel #pBody details.skillPart618{border:1px solid #8364457a;background:#211a13;border-radius:5px;margin:5px 0;padding:0 9px}
 #panel #pBody details.skillPart618>summary{cursor:pointer;min-height:40px;align-content:center;color:#e3c898;font-weight:640;touch-action:manipulation}
 #panel #pBody details.skillPart618>summary:focus-visible{outline:2px solid #efd09d;outline-offset:2px}
 #panel #pBody details.skillPart618>.skg{padding:0 0 8px}
 #panel #pBody .sk618>.ld5{margin:0 0 6px}
 #panel #pBody .sk618>.ld5 .lds{min-width:0}
 @media(max-width:710px){#panel #pBody details.skillPart618>summary{min-height:44px}}
 `;document.head.append(style);
 let owner;const opened=new Set();
 const current=()=>PANEL==='skills'&&SET.detailedHUDAsh!==true&&(typeof DUZ593==='undefined'||DUZ593.on());
 function detail(place,nodes,key,title,force=false){
  if(!nodes.length)return;
  const d=document.createElement('details'),s=document.createElement('summary');d.className='skillPart618';
  d.open=force||opened.has(key);s.textContent=title;d.append(s);place.before(d);
  for(const el of nodes)d.append(el);
  s.addEventListener('click',()=>{if(d.open)opened.delete(key);else opened.add(key);});
  return d;
 }
 function enhance(){
  if(!current()){opened.clear();return;}
  const body=$('#pBody'),root=body?.querySelector(':scope>.sk5'),slots=root?.querySelector(':scope>.ld5');
  if(!root||!slots||root.classList.contains('sk618'))return;
  if(owner!==P){owner=P;opened.clear();}
  root.classList.add('sk618');
  const title=document.createElement('h3');title.className='skOpen618';title.textContent=T16('Takılı beceriler','Equipped skills');slots.before(title);
  const all=[...root.children],lead=all.slice(0,all.indexOf(title));
  const pending=all.slice(all.indexOf(slots)+1),sup=root.querySelector(':scope>.sup5'),aur=root.querySelector(':scope>.aur5');
  const keep=new Set([root.querySelector(':scope>.skg'),root.querySelector(':scope>.skd')].filter(Boolean));
  for(const k of Array.from(keep)){const p=k.previousElementSibling;if(p?.classList.contains('sub'))keep.add(p);}
  const linked=new Set();
  for(const [x,key,tr,en,force] of [[sup,'support','Destek taşları','Support gems',!!SOCK],[aur,'auras','Auralar','Auras',false]]){
   if(!x)continue;const label=x.previousElementSibling,nodes=label?.classList.contains('sub')?[label,x]:[x];
   for(const n of nodes)linked.add(n);
   detail(nodes[0],nodes,key,T16(tr,en),force);
  }
  const op=[...lead,...pending.filter(e=>!keep.has(e)&&!linked.has(e)),...[...body.children].filter(e=>e!==root)];
  const rest=Array.from(new Set(op)).filter(e=>e.isConnected&&!e.matches('.tabs15,.hscroll68,.panel537nav')&&!/^(SCRIPT|STYLE|LINK)$/.test(e.tagName));
  if(rest.length)detail(root.lastElementChild||slots,rest,'advanced',T16('Ustalık, rünler ve diğer sistemler','Mastery, runes and more'));
  const grid=root.querySelector(':scope>.skg');
  if(grid){
   const locked=[...grid.querySelectorAll(':scope>.skt[disabled]')];
   if(locked.length){
    const surface=document.createElement('div');surface.className='skg';
    for(const x of locked)surface.append(x);
    const next=grid.nextElementSibling;
    if(next)detail(next,[surface],'locked',T16('Henüz açılmayan beceriler','Not yet unlocked')+' · '+locked.length);
    else{const a=document.createElement('i');a.hidden=true;root.append(a);detail(a,[surface],'locked',T16('Henüz açılmayan beceriler','Not yet unlocked')+' · '+locked.length);a.remove();}
   }
  }
 }
 const prev=renderPanel;renderPanel=function(){const r=prev.apply(this,arguments);enhance();return r;};
});
