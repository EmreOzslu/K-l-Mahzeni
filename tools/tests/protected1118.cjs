/* 1118: actual public and emitted protected save implementations.
   Synthetic fixture only; no network, real account or private save. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'km1118-'));
try {
 const publicHtml=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const provided=process.argv[2],output=provided||path.join(tmp,'protected.html');
 if(!provided)execFileSync(process.execPath,[path.join(root,'ops/cloudflare/account/patch-game.mjs'),path.join(root,'index.html'),output],{timeout:180000});
 const html=fs.readFileSync(output,'utf8'),getSave=s=>s.match(/function save\(\)\{if\(MODE!=='play'\)return;try\{[^\n]+/)[0],getMod=s=>s.match(/const SAGLAM1118=\(\(\)=>\{[\s\S]*?\n return S;\}\)\(\);/)[0];
 const native=getSave(html),publicNative=getSave(publicHtml),mod=getMod(html),publicMod=getMod(publicHtml);
 assert(native.includes('cloud145.latest=JSON.stringify(o)'));assert(!publicNative.includes('cloud145'));
 function scenario(flag,{deny=false,inactive=false,publicGame=false,repeats=1}={}){
  const events=[],values=new Map(),banners=[],storage={get:0,set:0,remove:0};
  const ctx=vm.createContext({P:{gold:42},PERSIST:['gold'],SLOT:0,SAVEK:'fixture',MODE:'play',location:{search:''},cloud145:{active:0},T16:(a,b)=>a,errReport10:()=>'',msg:()=>{},KH:()=>{},Event:class{constructor(type){this.type=type;}},document:{dispatchEvent:e=>events.push(e.type),createElement:()=>({}),body:{appendChild:e=>banners.push(e)}},localStorage:{getItem:k=>{storage.get++;return values.get(k)||null;},setItem:(k,v)=>{storage.set++;if(!(deny&&k==='fixture'))values.set(k,v)},removeItem:k=>{storage.remove++;values.delete(k);}}});
  if(!publicGame)ctx.protected145=()=>flag;
  ctx.window=ctx.self=ctx;ctx.cloud145.owner=inactive?{}:ctx.P;
  vm.runInContext((publicGame?publicNative:native)+'\nwindow.__saveNow=save;\n'+(publicGame?publicMod:mod),ctx);for(let i=0;i<repeats;i++)ctx.__saveNow();
  return {cloudUpdated:typeof ctx.cloud145.latest==='string',localWritten:values.has('fixture'),events,warning:vm.runInContext('SAGLAM1118.art',ctx),shown:banners.some(e=>!e.hidden),storage};
 }
 const cloud=scenario(true),local=scenario(false,{publicGame:true}),denied=scenario(false,{publicGame:true,deny:true}),inactive=scenario(true,{inactive:true}),unprotected=scenario(false);
 assert.deepEqual(cloud,{cloudUpdated:true,localWritten:false,events:['ash-cloud-working145'],warning:0,shown:false,storage:{get:0,set:0,remove:0}});
 assert.equal(local.warning,0);assert.equal(local.localWritten,true);assert.equal(denied.warning,1);assert.equal(denied.shown,true);assert.equal(denied.localWritten,false);
 assert.equal(inactive.warning,0);assert.equal(inactive.cloudUpdated,false);assert.equal(unprotected.warning,0);assert.equal(unprotected.localWritten,true);
 const burst=scenario(true,{repeats:40});assert.equal(burst.events.length,40);assert.deepEqual(burst.storage,{get:0,set:0,remove:0});assert.equal(burst.warning,0);
 console.log('40 protected checkpoints: all 40 working events, zero local-storage operations.');
 console.log('1118: public local success/failure, protected cloud working/inactive and unprotected fallback pass; no false local warning.');
} finally { fs.rmSync(tmp,{recursive:true,force:true}); }
