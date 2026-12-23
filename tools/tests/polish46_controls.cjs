/* Native Chromium DOM input fixture; exact game's click path, collision and context
   wrappers execute on deterministic small room grids. Not a physical device test. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=process.env.KM_CLICK_ROOT||path.resolve(__dirname,'../..'),fallback=process.env.KM_CLICK_FALLBACK||root;
const src=n=>fs.readFileSync(path.join(fs.existsSync(path.join(root,n))?root:fallback,n),'utf8');
const raw=src('src/js/arayuz/10b_click.js'),world=src('src/js/dunya/06_world.js');
const collision=world.slice(world.indexOf('const cellAt='),world.indexOf('const projWall='));
const opts={args:['--no-sandbox','--disable-dev-shm-usage']};
if(process.env.KM_CHROMIUM)opts.executablePath=process.env.KM_CHROMIUM;
(async()=>{
 const b=await chromium.launch(opts);
 try{
  let page,passes=0;const fails=[],errors=[];
  const ev=s=>page.evaluate(s=>qa(s),s);
  const test=async(name,fn)=>{
   page=await b.newPage({viewport:{width:480,height:300}});page.on('pageerror',e=>errors.push(String(e)));
   await page.setContent('<style>body{margin:0}#touch{position:fixed;inset:0;background:#222}#ui{position:fixed;left:110px;top:90px;width:45px;height:30px;z-index:2}</style><div id="touch"></div><button id="ui" hidden>HUD</button>');
   await page.addScriptTag({content:`
    const dist=(x,z,a,c)=>Math.hypot(x-a,z-c),lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
    let MODE='play',PANEL=null,P={x:1.5,z:1.5,face:0,load:[null]},Z;
    const INP={mouse:true,mw:{x:1.5,z:1.5},mDown:false,rDown:false,forceAtk:false,auto0:false,lockE:null};
    const SKILLS={},calls={rings:[],inter:0,ground:0,astar:0};let T=0;
    function zone(wall){const W=12,H=8,grid=Array.from({length:W*H},(_,i)=>i%W===0||i%W===W-1||i<W||i>=(H-1)*W||wall&&i%W===5?1:0);return{W,H,grid,enemies:[],inter:[],ground:[]};}
    Z=zone(false);
    function switchZone(z,pos){Z=z;P.x=pos.x;P.z=pos.z;}
    function openPanel(k){PANEL=k;}function modal(){PANEL='modal';}function pickup(){calls.ground++;}
    function ringFx(x,z){calls.rings.push([x,z]);}function losClear(){return true;}function wellNear21(){return false;}
    const scene={add(){}},THREE={RingGeometry:class{},MeshBasicMaterial:class{constructor(){this.color={setHex(){}}}},Mesh:class{constructor(g,m){this.material=m;this.rotation={};this.position={set(){}};this.scale={setScalar(){}}}}};
    function toScreen(x,h,z,out){out[0]=100+x*10;out[1]=85+z*10;out[2]=true;}
    function target(x,z){return{x,z,r:.4,rar:1,d:{sc:1}};}
    `});
   await page.addScriptTag({content:collision});await page.addScriptTag({content:raw});
   await page.addScriptTag({content:`
    const routeProbe=astar;astar=function(){calls.astar++;return routeProbe.apply(this,arguments);};
    function click(x,z,held=false){INP.mw={x,z};INP.mDown=held;clickWorld({shiftKey:false});}
    addEventListener('pointermove',e=>{INP.cx=e.clientX;INP.cy=e.clientY;hoverUpdate();});
    window.qa=s=>eval(s);
   `});
   try{await fn();passes++;console.log('PASS',name);}catch(e){fails.push(name+': '+e);console.log('FAIL',name,String(e).slice(0,360));}finally{await page.close();}
  };
  await test('invalid world click does not walk or paint false destination',async()=>{
   assert.deepEqual(await ev("click(99,5);[clickSteer(.016),calls.rings.length,CLK.kind]"),[null,0,null]);
  });
  await test('unreachable disconnected cells do not push into wall',async()=>{
   assert.deepEqual(await ev("Z=zone(true);click(9.5,3.5);[clickSteer(.016),CLK.kind]"),[null,null]);
  });
  await test('blocked target stops at safe resolved end even held/released',async()=>{
   const r=await ev("Z=zone(true);click(5.5,2.5,true);const end=CLK.path.at(-1);P.x=end.x;P.z=end.z;clickSteer(.016);const v=clickSteer(.016);INP.mDown=false;[v,clickSteer(.016),CLK.kind,blocked(P.x,P.z,.3),calls.rings[0]]");
   assert.deepEqual(r,[null,null,null,false,[4.5,2.5]]);
  });
  await test('stationary mouse hold does not replan; changed target does',async()=>{
   const r=await ev("click(8.5,3.5,true);for(let i=0;i<60;i++)clickSteer(.016);const count=calls.astar;INP.mw={x:9.5,z:4.5};clickSteer(.3);[count,calls.astar,CLK.goal.x,CLK.goal.z]");
   assert.deepEqual(r,[1,2,9.5,4.5]);
  });
  await test('unreachable enemy held does not run A* every tick',async()=>{
   const r=await ev("Z=zone(true);const e=target(9.5,3.5);Z.enemies=[e];HOV=e;click(9.5,3.5,true);let moves=0;for(let i=0;i<60;i++)if(clickSteer(.016))moves++;[calls.astar,moves,INP.auto0]");
   assert.ok(r[0]>=2&&r[0]<=4,r);assert.deepEqual(r.slice(1),[0,false]);
  });
  await test('hidden/removed hostile is not chased or auto-cast',async()=>{
   const r=await ev("const e=target(2.5,1.5);Z.enemies=[e];HOV=e;click(2.5,1.5,true);e.hidden=true;const a=[clickSteer(.016),INP.auto0,CLK.kind];e.hidden=false;HOV=e;click(2.5,1.5,true);Z.enemies=[];[a,[clickSteer(.016),INP.auto0,CLK.kind]]");
   assert.deepEqual(r,[[null,false,null],[null,false,null]]);
  });
  await test('hidden/removed interaction cannot activate',async()=>{
   const r=await ev("const o={x:2,z:1.5,r:2,act(){calls.inter++}};Z.inter=[o];HOVI=o;click(2,1.5);o.hidden=true;clickSteer(.016);o.hidden=false;HOVI=o;click(2,1.5);Z.inter=[];clickSteer(.016);[calls.inter,CLK.kind]");
   assert.deepEqual(r,[0,null]);
  });
  await test('zone change cancels route and held mouse action',async()=>{
   await ev("click(8.5,3.5,true);INP.rDown=true;switchZone(zone(false),{x:1.5,z:1.5})");
   assert.deepEqual(await ev("[CLK.kind,INP.mDown,INP.rDown,clickSteer(.016)]"),[null,false,false,null]);
  });
  await test('panel and modal cancel manual intent; map itinerary stays',async()=>{
   const r=await ev("click(8.5,3.5,true);openPanel('inv');const manual=[CLK.kind,INP.mDown];PANEL=null;click(8.5,3.5,true);modal();const md=[CLK.kind,INP.mDown];PANEL=null;CLK.kind='move';CLK.goal={x:8.5,z:3.5};CLK.path=astar(P.x,P.z,8.5,3.5);CLK.pi=0;const before=CLK.path;openPanel('inv');[manual,md,CLK.kind,before===CLK.path]");
   assert.deepEqual(r,[[null,false],[null,false],'move',true]);
  });
  await test('real mouse crossing HUD cannot hover through it; reentry restores',async()=>{
   await ev("Z.enemies=[target(2.5,1.5)]");
   await page.mouse.move(125,100);assert.equal(await ev("!!HOV"),true);
   await page.locator('#ui').evaluate(el=>el.hidden=false);await page.mouse.move(127,101);
   assert.equal(await ev("!!HOV"),false);
   await page.locator('#ui').evaluate(el=>el.hidden=true);await page.mouse.move(126,100);
   assert.equal(await ev("!!HOV"),true);
  });
  await test('normal open path, interaction and pickup parity',async()=>{
   const r=await ev("click(8.5,3.5);const a=clickSteer(.016);P.x=8.5;P.z=3.5;clickSteer(.016);const done=CLK.kind;P.x=1.5;P.z=1.5;const o={x:2,z:1.5,r:2,act(){calls.inter++}};Z.inter=[o];HOVI=o;click(2,1.5);clickSteer(.016);const item={x:2,z:1.5};Z.ground=[item];walkToGround(item);clickSteer(.016);[a,done,calls.inter,calls.ground]");
   assert.ok(r[0][0]>.8);assert.deepEqual(r.slice(1),[null,1,1]);
  });
  assert.deepEqual(errors,[]);console.log('Result:',passes+'/11');if(fails.length){console.error(fails.join('\n'));process.exitCode=1;}
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
