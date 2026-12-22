/* AshLayout: visual shell for native game panels. Keep existing DOM and handlers. */
{
 const panel=document.getElementById('panel'),title=document.getElementById('pTitle');
 let foot=null, out=null, back=null;
 const context=()=>PANEL==='npc'?(NPCK==='wp'||NPCK==='tier'?null:NPCK==='smith'?'smith':'npc'):PANEL==='x'?(XK==='board'?'board':null):['inv','skills','pas','set','net'].includes(PANEL)?PANEL:null;
 const text={
  inv:['Kuşanılanlar ve çanta','Equipped gear and bag'],skills:['Oyuncu · Dizilim','Player · Loadout'],
  pas:['Oyuncu · İlerleme','Player · Progression'],smith:['Kül Kalesi · Demirhane','Ash Keep · Forge'],npc:['Kül Kalesi · Meydan','Ash Keep · Square'],
  set:['Ashbelow · Tercihler','Ashbelow · Preferences'],net:['Brorest · Çevrimiçi','Brorest · Online'],board:['Kül Kalesi · Sefer Defteri','Ash Keep · Expedition Log']
 };
 function mark(){
  if(!panel||!title)return;
  const key=SET.duzen593===false?null:context();
  if(!key||panel.classList.contains('hide')){
   panel.removeAttribute('data-ashlayout-common');title.removeAttribute('data-al-kicker');if(foot)foot.hidden=true;return;
  }
  if(panel.dataset.ashlayoutCommon!==key)panel.dataset.ashlayoutCommon=key;
  const k=T16(...text[key]);if(title.dataset.alKicker!==k)title.dataset.alKicker=k;
  if(!foot){
   foot=document.createElement('div');foot.className='alSharedFoot';
   out=document.createElement('span');back=document.createElement('button');back.type='button';back.className='btn';
   back.addEventListener('click',()=>document.getElementById('pClose')?.click());
   foot.append(out,back);panel.append(foot);
  }
  if(foot.hidden)foot.hidden=false;
  const name=title.textContent.trim();if(out.textContent!==name)out.textContent=name;
  const btn=T16(key==='set'?'Tamam':'Geri',key==='set'?'Done':'Back');if(back.textContent!==btn)back.textContent=btn;
  back.classList.toggle('pri',key==='set');
 }
 const nativeRender=renderPanel,nativeClose=closePanel;
 renderPanel=function(){const ret=nativeRender.apply(this,arguments);mark();return ret;};
 closePanel=function(){const ret=nativeClose.apply(this,arguments);mark();return ret;};
}
