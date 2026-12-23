export function patchSearchMenu(s){
 const once=(a,b)=>{if(s.split(a).length!==2)throw Error('Unexpected compact menu search anchor');s=s.replace(a,b);};
 once(" .ashQuietMenu .hq26{margin:0;box-sizing:border-box;min-height:42px}",
 ` .ashQuietMenu .hq26{margin:0;box-sizing:border-box;min-height:44px}
 .ashQuietMenu .ashSearchRow{display:flex;align-items:stretch;gap:6px;min-width:0}
 .ashQuietMenu .ashSearchRow .hq26{min-width:0;flex:1 1 auto}
 .ashQuietMenu .ashSearchClear{flex:0 0 44px;min-height:44px;margin:0;padding:0;font-size:19px;line-height:1}`);
 const start='  let h=`<div class="ashQuietMenu"><input id="hq26"';
 const a=s.indexOf(start),b=s.indexOf("\n  else{\n   h+='<p class=\"ashMenuHeading\">'+T16('Hızlı erişim','Quick access')",a);
 if(a<0||b<a||s.split(start).length!==2)throw Error('Unexpected compact menu search body');
 const block=s.slice(a,b);
 if(!block.includes("corpus.includes(word)")||!block.includes("grid(results)"))throw Error('Unexpected results');
 s=s.slice(0,a)+String.raw`  let h=\`<div class="ashQuietMenu"><div class="ashSearchRow"><input id="hq26" class="hq26" type="text" aria-label="\${T16('Menüde ara','Search the menu')}" placeholder="\${T16('Bir şey ara: eşya, görev, ses…','Find gear, quests or sound…')}" value="\${esc(HB26.q)}" autocomplete="off">\${HB26.q?'<button class="btn ashSearchClear" type="button" data-ash-search-clear aria-label="'+T16('Aramayı temizle','Clear search')+'" title="'+T16('Aramayı temizle','Clear search')+'">×</button>':''}</div>\`;
  if(q){
   const words=q.split(/\s+/);
   const results=unique([...all,...tools]).flatMap((x,i)=>{
    const id=x[0],names=[fold(x[2]),fold(label(x)[0]),fold(en[id]?.[0]||'')];
    const corpus=fold([x[2],x[3],...label(x),...(en[id]||[]),aliases[id]||''].join(' '));
    if(!words.every(word=>corpus.includes(word)))return [];
    const score=names.includes(q)?3:names.some(n=>n.startsWith(q+' '))?2:names.some(n=>words.every(w=>n.split(/\s+/).some(part=>part.startsWith(w))))?1:0;
    const locked=(id.startsWith('s:')&&Z!==TOWN)||(typeof gateLocked27==='function'&&gateLocked27(id));
    return [{x,i,score,locked}];
   }).sort((a,b)=>Number(a.locked)-Number(b.locked)||b.score-a.score||a.i-b.i).map(y=>y.x);
   h+=results.length?grid(results):'<p role="status">'+T16('Sonuç yok. Başka bir kelime dene.','No results. Try another word.')+'</p>';
  }`.replace(/\\([`$])/g,'$1')+s.slice(b);
 const oldBind="   const i=b.querySelector('#hq26');\n   if(i)i.oninput=()=>{HB26.q=i.value;const pos=i.selectionStart;renderPanel();const j=$('#hq26');if(j){j.focus();try{j.setSelectionRange(pos,pos);}catch(e){}}};";
 once(oldBind,`   const i=b.querySelector('#hq26');
   function searchResults(){
    const menu=b.querySelector('.ashQuietMenu'),row=i?.closest('.ashSearchRow'),pref=menu?.querySelector('.ashMenuPref');
    if(!menu||!row||!pref)return false;
    const template=document.createElement('template');template.innerHTML=hub.html();
    const next=template.content.querySelector('.ashQuietMenu'),nextRow=next?.querySelector('.ashSearchRow'),nextPref=next?.querySelector('.ashMenuPref');
    if(!nextRow||!nextPref)return false;
    const currentClear=row.querySelector('[data-ash-search-clear]'),newClear=nextRow.querySelector('[data-ash-search-clear]');
    if(currentClear&&!newClear)currentClear.remove();
    else if(!currentClear&&newClear)row.append(newClear);
    // Leave the live input (focus, cursor, native keyboard/IME) and HUD disclosure intact.
    const list=document.createDocumentFragment();
    for(let node=nextRow.nextElementSibling;node&&node!==nextPref;){const after=node.nextElementSibling;list.append(node);node=after;}
    for(let node=row.nextElementSibling;node&&node!==pref;){const after=node.nextElementSibling;node.remove();node=after;}
    pref.before(list);
    // Native gate27 normally decorates cards after a full renderPanel call.
    try{if(typeof gateOn27==='function'&&gateOn27()){gateSeed27();for(const card of menu.querySelectorAll('[data-hub26]')){const id=card.dataset.hub26;if(gateLocked27(id)&&!card.dataset.g27){card.dataset.g27=1;card.classList.add('lk','g27');const small=card.querySelector('small');if(small)small.innerHTML='⚿ '+t27('Sv','Lv')+' '+gateLv27(id)+' · '+small.innerHTML;}}}}catch(_){}
    hub.bind(b);return true;
   }
   const clear=b.querySelector('[data-ash-search-clear]');
   if(clear)clear.onclick=()=>{HB26.q='';if(i)i.value='';if(!searchResults())renderPanel();if(!('ontouchstart' in window))$('#hq26')?.focus();};
   if(i)i.oninput=()=>{HB26.q=i.value;if(!searchResults()){const pos=i.selectionStart;renderPanel();const j=$('#hq26');if(j){j.focus();try{j.setSelectionRange(pos,pos);}catch(e){}}}};`);
 once("if(i)i.onkeydown=e=>{if(e.key==='Enter'){","if(i)i.onkeydown=e=>{if(!e.isComposing&&e.keyCode!==229&&e.key==='Enter'){");
 return s;
}
