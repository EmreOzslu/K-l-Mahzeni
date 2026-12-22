/* 211 · Başlangıç: tek can yalnız bilinçli seçimdir. Olay bazlı, kayıt biçimini değiştirmez. */
{
 const hint=$('#startO .fr5hint'),name=$('#cName'),err=$('#cErr'),colors=$('#cCloak');
 const labels=[
  ['Sınıf rengi','Class colour'],['Kömür','Charcoal'],['Eskitilmiş pirinç','Antique brass'],
  ['Petrol mavisi','Deep teal'],['Mürdüm','Plum'],['Bordo','Burgundy'],['Orman yeşili','Forest green'],
  ['Zümrüt','Emerald'],['Koyu kehribar','Dark amber'],['Çivit','Indigo'],['Gümüş','Silver']
 ];
 function hint211(){
  if(!hint)return;
  const kb=SET.kb12||{},key=k=>{const c=kb[k]||k;return c==='Space'?T16('Boşluk','Space'):kn12(c);};
  hint.style.color='#d2c3a9';hint.style.fontFamily='Inter, system-ui, sans-serif';
  if(matchMedia('(pointer:coarse)').matches){
   hint.textContent=T16('Solda hareket · sağda beceriler','Move on the left · skills on the right');return;
  }
  const move=['KeyW','KeyA','KeyS','KeyD'].map(key).join('');
  hint.textContent=move+' '+T16('hareket','move')+' · '+key('Space')+' '+T16('saldırı','attack')+' · '+key('KeyF')+' '+T16('etkileşim','interact');
 }
 function swatch211(){
  if(!colors)return;
  colors.setAttribute('role','group');colors.setAttribute('aria-label',T16('Pelerin rengi','Cloak colour'));
  for(const b of colors.querySelectorAll('[data-ck]')){
   const l=labels[+b.dataset.ck];if(!l)continue;
   b.title=T16(...l);b.setAttribute('aria-label',T16('Pelerin: ','Cloak: ')+b.title);
  }
 }
 const title=showTitle;
 showTitle=function(){const out=title.apply(this,arguments);hint211();return out;};
 const create=showCreate;
 showCreate=function(){
  const fresh=MODE!=='create';
  if(fresh){
   const hc=$('#cHC');if(hc)hc.checked=false;
   name?.classList.remove('bad');if(err)err.textContent='';
  }
  const out=create.apply(this,arguments);
  if(fresh){
   const pane=$('#classReview178');if(pane)pane.scrollTop=0;
   if(!matchMedia('(pointer:coarse)').matches)$('#clsCards .on')?.focus({preventScroll:true});
  }
  return out;
 };
 if(name){
  name.minLength=2;name.required=true;
  name.placeholder=T16('İsim · 2–16 karakter','Name · 2–16 characters');
  name.addEventListener('keydown',e=>{
   if(e.key==='Enter'&&(e.isComposing||e.repeat||e.keyCode===229))e.stopImmediatePropagation();
  },true);
 }
 if(colors)new MutationObserver(swatch211).observe(colors,{childList:true});
 const archive211=$('#slotO'),back211=$('#cBack');
 function titleFocus211(...ids){
  if(MODE!=='title'||$('#startO')?.classList.contains('hide'))return;
  for(const id of ids){const b=$(id);if(b&&!b.disabled&&b.getClientRects().length){b.focus({preventScroll:true});return;}}
 }
 back211?.addEventListener('click',e=>{if(e.detail===0)queueMicrotask(()=>titleFocus211('#bNew','#bSlots'));});
 archive211?.addEventListener('click',e=>{if(e.detail===0&&e.target.closest?.('[data-sl="x"]'))queueMicrotask(()=>{if(archive211.classList.contains('hide'))titleFocus211('#bSlots','#bNew');});});
 const ship=shipShow176;
 shipShow176=function(){
  const out=ship.apply(this,arguments),b=$('#shipIntro176 .shipSkip176');
  if(b){
   b.setAttribute('aria-keyshortcuts','Escape');
   if(!matchMedia('(pointer:coarse)').matches)b.textContent=T16('Açılışı geç · Esc','Skip opening · Esc');
  }
  return out;
 };
 hint211();swatch211();
}
