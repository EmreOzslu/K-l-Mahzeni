/* Exact HUD/keyboard source with native Chromium DOM events. Gamepad-consumed
   state and visual viewport notification are fixtures, not physical hardware. */
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{chromium}=require('playwright');
const root=process.env.KM_HUD47_ROOT||path.resolve(__dirname,'../..');
const src=n=>fs.readFileSync(path.join(root,n),'utf8');
const h=src('src/js/arayuz/09b_hud.js'),hud=h.slice(h.indexOf('let HMODE='),h.indexOf('const HGBAR='));
const a=src('src/js/arayuz/99zzz_a11y12.js'),keys=a.slice(a.indexOf('const KB12='),a.indexOf('/* ---- ayarlar paneli satırları ---- */'));
const opts={args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']};if(process.env.KM_CHROMIUM)opts.executablePath=process.env.KM_CHROMIUM;
(async()=>{const browser=await chromium.launch(opts);let page,pass=0;const failures=[],errors=[];
 try{
  const ev=s=>page.evaluate(s=>qa(s),s);
  const test=async(name,run)=>{page=await browser.newPage({viewport:{width:850,height:390},hasTouch:true});page.on('pageerror',e=>errors.push(String(e)));
   await page.setContent(`<style>#touch{position:fixed;inset:0;background:#222}.hide{display:none!important}#rcO{position:fixed;inset:10px;background:#4a4030;overflow:auto;z-index:20}#hud{position:fixed;bottom:0;left:0}</style>
    <div id=touch></div><div id=hud>${['s0','s1','s2','s3','s4','sR','sT','f0','f1','f2','f3','bInv','bSk','bPas'].map(k=>'<button id="'+k+'"><span class="k"></span></button>').join('')}</div><div id=rcO class=hide></div>`);
   await page.addScriptTag({content:`
    const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let APK10=false,MOBILE=true,MODE='play',PANEL=null,HTH=null;
    let P={cls:'sovalye',lvl:1,load:['qa',null,null,null,null],skSeen:['qa'],skLock:true,face:0};const PAD={on:false,active:false,glyph:false,prev:[]},INP={pad:null,padAim:false};
    const SET={kb12:{}},SKILLS={qa:{n:'Kül Vuruşu',ic:'sword',el:'fire',lvl:1}},CLASSES={sovalye:{sk:['qa'],rc:'#fff'}},ICON={sword:'<path d="M0 0"/>',empty:''},ELC={fire:'#f00'},EMBLEM={},HC={};
    const T16=(tr,en)=>tr;const esc=s=>s;let layoutCalls=0,saves=0,seen=[];
    function updatePad(){}function mobLayout(){}function msg(){}function hud09RememberSkills(){}
    function saveSet(){saves++;}function modal(html,bind){const o=$('#rcO');o.innerHTML=html;o.classList.remove('hide');bind?.(o);return o;}
    function modalClose(){$('#rcO').classList.add('hide');}
   `});
   await page.addScriptTag({content:hud});await page.addScriptTag({content:keys});
   await page.addScriptTag({content:`const originalLayout=hudLayout;hudLayout=function(){layoutCalls++;return originalLayout.apply(this,arguments);};window.qa=s=>eval(s);addEventListener('keydown',e=>seen.push([e.code,!!e.__kb12,e.defaultPrevented]));hudLayout();`});
   try{await run();pass++;console.log('PASS',name);}catch(e){failures.push(name+': '+e);console.log('FAIL',name,String(e).slice(0,320));}finally{await page.close();}
  };
  await test('touch on connected controller uses last real device, fresh pad edge switches back',async()=>{
   await ev("PAD.on=PAD.active=PAD.glyph=true;PAD.prev=[true];hudLayout();updatePad()");
   assert.equal(await ev('HMODE'),'pc');await page.touchscreen.tap(300,130);await ev('updatePad()');
   assert.equal(await ev('HMODE'),'mob');
   await ev('PAD.prev=[true,false,true];updatePad()');assert.equal(await ev('HMODE'),'pc');
  });
  await test('controller release is not a new input, mouse shows keyboard labels',async()=>{
   await ev("PAD.on=PAD.active=PAD.glyph=true;INP.pad={x:.8,y:0};hudLayout();updatePad()");
   await page.touchscreen.tap(300,130);await ev('INP.pad=null;updatePad()');assert.equal(await ev('HMODE'),'mob');
   await page.mouse.click(305,130);assert.deepEqual(await ev("[HMODE,$('#s0 .k').textContent]"),['pc','Spc']);
  });
  await test('controller disconnect restores earlier touch layout',async()=>{
   await page.touchscreen.tap(300,130);await ev("PAD.on=PAD.active=PAD.glyph=true;hudLayout();PAD.prev=[true];updatePad()");
   assert.equal(await ev('HMODE'),'pc');await ev("PAD.on=PAD.active=PAD.glyph=false;hudLayout();updatePad()");assert.equal(await ev('HMODE'),'mob');
  });
  await test('mapping immediately updates actual slot and flask hints',async()=>{
   await page.mouse.click(300,130);await ev('kbOpen12()');
   await page.locator('[data-kb12=Space]').click();await page.keyboard.press('KeyU');
   assert.deepEqual(await ev("[SET.kb12.Space,$('#s0 .k').textContent]"),['KeyU','U']);
   await page.locator('[data-kb12=KeyQ]').click();await page.keyboard.press('KeyL');
   assert.deepEqual(await ev("[SET.kb12.KeyQ,$('#f0 .k').textContent]"),['KeyL','L']);
  });
  await test('explicit remap close while armed cannot bind next gameplay key',async()=>{
   await ev('kbOpen12()');await page.locator('[data-kb12=Digit1]').click();await page.locator('[data-kb12x]').click();await page.keyboard.press('KeyY');
   assert.deepEqual(await ev('[KBCAP12,Object.keys(SET.kb12),saves]'),[null,[],0]);
  });
  await test('reset defaults while armed cannot bind next key',async()=>{
   await ev('kbOpen12()');await page.locator('[data-kb12=Digit1]').click();await page.locator('[data-kb12r]').click();await page.keyboard.press('KeyY');
   assert.deepEqual(await ev('[KBCAP12,Object.keys(SET.kb12),saves]'),[null,[],1]);
  });
  await test('external modal close cancels stale remap capture',async()=>{
   await ev('SET.kb12.Space="KeyU";KBM12=kbMap12();kbOpen12()');await page.locator('[data-kb12=Digit1]').click();await ev('modalClose()');
   await page.keyboard.press('KeyU');assert.deepEqual(await ev('[KBCAP12,SET.kb12.Space,SET.kb12.Digit1??null,seen.some(e=>e[0]==="Space"&&e[1])]'),[null,'KeyU',null,true]);
  });
  await test('keyboard repeat / Ctrl modifier do not accidentally capture mapping',async()=>{
   await page.keyboard.down('KeyY');await ev('kbOpen12()');await page.locator('[data-kb12=Digit1]').click();await page.keyboard.down('KeyY');
   assert.deepEqual(await ev('[KBCAP12,Object.keys(SET.kb12)]'),['Digit1',[]]);await page.keyboard.up('KeyY');
   await page.keyboard.down('Control');await page.keyboard.press('KeyU');await page.keyboard.up('Control');
   assert.deepEqual(await ev('[KBCAP12,Object.keys(SET.kb12)]'),['Digit1',[]]);await page.keyboard.press('KeyU');
   assert.deepEqual(await ev('[KBCAP12,SET.kb12.Digit1]'),[null,'KeyU']);
  });
  await test('remapped browser shortcut not prevented / not converted to a cast',async()=>{
   await ev('SET.kb12.Space="KeyU";KBM12=kbMap12();seen=[]');
   await page.keyboard.down('Control');await page.keyboard.press('KeyU');await page.keyboard.up('Control');
   assert.equal(await ev("seen.some(e=>e[0]==='Space'&&e[1])"),false);
   await page.keyboard.press('KeyU');assert.equal(await ev("seen.some(e=>e[0]==='Space'&&e[1])"),true);
  });
  await test('visual viewport resize schedules HUD refresh on non-Android web',async()=>{
   await page.waitForTimeout(140);await ev('layoutCalls=0;visualViewport.dispatchEvent(new Event("resize"))');await page.waitForTimeout(160);
   assert.ok(await ev('layoutCalls>=1'));
  });
  await test('continuous resize stream refreshes before final event',async()=>{
   const r=await ev("(async()=>{layoutCalls=0;for(let i=0;i<14;i++){reflowHud(260);await new Promise(r=>setTimeout(r,40));}return layoutCalls;})()");
   assert.ok(r>=1,r);
  });
  await test('screen reader names equipped skill, empty slot and actual flasks',async()=>{
   assert.deepEqual(await ev("['s0','s1','f0','f1'].map(id=>document.getElementById(id).getAttribute('aria-label'))"),['Kül Vuruşu','Boş beceri yuvası 2','Can iksiri','Kaynak iksiri']);
  });
  assert.deepEqual(errors,[]);console.log('Result: '+pass+'/12');if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}
  // Optional actual generated game: native CSS hit tests, with a synthetic local
  // player and no account, real save or physical display assumptions.
  if(process.env.KM_HUD47_HTML){
   let game=fs.readFileSync(process.env.KM_HUD47_HTML,'utf8');const cut=game.lastIndexOf('})();');assert.ok(cut>0);
   game=game.slice(0,cut)+'window.qa47=s=>eval(s);'+game.slice(cut);
   const url='http://127.0.0.1:37282/';page=await browser.newPage({viewport:{width:640,height:290},hasTouch:true,serviceWorkers:'block'});
   const errs=[];page.on('pageerror',e=>errs.push(String(e)));
   await page.route('**/*',r=>r.request().url()===url?r.fulfill({body:game,contentType:'text/html; charset=utf-8'}):r.abort());
   if(page.routeWebSocket)await page.routeWebSocket('**/*',()=>{});
   await page.addInitScript(()=>{localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);});
   await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});await page.waitForFunction("typeof qa47==='function'");
   const full=s=>page.evaluate(s=>qa47(s),s);
   await full("for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))e.style.setProperty('display','none','important');MODE='play';PANEL=null;P=newPlayer('sovalye','QA');P.lvl=30;Z=newZone('dungeon',{act:0,floor:1,ff:1,alvl:1});P.x=3;P.z=3;document.querySelector('#hud').classList.remove('hide');document.body.classList.add('mob');hudLayout();true");
   const cases=[[568,320,'pc',22],[640,290,'pc',0],[640,290,'pc',22],[850,390,'pc',0],[940,480,'pc',22],[1180,820,'pc',0],[640,290,'mob',22],[568,320,'mob',0],[851,393,'mob',22]];
   for(const [width,height,mode,safe] of cases){
    await page.setViewportSize({width,height});await page.waitForTimeout(360);
    await full("document.documentElement.style.setProperty('--sl','"+safe+"px');document.documentElement.style.setProperty('--sr','"+safe+"px');hudSetInput476('"+mode+"');hudLayout();true");
    await page.waitForTimeout(120);
    const misses=await full("(()=>{const ids=['s0','s1','s2','s3','s4','sR','sT','f0','f1','oH','oM','bInv','bSk','bPas','drwb10','mm','kmver'],lost=[];for(const id of ids){const e=document.getElementById(id);if(!e)continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!r.width||!r.height||s.display==='none'||s.visibility==='hidden')continue;const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(!hit||!(e===hit||e.contains(hit))||r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight)lost.push([id,hit?.closest('[id]')?.id]);}return lost;})()");
    assert.deepEqual(misses,[],JSON.stringify({width,height,mode,safe,misses}));console.log('PASS native geometry',width,height,mode,'safe',safe);
   }
   assert.deepEqual(errs,[]);await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
