/* Native Chromium DOM, real source modules; no physical controller/FPS claim. */
const fs=require('fs'),path=require('path'),cp=require('child_process'),A=require('assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base='5dcf095cf3125657491ef61df9f1f64c0f853bd6';
const read=(f,old=false)=>old?cp.execFileSync('git',['show',base+':'+f],{cwd:root,encoding:'utf8'}):fs.readFileSync(path.join(root,f),'utf8');
const files=['src/js/cekirdek/01a_keyg28.js','src/js/arayuz/11_pad.js','src/js/arayuz/79_input.js','src/js/paket/99zzzzzz_y16.js'];
async function measure(browser,old){
 const p=await browser.newPage({viewport:{width:900,height:480},hasTouch:true}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.setContent('<style>#touch{position:absolute;left:0;top:0;width:320px;height:150px;touch-action:none}#joy{display:none}.hide{display:none!important}#skills{position:absolute;top:200px;left:400px}button{width:50px;height:50px}</style><div id="touch"></div><div id="joy"><i></i></div><div id="padbar" class=""></div><input id="entry"><div id="skills">'+Array.from({length:5},(_,i)=>'<button id="s'+i+'" class="">Skill</button>').join('')+'</div>');
 await p.addScriptTag({content:`
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 let MODE='play',PANEL=null,BOON_OPEN=false,SET={},P={dead:false},PST={h:0,done:0},joyEl=$('#joy');
 let INP={hold:Array(5).fill(false),keys:{},mv:{x:0,z:0},mw:{x:0,z:0},joy:null,pad:null,padAim:false,mAim:false,mDown:false,rDown:false,forceAtk:false,mouse:false};
 const CLK={kind:null},AIMO={i:-1,on:false};function aimShow(){}function vPlay(){}function auInit(){}function hudLayout(){}function msg(){}function esc(x){return x;}
 let gps=[],metric={poll:0,connected:0,values:0,scheduled0:0,scheduled140:0,executed0:0,executed140:0},watch=[],timed=false;
 const makePad=(i,m)=>({id:'pad'+i,index:i,mapping:m,get connected(){metric.connected++;return true},axes:[0,0,0,0],buttons:Array.from({length:18},()=>({pressed:false,value:0})),timestamp:0});
 Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>{metric.poll++;return gps;}});
 const values=Object.values;Object.values=function(o){if(o===INP.keys)metric.values++;return values(o);};
 window.setInterval=(f,ms)=>{if(ms===300)watch.push(f);return 0;};
 const timeout=window.setTimeout.bind(window),clear=window.clearTimeout.bind(window);
 window.setTimeout=(f,ms,...a)=>{if(timed&&(ms===0||ms===140)){metric['scheduled'+ms]++;return timeout(()=>{metric['executed'+ms]++;f(...a);},ms);}return timeout(f,ms,...a);};
 function endTouches(t='touchend',list=[]){dispatchEvent(new TouchEvent(t,{touches:list,bubbles:true}));}
 function down(id,b,type='touch'){b.dispatchEvent(new PointerEvent('pointerdown',{pointerId:id,pointerType:type,bubbles:true}));}
 function up(id,b,type='touch'){b.dispatchEvent(new PointerEvent('pointerup',{pointerId:id,pointerType:type,bubbles:true}));}
 function touch(id,b){return new Touch({identifier:id,target:b,clientX:10,clientY:10});}
 function snap(){return {hold:[...INP.hold],ptr:[...IN9.ptr],joy:INP.joy&&INP.joy.id,keys:{...INP.keys},mv:[INP.mv.x,INP.mv.z]};}
 function reset(){resetTransient9('fixture');PAD.idx=-1;PAD.active=PAD.on=PAD.resume=false;gps=[];INP.mouse=false;INP.hold.fill(false);for(let i=0;i<5;i++)$('#s'+i).classList.remove('on');}
 function disconnect(i){const e=new Event('gamepaddisconnected');Object.defineProperty(e,'gamepad',{value:gps.find(g=>g.index===i)||{index:i}});gps=gps.filter(g=>g.index!==i);dispatchEvent(e);}
 window.parseState=()=>snap();
 `});
 for(const f of files){
  let code=read(f,old);
  if(f.endsWith('_y16.js'))code=code.slice(code.indexOf('function tRec16('));
  await p.addScriptTag({content:code});
 }
 // Fixture button holds drive the same boolean/class ownership as native core
 // pointer handlers; the modules under test provide capture and recovery.
 await p.addScriptTag({content:`
 for(let i=0;i<5;i++){$('#s'+i).addEventListener('pointerdown',e=>{INP.hold[i]=true;$('#s'+i).classList.add('on');});$('#s'+i).addEventListener('pointerup',e=>{INP.hold[i]=false;$('#s'+i).classList.remove('on');});}
 $('#touch').addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){INP.joy={id:e.pointerId};INP.mv.x=.7;INP.mv.z=.2;}});
 window.qa=s=>eval(s);
 `});
 const ev=s=>p.evaluate(s=>qa(s),s);
 const idle=await ev(`reset();metric.poll=metric.values=0;for(let i=0;i<600;i++)watch[0]();({poll:metric.poll,values:metric.values,state:snap()})`);
 const key=await ev(`metric.values=0;for(let i=0;i<50;i++){INP.keys={Digit1:true};INP.hold[1]=true;$('#entry').dispatchEvent(new FocusEvent('focusin',{bubbles:true}));}({values:metric.values,state:snap()})`);
 const readPad=await ev(`reset();gps=Array.from({length:6},(_,i)=>makePad(i,'custom'));metric.connected=metric.poll=0;let got=[];for(let i=0;i<80;i++)got.push(padRead11().index);let count=metric.connected,polls=metric.poll;gps[4]=makePad(4,'standard');({connected:count,poll:polls,same:got.every(x=>x===0),standard:padRead11().index})`);
 const disc=await ev(`reset();gps=[makePad(0,'standard'),makePad(1,'standard')];PAD.idx=0;PAD.active=PAD.on=true;PAD.prev[5]=true;INP.hold[3]=true;metric.poll=0;disconnect(1);({poll:metric.poll,on:PAD.on,active:PAD.active,held:INP.hold[3]})`);
 const dom=await ev(`reset();let mo=new MutationObserver(()=>{});for(let i=0;i<5;i++)mo.observe($('#s'+i),{attributes:true,attributeFilter:['class']});mo.observe($('#padbar'),{attributes:true,attributeFilter:['class']});$('#s0').classList.add('on');$('#padbar').classList.add('on');mo.takeRecords();for(let i=0;i<60;i++)relAll9('fixture');for(let i=0;i<120;i++)padBar(null);({records:mo.takeRecords().length,classes:[...document.querySelectorAll('#skills button,#padbar')].map(b=>b.className),state:snap()})`);
 await ev(`reset();for(const k of ['scheduled0','scheduled140','executed0','executed140'])metric[k]=0;timed=true;for(let i=0;i<20;i++)endTouches();timed=false`);
 await p.waitForTimeout(180);const timers=await ev(`({scheduled0:metric.scheduled0,scheduled140:metric.scheduled140,executed0:metric.executed0,executed140:metric.executed140,state:snap()})`);
 const listener=await ev(`(()=>{let calls=0;const f=()=>calls++;window.addEventListener('keydown',f);$('#entry').addEventListener('keydown',f);$('#entry').removeEventListener('keydown',f);$('#entry').dispatchEvent(new KeyboardEvent('keydown',{key:'a',bubbles:true}));const removed=calls;window.removeEventListener('keydown',f);document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'a',bubbles:true}));return {removed,after:calls};})()`);
 await ev(`reset();endTouches();down(31,$('#s1'));$('#s1').dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[touch(31,$('#s1'))]}))`);
 await p.waitForTimeout(180);const stale=await ev('snap()');
 await ev(`reset();PAD.active=true;PAD.prev[5]=true;INP.hold[3]=INP.hold[2]=true;endTouches()`);
 await p.waitForTimeout(180);const stationary=await ev('snap()');
 await ev(`reset();INP.keys={KeyW:true,Digit1:true};INP.hold[1]=INP.hold[2]=true;endTouches('touchend',[touch(40,$('#touch'))])`);
 await p.waitForTimeout(30);const mixed=await ev('snap()');
 await ev(`reset();down(55,$('#s0'));$('#s0').dispatchEvent(new PointerEvent('lostpointercapture',{pointerType:'touch',pointerId:55,bubbles:true}));down(55,$('#s2'))`);
 await p.waitForTimeout(90);const recapture=await ev('snap()');
 await ev(`reset();down(57,$('#s1'));INP.keys={Digit1:true};$('#s1').dispatchEvent(new PointerEvent('lostpointercapture',{pointerType:'touch',pointerId:57,bubbles:true}));`);
 await p.waitForTimeout(90);const captureKeyboard=await ev('snap()');
 await ev(`reset();down(59,$('#s4'),'pen');endTouches('touchcancel')`);
 await p.waitForTimeout(30);const pen=await ev('snap()');
 await ev(`reset();INP.forceAtk=true;INP.mDown=false`);await p.mouse.move(100,100);const mouse=await ev('({force:INP.forceAtk,mDown:INP.mDown})');
 // Normal same native touch trace through pointer listeners: hold down/release.
 await ev('reset()');const cdp=await p.context().newCDPSession(p);const box=await p.locator('#s2').boundingBox();
 const point={x:box.x+box.width/2,y:box.y+box.height/2,id:2};
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});const nativeDown=await ev('snap()');
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(180);const nativeUp=await ev('snap()');
 A.deepEqual(errors,[]);
 await p.close();return {idle,key,readPad,disc,dom,timers,listener,stale,stationary,mixed,recapture,captureKeyboard,pen,mouse,nativeDown,nativeUp};
}
(async()=>{const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const a=await measure(b,true),n=await measure(b,false);
 function compareState(key){A.deepEqual(a[key].state,n[key].state,key);}
 for(const k of ['idle','key','dom','timers'])compareState(k);
 A.ok(a.idle.poll>n.idle.poll); A.equal(n.idle.poll,0);A.equal(n.key.values,0);A.ok(a.key.values>0);
 A.equal(a.readPad.same,true);A.equal(n.readPad.same,true);A.equal(a.readPad.standard,n.readPad.standard);A.ok(a.readPad.connected>n.readPad.connected);
 A.deepEqual({...a.disc,poll:0},{...n.disc,poll:0});A.deepEqual([a.disc.poll,n.disc.poll],[2,1]);
 A.deepEqual(a.dom.classes,n.dom.classes);A.ok(a.dom.records>n.dom.records);A.equal(n.dom.records,2);
 A.deepEqual([a.timers.scheduled0,n.timers.scheduled0,a.timers.scheduled140,n.timers.scheduled140],[20,1,20,1]);
 A.deepEqual([a.listener.removed,n.listener.removed],[1,0]);
 A.deepEqual([a.stale.hold[1],n.stale.hold[1],n.stale.ptr.includes(31)],[false,true,true]);
 A.deepEqual([a.stationary.hold[3],n.stationary.hold[3],n.stationary.hold[2]],[false,true,false]);
 A.deepEqual([a.mixed.hold[2],n.mixed.hold[2],n.mixed.hold[1]],[true,false,true]);
 A.deepEqual([a.recapture.ptr.includes(55),n.recapture.ptr.includes(55)],[false,true]);
 A.deepEqual([a.captureKeyboard.hold[1],n.captureKeyboard.hold[1]],[false,true]);
 A.deepEqual([a.pen.ptr.includes(59),n.pen.ptr.includes(59),n.pen.hold[4]],[false,true,true]);
 A.deepEqual([a.mouse.force,n.mouse.force],[true,false]);
 A.deepEqual(a.nativeDown,n.nativeDown);A.deepEqual(a.nativeUp,n.nativeUp);A.equal(n.nativeDown.hold[2],true);A.equal(n.nativeUp.hold[2],false);
 console.log(JSON.stringify({metrics:{idle:[a.idle.poll,n.idle.poll],keyAlloc:[a.key.values,n.key.values],padConnectedReads:[a.readPad.connected,n.readPad.connected],disconnectReads:[a.disc.poll,n.disc.poll],domClassMutations:[a.dom.records,n.dom.records],touchTimers:[a.timers.scheduled0+a.timers.scheduled140,n.timers.scheduled0+n.timers.scheduled140],touchZero:[a.timers.scheduled0,n.timers.scheduled0],touchDelay:[a.timers.scheduled140,n.timers.scheduled140]},quality:{listener:[a.listener,n.listener],stale:[a.stale,n.stale],stationary:[a.stationary,n.stationary],mixed:[a.mixed,n.mixed],recapture:[a.recapture,n.recapture],captureKeyboard:[a.captureKeyboard,n.captureKeyboard],pen:[a.pen,n.pen],mouse:[a.mouse,n.mouse]},native:{down:n.nativeDown,up:n.nativeUp}},null,2));console.log('P45-03 INPUT PASS');
 }finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});
