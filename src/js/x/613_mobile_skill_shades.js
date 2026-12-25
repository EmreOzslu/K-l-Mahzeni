/* 613 · Mobile skill states and optional in-scene stone-shadow comparison.
   No changes to hit areas, positions, cooldowns, input, exposure, lights or bloom. */
const MOB613=(()=>{
 const H=document.createElement('style');
 H.textContent=`
 html body.hud-mob #hud #slots :is(#s0,#s1,#s2,#s3,#s4):not(.empty):not(.no):not(.lack10):not(:focus-visible):not(:has(.ct:not(:empty))){outline:1px solid #d6bd946f!important;outline-offset:-3px}
 html body.hud-mob #hud #slots :is(#s0,#s1,#s2,#s3,#s4).empty:not(:has(.lkv)):not(:focus-visible){outline:1px dashed #ad967969!important;outline-offset:-3px}
 html body.hud-mob #hud #slots :is(#s0,#s1,#s2,#s3,#s4).empty .lkv{outline:1px dashed #d5b7868a;outline-offset:2px}
 html body.hud-mob #hud #slots :is(#s0,#s1,#s2,#s3,#s4).empty .lkv:before{content:"";display:inline-block;width:.46em;height:.5em;margin-inline-end:.32em;border:1px solid currentColor;border-radius:1px;box-shadow:0 -.24em 0 -.13em currentColor;vertical-align:.02em}
 html body.hud-mob #hud #slots :is(#s0,#s1,#s2,#s3,#s4):is(.no,.lack10):not(:focus-visible):not(:has(.ct:not(:empty))){outline:1px dotted #eac9a5b5!important;outline-offset:-3px}
 html body.hud-mob #hud #slots :is(#s0,#s1,#s2,#s3,#s4) .ct:not(:empty){
   z-index:7!important;left:50%!important;right:auto!important;top:50%!important;bottom:auto!important;
   transform:translate(-50%,-50%)!important;min-width:1.72em;height:1.52em;padding:0 .21em;
   border-radius:4px;border:1px solid #bfad938a!important;background:#171310f2!important
 }
 html body.hud-mob #hud #slots :is(#s0,#s1,#s2,#s3,#s4) .cd590{display:none!important}
 body:not(.hud-mob) .shade613-row{display:none!important}
 #shade613{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 25px);transform:translateX(-50%);z-index:25;
   display:flex;align-items:center;gap:5px;padding:4px;border:1px solid #a28461;border-radius:6px;background:#181513eb;
   max-width:calc(100vw - 16px);white-space:nowrap;pointer-events:auto}
 #shade613[hidden]{display:none!important}
 #shade613 button{min-height:44px;min-width:44px}
 @media(max-height:340px){#shade613{top:calc(env(safe-area-inset-top,0px) + 11px)}}
 `;
 document.head.appendChild(H);
 const isCrypt=()=>HMODE==='mob'&&MODE==='play'&&Z?.kind==='dungeon'&&Z.act===0&&Number.isInteger(Z.floor)&&!Z.reg9?.T?.out&&!Z.prolog10;
 const level=k=>k==='classic'?0:k==='soft'?.145:.08;
 let panel,choice=null,zone,shown=-1,elapsed=0;
 const sync=()=>{
  const v=isCrypt()?level(choice??SET.shade613):0;
  if(v!==shown){shown=v;TX12.shade613.value=v;}
 };
 const dismiss=()=>{choice=null;zone=null;if(panel)panel.hidden=true;sync();};
 const markup=()=>`
 <button type="button" class="btn sm" data-preview613="classic">${T16('Önceki','Original')}</button>
 <button type="button" class="btn sm" data-preview613="normal">${T16('Seçici','Selective')}</button>
 <button type="button" class="btn sm" data-preview613="soft">${T16('Daha açık','Lighter')}</button>
 <button type="button" class="btn sm pri" data-preview613="save">${T16('Uygula','Apply')}</button>
 <button type="button" class="btn sm" data-preview613="exit" aria-label="${T16('Vazgeç','Cancel')}">×</button>`;
 const mark=()=>{for(const e of panel.querySelectorAll('button'))if(['classic','normal','soft'].includes(e.dataset.preview613)){
  const yes=e.dataset.preview613===choice;e.classList.toggle('pri',yes);e.setAttribute('aria-pressed',String(yes));
 }};
 const start=()=>{
  if(!isCrypt())return;
  closePanel();zone=Z;choice=['classic','normal','soft'].includes(SET.shade613)?SET.shade613:'normal';
  if(!panel){
   panel=document.createElement('div');panel.id='shade613';panel.setAttribute('role','group');
   for(const ev of ['pointerdown','pointerup','pointermove','touchstart','touchend','contextmenu'])panel.addEventListener(ev,e=>e.stopPropagation());
   panel.addEventListener('click',e=>{
    const mode=e.target.closest('button')?.dataset.preview613;if(!mode)return;e.stopPropagation();
    if(mode==='exit')dismiss();
    else if(mode==='save'){SET.shade613=choice;saveSet();dismiss();}
    else{choice=mode;sync();mark();}
   });
   document.body.appendChild(panel);
  }
  panel.setAttribute('aria-label',T16('Taş gölgesi önizleme','Stone shadow preview'));
  panel.innerHTML=markup();panel.hidden=false;mark();sync();
 };
 const prior=setHTML;
 setHTML=function(){
  const h=prior.apply(this,arguments);
  if(HMODE!=='mob')return h;
  const disabled=!isCrypt();
  return h+`<div class="li shade613-row"><span>${T16('Görsel · Taş gölgesi','Visual · Stone shadows')}${disabled?` <small>${T16('Kül Mahzeni’nde kullanılabilir','Available in the Well Vaults')}</small>`:''}</span>
  <button type="button" class="btn sm" data-start613 ${disabled?'disabled':''}>${T16('Karşılaştır','Compare')}</button></div>`;
 };
 const bind=bindSet;
 bindSet=function(B){
  const result=bind.apply(this,arguments),btn=B.querySelector('[data-start613]');
  if(btn)btn.onclick=e=>{e.stopPropagation();start();};
  return result;
 };
 addEventListener('keydown',e=>{if(choice&&e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();dismiss();}},true);
 XTICK.push(dt=>{elapsed+=dt;if(elapsed<.16)return;elapsed=0;if(choice&&(!isCrypt()||Z!==zone||PANEL||P?.dead))dismiss();else sync();});
 return {sync};
})();
