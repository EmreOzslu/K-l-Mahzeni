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
 const bind="   const i=b.querySelector('#hq26');\n   if(i)i.oninput=()=>{HB26.q=i.value;const pos=i.selectionStart;renderPanel();";
 once(bind,"   const i=b.querySelector('#hq26'),clear=b.querySelector('[data-ash-search-clear]');\n   if(clear)clear.onclick=()=>{HB26.q='';renderPanel();if(!('ontouchstart' in window))$('#hq26')?.focus();};\n   if(i)i.oninput=()=>{HB26.q=i.value;const pos=i.selectionStart;renderPanel();");
 return s;
}
