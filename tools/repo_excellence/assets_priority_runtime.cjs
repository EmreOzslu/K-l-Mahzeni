#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),vm=require('node:vm'),crypto=require('node:crypto');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const TEX=['monastery_stone_floor_diff','monastery_stone_floor_nor','monastery_stone_floor_rough','cobblestone_floor_04_diff','cobblestone_floor_04_nor','cobblestone_floor_04_rough','medieval_blocks_05_diff','medieval_blocks_05_nor','rough_linen_diff'];
function makeSource(root,release){
 const hashes={},git=(...x)=>cp.execFileSync('git',['-C',root,...x],{maxBuffer:64<<20});
 function get(p){const b=git('show',release+':'+p);hashes[p]=sha(b);return b}
 const index=get('index.html').toString(),g=get('src/js/cekirdek/01d_gorsel744.js').toString(),a=get('src/js/dunya/22_assets.js').toString(),hero=get('src/js/x/170_sovalye.js').toString(),yb=get('src/js/x/686_yeni_beden.js').toString();
 const ver=index.match(/const SURUM=(\{"assets[^}]*\})/);if(!ver)throw Error('emitted SURUM missing');
 const emit=s=>s.replace(/\bcatch\s*(?:\(\s*([A-Za-z_$][\w$]*)\s*\))?\s*\{\s*\}/g,(_,n)=>'catch('+(n||'_h')+'){self.KH&&KH('+(n||'_h')+')}');
 const G=emit(g.replace('const SURUM={}/*GORSEL_SURUM*/','const SURUM='+ver[1]));if(!index.includes(G.trim()))throw Error('emitted GORSEL744 mismatch');
 const P=emit(a.slice(a.indexOf('const PBRT='),a.indexOf('/* ---------- ortam:')));
 const L=emit(a.slice(a.indexOf('const ASSET_BASE='),a.indexOf('const PHMAT=')));
 const H=emit(hero.slice(hero.indexOf('const KG170='),hero.indexOf('/* dış hat')));
 const Y=emit(yb.slice(yb.indexOf('const YB686='),yb.indexOf(' const sinif=')))+'}';
 if(![P,L,H].every(s=>index.includes(s.trim()))||!index.includes(Y.slice(0,-1).trim()))throw Error('emitted slice mismatch');
 return {get,hashes,version:JSON.parse(ver[1]),G,P,L,H,Y};
}
function fixture(T,src){
 let clock=0,id=0,active=0,peak=0;const starts=[],timers=new Map(),events=new Map(),callbacks=[],warnings=[],manager={start:0,end:0,error:0};
 function add(k,f,opt){const l=events.get(k)||[];l.push({f,once:!!opt?.once});events.set(k,l);}
 function remove(k,f){events.set(k,(events.get(k)||[]).filter(x=>x.f!==f))}
 function emit(k){for(const x of [...events.get(k)||[]]){if(x.once)remove(k,x.f);x.f();}}
 function timeout(f,ms){timers.set(++id,{f,t:clock+ms});return id}
 function tick(ms){const end=clock+ms;while(true){const entry=[...timers].filter(([,v])=>v.t<=end).sort((a,b)=>a[1].t-b[1].t||a[0]-b[0])[0];if(!entry)break;clock=entry[1].t;timers.delete(entry[0]);entry[1].f();}clock=end}
 function start(kind,url,ok,no,obj){const q={kind,url,t:clock,done:false,obj,ok,no};starts.push(q);if(kind==='pbr'){active++;peak=Math.max(peak,active)}return q}
 function finish(q,success=true){if(q.done)throw Error('fixture double completion');q.done=true;if(q.kind==='pbr')active--;q.success=success;
   if(q.kind==='glb'){success?q.ok({scene:new T.Group(),url:q.url}):q.no(Error('fixture GLB failed'));return}
   if(q.obj){q.obj.naturalWidth=512;q.obj.naturalHeight=512;q.obj.width=512;q.obj.height=512;q.obj.complete=true;if(q.kind==='atlas'){q.obj.naturalWidth=640;q.obj.naturalHeight=640}}
   success?q.ok(q.obj):q.no(Error('fixture image failed'));
 }
 class Img{set src(u){this.u=u;const kind=u=== 'assets/ui/salon698.webp'?'salon':u.includes('/equip547/')?'atlas':'image';this.request=start(kind,u,()=>this.onload?.(),()=>this.onerror?.(),this)}removeAttribute(){this.canceled=true}}
 class ImageLoader{constructor(m){this.m=m}load(u,ok,unused,no){const im={complete:false,removeAttribute(){im.aborted=true}};this.m.itemStart(u);const q=start('pbr',u,i=>{ok(i);this.m.itemEnd(u)},e=>{no(e);this.m.itemError(u);this.m.itemEnd(u)},im);return im;}}
 class GLTFLoader{load(u,ok,unused,no){start('glb',u,ok,no,null)}setMeshoptDecoder(){}}
 const c=vm.createContext({THREE:{...T,ImageLoader,GLTFLoader,DefaultLoadingManager:{resolveURL:u=>u,itemStart:()=>manager.start++,itemEnd:()=>manager.end++,itemError:()=>manager.error++}},console:{warn:(...x)=>warnings.push(x.map(String).join(' '))},performance:{now:()=>clock},setTimeout:timeout,clearTimeout:i=>timers.delete(i),addEventListener:add,removeEventListener:remove,Image:Img,location:{search:''},SET:{},LOW:false,GFX10:{an:4},mode132:()=>'',RIM170:{sovalye:0xff8a3a,cadi:0x7fb8ff},RIMK170:.5,RIM170L:[],rim170(){},tune170(){},document:{head:{appendChild(){}},createElement:()=>({append(){}}),addEventListener(){},querySelectorAll:()=>[]}});c.window=c;c.self=c;
 vm.runInContext(src.G+'\n'+src.L+'\n'+src.P+'\n'+src.H+'\n'+src.Y+'\nthis.api={G:GORSEL744,Q:DOKUQ,pbr,load:load170,old:KG170,new:YB686};',c);
 return {c,api:c.api,starts,callbacks,warnings,manager,emit,tick,finish,peak:()=>peak,active:()=>active,clock:()=>clock};
}
function desc(o){return o.starts.map(x=>({kind:x.kind,url:x.url,t:x.t,done:x.done,success:x.success??null}))}
function load(o,cls,label){return o.api.load(cls,()=>o.callbacks.push({label,t:o.clock()}))}
function pbr(o,name){const i=name.lastIndexOf('_');return o.api.pbr(name.slice(0,i),name.slice(i+1))}
function find(o,kind,name){const q=o.starts.find(x=>x.kind===kind&&x.url.includes(name)&&!x.done);if(!q)throw Error('missing fixture request '+kind+':'+name);return q}
function main(){
 const root=fs.realpathSync(process.argv[2]),release=cp.execFileSync('git',['-C',root,'rev-parse',process.argv[3]]).toString().trim(),out=path.resolve(process.argv[4]);if(out.startsWith(root+path.sep))throw Error('output outside repo');
 const src=makeSource(root,release),T=require(path.join(root,'vendor/three-r147/build/three.min.js'));if(sha(fs.readFileSync(path.join(root,'vendor/three-r147/build/three.min.js')))!==sha(src.get('vendor/three-r147/build/three.min.js')))throw Error('vendor changed');
 let scenarios={};
 // Optional PBR waits; critical hero dual-body requests immediate, atlas declaration lazy and requests dedup.
 {
 const o=fixture(T,src),textures=TEX.map(x=>pbr(o,x)),same=pbr(o,TEX[0])===textures[0];
 const initial=desc(o),waiting=o.api.Q.L.length;
 const pg=o.api.G.sayfa('assets/equip547/gear-model-00.png',640,640),afterDeclare=o.starts.length;
 for(let i=0;i<128;i++)o.api.G.kare(pg,{x:0,y:0,w:64,h:64},'');
 load(o,'sovalye','hero1');load(o,'sovalye','hero2');const beforeGate=desc(o);
 o.tick(10);o.finish(find(o,'glb','sovalye.glb'));const legacyOnly=o.callbacks.length;
 o.tick(10);o.finish(find(o,'glb','sovalye_yeni.glb'));const both=o.callbacks.length;
 o.finish(find(o,'atlas','gear-model-00'));
 o.emit('pointerdown');const sixActive=o.api.Q.n,atGate=desc(o);
 // Another critical class not subject to the PBR six cap.
 load(o,'cadi','witch');const during=o.api.Q.n;const GLBwhilePBR=desc(o).filter(x=>x.kind==='glb'&&x.url.includes('cadi')).length;
 o.tick(10);o.finish(find(o,'glb','cadi_yeni.glb'));const witchNewOnly=o.callbacks.filter(x=>x.label==='witch').length;
 o.finish(find(o,'glb','cadi.glb'));
 for(const q of o.starts){if(q.kind==='pbr'&&!q.done)o.finish(q)}
 scenarios.priority={initial,waiting,samePBRTexture:same,afterDeclare,beforeGate,legacyOnly,both,sixActive,during,GLBwhilePBR,witchNewOnly,callbacks:o.callbacks,atGate,final:desc(o),peak:o.peak(),active:o.active(),queue:o.api.Q.L.length,manager:o.manager,
  texturesReady:textures.every(t=>!!t.image),atlasReady:pg.ok};
 }
 // Native source fallback/retry and cancellation semantics are reported even if negative.
 {
 const o=fixture(T,src),cancel=load(o,'sovalye','canceled-early');cancel();load(o,'sovalye','live');o.finish(find(o,'glb','sovalye_yeni.glb'));o.finish(find(o,'glb','sovalye.glb'));
 const early=o.callbacks.map(x=>x.label);
 const q=fixture(T,src),late=load(q,'sovalye','canceled-late');q.finish(find(q,'glb','sovalye.glb'));late();q.finish(find(q,'glb','sovalye_yeni.glb'));
 const r=fixture(T,src);load(r,'cadi','fallback');r.finish(find(r,'glb','cadi_yeni.glb'),false);r.finish(find(r,'glb','cadi.glb'));load(r,'cadi','fallback-again');r.emit('online');
 scenarios.cancelFallback={early,late:q.callbacks.map(x=>x.label),lateQueueAfter:q.api.new.C.sovalye.cb.length,fallback:r.callbacks.map(x=>x.label),fallbackNewState:r.api.new.C.cadi.st,newBodyAttempts:r.starts.filter(x=>x.kind==='glb'&&x.url.includes('cadi_yeni')).length,
  oldBodyAttempts:r.starts.filter(x=>x.kind==='glb'&&x.url.includes('cadi.glb')).length,notes:'late callback dispatch measured; caller rig identity guards outside fixture, no stale attachment claim'};
 }
 // Legacy critical request retries through 744, while new body waits only once.
 {
 const o=fixture(T,src);load(o,'sovalye','after-retry');o.finish(find(o,'glb','sovalye_yeni.glb'));o.finish(find(o,'glb','sovalye.glb'),false);
 const failure={callbacks:o.callbacks.length,queueState:o.api.G.isler.get('kahraman:sovalye').st,oldState:o.api.old.C.sovalye.st};
 o.tick(1499);const before=o.starts.filter(x=>x.kind==='glb'&&x.url.includes('sovalye.glb')).length;
 o.tick(1);const at=o.starts.filter(x=>x.kind==='glb'&&x.url.includes('sovalye.glb')).length;
 o.finish(find(o,'glb','sovalye.glb'));
 scenarios.criticalRetry={failure,before1500:before,at1500:at,newBodyAttempts:o.starts.filter(x=>x.kind==='glb'&&x.url.includes('sovalye_yeni')).length,callbacks:o.callbacks,trace:desc(o)};
 }
 // Same real texture path through independent PBR and direct-resim lanes.
 {
 const o=fixture(T,src),u='assets/tex/rough_linen_diff.webp';
 const A=o.api.G.doku(u),B=o.api.G.doku(u),P=pbr(o,'rough_linen_diff');
 const before=desc(o);o.finish(find(o,'image','rough_linen_diff'));
 o.emit('pointerdown');o.finish(find(o,'pbr','rough_linen_diff'));
 scenarios.crossLane={before,after:desc(o),rawSourceShared:A.source===B.source,rawImageShared:A.image===B.image,pbrImageShared:P.image===A.image,rawReady:!!A.image,pbrReady:!!P.image,
  laneKeys:[...o.api.G.isler.keys()].filter(x=>x.includes('rough_linen_diff')),manager:o.manager};
 }
 // Gate fallback via 60ms after salon response and 4s timeout.
 {
 const a=fixture(T,src),b=fixture(T,src);pbr(a,TEX[0]);pbr(b,TEX[0]);a.finish(find(a,'salon','salon698'));
 a.tick(59);const before=a.api.Q.n;a.tick(1);const after=a.api.Q.n;b.tick(3999);const timerBefore=b.api.Q.n;b.tick(1);
 scenarios.gateTiming={before60:before,at60:after,before4000:timerBefore,at4000:b.api.Q.n};
 }
 // Derive actual file provenance/cache tokens for every requested representative path.
 const requests=new Set();for(const s of Object.values(scenarios))for(const v of Object.values(s))if(Array.isArray(v))for(const q of v)if(q&&typeof q.url==='string')requests.add(q.url);
 // Include paths only seen in cancellation scenario and direct hero lanes.
 for(const u of ['assets/hero/sovalye_yeni.glb','assets/hero/cadi_yeni.glb','assets/hero/sovalye.glb?v=8d8de3cc','assets/hero/cadi.glb?v=4f2c956e'])requests.add(u);
 const assets=[...requests].map(url=>{const [p,q]=url.split('?'),b=src.get(p);return {url,path:p,bytes:b.length,sha256:sha(b),emittedVersion:src.version[p]||null,hasVersion:!!q}});
 const result={schema:1,release,source_sha256:src.hashes,assets,scenarios,adoptions:0,scope:'virtual transport fixture, actual source, real tracked assets; not native network priority/physical timing'};
 fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n',{flag:'wx'});
}
if(require.main===module)try{main()}catch(e){console.error(e.stack);process.exitCode=1}
module.exports={makeSource,fixture,pbr,load,find,desc,TEX};
