// The opening (1110) on the web beta: its files ship, and the name is signed exactly once.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createSavesWorker} from './saves.mjs';
const root=new URL('../../../',import.meta.url).pathname;
// 1) Every asset the page asks for by a full path must be on the beta allowlist.
{
 const allow=new Set(fs.readFileSync(root+'ops/cloudflare/beta.assets','utf8').trim().split('\n'));
 const skip=/src\/js\/veri\/|41_thyra\.js$/; // embedded base64 data, no paths
 const missing=new Set(),walk=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);
  if(e.isDirectory())walk(p);
  else if(/\.(js|css)$/.test(p)&&!skip.test(p))for(const [u] of fs.readFileSync(p,'utf8').matchAll(/assets\/[\w./+-]+\.(?:glb|webp|png|jpg|mp3|ogg|bin|json|woff2)/g))
   if(!allow.has(u)&&fs.existsSync(root+u))missing.add(u+' ('+path.relative(root,p)+')');}};
 walk(root+'src');
 assert.deepEqual([...missing],[],'Varlık ops/cloudflare/beta.assets listesinde yok; yayında görünmez');
 // Models are requested by a computed name, so the whole folder is required.
 const kisi=fs.readdirSync(root+'assets/kisi',{recursive:true}).map(n=>'assets/kisi/'+n).filter(p=>fs.statSync(root+p).isFile());
 assert(kisi.length>20);assert.deepEqual(kisi.filter(p=>!allow.has(p)),[],'Açılış modeli yayın listesinde yok');
}
// 2) The server accepts the first name only together with the deed.
{
 let row=null;
 const SAVES={prepare:sql=>({bind:(...a)=>({first:async()=>row,run:async()=>{
  if(sql.startsWith('INSERT')){if(row)return{success:true,meta:{changes:0}};row={rev:1,data:a[2]};return{success:true,meta:{changes:1}};}
  if(row.rev!==a[3])return{success:true,meta:{changes:0}};row={rev:row.rev+1,data:a[0]};return{success:true,meta:{changes:1}};}})})};
 const w=createSavesWorker(async()=>({sub:'u',email:'u@example.test'}));
 const put=async(data,intent)=>(await w.fetch(new Request('https://t.test/api/saves/0',{method:'PUT',headers:{origin:'https://t.test','content-type':'application/json','x-km-save-account':'u'},
  body:JSON.stringify({rev:row?.rev||0,data:JSON.stringify(data),...(intent?{intent}:{})})}),{SAVES})).status;
 const h=(name,st,x={})=>({cls:'cadi',name,lvl:1,xp:0,maxFloor:1,createdAt:5,inv:[],stash:[],eq:{},...(st?{s1110:{st}}:{}),...x});
 assert.equal(await put(h('Yolcu','gemi'),'create'),200);
 for(const bad of [h('Emre','gemi'),h('Emre'),h('E','yol'),h('A'.repeat(17),'yol'),h('Emre','yol',{cls:'avci'}),h('Emre','yol',{createdAt:6})])assert.equal(await put(bad),400,JSON.stringify(bad));
 assert.equal(await put(h('Emre','yol')),200,'imza');
 assert.equal(await put(h('Başka','yol')),400,'ikinci ad');assert.equal(await put(h('Başka','bitti')),400);assert.equal(await put(h('Emre','bitti')),200);
 assert.equal(await put(h('Emre','gemi')),400,'senet yeniden açılamaz');
}
console.log('PASS opening 1110: published assets and one-time deed name');
