/* P45-02 · gerçek zamanlayıcı modülü, kontrollü saat/RAF/MessageChannel A/B. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process'),path=require('node:path');
const file='src/js/cekirdek/01_a_zaman700.js';
const old=cp.execFileSync('git',['show','599174ffc434f3cf2d2e5abbb9e458c9422e48b7:'+file],{encoding:'utf8'}),fresh=fs.readFileSync(file,'utf8');
function scenario(src,search='',dimensions=true){
 let now=0,ids=0,posts=0,reads=0,errors=[],r=[],m=[],timers=new Map(),events=new Map(),width=800,height=600;
 const on=(k,f)=>{if(!events.has(k))events.set(k,[]);events.get(k).push(f);};
 const doc={hidden:false,addEventListener:on};
 const channel=function(){this.port1={};this.port2={postMessage:()=>{posts++;m.push(()=>this.port1.onmessage());}};};
 const ctx={location:{search},document:doc,performance:{now:()=>now},MessageChannel:channel,
   setInterval:(f,ms,...a)=>{const n=++ids;timers.set(n,()=>f(...a));return n;},
   clearInterval:id=>timers.delete(id|0),clearTimeout:id=>timers.delete(id|0),setTimeout:(f,ms,...a)=>{const n=++ids;timers.set(n,()=>f(...a));return n;},
   requestAnimationFrame:f=>r.push(f),addEventListener:on,reportError:e=>errors.push(e.message)};
 ctx.window=ctx;ctx.Window=function(){};ctx.visualViewport={addEventListener:on};
 Object.defineProperty(ctx,'innerWidth',{configurable:dimensions,get:()=>{reads++;return width;}});
 Object.defineProperty(ctx,'innerHeight',{configurable:dimensions,get:()=>{reads++;return height;}});
 vm.createContext(ctx);vm.runInContext(src+'\n;globalThis.state=ZAMAN700;',ctx);
 return {ctx,doc,timers,events,errors,get pending(){return m.length;},get posts(){return posts;},get reads(){return reads;},
  get queued(){return ctx.state.Q.size??ctx.state.Q.length;},
  fire:id=>{const f=timers.get(id);if(f)f();},step:(ms=1000/60,flush=true)=>{now+=ms;const current=r;r=[];for(const f of current)f(now);if(flush){while(m.length){try{m.shift()();}catch(e){errors.push(e.message);}}}},
  flush:()=>{while(m.length){try{m.shift()();}catch(e){errors.push(e.message);}}},
  advance:ms=>{now+=ms;},resize:(w,h)=>{width=w;height=h;for(const f of events.get('resize')||[])f();},
  hidden:v=>{doc.hidden=v;for(const f of events.get('visibilitychange')||[])f();}};
}
function idle(src,dimensions=true){const h=scenario(src,'',dimensions);for(let i=0;i<600;i++)h.step();return {posts:h.posts,reads:h.reads,queue:h.queued};}
const oa=idle(old),na=idle(fresh),ob=idle(old,false),nb=idle(fresh,false);
assert.equal(oa.posts,600);assert.ok(na.posts<=21);assert.equal(oa.reads,na.reads);assert.equal(na.queue,0);assert.equal(ob.posts,600);assert.equal(nb.posts,0);
function busy(src){const h=scenario(src);let count=0;h.step();const ids=Array.from({length:80},()=>h.ctx.setInterval(()=>count++,100));for(const id of ids)h.fire(id);const start=h.posts;for(let i=0;i<30;i++)h.step(16,false);const posts=h.posts-start,pending=h.pending;h.flush();return {posts,pending,count,queue:h.queued};}
const oc=busy(old),nc=busy(fresh);assert.equal(oc.posts,30);assert.equal(nc.posts,1);assert.equal(nc.pending,1);assert.equal(oc.count,nc.count);assert.equal(nc.count,80);
function cancelled(src){const h=scenario(src);h.step();let count=0;const ids=Array.from({length:1000},()=>h.ctx.setInterval(()=>count++,100));for(const id of ids)h.fire(id);for(const id of ids)h.ctx.clearInterval(id);const retained=h.queued;h.step();return {retained,count,queue:h.queued};}
const od=cancelled(old),nd=cancelled(fresh);assert.equal(od.retained,1000);assert.equal(nd.retained,0);assert.equal(nd.count,0);assert.equal(nd.queue,0);
// Native interval API semantics, queued and immediate fallback, canceled ID and stale queue.
const h=scenario(fresh);h.step();let delivered=[];
const cb=vm.runInContext('(function(a,b){"use strict";globalThis.callbackThis=this===window;globalThis.callbackArgs=[a,b]})',h.ctx);
let id=h.ctx.setInterval(cb,100,'arg',7);h.fire(id);h.step();assert.equal(h.ctx.callbackThis,true);assert.equal(JSON.stringify(h.ctx.callbackArgs),'["arg",7]');
id=h.ctx.setInterval(()=>delivered.push('cross'),100);h.fire(id);h.ctx.clearTimeout(id);h.step();assert.deepEqual(delivered,[]);
id=h.ctx.setInterval(()=>delivered.push('coerce'),100);h.fire(id);h.ctx.clearInterval(String(id));h.step();assert.deepEqual(delivered,[]);
id=h.ctx.setInterval(()=>delivered.push('cross-str'),100);h.fire(id);h.ctx.clearTimeout(String(id));h.step();assert.deepEqual(delivered,[]);
id=h.ctx.setInterval(()=>delivered.push('timeout'),100);h.fire(id);h.advance(260);h.fire(id);h.step();assert.deepEqual(delivered,['timeout']);h.ctx.clearInterval(id);
id=h.ctx.setInterval(()=>delivered.push('hidden'),100);h.fire(id);h.hidden(true);assert.equal(h.pending,1);h.flush();assert.deepEqual(delivered,['timeout','hidden']);h.hidden(false);h.ctx.clearInterval(id);
id=h.ctx.setInterval(()=>delivered.push('hidden-fallback'),100);h.fire(id);h.hidden(true);h.fire(id);h.flush();assert.deepEqual(delivered,['timeout','hidden','hidden-fallback']);h.hidden(false);h.ctx.clearInterval(id);
// Budget remains 1.5 ms in foreground; hidden tasks continue without a new frame.
const hb=scenario(fresh);hb.step();let done=0;const budgetIds=Array.from({length:5},()=>hb.ctx.setInterval(()=>{done++;hb.advance(1);},100));
for(const i of budgetIds)hb.fire(i);hb.step();assert.equal(done,2);assert.equal(hb.queued,3);
hb.hidden(true);hb.flush();assert.equal(done,5);assert.equal(hb.queued,0);
const throwing=h.ctx.setInterval(()=>{throw new Error('isolated');},100),good=h.ctx.setInterval(()=>delivered.push('good'),100);h.fire(throwing);h.fire(good);h.step();assert.equal(h.errors.at(-1),'isolated');assert.equal(delivered.at(-1),'good');assert.equal(h.queued,0);
h.resize(1280,720);assert.equal(h.ctx.innerWidth,1280);assert.equal(h.ctx.innerHeight,720);
const off=scenario(fresh,'?c700=0');assert.equal(off.ctx.state.on,false);off.step();assert.equal(off.posts,0);const fast=h.ctx.setInterval(()=>delivered.push('fast'),50);h.fire(fast);assert.equal(delivered.at(-1),'fast');
console.log(JSON.stringify({idle600:{before:oa,after:na},noViewport600:{before:ob,after:nb},busy30:{before:oc,after:nc},canceled1000:{before:od,after:nd},reliability: 'cross-clear, numeric string, native this+args, stalled and hidden queue, exception isolation, resize, off, fast'},null,2));

// Gerçek Chromium zamanlayıcıları + DOM, yalnız RAF kontrollü (--web).
if(process.argv.includes('--web')){
 const py="from playwright.sync_api import sync_playwright\nimport json,sys,os\nsources=json.load(sys.stdin)\nwith sync_playwright() as p:\n b=p.chromium.launch(executable_path=os.environ.get('CHROME_BIN','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])\n out=[]\n for src in sources:\n  page=b.new_page()\n  page.goto('data:text/html,<html><body></body></html>')\n  page.evaluate(\"\"\"()=>{window.posts=0;const MC=MessageChannel;window.MessageChannel=function(){let c=new MC;const post=c.port2.postMessage.bind(c.port2);c.port2.postMessage=(...a)=>{posts++;return post(...a)};return c;};window.frames=0;const tick=()=>{frames++;requestAnimationFrame(tick);};requestAnimationFrame(tick);}\"\"\")\n  page.add_script_tag(content=src)\n  page.wait_for_timeout(1800)\n  idle=page.evaluate(\"()=>({posts,frames,viewport:[ZAMAN700.w,ZAMAN700.h]})\")\n  page.close()\n  page=b.new_page()\n  page.goto('data:text/html,<html><body></body></html>')\n  page.evaluate(\"\"\"()=>{window.raf=[];window.requestAnimationFrame=f=>(raf.push(f),raf.length);window.frame=()=>{const a=raf;raf=[];for(const f of a)f(performance.now());};window.sleep=n=>new Promise(r=>setTimeout(r,n));window.seen=[];window.onerror=(message)=>{seen.push('error:'+message);return true;};}\"\"\")\n  page.add_script_tag(content=src)\n  result=page.evaluate(\"\"\"async()=>{const q=()=>ZAMAN700.Q.size??ZAMAN700.Q.length;\n   frame(); const cross=setInterval(()=>seen.push('cross'),65);await sleep(85);const pending=q();clearTimeout(cross);frame();await sleep(20);\n   const string=setInterval(()=>seen.push('string'),65);await sleep(80);clearInterval(String(string));frame();await sleep(20);\n   frame();const context=setInterval(function(a,b){'use strict';seen.push(['this',this===window,a,b]);clearInterval(context);},65,'arg',7);await sleep(80);frame();await sleep(20);\n   frame();const stalled=setInterval(()=>{seen.push('stalled');clearInterval(stalled);},65);await sleep(85);const stallQueued=q();await sleep(240);const beforeResume=seen.includes('stalled');frame();await sleep(20);\n   frame();const bad=setInterval(()=>{clearInterval(bad);throw Error('timertest');},65);const good=setInterval(()=>{seen.push('good');clearInterval(good);},65);await sleep(80);frame();await sleep(20);return {pending,stallQueued,beforeResume,goodWithoutSecondFrame:seen.includes('good'),seen,final:q()};}\"\"\")\n  page.close();out.append({'idle':idle,'native':result})\n b.close()\nprint(json.dumps(out,indent=2))\na,c=out\nassert a['idle']['posts']>=50 and c['idle']['posts']<=5\nassert c['native']['pending']==a['native']['pending']==1\nassert 'cross' in a['native']['seen'] and 'cross' not in c['native']['seen']\nassert 'string' in a['native']['seen'] and 'string' not in c['native']['seen']\nassert ['this',False,'arg',7] in a['native']['seen'] and ['this',True,'arg',7] in c['native']['seen']\nassert not a['native']['beforeResume'] and c['native']['beforeResume']\nassert not a['native']['goodWithoutSecondFrame'] and c['native']['goodWithoutSecondFrame']\nassert c['native']['final']==0\n";
 process.stdout.write(cp.execFileSync('python3',['-c',py],{input:JSON.stringify([old,fresh]),encoding:'utf8',timeout:45000}));
}
