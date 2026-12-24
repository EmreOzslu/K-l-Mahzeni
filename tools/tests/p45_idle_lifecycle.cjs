/* Native DOM + deterministic timer/event scheduler; baseline A/B from exact git base.
   No physical-device FPS inference. Run KM_CHROMIUM=... node tools/tests/p45_idle_lifecycle.cjs */
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),base='4a0cb2316647fe508af33ea4dac31e7fb7ed2c87';
const source=(f,old)=>old?cp.execFileSync('git',['show',base+':src/js/x/'+f],{cwd:root,encoding:'utf8'}):fs.readFileSync(path.join(root,'src/js/x',f),'utf8');
const chromium=process.env.KM_CHROMIUM||'/usr/bin/chromium';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'p45-idle-'));
const init=`
let MODE='play',P={x:0,z:0,cls:'sovalye'},Z={kind:'dungeon',labels:[],enemies:[],inter:[]},TOWN={},PANEL=null,XK='',BOON_OPEN=false,SET={q:'low'},KMVER='b1';
const NET={on:false,peers:[]},T16=(a,b)=>a,$=s=>document.querySelector(s),ON={add(){},off(){}};
let fakeHidden=false;Object.defineProperty(document,'hidden',{get:()=>fakeHidden,configurable:true});
let timerId=0;const timers=new Map(),scheduled=[];
function setInterval(f,ms){const i=++timerId;timers.set(i,{f,ms,repeat:true});scheduled.push({i,f,ms});return i;}
function setTimeout(f,ms){const i=++timerId;timers.set(i,{f,ms,repeat:false});scheduled.push({i,f,ms});return i;}
function clearInterval(i){timers.delete(i);}function clearTimeout(i){timers.delete(i);}
function tick(ms,n=1){for(let k=0;k<n;k++)for(const [id,t] of [...timers])if(t.ms===ms&&timers.has(id)){if(!t.repeat)timers.delete(id);t.f();}}
function vis(h){fakeHidden=h;document.dispatchEvent(new Event('visibilitychange'));}
let styleCalls=0,rectCalls=0,hiddenWrites=0,observeCount=0,disconnectCount=0,badge=1,sorts=0,badgeCalls=0;
const style0=window.getComputedStyle.bind(window),rect0=Element.prototype.getBoundingClientRect;
window.getComputedStyle=function(el){if(el.id==='xqt')styleCalls++;return style0(el);};
Element.prototype.getBoundingClientRect=function(){if(this.id==='xqt')rectCalls++;return rect0.call(this);};
const hiddenDesc=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');Object.defineProperty(HTMLElement.prototype,'hidden',{configurable:true,get:hiddenDesc.get,set(v){if(this.id==='social609'||this.classList.contains('unread609'))hiddenWrites++;return hiddenDesc.set.call(this,v);}});
const NativeRO=window.ResizeObserver;
class ResizeObserver extends NativeRO{observe(...a){observeCount++;return super.observe(...a);}disconnect(){disconnectCount++;return super.disconnect();}}
const sort0=Array.prototype.sort;Array.prototype.sort=function(...a){sorts++;return sort0.apply(this,a);};
function nearestInter(){return null;}function labelBoxes162(){return [];}function renderPanel(){if(PANEL==='set')document.querySelector('#pBody').innerHTML=setHTML();}
function setHTML(){return '';}function openPanel(p){PANEL=p;renderPanel();}function closePanel(){PANEL=null;}
function badges26(){badgeCalls++;return {a:badge};}
const renderer={info:{memory:{geometries:0,textures:0},programs:[]},getContext(){return{getExtension(){return null}}}};
const PA={update(){}},PN={update(){}},HZ64={disp:60,gpu:'Test GPU'};
function updatePlayer(){}function updateEnemies(){}function render(){}function loop(now){updatePlayer();render();}function enterFloor(){}
const initial=[loop,render,updatePlayer,enterFloor];const counts=()=>({style:styleCalls,rect:rectCalls,hidden:hiddenWrites,badge:badgeCalls});
const result={};
function check(ok,label){if(!ok)throw new Error(label);}
`;
const test=`
try{
 // Native foreground geometry: with no bark / desktop, xqt's style is redundant.
 const xqt=$('#xqt'),bark=$('#bark10'),loot=$('#lootlog'),title=$('#ml17');
 const clearCounts=()=>{styleCalls=rectCalls=hiddenWrites=badgeCalls=0;};
 // warm first lifecycle and place social control
 tick(300);tick(600);tick(1000);
 clearCounts();tick(300,100);result.desktop=counts();
 // same visible markup, portrait overlap (xqt measured once for both uses)
 document.body.classList.add('mob','port');bark.style.display='block';
 clearCounts();tick(300,100);result.portrait=counts();
 result.portraitState={bark:bark.classList.contains('hid126'),loot:loot.classList.contains('mv126'),top:loot.style.getPropertyValue('--llt126')};
 document.body.classList.remove('mob','port');bark.style.display='none';tick(300);
 // Repeated unchanged foreground polling and retained visual location
 clearCounts();tick(600,100);tick(1000,100);result.social=counts();
 const native=$('#social609');result.anchor=[native.hidden,native.style.getPropertyValue('--soc609-x'),native.style.getPropertyValue('--soc609-y')];
 // Swap and then reinsert the original menu button, verify no repeated dot nodes/listeners.
 const original=$('#drwb10'),newBtn=document.createElement('button');newBtn.id='drwb10';original.replaceWith(newBtn);tick(1000);
 newBtn.replaceWith(original);tick(1000);
 result.dots=original.querySelectorAll('.unread609').length;
 clearCounts();original.dispatchEvent(new Event('click'));result.clickCalls=badgeCalls;
 badge=2;tick(1000);result.unread=!original.querySelector('.unread609').hidden;
 // Native observation disconnects while inactive and reattaches on return.
 const d0=disconnectCount,o0=observeCount;MODE='title';tick(600);result.observerInactive=disconnectCount-d0;MODE='play';tick(600);result.observerResume=observeCount-o0;
 // Explicit hidden/save timer lifecycle, no background layout work or badging.
 const beforeHidden=timers.size;vis(true);clearCounts();tick(300,20);tick(600,10);tick(1000,6);result.background={before:beforeHidden,active:timers.size,...counts()};
 vis(false);result.resume={active:timers.size,anchor:native.style.getPropertyValue('--soc609-x'),unread:!original.querySelector('.unread609').hidden};vis(false);result.resumeTwice=timers.size;
 // C1 optional diagnostic: cancel discards report expensive sorting, preserves last good report.
 const api=window.KO632,launch=()=>{openPanel('set');$('#cihazStart1050').click();check(api.on,'start report');return scheduled.filter(t=>t.ms===15000).at(-1).f;};
 api.start({stage:'before'});for(let i=0;i<20;i++)loop(100+i*16.7);const saved=api.stop();
 const oldEnd=launch();for(let i=0;i<2000;i++)loop(100+i*16.7);sorts=0;$('#cihazCard1050 button').click();
 result.cancel={sorts,lastPreserved:api.last===saved,restored:initial.every((f,i)=>f===[loop,render,updatePlayer,enterFloor][i]),on:api.on};
 // Reproduce superseded report timeout: a cancelled C1 timer cannot finish the next C1.
 launch();oldEnd();result.staleEnd={on:api.on,download:!![...document.querySelectorAll('#cihazCard1050 button')].find(e=>e.textContent==='JSON indir')};
 if(api.on)$('#cihazCard1050 button').click();else document.querySelector('#cihazCard1050')?.remove();
 // Another diagnostic takes over after explicit external stop. C1's pending poll must not stop it.
 const foreignEnd=launch();api.stop();api.start({stage:'other'});tick(250);foreignEnd();
 result.foreignRun={on:api.on,download:!![...document.querySelectorAll('#cihazCard1050 button')].find(e=>e.textContent==='JSON indir')};
 if(api.on)api.stop();
 // Normal report still complete; visibility interrupts and restores game wrapper.
 if(document.querySelector('#cihazCard1050'))openPanel('inv');launch();for(let i=0;i<60;i++)loop(100+i*16.7);tick(15000);
 result.success={on:api.on,download:!![...document.querySelectorAll('#cihazCard1050 button')].find(e=>e.textContent==='JSON indir'),rendered:api.last?.toplamCizimKaresi,restored:initial.every((f,i)=>f===[loop,render,updatePlayer,enterFloor][i])};
 launch();vis(true);result.visibility={on:api.on,restored:initial.every((f,i)=>f===[loop,render,updatePlayer,enterFloor][i]),reportReady:!![...document.querySelectorAll('#cihazCard1050 button')].find(e=>e.textContent==='JSON indir')};vis(false);
}catch(e){result.error=e.stack;}
document.querySelector('#out').textContent=JSON.stringify(result);
`;
function run(old){
 const html='<!doctype html><meta charset="utf-8"><style>#xqt{position:absolute;top:100px;left:100px;width:100px;height:100px} #bark10{position:absolute;left:130px;top:120px;width:40px;height:20px;display:none} #lootlog{position:absolute;left:110px;top:140px;height:40px;width:90px} #ml17{position:absolute;left:150px;top:5px;width:180px;height:22px} .k17{display:inline-block;width:40px;height:18px}</style><div id="pBody"></div><div id="ml17"><span class="k17">X</span></div><button id="drwb10"></button><div id="xqt">Quest</div><div id="bark10">Bark</div><div id="lootlog">Loot</div><pre id="out">pending</pre><script>'+init+['126_cila.js','609_social_top.js','632_kare_olcum.js','1050_cihaz_raporu.js'].map(f=>source(f,old)).join('\n')+test+'</script>';
 const file=path.join(dir,old?'base.html':'candidate.html');fs.writeFileSync(file,html);
 const output=cp.execFileSync(chromium,['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--dump-dom','file://'+file],{encoding:'utf8',timeout:60000,stdio:['ignore','pipe','pipe']});
 const raw=output.match(/<pre id="out">(.*?)<\/pre>/s)?.[1];assert(raw,'browser output missing');const res=JSON.parse(raw.replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'));assert(!res.error,res.error);return res;
}
try{
 const a=run(true),b=run(false);console.log(JSON.stringify({baseline:a,candidate:b},null,2));
 assert.equal(a.desktop.style,100);assert.equal(b.desktop.style,0);
 assert.equal(a.desktop.rect,100);assert.equal(b.desktop.rect,0);
 assert.equal(a.portrait.style,200);assert.equal(b.portrait.style,100);assert.deepEqual(b.portraitState,a.portraitState);
 assert.equal(a.social.hidden,200);assert.equal(b.social.hidden,0);assert.deepEqual(b.anchor,a.anchor);
 assert.equal(a.dots,2);assert.equal(b.dots,1);assert.equal(a.clickCalls,2);assert.equal(b.clickCalls,1);assert.equal(b.unread,true);
 assert.equal(a.observerInactive,0);assert.equal(b.observerInactive,1);assert.equal(b.observerResume,2);
 assert.equal(b.background.active,0);assert.equal(b.background.style,0);assert.equal(b.background.rect,0);assert.equal(b.background.badge,0);assert.equal(b.resume.active,3);assert.equal(b.resumeTwice,3);
 assert(a.cancel.sorts>0);assert.equal(b.cancel.sorts,0);assert.equal(b.cancel.lastPreserved,true);assert.equal(b.cancel.restored,true);assert.equal(b.cancel.on,false);
 assert.equal(a.staleEnd.on,false);assert.equal(b.staleEnd.on,true);assert.equal(b.staleEnd.download,false);
 assert.equal(a.foreignRun.on,false);assert.equal(b.foreignRun.on,true);assert.equal(b.foreignRun.download,false);
 assert.deepEqual(b.success,{on:false,download:true,rendered:60,restored:true});assert.deepEqual(b.visibility,{on:false,restored:true,reportReady:false});
 console.log('PASS native DOM parity, background lifecycle, diagnostic cancel/report ownership, wrapper restoration');
}finally{fs.rmSync(dir,{recursive:true,force:true});}
