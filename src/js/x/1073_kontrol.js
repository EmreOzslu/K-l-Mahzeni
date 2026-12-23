/* Keep the native control nodes, gesture IDs, and pad mappings. */
const KONTROL1073=(()=>{
 if(!acik710(1073))return {};
 const tr=T16,left=()=>SET.sol1073===true&&!BT77.on&&innerWidth>innerHeight&&document.body.classList.contains('hud-mob');
 let pending=0,tap=-Infinity;
 // Use 606's overlap solver in the opposite safe area. Measure only on layout changes.
 const preset={s0:[.069,.87],s1:[.186,.92],s2:[.16,.77],s3:[.103,.66],s4:[.031,.615],sR:[.264,.84],sT:[.031,.442]};
 function layout(){
  pending=0;
  document.body.classList.toggle('left1073',left());
  if(!left())return;
  const W=innerWidth,H=innerHeight,scale=BTN606.parentScale();
  const nodes=Object.keys(preset).map(id=>document.getElementById(id)).filter(Boolean);
  for(const el of nodes)el.style.removeProperty('--mirror1073');
  const style=getComputedStyle(document.documentElement),safe=k=>parseFloat(style.getPropertyValue('--'+k))||0;
  const bounds={l:safe('sl')+4,r:W*.48,t:safe('st')+4,b:H-safe('sb')-4};
  const fixed=[];
  for(const el of document.querySelectorAll('#f0,#f1,#mmw,#drwb10,#oH,#oM')){
   const r=el.getBoundingClientRect();
   if(r.width&&r.width<W*.46&&r.height<H*.62)fixed.push({l:r.left,r:r.right,t:r.top,b:r.bottom});
  }
  const all=[];
  for(const el of nodes){
   const rect=el.getBoundingClientRect();
   if(!rect.width)continue;
   const [x,y]=preset[el.id];
   all.push({id:el.id,el,rect,x:bounds.l+x*(W-bounds.l)-rect.left-rect.width/2,y:y*H-rect.top-rect.height/2});
  }
  const offsets=BTN606.solve(all,fixed,bounds);
  if(!offsets){document.body.classList.remove('left1073');return;}
  for(const {el,id} of all){
   const [x,y]=offsets.get(id),s=(el.currentCSSZoom||1)*scale;
   el.style.setProperty('--mirror1073',x/s+'px '+y/s+'px');
  }
 }
 function schedule(){if(!pending)pending=requestAnimationFrame(layout);}
 const base=hudLayout;
 hudLayout=function(){const r=base.apply(this,arguments);schedule();return r;};
 addEventListener('resize',schedule);
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
 for(const e of document.querySelectorAll('#slots .hs,#joyb'))observer?.observe(e);
 schedule();
 touchEl.addEventListener('pointerdown',e=>{
  if(!document.body.classList.contains('left1073')||!left()||MODE!=='play'||e.pointerType==='mouse')return;
  e.stopImmediatePropagation();
  if(PANEL||BOON_OPEN||P?.dead)return;
  auInit();
  if(e.clientX<innerWidth*.42){
   const now=performance.now();
   if(now-tap<300){
    mouseWorld(e.clientX,e.clientY);
    let best=null,dmin=3;
    for(const en of Z.enemies){
     const d=dist(en.x,en.z,INP.mw.x,INP.mw.z);
     if(!en.dead&&d<dmin){best=en;dmin=d;}
    }
    TLOCK=best;if(best){sfx('ui_tab');hap(10);}
   }
   tap=now;return;
  }
  if(INP.joy)return;
  // The web packager supplies the same adaptive travel as the default stick.
  const travel=typeof descentRadius==='function'?descentRadius(innerWidth,innerHeight):52;
  INP.joy={id:e.pointerId,x:e.clientX,y:e.clientY,vx:0,vy:0,travel};
  Object.assign(joyEl.style,{left:e.clientX+'px',top:e.clientY+'px',display:'block'});
  knob.style.transform='';
 },true);
 function extra(){
  const bar=document.querySelector('#comfort932[open] nav');
  if(!bar||bar.querySelector('.astra1073'))return;
  function option(label,read,act){
   const b=document.createElement('button');b.type='button';b.className='astra1073';
   function sync(){b.textContent=label();b.setAttribute('aria-pressed',String(!!read()));}
   b.onclick=()=>{act();saveSet();a11yApply12();schedule();sync();};
   bar.append(b);sync();
  }
  option(()=>tr('Sol el · yatay','Left hand · landscape'),()=>SET.sol1073,()=>{SET.sol1073=!SET.sol1073;});
  option(()=>tr('Renk körlüğü','Colour-blind mode'),()=>SET.cb12,()=>{SET.cb12=!SET.cb12;});
  option(()=>tr('Sarsıntıyı kapat','Disable camera shake'),()=>SET.shake===false,()=>{SET.shake=SET.shake===false;});
  option(()=>tr('Yazı ','Text ')+Math.round(100*(SET.fs12||1))+'%',()=>SET.fs12>1,()=>{SET.fs12=a11yNext12(A12.fs,SET.fs12);});
 }
 document.addEventListener('click',e=>{
  if(e.target.closest?.('#open932'))extra();
  if(e.target.closest?.('[data-bt77]'))schedule();
 });
 const edit=btEdit77;
 btEdit77=function(){const r=edit.apply(this,arguments);schedule();return r;};
 const original=updatePad;
 let repeat=0;
 updatePad=function(dt){
  const dlg=document.getElementById('comfort932');
  const modal=dlg?.open,create=MODE==='create',ship=document.getElementById('shipIntro176');
  if(!modal&&!create&&!ship)return original.apply(this,arguments);
  const g=padGet();
  if(!g)return original.apply(this,arguments);
  const held=g.buttons.map(b=>!!b&&(b.pressed||b.value>.5)),edge=i=>held[i]&&!PAD.prev[i];
  if(modal){
   padGameplayRelease11();
   const items=[...dlg.querySelectorAll('button,input,summary')].filter(e=>!e.disabled&&e.getClientRects().length);
   const i=items.indexOf(document.activeElement);
   const axis=Math.abs(g.axes[1])>.55?g.axes[1]:g.axes[0];
   repeat-=dt;
   const dir=edge(12)||edge(14)?-1:edge(13)||edge(15)?1:repeat<=0&&Math.abs(axis)>.55?Math.sign(axis):0;
   if(edge(1))dlg.close();
   else if(dir&&items.length){items[(i+dir+items.length)%items.length].focus();repeat=.23;}
   else if(edge(0))items[i]?.click();
  }else if(ship&&edge(9)&&ship.querySelector('.shipSkip176')?.getClientRects().length){
   ship.querySelector('.shipSkip176').click();
  }else if(create&&edge(2)&&!$('#cName').value.trim()){
   const name=$('#cName');name.value=SELCLS==='cadi'?'Ayla':'Arden';
   name.dispatchEvent(new Event('input',{bubbles:true}));padMark($('#cGo'));
  }else{
   if(create&&PAD.active&&!$('#cName').value)$('#cName').placeholder=tr('X / □ · İsim öner','X / □ · Suggest a name');
   return original.apply(this,arguments);
  }
  PAD.prev=held;
 };
 return {layout,extra,left};
})();
