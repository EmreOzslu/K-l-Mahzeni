/* ================= GAMEPAD (DualShock 4 / standard mapping) ================= */
const PAD={on:false,prev:[],idx:-1,focus:-1,aimT:0};
function padRead11(){try{const gs=navigator.getGamepads?navigator.getGamepads():[];let fallback=null;for(const g of gs)if(g&&g.connected){if(g.mapping==='standard')return g;if(!fallback)fallback=g;}return fallback;}catch(_){}return null;}
const padSlots11=[0,2,3,5,7],padKeys11=['Space','Digit1','Digit2','Digit3','Digit4'];
function padHeld11(i){return !!(PAD.active&&(i===0?PAD.cross:PAD.prev[padSlots11[i]]));}
// Clear only controller-owned input; a live keyboard or touch is independent.
function padGameplayRelease11(){
 if(INP.pad){INP.pad=null;if(!INP.joy){INP.mv.x=0;INP.mv.z=0;}}
 if(INP.padAim){INP.padAim=false;INP.mAim=false;}
 for(let i=0;i<5;i++)if(padHeld11(i))INP.hold[i]=!!INP.keys?.[padKeys11[i]];
 PAD.cross=false;
}
function padRelease11(){
 padGameplayRelease11();PAD.active=false;PAD.prev=[];PAD.rel10=PAD.rel14=false;PAD.nav=0;PAD.resume=true;
 // A missing release is cancellation, never a short Start / L3 / menu action.
 try{PST.h=PST.done=0;}catch(_){}
 try{if(VC.on){VC.on=false;INP.mDown=INP.rDown=INP.forceAtk=false;}VC.h={};VC.hov=null;$('#vcur')?.classList.remove('on','dn','arm');}catch(_){}
}
function padGet(){const g=padRead11();
 if(!g){if(PAD.idx>=0||PAD.active){padRelease11();PAD.idx=-1;PAD.id=null;}return null;}
 if(PAD.idx>=0&&(PAD.idx!==g.index||PAD.id!==g.id))padRelease11();
 PAD.idx=Number.isInteger(g.index)?g.index:-1;PAD.id=g.id;
 if(PAD.resume){if(document.hidden||g.buttons.some(b=>b&&(b.pressed||b.value>.5))||g.axes.some(a=>Math.abs(a)>=.16))return null;PAD.resume=false;}
 return g;
}
function rumble(strong,weak,ms){const g=padGet();if(!g||SET.rumble===false)return;try{const a=g.vibrationActuator;if(a&&a.playEffect&&!PAD.noHap)a.playEffect('dual-rumble',{startDelay:0,duration:ms||80,strongMagnitude:clamp(strong,0,1),weakMagnitude:clamp(weak,0,1)}).catch(()=>{PAD.noHap=1;});
 else if(g.hapticActuators&&g.hapticActuators[0]&&!PAD.noHap){const r=g.hapticActuators[0].pulse(Math.max(strong,weak),ms||80);if(r&&r.catch)r.catch(()=>{PAD.noHap=1;});}}catch(e){PAD.noHap=1;}}
addEventListener('gamepadconnected',e=>{PAD.on=true;auInit();setPadGlyphs(true);msg('Kumanda bağlandı: '+esc((e.gamepad.id||'').split('(')[0].slice(0,40)));rumble(.6,.6,250);});
addEventListener('gamepaddisconnected',e=>{
 // Read the browser directly: later wrappers may still cache this frame's pad.
 const g=padRead11();
 if(PAD.idx===e.gamepad?.index||PAD.active&&!g){padRelease11();PAD.idx=-1;PAD.id=null;}
 PAD.on=!!g;if(!PAD.on){setPadGlyphs(false);msg('Kumanda ayrıldı');}
});
function setPadGlyphs(on){PAD.glyph=on;if(typeof hudLayout==='function')hudLayout();else if(typeof refreshSkillBtns==='function'&&P)refreshSkillBtns();}
function focusables(){if(PANEL)return $$('#panel button:not([disabled]),#panel [data-node]');for(const id of ['#boonO','#deadO','#createO','#startO'])if(!$(id).classList.contains('hide'))return $$(id+' button:not([disabled]):not(.hide)');return[];}
function focusables(){const sel='button:not([disabled]):not(.hide),[data-node],.ic5[data-i],.ic5[data-eq]';let L;if(BOON_OPEN)L=$$('#boonO button');else if(PANEL)L=$$('#panel '+sel.split(',').join(',#panel '));else{L=[];for(const id of ['#deadO','#createO','#startO'])if(!$(id).classList.contains('hide')){L=$$(id+' button:not([disabled]):not(.hide)');break;}}
 return [...new Set(L)].filter(b=>{const r=b.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(b).visibility!=='hidden';});}
let PFE=null;
function padMark(b){if(PFE&&PFE!==b)PFE.classList.remove('pfoc');PFE=b;if(!b)return;b.classList.add('pfoc');b.scrollIntoView&&b.scrollIntoView({block:'nearest',inline:'nearest'});sfx('padnav');
 if(PANEL==='inv'&&b.dataset&&(b.dataset.i!=null||b.dataset.eq)){const it=b.dataset.i!=null?P.inv[+b.dataset.i]:P.eq[b.dataset.eq];if(it){SEL=b.dataset.i!=null?{src:'inv',it}:{src:'eq',it,slot:b.dataset.eq};it.nw=0;const t=$('#tip');if(t){t.innerHTML=tipFull(SEL);t.style.setProperty('--rc',itemCol(it));}}}
 padBar(b);}
function padFocus(d){const L=focusables();if(!L.length)return;let i=PFE?L.indexOf(PFE):-1;i=clamp(i<0?0:i+d,0,L.length-1);padMark(L[i]);}
/* spatial navigation: pick the nearest element in the stick / d-pad direction */
function padDir(dx,dy){const L=focusables();if(!L.length)return;if(!PFE||!L.includes(PFE)){padMark(L[0]);return;}
 const r0=PFE.getBoundingClientRect(),cx=r0.left+r0.width/2,cy=r0.top+r0.height/2;let best=null,bs=1e9;
 for(const b of L){if(b===PFE)continue;const r=b.getBoundingClientRect(),x=r.left+r.width/2-cx,y=r.top+r.height/2-cy;const along=x*dx+y*dy;if(along<4)continue;const perp=Math.abs(x*dy-y*dx);const s=along+perp*2.2;if(s<bs){bs=s;best=b;}}
 if(best)padMark(best);else rumble(.15,.1,40);}
function padBar(b){let el=$('#padbar');if(!el){el=document.createElement('div');el.id='padbar';document.body.appendChild(el);}if(el.classList.contains('on'))el.classList.remove('on');return;
 const it=SEL&&SEL.it;let acts=['<span><b>✕</b>Seç</span>'];if(PANEL==='inv'){if(b&&b.dataset.i!=null&&it){acts.push('<span><b>□</b>'+(it.kind==='gear'?'Kuşan':'Kullan')+'</span>','<span><b>△</b>Sat</span>');}else acts.push('<span><b>□</b>Akıllı kuşan</span>','<span><b>△</b>Gereksizi sat</span>');}
 acts.push('<span><b>L1 R1</b>Sekme</span>','<span><b>L2 R2</b>Panel</span>','<span><b>R3</b>Kaydır</span>','<span><b>○</b>Geri</span>');el.innerHTML=acts.join('');el.classList.add('on');}
// A hidden-but-connected button from the last menu must not receive selection.
function padClickTarget11(){try{OVC.t=-Infinity;}catch(_){}const L=focusables();const b=L.includes(PFE)?PFE:L[0];if(b&&b!==PFE)padMark(b);return b;}
function padClick(){const b=padClickTarget11();if(b){if(b.dataset.node!=null){b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));b.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));}else b.click();const r=b.getBoundingClientRect();setTimeout(()=>{const L=focusables();if(!L.length)return;let best=L[0],bd=1e9;for(const x of L){const q=x.getBoundingClientRect();const d=Math.hypot(q.left-r.left,q.top-r.top);if(d<bd){bd=d;best=x;}}padMark(best);},40);}}
function updatePad(dt){const g=padGet();if(!g){if(PAD.active)padRelease11();return;}
 const B=i=>{const b=g.buttons[i];return!!b&&(b.pressed||b.value>.5);};const down=i=>B(i)&&!PAD.prev[i];
 const dz=v=>Math.abs(v)<.16?0:v;const lx=dz(g.axes[0]||0),ly=dz(g.axes[1]||0),rx=dz(g.axes[2]||0),ry=dz(g.axes[3]||0);
 if(!PAD.active&&(lx||ly||rx||ry||g.buttons.some(b=>b&&(b.pressed||b.value>.5)))){PAD.active=true;if(!PAD.glyph)setPadGlyphs(true);}
 if(vcurStep(g,B,dt,lx,ly,rx,ry)){PAD.prev=g.buttons.map(b=>b&&(b.pressed||b.value>.5));return;}
 if(drwPad32(B,down,lx,ly,dt)){padGameplayRelease11();PST.h=PST.done=0;PAD.prev=g.buttons.map(b=>b&&(b.pressed||b.value>.5));return;}
 const menuState=MODE!=='play'||PANEL||P.dead||BOON_OPEN;
 // A button edge may occur in the same 120 ms as a newly opened modal.
 const overlay=menuState?null:padOverlay(g.buttons.some((b,i)=>b&&(b.pressed||b.value>.5)&&!PAD.prev[i]));
 const menu=menuState||!!overlay;
 if(menu){padGameplayRelease11();PST.h=PST.done=0;for(let i=0;i<5;i++)INP.hold[i]=false;
  if(!PFE||!document.body.contains(PFE)){const L=focusables();if(L.length)padMark(L[0]);}
  if(down(12))padDir(0,-1);if(down(13))padDir(0,1);if(down(14))padDir(-1,0);if(down(15))padDir(1,0);PAD.nav=(PAD.nav||0)-dt;
  if((Math.abs(lx)>.55||Math.abs(ly)>.55)&&PAD.nav<=0){PAD.nav=.17;if(Math.abs(lx)>Math.abs(ly))padDir(Math.sign(lx),0);else padDir(0,Math.sign(ly));}
  const rest=overlay?.id==='rest457'&&overlay.classList.contains('on')?overlay:null;
  if(Math.abs(ry)>.2){const pb=PANEL?$('#pBody'):rest?.querySelector('.restBody457');if(pb)pb.scrollTop+=ry*dt*900;}
  if(rest&&down(4)!==down(5)){
   const tabs=[...rest.querySelectorAll('.restTabs457 button:not([disabled])')];
   if(tabs.length>1){const i=tabs.findIndex(b=>b.classList.contains('on')),next=tabs[i<0?0:(i+(down(5)?1:-1)+tabs.length)%tabs.length];next.click();padMark(next);}
  }
  if(PANEL){const fi=PFE&&PFE.dataset&&PFE.dataset.i!=null?P.inv[+PFE.dataset.i]:null;if(down(2)&&PANEL==='inv'){if(fi)quickAct(fi);else smartEquip();}if(down(3)&&PANEL==='inv'){if(fi&&!fi.lock){P.gold+=itemValue(fi);P.inv.splice(P.inv.indexOf(fi),1);SEL=null;sfx('gold');renderPanel();}else sellJunk();}
   if(down(4)||down(5)){const d=down(5)?1:-1;if(PANEL==='inv'){const ks=ITABS.map(x=>x[0]);ITAB=ks[(ks.indexOf(ITAB)+d+ks.length)%ks.length];}else{const tb=$$('#pTabs [data-tab]');if(tb.length){const i=tb.findIndex(b=>b.classList.contains('on'));PTAB=tb[(i+d+tb.length)%tb.length].dataset.tab;}}SEL=null;sfx('ui_tab');renderPanel();PAD.focus=-1;}
   if((down(6)||down(7))&&PANEL!=='npc'){const L=['inv','skills','pas'];const i=L.indexOf(PANEL);const n=L[(i+(down(7)?1:-1)+L.length)%L.length];SEL=null;PTAB=null;openPanel(n);PAD.focus=-1;}}
  if(down(0))padClick();if(down(1)){if(padOverlay())padBack();else if(PANEL)closePanel();}if(down(9)&&PANEL)closePanel();
  PAD.prev=g.buttons.map(b=>b&&(b.pressed||b.value>.5));return;}
 PAD.focus=-1;if(PFE){PFE.classList.remove('pfoc');PFE=null;}padBar(null);
 if(down(2)&&$('#upq').classList.contains('on')&&!INP.hold[1]){}
 INP.pad=(lx||ly)?{x:lx,y:ly}:null;
 if(rx||ry){INP.mouse=true;INP.mAim=true;INP.padAim=true;INP.mw.x=P.x+rx*6;INP.mw.z=P.z+ry*6;P.face=Math.atan2(rx,ry);}else if(INP.padAim){INP.padAim=false;INP.mAim=false;}
 if(typeof DLG!=='undefined'&&DLG.on&&!dlgPassive146()&&down(0)){dlgNext();PAD.prev=g.buttons.map(b=>b&&(b.pressed||b.value>.5));return;}
 const near=nearestInter();
 if(down(0)&&near){near.act();PAD.cross=false;}else if(down(0))PAD.cross=true;if(!B(0))PAD.cross=false;
 INP.hold[0]=PAD.cross;INP.hold[1]=B(2);INP.hold[2]=B(3);INP.hold[3]=B(5);INP.hold[4]=B(7);
 if(down(1)){if(P.riding)dismount();else doRoll();}if(down(4))flask(0);if(down(6))flask(1);
 if(down(12)&&near)near.act();if(down(13))townPortal();if(down(15))toggleMount();if(PAD.rel14&&typeof saRing==='function')saRing();
 padStart(B(9));if(down(8))drwPadOpen32();if(down(17))togglePanel('skills');if(PAD.rel10){SET.filt=SET.filt?0:2;msg(SET.filt?'Etiketler: Nadir+':'Etiketler: hepsi');}if(down(11)&&typeof castSpear==='function')castSpear();
 PAD.prev=g.buttons.map(b=>b&&(b.pressed||b.value>.5));}

// ---- sanal imleç: L3 ya da d-pad sol 3 sn basılı tut → aç/kapa ----
const VC={on:false,x:0,y:0,h:{},hov:null,btn:[false,false]};window.__vcur=VC;
function vcEl(){let e=$('#vcur');if(!e){e=document.createElement('div');e.id='vcur';e.innerHTML='<i></i><b></b>';document.body.appendChild(e);}return e;}
function vcPos(){const e=vcEl();e.style.transform=`translate(${VC.x}px,${VC.y}px)`;}
function vcToggle(){VC.on=!VC.on;const e=vcEl();if(VC.on){VC.x=innerWidth/2;VC.y=innerHeight/2;vcPos();INP.pad=null;for(let i=0;i<5;i++)INP.hold[i]=false;}e.classList.toggle('on',VC.on);e.classList.remove('arm');msg(VC.on?'Sanal imleç AÇIK — sol analog: imleç, ✕: tık, ○: sağ tık, R analog: kaydır':'Sanal imleç kapalı');sfx(VC.on?'ui_open':'ui_close');}
function vcFire(type,btn){const el=document.elementFromPoint(VC.x,VC.y);if(!el)return;const o={bubbles:true,cancelable:true,clientX:VC.x,clientY:VC.y,button:btn,buttons:type==='pointerdown'?(btn?2:1):0,pointerType:'mouse',pointerId:1,isPrimary:true,view:window};el.dispatchEvent(new PointerEvent(type,o));el.dispatchEvent(new MouseEvent(type.replace('pointer','mouse'),o));return el;}
function vcHover(){const el=document.elementFromPoint(VC.x,VC.y);const o={bubbles:true,clientX:VC.x,clientY:VC.y,pointerType:'mouse',pointerId:1,view:window};if(el!==VC.hov){if(VC.hov){VC.hov.dispatchEvent(new PointerEvent('pointerout',o));VC.hov.dispatchEvent(new MouseEvent('mouseout',o));VC.hov.dispatchEvent(new MouseEvent('mouseleave',o));}if(el){el.dispatchEvent(new PointerEvent('pointerover',o));el.dispatchEvent(new MouseEvent('mouseover',o));el.dispatchEvent(new MouseEvent('mouseenter',o));}VC.hov=el;}
 if(el)el.dispatchEvent(new PointerEvent('pointermove',o));else dispatchEvent(new PointerEvent('pointermove',o));}
function vcurStep(g,B,dt,lx,ly,rx,ry){PAD.rel10=PAD.rel14=false;
 const now=performance.now()/1000;for(const i of [10,14]){if(B(i)){if(!VC.h[i])VC.h[i]=now;const t=now-VC.h[i];if(t>.5&&!vcEl().classList.contains('arm')&&!VC.h['d'+i]){if(!VC.on){VC.x=innerWidth/2;VC.y=innerHeight/2;vcPos();}vcEl().classList.add('arm');}if(t>=3&&!VC.h['d'+i]){VC.h['d'+i]=1;vcToggle();}}else if(VC.h[i]){const t=now-VC.h[i];if(t<.5&&!VC.on)PAD['rel'+i]=true;vcEl().classList.remove('arm');VC.h[i]=0;VC.h['d'+i]=0;}}
 if(!VC.on)return false;
 const mag=Math.hypot(lx,ly);if(mag){const sp=(130+650*mag*mag)*dt;VC.x=clamp(VC.x+lx/mag*mag*sp,0,innerWidth-2);VC.y=clamp(VC.y+ly/mag*mag*sp,0,innerHeight-2);vcPos();vcHover();}
 else if(!VC.hov)vcHover();
 if(Math.abs(ry)>.2){const el=document.elementFromPoint(VC.x,VC.y);let s=el;while(s&&s!==document.body&&!(s.scrollHeight>s.clientHeight+4&&/(auto|scroll)/.test(getComputedStyle(s).overflowY)))s=s.parentElement;if(s&&s!==document.body)s.scrollTop+=ry*dt*900;else if(MODE==='play')cam.zoomT=clamp((cam.zoomT||1)+ry*dt*.8,.8,1.4);}
 const prs=i=>B(i)&&!PAD.prev[i],rel=i=>!B(i)&&PAD.prev[i];
 for(const [bi,btn] of [[0,0],[1,2]]){if(prs(bi)){vcFire('pointerdown',btn);vcEl().classList.add('dn');}
  if(rel(bi)){const el=vcFire('pointerup',btn);vcEl().classList.remove('dn');if(el){if(btn===0){el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:VC.x,clientY:VC.y,view:window}));if(el.matches&&el.matches('input,select,textarea'))el.focus();}else el.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:VC.x,clientY:VC.y,button:2,view:window}));}}}
 if(prs(9))PANEL?closePanel():togglePanel('inv');
 INP.pad=null;if(MODE==='play'&&!PANEL&&!P.dead){INP.hold[1]=B(2);INP.hold[2]=B(3);INP.hold[3]=B(5);INP.hold[4]=B(7);if(prs(4))flask(0);if(prs(6))flask(1);}
 return true;}
