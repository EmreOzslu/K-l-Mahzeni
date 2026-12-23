/* Same-source Chromium label/layout operation audit. No physical FPS claims.
   Pass KM_POL48_BASE for an explicit before checkout; otherwise use recorded fixture proofs. */
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict'),{pathToFileURL}=require('url'),{chromium}=require('playwright');
const root=process.env.KM_POL48_ROOT||path.resolve(__dirname,'../..'),base=process.env.KM_POL48_BASE;
const read=(dir,p)=>fs.readFileSync(path.join(dir,p),'utf8');
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const opts={args:['--no-sandbox','--disable-dev-shm-usage','--no-zygote']};if(process.env.KM_CHROMIUM)opts.executablePath=process.env.KM_CHROMIUM;
function labelCode(dir){const s=read(dir,'src/js/oynanis/08_events.js');return s.slice(s.indexOf('const labelXY08='),s.indexOf('function hideZoneLabels'));}
async function mobileCode(dir){
 let s=read(dir,'src/js/x/612_mobile_selection.js');
 // These are the exact two preceding protected ground-label anchors, then the actual patcher.
 s=s.replace(" const byPriority=(a,b)=>b.p-a.p||a.d-b.d;"," const byPriority=(a,b)=>Number(ASHLOOT46.isProtected(b.o))-Number(ASHLOOT46.isProtected(a.o))||b.p-a.p||a.d-b.d;");
 s=s.replace("   if(d>529||(g&&((SET.hideNormal&&o.it.rar===0)||(SET.pick===3&&!o.it.unid&&o.it.rar<3&&isUpgrade(o.it)<=0)))){labelShow08(o.el,false);continue;}","   if(d>529||ASHLOOT46.hide(o)){labelShow08(o.el,false);continue;}");
 const {patchMobileLootRows35}=await import(pathToFileURL(path.join(dir,'ops/cloudflare/account/mobile-loot-rows.mjs')).href);
 s=patchMobileLootRows35("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');\n"+s);
 // Count the actual transient row literal sites only, without replacing the algorithm.
 if(s.includes('dropPool35')){
  for(const v of ['dropPool35','slotPool35','namePool612','visiblePool612']){
   const a=v+'[i]||('+v+'[i]={})',b=v+'[i]||(metric.rows++,'+v+'[i]={})';
   assert.equal(s.split(a).length,2,v);s=s.replace(a,b);
  }
 }else{
  for(const a of ['drops.push({','const q={x:sx,y:sy,half,ox:r.x,oy:r.y};','names.push({','if(!hit)visible.push({']){
   assert.equal(s.split(a).length,2,a);
   s=s.replace(a,a.startsWith('if(!hit)')?'if(!hit)visible.push((metric.rows++,{':(a.startsWith('const q')?'metric.rows++;'+a:'metric.rows++;'+a));
  }
  s=s.replace('if(!hit)visible.push((metric.rows++,{x,y,height});','if(!hit)visible.push((metric.rows++,{x,y,height}));');
 }
 return s;
}
async function labels(browser,dir,mobile){
 const p=await browser.newPage({viewport:{width:850,height:390}});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.setContent('<div id="labels" style="position:absolute;left:0;top:0"></div>');
 await p.addScriptTag({content:`
  let P={x:0,z:0,dead:false},Z,MODE='play',PANEL=null,frame=0,viewportW=850,viewportH=390;
  const SET={hideNormal:false,pick:1},LBL=document.querySelector('#labels'),metric={abs:0,some:0,classes:0,rows:0};
  const abs=Math.abs, some=Array.prototype.some,cls=DOMTokenList.prototype;
  Math.abs=function(x){metric.abs++;return abs(x);};Array.prototype.some=function(...a){metric.some++;return some.apply(this,a);};
  for(const k of ['add','remove','toggle']){const f=cls[k];cls[k]=function(...a){metric.classes++;return f.apply(this,a);};}
  const dist=(x,z,a,b)=>Math.hypot(x-a,z-b),isUpgrade=o=>(o.id%3)-1,esc=s=>s;
  function toScreen(x,y,z,out){const sx=innerWidth*.5+(x-P.x)*19+Math.sin(frame/29)*10,sy=innerHeight*.5+(z-P.z-y)*13;
   out[0]=sx;out[1]=sy;out[2]=sx>=-20&&sy>=-20&&sx<=innerWidth+20&&sy<=innerHeight+20;}
  function nearestInter(){return Z.near;}
  const ASHLOOT46={isProtected:o=>!!(o?.quest||o?.it?.quest||o?.it?.kind==='quest'||o?.it?.kind==='gear'&&(o.it.rar>=4||o.it.uid)),
   hide(o){if(this.isProtected(o))return false;const g=o.kind==='item'&&o.it?.kind==='gear';return !!(g&&(SET.hideNormal&&o.it.rar===0||SET.pick===3&&!o.it.unid&&o.it.rar<3&&isUpgrade(o.it)<=0));}};
  window.__kmVerifiedSaveScope=true;
  let seed=20261248;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;}
  function make(n,m){LBL.querySelectorAll('.qaDrop,.npc').forEach(e=>e.remove());
   Z={kind:'town',ground:Array.from({length:n},(_,i)=>{const el=document.createElement('div');el.className='qaDrop lbl';el.textContent='Loot '+i;LBL.appendChild(el);
   const it={id:i+1,kind:'gear',rar:i%6,unid:i%9===0,quest:i%17===0};return{el,x:(rnd()-.5)*39,z:(rnd()-.5)*32,kind:i%11?'item':'cur',ck:'exalt',it,g:{position:{y:0}}};}),
   labels:Array.from({length:m},(_,i)=>({x:(rnd()-.5)*40,z:(rnd()-.5)*32,y:1.4,t:'World '+i,sub:i%4?'detail':''})),near:null};}
  function run(n,m,frames,mode){
   document.body.classList.toggle('hud-mob',mode);document.body.classList.toggle('hud-pc',!mode);make(n,m);
   const trace=[],counts={abs:0,some:0,classes:0,rows:0};let ms=0;
   for(frame=0;frame<frames;frame++){
    P.x=Math.sin(frame/19)*4;P.z=Math.cos(frame/31)*3;P.dead=frame%67===0;PANEL=frame%29===0?'inv':null;
    SET.hideNormal=frame%47<15;SET.pick=frame%71<22?3:1;Z.kind=frame%93<61?'town':'dungeon';
    const l=Z.labels[frame%m];Z.near=frame%5?{x:l.x,z:l.z,label:l.t}:null;
    for(const k in metric)metric[k]=0;
    const start=performance.now();updateLabels();ms+=performance.now()-start;
    for(const k in metric)counts[k]+=metric[k];
    trace.push(JSON.stringify([labelXY08,[...LBL.children].map(el=>[el.className,el.style.display,el.style.transform,el.getAttribute('aria-label'),el.dataset.shape612||''])]));
   }
   return {trace,counts,ms};
  }
  `});
 if(mobile)await p.addScriptTag({content:await mobileCode(dir)});
 await p.addScriptTag({content:labelCode(dir)});
 const results=[];
 for(const [n,m,f] of mobile?[[9,12,100],[48,32,180],[90,45,130]]:[[12,8,100],[70,36,180],[140,60,130]]){
  const r=await p.evaluate(([n,m,f,mobile])=>run(n,m,f,mobile),[n,m,f,mobile]);
  results.push({n,m,f,trace:hash(r.trace),counts:r.counts,ms:r.ms});
 }
 assert.deepEqual(errors,[]);await p.close();return results;
}
async function pad(browser,dir){
 const p=await browser.newPage({viewport:{width:850,height:390}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.setContent('<div id="panel" class="hide"></div>');
 let s=read(dir,'src/js/arayuz/31_padnav.js');
 const head=s.slice(0,s.indexOf('/* seç:'));let hint=s.slice(s.indexOf('let PH=null,PHs='),s.indexOf('/* yedekleme'));hint=hint.replace("PH.style.display='none'","PH.style.display=(metric.display++,'none')").replace("PH.style.display=t?'flex':'none'","PH.style.display=(metric.display++,t?'flex':'none')").replace('PH.style.display=v','PH.style.display=(metric.display++,v)');
 await p.addScriptTag({content:`
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let MODE='play',PANEL=null,BOON_OPEN=false,P={dead:false},PAD={active:true},SAR=false,DLG={on:false};function focusables(){return [];}
  const metric={styles:0,rect:0,includes:0,display:0},qStyle=getComputedStyle,qRect=Element.prototype.getBoundingClientRect,qInc=Array.prototype.includes;
  window.getComputedStyle=function(...a){metric.styles++;return qStyle.apply(window,a);};
  Element.prototype.getBoundingClientRect=function(...a){metric.rect++;return qRect.apply(this,a);};
  Array.prototype.includes=function(...a){metric.includes++;return qInc.apply(this,a);};
  const intervals=[];window.setInterval=f=>{intervals.push(f);return intervals.length;};
  for(let i=0;i<40;i++){const e=document.createElement('div');e.id='ov'+i;e.style.cssText='position:fixed;top:20px;left:20px;width:400px;height:260px;z-index:30';if(i%3===0)e.className='hide';if(i%3===1)e.style.opacity=0;if(i===38)e.innerHTML='<button>Open</button>';document.body.appendChild(e);}
  const root=document.createElement('div');root.id='rootQ';root.style.cssText='position:fixed;inset:0;z-index:0';root.className='test';
  for(let i=0;i<250;i++){const e=document.createElement(i%3?'button':'div');e.id='c'+i;e.dataset.act='a';e.style.cssText='width:20px;height:20px;cursor:pointer;display:inline-block';if(i%17===0)e.style.display='none';if(i%13===0)e.disabled=true;root.appendChild(e);}document.body.appendChild(root);
  `});
 await p.addScriptTag({content:head});await p.addScriptTag({content:hint});
 const r=await p.evaluate(()=>{
  const trace=[],result={};
  metric.styles=metric.rect=metric.includes=metric.display=0;
  for(let i=0;i<100;i++){const e=document.getElementById('ov38');e.classList.toggle('hide',i%3===0);trace.push(padOverlay(true)?.id||'');}
  result.overlay={styles:metric.styles,rect:metric.rect};
  metric.styles=metric.rect=metric.includes=0;
  for(let i=0;i<40;i++){document.getElementById('c7').style.display=i%2?'inline-block':'none';trace.push(navCands(document.getElementById('rootQ')).map(e=>e.id));}
  result.nav={styles:metric.styles,rect:metric.rect,includes:metric.includes};
  metric.display=0;
  for(let i=0;i<600;i++){PAD.active=i%150<120;PANEL=i%100<50?'inv':'set';BOON_OPEN=i%80<30;MODE=i%190<140?'play':'title';SAR=i%90<10;intervals[0]();trace.push([PH?.style.display||'',PH?.innerHTML||'']);}
  result.hint={display:metric.display};return{trace,result};
 });
 assert.deepEqual(errs,[]);await p.close();return {trace:hash(r.trace),...r.result};
}
(async()=>{const browser=await chromium.launch(opts);
 try{
  const current={desktop:await labels(browser,root,false),mobile:await labels(browser,root,true),pad:await pad(browser,root)};
  // Frozen hashes/counters from the pre-patch native trace allow a single-checkout regression run.
  const reference={"desktop":[{"n":12,"m":8,"f":100,"trace":"a8bb4a1cb2e9baa4978d51d9be5dd49b426ee81d8606442ec175cb822763f0a0","counts":{"abs":24405,"some":0,"classes":0,"rows":0}},{"n":70,"m":36,"f":180,"trace":"295475022152eb5daa84fb2c05263a55f7c94368916fb1975d7fc3f3a66cbf9b","counts":{"abs":871228,"some":0,"classes":0,"rows":0}},{"n":140,"m":60,"f":130,"trace":"d88a48d0d68f82e6e8b2adbf3a8f67b12c994448970325c83463100473a1f42e","counts":{"abs":2029967,"some":0,"classes":0,"rows":0}}],"mobile":[{"n":9,"m":12,"f":100,"trace":"c802810cc7d982089e068c8fcfe5dc16beb4ca8dda0c93cbb2a89cdaf542be21","counts":{"abs":34140,"some":3116,"classes":3639,"rows":2999}},{"n":48,"m":32,"f":180,"trace":"833cc86ca5e6f035379229bbc3fd7c213736260c6ab7cbddfce864ef88cc88e1","counts":{"abs":604075,"some":5301,"classes":15545,"rows":17677}},{"n":90,"m":45,"f":130,"trace":"bd1c376035554dcccb4d5686b336be2f5d7f921b5619484423409a612f2936e1","counts":{"abs":2446041,"some":2953,"classes":14135,"rows":20370}}],"pad":{"trace":"cfb60f70b817d6917ea207ac96381445e649e7e40de09d922a6bba797324fea6","overlay":{"styles":6766,"rect":2732},"nav":{"styles":12020,"rect":9200,"includes":10000},"hint":{"display":600}}};
  const old=base?{desktop:await labels(browser,base,false),mobile:await labels(browser,base,true),pad:await pad(browser,base)}:reference;
  {
   for(const k of ['desktop','mobile'])assert.deepEqual(current[k].map(r=>r.trace),old[k].map(r=>r.trace),k+' native label parity');
   assert.equal(current.pad.trace,old.pad.trace);
   assert.ok(current.desktop[2].counts.abs<old.desktop[2].counts.abs);
   assert.ok(current.mobile[2].counts.rows<old.mobile[2].counts.rows/20);
   assert.ok(current.mobile[2].counts.some<old.mobile[2].counts.some);
   assert.ok(current.mobile[2].counts.classes<old.mobile[2].counts.classes);
   assert.ok(current.pad.overlay.styles<old.pad.overlay.styles&&current.pad.overlay.rect<old.pad.overlay.rect);
   assert.ok(current.pad.nav.includes<old.pad.nav.includes);
   assert.ok(current.pad.hint.display<old.pad.hint.display);
  }
  console.log(JSON.stringify({old,current}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
