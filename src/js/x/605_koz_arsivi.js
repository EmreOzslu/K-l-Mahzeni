/* 605 · Köz Arşivi: group optional mechanics without changing saved preferences. */
{
 let mechanicsOpen605=false;
 const prior605=renderPanel;
 renderPanel=function(){
  const out=prior605.apply(this,arguments);
  if(PANEL!=='set')return out;
  const body=document.getElementById('pBody');
  if(!body?.querySelector('.tabs15')||body.querySelector('[data-mechanics18]'))return out;
  const rows=[...body.children].filter(row=>row.matches('.clw,.li')&&row.querySelector('[data-akici439],[data-kd599],[data-k499]')&&row.dataset.t14==='oyun');
  if(!rows.length)return out;
  const details=document.createElement('details');
  details.className='adv33';details.dataset.t14='oyun';details.dataset.mechanics18='';
  const summary=document.createElement('summary');summary.textContent=T16('Gelişmiş mekanikler','Advanced mechanics');
  details.open=mechanicsOpen605;details.append(summary);
  rows[0].before(details);details.append(...rows);
  details.addEventListener('toggle',()=>{if(!SEARCH_ADV26.has(details)&&!body.classList.contains('srch26'))mechanicsOpen605=details.open;});
  if(SQ26.q)setFind26(body,SQ26.q);
  return out;
 };
}
