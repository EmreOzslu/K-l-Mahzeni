/* Source-level Chromium fixture. Browser DOM focus, pointer and touch events are real;
   Gamepad enumeration is simulated (not evidence from a physical controller). */
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {chromium}=require('playwright');
const root=process.env.KM_CONTROLS_ROOT||path.resolve(__dirname,'../..');
const fallback=process.env.KM_CONTROLS_FALLBACK||root;
const src=(name)=>fs.readFileSync(path.join(fs.existsSync(path.join(root,name))?root:fallback,name),'utf8');
const nativeMain=src('src/js/cekirdek/10_main.js').split('/* ---------- input ---------- */')[1].split('const touchEl=')[0];
const nativeDrawer=src('src/js/x/32_kumanda.js');
const nav=src('src/js/arayuz/31_padnav.js').split('const CMDS=')[0];
const opts={args:['--no-sandbox','--disable-dev-shm-usage']};
if(process.env.KM_CHROMIUM)opts.executablePath=process.env.KM_CHROMIUM;
(async()=>{
 const browser=await chromium.launch(opts);
 try{
  let p;const errors=[];
  const boot=async()=>{
   await p.setContent(`<style>.hide,[hidden]{display:none!important}.ov{position:fixed;top:40px;left:50px;width:650px;height:280px;z-index:40;background:#222}button{min-width:65px;min-height:30px}</style>
      <div id=touch style="width:300px;height:100px"></div><div id=joy style="display:block"><i></i></div>
      <div id=cmdO class="ov hide"><button id=old>Old</button></div><div id=rcO class="ov hide"><button id=new>New</button></div>
      <div id=slotO class=hide></div><div id=boonO class=hide></div><div id=deadO class=hide></div><div id=createO class=hide></div><div id=startO class=hide></div>
      <div id=panel class=hide></div><input id=entry><div id=upq></div>${Array.from({length:5},(_,i)=>'<button id=s'+i+'>Skill</button>').join('')}`);
   await p.addScriptTag({content:`
    const $=x=>document.querySelector(x),$$=x=>[...document.querySelectorAll(x)];
    const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));let MODE='play',PANEL=null,BOON_OPEN=false;
    const padMakes=(i)=>({id:'qa-pad-'+i,index:i,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:18},()=>({pressed:false,value:0})),timestamp:0});
    let gps=[],G=null;Object.defineProperty(navigator,'getGamepads',{value:()=>gps,configurable:true});
    function setPad(i=0){G=padMakes(i);gps=[G];return G;}
    function button(i,yes){G.buttons[i].pressed=yes;G.buttons[i].value=+yes;}
    function disconnect(i=0){const e=new Event('gamepaddisconnected');Object.defineProperty(e,'gamepad',{value:gps.find(g=>g.index===i)||{index:i}});gps=gps.filter(g=>g.index!==i);dispatchEvent(e);}
    let INP={hold:Array(5).fill(false),keys:{},mv:{x:0,z:0},mw:{x:0,z:0},joy:null,pad:null,padAim:false,mAim:false};const CLK={kind:null};
    let P={x:0,z:0,face:0,dead:false,inv:[],eq:{}};const SET={};
    const joyEl=$('#joy');let SEL=null,AIMO={i:-1},cam={zoomT:1};
    let calls={old:0,new:0,roll:0,start:0,flask:0};$('#old').onclick=()=>calls.old++;$('#new').onclick=()=>calls.new++;
    function msg(){}function esc(s){return s}function sfx(){}function auInit(){}function hudLayout(){}function vPlay(){}function aimShow(){}
    function nearestInter(){return null}function doRoll(){calls.roll++}function flask(){calls.flask++}function townPortal(){}function smartEquip(){}function sellJunk(){}function pickAll(){}
    function toggleMount(){}function togglePanel(){calls.start++}function closePanel(){}function cmdMenu(){calls.start++}function drwItems10(){return [[0,0,()=>{}]]}const DRW10={on:false,el:null};function drwToggle10(v){DRW10.on=v;}
    window.setInterval=()=>0; // isolated fixtures: unrelated game watchdog timers do not run
    `});
   for(const code of [src('src/js/cekirdek/01a_keyg28.js'),nativeMain,src('src/js/arayuz/11_pad.js'),nav,nativeDrawer,src('src/js/arayuz/79_input.js')])await p.addScriptTag({content:code});
   await p.addScriptTag({content:`window.qa=s=>eval(s);`});
  };
  const ev=s=>p.evaluate(s=>qa(s),s);
  let pass=0;const fails=[];
  const check=async(name,fn)=>{try{p=await browser.newPage({viewport:{width:900,height:480},hasTouch:true});p.on('pageerror',e=>errors.push(String(e)));await boot();await fn();pass++;console.log('PASS',name);}catch(e){fails.push(name+': '+String(e));console.log('FAIL',name,String(e).slice(0,300));}await p.close();};
  await check('disconnect clears held attack / movement / aim',async()=>{
   assert.equal(await ev("setPad();button(2,true);G.axes[0]=.8;G.axes[2]=.7;updatePad(.016);INP.hold[1]&&!!INP.pad&&INP.padAim"),true);
   assert.deepEqual(await ev("disconnect();updatePad(.016);[INP.hold[1],INP.pad,INP.padAim,INP.mAim]"),[false,null,false,false]);
  });
  await check('neutral re-arm on reconnect (no phantom attack)',async()=>{
   await ev("setPad();button(2,true);updatePad(.016);disconnect();setPad();button(2,true);G.axes[0]=.8;updatePad(.016)");
   assert.deepEqual(await ev("[INP.hold[1],INP.pad]"),[false,null]);
   await ev("button(2,false);G.axes[0]=0;updatePad(.016);button(2,true);updatePad(.016)");
   assert.equal(await ev("INP.hold[1]"),true);
  });
  await check('secondary controller removal preserves primary',async()=>{
   assert.equal(await ev("setPad();button(5,true);updatePad(.016);gps.push(padMakes(1));disconnect(1);updatePad(.016);INP.hold[3]&&PAD.active"),true);
  });
  await check('missing Start/L3/virtual-cursor release is cancellation',async()=>{
   assert.equal(await ev("setPad();button(9,true);updatePad(.016);PST.h>0"),true);
   await ev("VC.on=true;VC.h={10:1};INP.mDown=true;INP.forceAtk=true;disconnect();");
   assert.deepEqual(await ev("[PST.h,PST.done,VC.on,Object.keys(VC.h).length,INP.mDown,INP.forceAtk,calls.start]"),[0,0,false,0,false,false,0]);
  });
  await check('all touches end without cancelling stationary controller hold',async()=>{
   await ev("setPad();button(5,true);updatePad(.016);dispatchEvent(new TouchEvent('touchend',{touches:[]}))");
   await p.waitForTimeout(180);
   assert.deepEqual(await ev("[INP.pad,INP.hold[3]]"),[null,true]);
  });
  await check('native typing focus releases held keyboard movement/skill',async()=>{
   await p.keyboard.down('KeyW');await p.keyboard.down('Space');
   assert.deepEqual(await ev("[INP.keys.KeyW,INP.hold[0]]"),[true,true]);
   await p.locator('#entry').focus();await p.keyboard.up('KeyW');await p.keyboard.up('Space');
   assert.deepEqual(await ev("[!!INP.keys.KeyW,INP.hold[0]]"),[false,false]);
  });
  await check('lost joystick capture immediately zeros stale movement',async()=>{
   await ev("INP.joy={id:37};INP.mv.x=.8;INP.mv.z=.4;$('#touch').dispatchEvent(new PointerEvent('lostpointercapture',{pointerType:'touch',pointerId:37,bubbles:true}))");
   assert.deepEqual(await ev("[INP.joy,INP.mv.x,INP.mv.z]"),[null,0,0]);
  });
  await check('hidden-but-connected old overlay cannot receive gamepad click',async()=>{
   await ev("$('#cmdO').classList.remove('hide');OVC.t=-1000;padOverlay();PFE=$('#old');$('#cmdO').classList.add('hide');$('#rcO').classList.remove('hide');padClick()");
   assert.deepEqual(await ev("[calls.old,calls.new,padOverlay().id]"),[0,1,'rcO']);
  });
  await check('new modal opened inside negative cache receives the button edge',async()=>{
   await ev("OVC.t=-1000;padOverlay();$('#rcO').classList.remove('hide');setPad();button(0,true);updatePad(.016)");
   assert.deepEqual(await ev("[calls.new,INP.hold[0],PAD.cross]"),[1,false,false]);
  });
  await check('right-stick only input activates controller modality',async()=>{
   assert.deepEqual(await ev("setPad();G.axes[2]=.7;updatePad(.016);[!!PAD.active,INP.padAim]"),[true,true]);
  });
  await check('native drawer consumes prior controller movement/skill/aim',async()=>{
   await ev("setPad();button(2,true);G.axes[0]=.8;G.axes[2]=.7;updatePad(.016);DRW10.on=true;updatePad(.016)");
   assert.deepEqual(await ev("[INP.pad,INP.hold[1],INP.padAim,INP.mAim]"),[null,false,false,false]);
  });
  assert.deepEqual(errors,[]);console.log('Sonuç '+pass+'/11, fiziksel kumanda değil (Chromium/source fixture).');
  if(fails.length){console.error(fails.join('\n'));process.exitCode=1;}
  // New pages necessary because lexically scoped game constants cannot be reloaded.
  // The case runner creates a fresh page but reuses the same Chromium process.
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
