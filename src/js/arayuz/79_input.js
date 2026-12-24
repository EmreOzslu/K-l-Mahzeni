/* ================= KONTROL SAĞLAMLAŞTIRMA: takılı kalan tuş/joystick/beceri yok ================= */
/* Kök neden (0.9.3): Android web'de html/body touch-action:manipulation → tarayıcı kaydırma jesti başlatıp pointercancel atıyordu; joystick ve basılı beceriler kopuyordu. Düzeltildi (none).
   Ek güvenlik: aktif parmak takibi, parmak kalmayınca her şeyi bırak, odak kaybında sıfırla, düğmelerde pointer capture. */
const IN9={ptr:new Set(),down:new Map(),last:0,epoch:0,touchEnd:0};
function heldKey9(k=INP.keys){if(k)for(const key in k)if(Object.hasOwn(k,key)&&k[key])return true;return false;}
function cancelTouchEnd9(){if(IN9.touchEnd){clearTimeout(IN9.touchEnd);IN9.touchEnd=0;}}
function dropPointer9(id){IN9.ptr.delete(id);IN9.down.delete(id);}
function penActive9(){for(const id of IN9.ptr)if(IN9.down.get(id)?.type==='pen')return true;return false;}
function clearTouchPointers9(){for(const id of IN9.ptr)if(IN9.down.get(id)?.type!=='pen')dropPointer9(id);}
const inputHoldKeys9=['Space','Digit1','Digit2','Digit3','Digit4'];
function relAll9(why,touchOnly=false){try{for(let i=0;i<INP.hold.length;i++){
 // All-fingers-up must not cancel a live keyboard or gamepad hold.
 if(!touchOnly||!padHeld11(i)&&!INP.keys?.[inputHoldKeys9[i]])INP.hold[i]=false;
 }for(let i=0;i<5;i++){const b=$('#s'+i);if(b&&!INP.hold[i]&&b.classList.contains('on'))b.classList.remove('on');}
 if(INP.joy){INP.joy=null;const j=$('#joy');if(j)j.style.display='none';}if(typeof AIMO!=='undefined'&&AIMO.i>=0){clearTimeout(AIMO.t);if(AIMO.on)try{aimShow(false);}catch(e){}AIMO.on=false;AIMO.i=-1;AIMO.fire=false;}
 if(!touchOnly){INP.mDown=false;INP.rDown=false;INP.forceAtk=false;}}catch(e){}}
// A context interruption invalidates held input, not the character or casts
// that were already accepted by the simulation.
function resetTransient9(reason){
 relAll9(reason);
 cancelTouchEnd9();IN9.epoch++;IN9.ptr.clear();IN9.down.clear();INP.keys={};
 INP.mv.x=INP.mv.z=0;INP.auto0=false;INP.lockE=null;
 if(PAD.idx>=0||PAD.active||PAD.on)padRelease11();
 INP.pad=null;if(INP.padAim)INP.mAim=false;INP.padAim=false;CLK.kind=null;
}
// A later pointer owns its input; a delayed all-fingers-up cannot retire it.
addEventListener('pointerdown',e=>{IN9.epoch++;cancelTouchEnd9();
 if(e.pointerType!=='mouse'){if(IN9.down.size!==IN9.ptr.size)for(const id of IN9.down.keys())if(!IN9.ptr.has(id))IN9.down.delete(id);
  IN9.ptr.add(e.pointerId);IN9.down.set(e.pointerId,{type:e.pointerType});}IN9.last=performance.now();},true);
const up9=e=>{dropPointer9(e.pointerId);};addEventListener('pointerup',up9,true);addEventListener('pointercancel',up9,true);
addEventListener('touchstart',()=>{IN9.epoch++;cancelTouchEnd9();},{capture:true,passive:true});
addEventListener('touchend',e=>{if(e.touches.length===0){clearTouchPointers9();if(IN9.touchEnd)return;const epoch=IN9.epoch;
 IN9.touchEnd=setTimeout(()=>{IN9.touchEnd=0;if(IN9.epoch===epoch&&IN9.ptr.size===0)relAll9('touchend',true);},140);}},{capture:true,passive:true});
addEventListener('touchcancel',e=>{if(e.touches.length===0){cancelTouchEnd9();clearTouchPointers9();if(!IN9.ptr.size)relAll9('touchcancel',true);}},{capture:true,passive:true});
/* Mouse releases sent outside the page can be lost. Verify the actual
   buttons from the next trusted mouse event; don't touch other input devices. */
function reconcileMouse9(e){
 if(!e.isTrusted||e.pointerType!=='mouse')return;
 const buttons=e.type==='pointercancel'?0:e.buttons;
 if(!Number.isInteger(buttons))return;
 if((INP.mDown||INP.forceAtk)&&!(buttons&1)){INP.mDown=false;INP.forceAtk=false;}
 if(INP.rDown&&!(buttons&2))INP.rDown=false;
}
addEventListener('pointermove',reconcileMouse9,{capture:true,passive:true});
addEventListener('pointercancel',reconcileMouse9,true);
addEventListener('blur',()=>resetTransient9('blur'));
addEventListener('pagehide',()=>resetTransient9('pagehide'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)resetTransient9('hidden');});
document.addEventListener('fullscreenchange',()=>resetTransient9('fs'));
addEventListener('orientationchange',()=>resetTransient9('rot'));
// KEYG28 intentionally suppresses window-level key events from text fields.
// A key released while typing would otherwise stay held after leaving the field.
document.addEventListener('focusin',e=>{if(!edit28(e.target))return;
 const k=INP.keys;if(!heldKey9(k))return;
 for(let i=0;i<5;i++)if(k[inputHoldKeys9[i]]&&!padHeld11(i))INP.hold[i]=false;
 INP.keys={};if(!INP.joy&&!INP.pad)INP.mv.x=INP.mv.z=0;
},true);
/* düğmelerde pointer capture: parmak kaysa da bırakma olayı aynı düğmeye gelir */
for(const id of['s0','s1','s2','s3','s4','sR','sT','oH','oM','f0','f1','ctx']){const b=document.getElementById(id);if(!b)continue;b.style.touchAction='none';
 b.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;try{b.setPointerCapture(e.pointerId);}catch(x){}},{capture:true});}
function modalReleaseJoy9(){
 const j=INP.joy;if(!j)return;INP.joy=null;INP.mv.x=INP.mv.z=0;
 const n=$('#joy'),t=$('#touch');if(n)n.style.display='none';
 try{if(t?.hasPointerCapture(j.id))t.releasePointerCapture(j.id);}catch(_){}
}
{const t=$('#touch');if(t){t.style.touchAction='none';
 t.addEventListener('pointerdown',e=>{if(PANEL&&e.pointerType!=='mouse'){if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();}},{capture:true});
t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&INP.joy?.id===e.pointerId)try{t.setPointerCapture(e.pointerId);}catch(x){}});
 // Losing the movement finger's capture can precede or replace pointerup/cancel.
 // Do not release a second finger's skill/interact button, or a newer joystick.
 t.addEventListener('lostpointercapture',e=>{if(e.target!==t||e.pointerType==='mouse'||INP.joy?.id!==e.pointerId||t.hasPointerCapture(e.pointerId))return;
  dropPointer9(e.pointerId);INP.joy=null;if(!INP.pad)INP.mv.x=INP.mv.z=0;joyEl.style.display='none';
 });}}
/* bekçi: parmak yokken basılı kalan beceri/joystick bırakılır (klavye ve kumanda hariç) */
setInterval(()=>{try{if(IN9.ptr.size)return;const stuck=INP.joy||INP.hold.some(Boolean)||(typeof AIMO!=='undefined'&&AIMO.i>=0);
 // No orphan or known controller: do not enumerate gamepads on idle pages.
 if(!stuck&&!PAD.active&&!PAD.on&&PAD.idx<0)return;
 if(heldKey9()||INP.pad||(typeof padGet==='function'&&padGet())||INP.mouse&&INP.mDown)return;
 if(stuck&&performance.now()-IN9.last>400)relAll9('watchdog');}catch(e){}},300);
/* kumanda sağlamlığı: updatePad hata atarsa tuş durumu yine güncellenir (takılma yok); Safari'de donan (zaman damgası ilerlemeyen) kumanda bırakılmış sayılır; paylaş/touchpad menüdeyken paneli kapatır */
{const _up=updatePad;let lastTs=0,lastCh=0;updatePad=function(dt){const g=padGet();
 /* Safari zaman damgasını yalnız bir şey değişince günceller: basılı tutulan R1 vb. 'donmuş' sanılıp tüm girdi kesiliyordu (kumanda donması).
    Artık yalnız arka plandan dönüşte, dönüşten önceki eski basılı durum için uygulanır. */
 if(g){const ts=g.timestamp||0;if(ts!==lastTs){if(lastTs)PAD.tsOk=1;lastTs=ts;lastCh=performance.now();}else if(PAD.tsOk&&ts>0&&PAD.visT10&&lastCh<PAD.visT10&&performance.now()-PAD.visT10>1500&&g.buttons.some(b=>b&&b.pressed)){padRelease11();return;}}
 try{if(g&&(PANEL||MODE!=='play')){const B=i=>{const b=g.buttons[i];return!!b&&(b.pressed||b.value>.5);};if(B(8)&&!PAD.prev[8]&&PANEL==='pas'){closePanel();PAD.prev=g.buttons.map(b=>b&&(b.pressed||b.value>.5));return;}if(B(17)&&!PAD.prev[17]&&PANEL==='skills'){closePanel();PAD.prev=g.buttons.map(b=>b&&(b.pressed||b.value>.5));return;}}
  return _up.apply(this,arguments);}catch(e){try{if(g)PAD.prev=g.buttons.map(b=>b&&(b.pressed||b.value>.5));}catch(x){}if(!window.__pe9){window.__pe9=1;console.warn('pad',e);}}};}
/* bekçi kumandayı engellemesin */
/* online: her yeni animasyon sayaçla işaretlenir; aynı animasyon art arda oynasa da arkadaşta da tekrar oynar */
{const _vp=vPlay;vPlay=function(rig,n,d,force){const before=rig&&rig.vA;const r=_vp.apply(this,arguments);try{if(rig&&rig.vA&&rig.vA!==before)rig.vAs=(rig.vAs||0)+1;}catch(e){}return r;};}

document.addEventListener('visibilitychange',()=>{if(!document.hidden)PAD.visT10=performance.now();});
