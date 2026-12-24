// Beta paketinin iki açılışı: ikinci açılışta oyun kodu ve varlıklar yeniden inmemeli, sayfa hatasız açılmalı.
//   node ops/cloudflare/assemble.mjs "$PWD" "$PWD/ops/cloudflare/account" "$(git rev-parse HEAD)"   (önce ops/cloudflare/out-beta silinir)
//   node tools/tests/beta_onbellek_web.mjs [--eski]     --eski: bütün yanıtlar no-store (kıyas)
import {createRequire} from 'node:module';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
import {createHash} from 'node:crypto';import assert from 'node:assert/strict';import os from 'node:os';
import {cacheControl,cacheVary} from '../../ops/cloudflare/account/cache-policy.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const R=path.resolve(import.meta.dirname,'../../ops/cloudflare/out-beta'),ESKI=process.argv.includes('--eski');
const TIP={html:'text/html; charset=utf-8',js:'text/javascript',mjs:'text/javascript',css:'text/css',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',json:'application/json',webmanifest:'application/json',glb:'model/gltf-binary'};
let bayt=0,istek=0,say304=0;
const s=http.createServer((q,r)=>{
 const p=decodeURIComponent(new URL(q.url,'http://x').pathname),f=path.join(R,p==='/'?'index.html':p);
 istek++;
 // Only synthetic authenticated sessions; no live account or save endpoint.
 if(!(q.headers.cookie||'').split(';').some(x=>x.trim()==='km-fixture=allowed')){r.writeHead(401,{'cache-control':'private, no-store'});return r.end();}
 if(!f.startsWith(R)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404,{'cache-control':'private, no-store'});return r.end();}
 let b=fs.readFileSync(f);const h={'content-type':TIP[f.split('.').pop()]||'application/octet-stream','cache-control':ESKI||p==='/'?'private, no-store':cacheControl(p,200)};
 if(p==='/')b=Buffer.from(b.toString().replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->','<meta name="km-beta-save-scope" content="'+'a'.repeat(64)+'"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>'));
 else{const hh=new Headers(h);if(h['cache-control']==='private, no-cache')cacheVary(hh);if(hh.has('vary'))h.vary=hh.get('vary');h.etag='"'+createHash('sha1').update(b).digest('hex')+'"';if(q.headers['if-none-match']===h.etag){say304++;r.writeHead(304,h);return r.end();}}
 bayt+=b.length;r.writeHead(200,h);r.end(b);
});
await new Promise(ok=>s.listen(0,'127.0.0.1',ok));const U='http://127.0.0.1:'+s.address().port+'/';
const d=fs.mkdtempSync(path.join(os.tmpdir(),'km-'));let c;
try{
 c=await chromium.launchPersistentContext(d,{executablePath:process.env.KM_CHROMIUM||undefined,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],viewport:{width:851,height:393}});
 await c.addCookies([{name:'km-fixture',value:'allowed',url:U}]);const olc=[];
 for(let i=0;i<3;i++){
  bayt=istek=say304=0;const p=await c.newPage(),hata=[];p.on('pageerror',e=>hata.push(String(e).slice(0,200)));
  await p.goto(U,{waitUntil:'domcontentloaded',timeout:45000});
  const hazir=await p.evaluate(()=>Math.round(performance.getEntriesByType('navigation')[0].domInteractive));
  await p.waitForSelector('#bNew',{state:'visible',timeout:15000});await p.waitForTimeout(2500);
  olc.push({acilis:i+1,hazirMs:hazir,MB:+(bayt/1e6).toFixed(2),istek,say304,hata});console.log(JSON.stringify(olc.at(-1)));await p.close();
 }
 if(!ESKI){for(const o of olc)assert.deepEqual(o.hata,[]);assert(olc[1].MB<1,'ikinci açılış 1 MB altı');assert(olc[1].say304>0,'revalidation required');console.log('✔ ikinci açılışta '+olc[1].MB+' MB (ilk '+olc[0].MB+')');
  const p=await c.newPage();await p.goto(U,{waitUntil:'domcontentloaded',timeout:45000});const file=fs.readdirSync(R).find(x=>/^game-[a-f0-9]{16}\.js$/.test(x));assert(file);
  await c.clearCookies();assert.equal(await p.evaluate(async f=>(await fetch('/'+f)).status,file),401,'cached file requires current session');
  await c.addCookies([{name:'km-fixture',value:'allowed',url:U}]);assert.equal(await p.evaluate(async f=>(await fetch('/'+f)).status,file),200);await p.close();console.log('✔ oturum kapatılınca önbellekteki oyun betiği de 401');}
}finally{await c?.close();s.close();fs.rmSync(d,{recursive:true,force:true});}
