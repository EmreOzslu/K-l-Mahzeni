/* Real Chromium canvas/DOM + actual x114/x115 modules. Run from repo:
  KM_CHROMIUM=/path/to/chrome node tools/tests/p45_02_nav.cjs [baseline checkout]
  If baseline omitted, use P45 package 01 commit as A. */
const {readFileSync}=require('node:fs'),{execFileSync}=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base=process.argv[2];
const files=['src/js/x/114_harita.js','src/js/x/115_takip.js'];
const sources=files.map(f=>[base?readFileSync(path.join(base,f),'utf8'):execFileSync('git',['show','599174ffc434f3cf2d2e5abbb9e458c9422e48b7:'+f],{cwd:root,encoding:'utf8'}),readFileSync(path.join(root,f),'utf8')]);
(async()=>{const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
const page=await b.newPage({viewport:{width:900,height:690},deviceScaleFactor:1});
await page.setContent('<style>#map114 canvas{width:420px;height:420px}#map114{position:absolute;left:10px;top:8px}</style><div id="xqt"></div>');
const results=await page.evaluate((src)=>{
 const fixture=`
 let MODE='play',PANEL=false,fakeTime=0,P={x:12.5,z:15.5,face:.2,tk115:1,qtrack:false,qd:{L:[]}},Z,CLK={kind:null},pad=null,goal=null,msgs=[],goCount=0,stepsCount=0,reads=0;
 const XTICK=[],PERSIST=[],performance={now:()=>fakeTime},t18=(a,b)=>a,sfx=()=>{},msg=s=>msgs.push(s),ringFx=()=>{},esc=x=>String(x),X0=()=>{},qTracker0=()=>{};
 let qTracker=qTracker0;
 const $=s=>document.querySelector(s),navGoal11=()=>goal,astar=(x,z,tx,tz)=>{goCount++;return [{x:tx,z:tz}]};
 const clock=globalThis.performance,NativeU8=globalThis.Uint8Array,NativeI32=globalThis.Int32Array;
 let typed=0;
 const Uint8Array=new Proxy(NativeU8,{construct(t,args){typed++;return Reflect.construct(t,args)}}),Int32Array=new Proxy(NativeI32,{construct(t,args){typed++;return Reflect.construct(t,args)}});
 Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>{reads++;return pad?[null,pad,null,null]:[null,null,null,null]}});
 function makeZone(w,h){
  const grid=new NativeU8(w*h),seen=new NativeU8(w*h).fill(1),inter=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;grid[k]=(x%11===0&&y%7!==4)||(y%12===0&&x%9!==3)?1:0;if((x+2*y)%41===0)seen[k]=0}
  for(let i=1;i<=28;i++)inter.push({x:(i*7)%w+.5,z:(i*13)%h+.5,kind:i%4===0?'portal':'shrine'});
  return {kind:'dungeon',W:w,H:h,grid,seen,inter,enemies:[]};
 }
 Z=makeZone(88,70);goal={x:30.5,z:20.5};
 function advance(dt){fakeTime+=dt*1000;for(const f of XTICK)f(dt)}
 function stepCount(a){stepsCount++;return a}
 `;
 function run(s,action){
  const runNative=new Function(fixture+s[0]+'\n'+s[1]+'\n'+action);
  try{return runNative()}finally{document.querySelector('#map114')?.remove()}
 }
 const proto=CanvasRenderingContext2D.prototype,oldFill=proto.fillRect,oldDraw=proto.drawImage;
 let counts;
 proto.fillRect=function(...a){counts.fills++;return oldFill.apply(this,a)};
 proto.drawImage=function(...a){counts.images++;return oldDraw.apply(this,a)};
 const frames=`
 mapOpen114();MAP114.pad=1;MAP114.cur={x:24.25,z:31.4};MAP114.dest={x:9.5,z:9.5};CLK.kind='move';CLK.goal=MAP114.dest;
 const out=[];
 for(let i=0;i<18;i++){
  P.x=12.5+i*.21;P.z=15.5+i*.15;P.face=i*.24;fakeTime=i*177;
  if(i===6)Z.seen[4*Z.W+29]^=1;
  if(i===10)Z.grid[16*Z.W+39]^=1;
  if(i===14){MAP114.cv.style.width='390px';MAP114.cv.style.height='390px';mapSize114()}
  mapDraw114();out.push(MAP114.cx.getImageData(0,0,MAP114.cv.width,MAP114.cv.height).data)
 }
 mapClose114();return out;`;
 const aSrc=[src[0][0],src[1][0]],bSrc=[src[0][1],src[1][1]];
 let a,b,ac,bc,channels=0,mismatch=0,samples=[],perFrame=[];
 try{
  counts={fills:0,images:0};a=run(aSrc,frames);ac=counts;
  counts={fills:0,images:0};b=run(bSrc,frames);bc=counts;
  for(let i=0;i<a.length;i++){if(a[i].length!==b[i].length)throw Error('canvas size');channels+=a[i].length;let n=0;for(let j=0;j<a[i].length;j++)if(a[i][j]!==b[i][j]){mismatch++;n++;if(samples.length<20)samples.push([i,j,a[i][j],b[i][j]])}perFrame.push(n)}
 }finally{proto.fillRect=oldFill;proto.drawImage=oldDraw}
 const timing=`
 mapOpen114();for(let i=0;i<8;i++)mapDraw114();
 // A GPU/CPU canvas readback after each redraw forces paint completion in both runs.
 let start=clock.now();for(let i=0;i<90;i++){fakeTime=i*40;P.x=12.5+i*.12;mapDraw114();MAP114.cx.getImageData(12,12,1,1)}const ms=clock.now()-start;
 mapClose114();return ms;`;
 const drawMs=[];for(let k=0;k<3;k++){if(k%2===0)drawMs.push([run(aSrc,timing),run(bSrc,timing)]);else{const m=run(bSrc,timing);drawMs.push([run(aSrc,timing),m])}}
 const route=`
 const data=[],fixtures=[];
 for(let i=0;i<60;i++){let w=40+i%6*7,h=35+i%3*9;const zone=makeZone(w,h);zone.grid[1*w+1]=0;zone.seen.fill(1);for(let k=0;k<10;k++)zone.seen[(i*13+k*113)%(w*h)]=0;fixtures.push(zone)}
 P.x=P.z=1.5;
 for(const zone of fixtures){Z=zone;data.push(tkFrontier115())}
 Z={kind:'dungeon',W:96,H:96,grid:new NativeU8(9216),seen:new NativeU8(9216).fill(1),inter:[],enemies:[]};Z.seen[9215]=0;P.x=P.z=1.5;
 typed=stepsCount=0;const t=clock.now();for(let i=0;i<40;i++)data.push(tkFrontier115());const ms=clock.now()-t;return {data,typed,stepsCount,ms};`;
 const plainA=run(aSrc,route),plainB=run(bSrc,route);
 // Count the exact neighbor-array expression evaluations separately from timing.
 const instrA=[aSrc[0],aSrc[1].replaceAll('for(const d of [1,-1,W,-W])','for(const d of stepCount([1,-1,W,-W]))')];
 const instrB=[bSrc[0],bSrc[1].replace('steps=[1,-1,W,-W]','steps=stepCount([1,-1,W,-W])')];
 const ia=run(instrA,route),ib=run(instrB,route);
 const padAction=`
 mapOpen114();pad={index:0,id:'pad-a',connected:true,axes:[.7,.4],buttons:Array.from({length:17},()=>({pressed:false}))};
 reads=0;const start=clock.now();for(let i=0;i<120;i++)advance(.016);const ms=clock.now()-start;
 const pos={...MAP114.cur};pad.axes=[0,0];advance(.016);pad.buttons[0].pressed=true;advance(.016);const route={kind:CLK.kind,goal:CLK.goal,goCount};return {reads,ms,pos,route};
 `;
 const pa=run(aSrc,padAction),pb=run(bSrc,padAction);
 const nearest=`
 let cellReads=0,data=[];
 for(let i=0;i<160;i++){
  Z=makeZone(36,42);const g=new NativeU8(Z.W*Z.H).fill(1),s=Z.seen.fill(1),x=i%4===0?1.5:18.5,z=i%5===0?1.5:20.5;
  for(let j=0;j<i%5;j++){let dx=(i*13+j*7)%13-6,dz=(i*17+j*11)%13-6,k=(Math.floor(z)+dz)*Z.W+Math.floor(x)+dx;if(k>=0&&k<g.length)g[k]=0}
  Z.grid=new Proxy(g,{get(t,k){if(typeof k==='string'&&Number.isInteger(+k)&&k!=='')cellReads++;return Reflect.get(t,k,t)}});
  CLK={kind:null};msgs=[];mapGo114(x,z);data.push({goal:CLK.goal||null,msgs})
 }
 return {cellReads,data};
 `;
 const na=run(aSrc,nearest),nb=run(bSrc,nearest);
 const tracker=`
 let access=0;P.qd.L=Array.from({length:70},(_,i)=>({n:'q{x}',x:10,p:i%9,get done(){access++;return i%3===0}}));
 const t=clock.now(),data=[];for(let i=0;i<600;i++)data.push(tkRows115());return {access,ms:clock.now()-t,data};
 `;
 const ta=run(aSrc,tracker),tb=run(bSrc,tracker);
 const guard=`
 const checks={};fakeTime=100;mapOpen114();const cv=MAP114.cv;
 function pix(){return MAP114.cx.getImageData(0,0,cv.width,cv.height).data}
 function delta(a,b){let n=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++;return n}
 // Invalid x can alias a valid seen tile and leak a diamond inside margin.
 const p0=pix();Z.inter.push({x:-.5,z:15.5,kind:'portal'});mapDraw114();checks.invalidMarkerNoPixels=delta(p0,pix())===0;Z.inter.pop();
 // Canvas temporarily zero-sized while layout changes must not destroy backing.
 const oldWidth=cv.width;cv.style.width='0px';checks.zeroWidthKeepsBacking=!mapSize114()&&cv.width===oldWidth;cv.style.width='420px';mapSize114();mapDraw114();
 // CSS rectangular canvas: inverse transform of y uses height, not width.
 cv.style.height='210px';const rect=cv.getBoundingClientRect(),wx=13.5,wz=16.5;
 Z.grid[16*Z.W+13]=0;Z.seen[16*Z.W+13]=1;
 cv.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,isPrimary:true,button:0,clientX:rect.left+(MAP114.ox+wx*MAP114.s)*rect.width/cv.width,clientY:rect.top+(MAP114.oy+wz*MAP114.s)*rect.height/cv.height}));
 checks.rectangularPointer=CLK.goal?.x===wx&&CLK.goal?.z===wz;
 mapOpen114();const oldZone=Z;Z=makeZone(88,70);const before=goCount;mapGo114(9.5,9.5);checks.staleMapRejected=goCount===before&&!MAP114.on;
 Z=oldZone;mapOpen114();const beforeStale=pix();Z=makeZone(88,70);Z.grid.fill(1);mapDraw114();checks.staleMapDrawNoPixels=delta(beforeStale,pix())===0;
 mapClose114();Z=oldZone;mapOpen114();const b0=goCount;
 pad={index:0,id:'pad-a',connected:true,axes:[.3,0],buttons:Array.from({length:17},()=>({pressed:false}))};advance(.016);pad.axes=[0,0];advance(.016);pad=null;advance(.016);
 pad={index:1,id:'pad-b',connected:true,axes:[0,0],buttons:Array.from({length:17},(_,i)=>({pressed:i===0}))};advance(.016);
 checks.heldReconnectIgnored=MAP114.on&&goCount===b0;
 pad.buttons[0].pressed=false;advance(.016);pad.buttons[0].pressed=true;advance(.016);
 checks.releasedReconnectWorks=!MAP114.on&&goCount===b0+1;
 const oldP=P;P=null;try{checks.noPlayer=tkFrontier115()===null;tkGo115('q')}catch(e){checks.noPlayer=false}P=oldP;
 Z=makeZone(35,35);Z.grid=new NativeU8(10);Z.seen.fill(1);Z.seen[4]=0;P.x=P.z=.5;checks.truncatedGrid=tkFrontier115()===null;
 Z=oldZone;P.qd.L=[null,{done:1},{done:0,n:'q{x}',x:2,p:1}];try{const qrows=tkRows115();checks.questNullRow=qrows.done===1&&qrows.h.includes('q2')}catch(e){checks.questNullRow=false}
 Z=null;try{tkGo115('q');checks.noZone=true}catch(e){checks.noZone=false}
 return checks;`;
 const oldGuards=run(aSrc,guard),guards=run(bSrc,guard);
 return {canvas:{frames:a.length,channels,mismatch,samples,perFrame,old:ac,new:bc,drawMs},bfs:{exact:JSON.stringify(plainA.data)===JSON.stringify(plainB.data),old:plainA.typed,new:plainB.typed,oldMs:plainA.ms,newMs:plainB.ms,oldSteps:ia.stepsCount,newSteps:ib.stepsCount},pad:{old:pa,new:pb},nearest:{exact:JSON.stringify(na.data)===JSON.stringify(nb.data),old:na.cellReads,new:nb.cellReads},tracker:{exact:JSON.stringify(ta.data)===JSON.stringify(tb.data),oldReads:ta.access,newReads:tb.access,oldMs:ta.ms,newMs:tb.ms},oldGuards,guards};
 },sources);
 console.log(JSON.stringify(results,null,2));
 assert.equal(results.canvas.mismatch,0);assert.equal(results.canvas.new.fills,results.canvas.old.fills);
 assert.equal(results.bfs.exact,true);assert(results.bfs.new<results.bfs.old);assert(results.bfs.newSteps<results.bfs.oldSteps);
 assert.deepEqual(results.pad.old.pos,results.pad.new.pos);assert.deepEqual(results.pad.old.route,results.pad.new.route);assert(results.pad.new.reads<results.pad.old.reads);
 assert(results.nearest.exact);assert(results.nearest.new<results.nearest.old);assert(results.tracker.exact);assert(results.tracker.newReads<results.tracker.oldReads);
 assert(Object.values(results.guards).every(Boolean));
 for(const [k,v] of Object.entries(results.oldGuards))if(k!=='releasedReconnectWorks')assert.equal(v,false,k+' must reproduce baseline defect');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
