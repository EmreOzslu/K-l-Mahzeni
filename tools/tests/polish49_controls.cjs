/* Native Chromium layout + telegraph fixture; no physical FPS claim. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),crypto=require('crypto'),{chromium}=require('playwright');
const root=process.env.KM_POL49_ROOT||path.resolve(__dirname,'../..'),base=process.env.KM_POL49_BASE;
const read=(d,f)=>fs.readFileSync(path.join(d,f),'utf8'),sum=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const opts={args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote']};if(process.env.KM_CHROMIUM)opts.executablePath=process.env.KM_CHROMIUM;
function between(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j);}
async function focus(browser,dir){
 const p=await browser.newPage({viewport:{width:900,height:600}}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.setContent('<style>.modal,#panel,#boonO{position:absolute;left:0;top:0;width:850px;height:550px}.hide{display:none}button{position:absolute;width:60px;height:30px}</style><div id="dlg"></div><div id="panel"></div><div id="boonO"></div><div id="overlay"></div>');
 const s=read(dir,'src/js/x/131_odak.js');
 await p.addScriptTag({content:`
 const $=k=>document.querySelector(k);let PANEL=null,BOON_OPEN=false,overlay=false,passive=false,device='kb',lang='tr',DLG={on:true},selected=null;
 const metric={style:0,rect:0,translate:0,hypot:0},hy=Math.hypot;
 Math.hypot=function(...a){metric.hypot++;return hy(...a);};
 const padOverlay=()=>overlay?$('#overlay'):null;
 function ovVisible(el){if(!el||el.classList.contains('hide'))return false;metric.style++;const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return false;metric.rect++;const r=el.getBoundingClientRect();return r.width>40&&r.height>40;}
 const navCands=c=>Array.from(c.querySelectorAll('button')),padMark=b=>{selected=b.id;},dev131=()=>device,dlgPassive146=()=>passive,T16=(a,b)=>{metric.translate++;return lang==='tr'?a:b;},skip131=()=>{DLG.on=false;};
 ${between(s,'function ctx131(){','function dlgCtx131()')}
 ${between(s,'function gezSonra131(','/* padMark:')}
 ${between(s,'function ipucu131(){','{const _dn=dlgNext;')}
 window.run=async()=>{
 const modals=[];for(let i=0;i<30;i++){const e=document.createElement('div');e.id='modal'+i;e.className='modal';document.body.append(e);modals.push(e);}
 const states=[];
 for(let f=0;f<300;f++){
  for(let i=0;i<30;i++){const e=modals[i];e.classList.toggle('hide',(i+f)%11===0);e.style.opacity=(i+f)%7===0?'0':'1';}
  PANEL=f%13===0?'inv':null;BOON_OPEN=f%17===0;overlay=f%19===0;
  states.push(ctx131()?.id||null);
  device=['kb','pad','ptr'][Math.floor(f/30)%3];passive=f%97<5;lang=f<150?'tr':'en';
  ipucu131();states.push($('#dlg').innerHTML);
 }
 PANEL=null;BOON_OPEN=false;overlay=false;modals.forEach(m=>m.classList.add('hide'));const c=modals[29];c.classList.remove('hide');c.style.opacity='1';
 for(let i=0;i<100;i++){const b=document.createElement('button');b.id='b'+i;b.style.left=(30+i%10*75)+'px';b.style.top=(30+Math.floor(i/10)*48)+'px';c.append(b);}
 // Actual deferred focus restoration uses live layout; this fixture's callback only records identity.
 for(const [left,top] of [[30,30],[65,31],[105,30],[799,570],[400,250],[10,500]]){gezSonra131(c,{left,top});await new Promise(r=>setTimeout(r,80));states.push(selected);}
 // Native skip button and event handler remain bound.
 device='ptr';passive=false;ipucu131();$('#dlg button').click();states.push(DLG.on);
 return {states,metric};
 };
 `});
 const r=await p.evaluate(()=>run());await p.close();assert.deepEqual(errors,[]);return {...r,hash:sum(r.states)};
}
async function tele(browser,dir){
 const p=await browser.newPage({viewport:{width:900,height:600}}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.setContent('<div id="hud"></div>');
 const s=read(dir,'src/js/x/850_hamle_ongorusu.js'),combat=read(base||dir,'src/js/oynanis/07_combat.js');
 await p.addScriptTag({content:`
 let P={x:0,z:0,hp:100000,es:100,shield:40,dead:false,pdBuff:0,ifr:0,roll:0},Z={kind:'dungeon',tele:[]},MODE='play',PANEL=null,BOON_OPEN=false,NET={},SET={},LANG12='tr';
 const THREE={Vector3:class {set(x,y,z){Object.assign(this,{x,y,z});return this;}project(){this.x*=.03;this.y*=.03;return this;}}},camera={};
 const metric={hits:0,includes:0,includesItems:0,some:0,watchSet:0},inc=Array.prototype.includes,some=Array.prototype.some;
 Array.prototype.includes=function(...a){if(this===Z.tele||this===HAMLE850.S.exits){metric.includes++;metric.includesItems+=this.length;}return inc.apply(this,a);};
 Array.prototype.some=function(...a){if(this===HAMLE850.S.due)metric.some++;return some.apply(this,a);};
 const angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 ${between(combat,'function teleHits(','function updateTele(')}
 const oldHits=teleHits;teleHits=function(...a){metric.hits++;return oldHits(...a);};
 function enemyHitPlayer(src,d,e,k){if(P.ifr){if(P.roll)P.pdBuff=2.5;return 18;}const a=Math.min(P.shield,d);P.shield-=a;const b=Math.min(P.es,d-a);P.es-=b;P.hp-=d-a-b;return 18;}
 function updateTele(dt){for(let i=Z.tele.length-1;i>=0;i--){const o=Z.tele[i];o.t+=dt;if(o.t<o.delay)continue;Z.tele.splice(i,1);if(o.own==='e'&&!(o.src.dead&&o.cancelOnDeath)&&teleHits(o,P.x,P.z)&&!o.blocked)enemyHitPlayer(o.src,o.dmg,o.el,'aoe');}return 42;}
 function hud(){return 73;}
 ${s}
 const oldSet=HAMLE850.S.watch.set;HAMLE850.S.watch.set=function(...a){metric.watchSet++;return oldSet.apply(this,a);};
 window.run=()=>{
  const states=[],H=HAMLE850,srcs=Array.from({length:8},(_,i)=>({x:i*.1,z:.4,boss:true}));let id=0;
  const add=(count,delay)=>{for(let i=0;i<count;i++)Z.tele.push({id:++id,shape:['circle','ring','cone','line'][i%4],x:(i%9)*.09,z:i%3*.17,r:3,r2:.7,ang:0,arc:Math.PI/2,len:5,w:2,own:i%13?'e':'p',delay,t:0,dmg:10,el:'fire',src:srcs[i%8],cancelOnDeath:i%5===0});};
  // Steady loops, crowd exits, empty zone, mixed expiry, deletion, disabled and resumed HUD.
  add(60,10);
  for(let f=0;f<420;f++){
   if(f===140){P.x=5;P.z=5;Z.tele.forEach(o=>o.delay=o.t+.016);}
   if(f===145){P.x=P.z=0;add(64,.5);add(32,6);}
   if(f===155)Z.tele.splice(0,8);
   if(f===160)srcs[1].dead=true;
   if(f===175){P.ifr=1;P.roll=.5;}
   if(f===190){P.ifr=0;P.roll=0;P.x=2;P.z=2;}
   if(f===220){PANEL='inv';}if(f===240)PANEL=null;
   if(f===255){SET.hamle850=false;}if(f===265)SET.hamle850=true;
   if(f===290){Z={kind:'dungeon',tele:[]};P.x=P.z=0;add(36,.6);}
   if(f===340){LANG12='en';add(8,1);}
   const a=updateTele(1/60),b=hud(1/60),q=H.S;
   states.push([a,b,P.hp,P.es,P.shield,P.pdBuff,q.shown?.id||null,q.inside,[...q.watch.keys()].map(o=>o.id),q.last,q.resultT,q.scans,q.writes,q.resolved,q.hits,q.escape,q.absorbed,Z.tele.map(o=>[o.id,o.t]),document.querySelector('#hud').innerHTML]);
  }
  return {states,metric};
 };
 `});
 const r=await p.evaluate(()=>run());await p.close();assert.deepEqual(errors,[]);return {...r,hash:sum(r.states)};
}
(async()=>{const browser=await chromium.launch(opts);try{
 const out={};
 // Frozen pre-change native output hashes allow the gate to run in a single checkout.
 const expected={focus:'31c2951db3af3fe3da464ec07e02cbbe255105a945a172ca893835952216f0b3',tele:'676fd5bfc380524a267ac5446d723facdb93d0b9b389d4f816ac3cbbcc3eebde'};
 for(const [k,fn] of [['focus',focus],['tele',tele]]){const b=base?await fn(browser,base):null,a=await fn(browser,root);if(b)assert.deepEqual(a.states,b.states,k+' native output parity');else assert.equal(a.hash,expected[k],k+' frozen native output parity');out[k]={hash:a.hash,frames:a.states.length,before:b?.metric,after:a.metric};
  if(k==='focus'){assert(a.metric.style<400&&a.metric.rect<400&&a.metric.translate<50&&a.metric.hypot<150);}else{assert(a.metric.hits<10000&&a.metric.includesItems<500&&a.metric.some===0&&a.metric.watchSet<200);}
  if(b){if(k==='focus'){assert(a.metric.style<b.metric.style);assert(a.metric.translate<b.metric.translate);assert(a.metric.hypot<b.metric.hypot);}else{assert(a.metric.hits<b.metric.hits);assert(a.metric.includesItems<b.metric.includesItems);assert(a.metric.some<b.metric.some);assert(a.metric.watchSet<b.metric.watchSet);}}
 }
 console.log(JSON.stringify(out,null,2));
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
