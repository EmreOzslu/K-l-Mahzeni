const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../ops/cloudflare/km-version.js'),'utf8');
async function run({valid=true, starts=true, lang='tr'}={}){
 const events={},periods=new Map();let time=20000,gen=0,root,reloads=0,confirms=0,accepted=true,callback=null,overlay=null,shown=true,blocked=false,calls=0;
 const node=()=>({style:{},disabled:false,textContent:'',setAttribute(){},append(...child){this.child=child;},remove(){root=null;}});
 const doc={currentScript:{dataset:{release:'a'.repeat(40)},src:'https://example.test/km-version.js'},documentElement:{lang},hidden:false,body:{append(n){root=n;}},createElement:node,
  getElementById(id){if(id==='km-site-release')return root;if(id==='kmWellLoad297')return overlay;if(id==='startO')return {classList:{contains(){return !shown;}}};},querySelector(){return blocked?{}:null;},addEventListener(n,f){events[n]=f;}};
 const cx=vm.createContext({document:doc,navigator:{onLine:true},URL,Date:{now:()=>time},AbortSignal,AbortController,fetch:async(_url,o)=>{calls++;assert.equal(o.credentials,'same-origin');return {ok:true,headers:{get:()=> 'application/json'},json:async()=>({release:(valid?'b':'a').repeat(40)})};},
 setInterval(f,ms){const id=++gen;periods.set(id,[f,ms]);return id;},clearInterval(id){periods.delete(id);},setTimeout(f,ms){const id=++gen;periods.set(id,[f,ms]);return id;},clearTimeout(id){periods.delete(id);},
 window:{confirm(){confirms++;callback?.();return accepted;},location:{reload(){reloads++;}},addEventListener(n,f){events[n]=f;}}});
 if(starts)vm.runInContext("let MODE='play';const SV5={d:0};",cx);
 vm.runInContext(src,cx);await events.load();
 return {root:()=>root,cx,refresh:()=>[...periods.values()].find(([,ms])=>ms===500)?.[0](),state:(m,d)=>vm.runInContext('MODE='+JSON.stringify(m)+';SV5.d='+d,cx),
  overlay:v=>overlay=v,show:v=>shown=v,dialog:v=>blocked=v,accept:v=>accepted=v,beforeReload:v=>callback=v,counts:()=>[reloads,confirms,calls,periods.size],
  probe:async(dt)=>{time+=dt;await events.online();}};
}
(async()=>{
 const a=await run();assert.ok(a.root());const [status,open,later]=a.root().child;
 assert.match(status.textContent,/devam/);assert.equal(open.disabled,true);open.onclick();assert.deepEqual(a.counts().slice(0,2),[0,0]);
 for(const mode of ['create','ship176','play','loading']){a.state(mode,0);a.refresh();assert.equal(open.disabled,true);}
 a.state('title',1);a.refresh();assert.equal(open.disabled,true);
 a.state('title',0);a.overlay({hidden:false});a.refresh();assert.equal(open.disabled,true);
 a.overlay({hidden:true});a.dialog(true);a.refresh();assert.equal(open.disabled,true);
 a.dialog(false);a.show(false);a.refresh();assert.equal(open.disabled,true);
 a.show(true);a.refresh();assert.equal(open.disabled,false);
 a.state('play',0);open.onclick();assert.deepEqual(a.counts().slice(0,2),[0,0]);
 a.state('title',0);a.accept(false);open.onclick();assert.deepEqual(a.counts().slice(0,2),[0,1]);
 a.accept(true);a.beforeReload(()=>a.state('play',0));open.onclick();assert.deepEqual(a.counts().slice(0,2),[0,2]);
 a.beforeReload(null);a.state('title',0);open.onclick();assert.deepEqual(a.counts().slice(0,2),[1,3]);
 later.onclick();assert.equal(a.root(),null);assert.equal(a.counts()[3],1);
 await a.probe(134999);assert.equal(a.root(),null);await a.probe(1);assert.ok(a.root());
 const b=await run({starts:false,lang:'en'});assert.equal(b.root().child[1].disabled,true);assert.match(b.root().child[0].textContent,/Keep playing/);
 const c=await run({valid:false});assert.equal(c.root(),undefined);
 console.log('Session, browser-load, overlay, dirty-save, cancel, race, postpone and locale checks passed.');
})().catch(e=>{console.error(e);process.exitCode=1;});
