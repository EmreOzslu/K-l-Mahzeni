// Local Worker probe backed by the real staged artifact directories. No Cloudflare/Firebase access.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash,createHmac,randomBytes} from 'node:crypto';

const [source, demoDir, betaDir, sha] = process.argv.slice(2);
assert.match(sha,/^[a-f0-9]{40}$/);
const roots={demo:fs.realpathSync(demoDir),beta:fs.realpathSync(betaDir)};
let networkAttempts=0, assetReads=0, dbReads=0, dbWrites=0, checks=0;
globalThis.fetch=async()=>{networkAttempts++;throw Error('network blocked in staged probe');};
const demo=(await import(pathToFileURL(path.join(source,'ops/cloudflare/request.mjs')).href)).default;
const beta=(await import(pathToFileURL(path.join(source,'ops/cloudflare/account/firebase-worker.mjs')).href)).default;

const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8',
 '.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json',
 '.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.glb':'model/gltf-binary'};
function assets(root){
  return {async fetch(req){
    assetReads++;
    const u=new URL(req.url), rel=decodeURIComponent(u.pathname==='/'
      ? '/index.html':u.pathname).replace(/^\//,'');
    const parts=rel.split('/');
    if(!rel || parts.some(x=>!x||x==='.'||x==='..'||x.startsWith('.')) || rel.includes('\\'))
      return new Response(null,{status:404});
    const p=path.join(root,...parts);
    if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.lstatSync(p).isFile()||fs.lstatSync(p).isSymbolicLink()
       ||!fs.realpathSync(p).startsWith(root+path.sep))return new Response(null,{status:404});
    const data=fs.readFileSync(p);
    return new Response(req.method==='HEAD'?null:data,{status:200,headers:{
      'content-type':mime[path.extname(p)]||'application/octet-stream',
      'etag':'"'+createHash('sha256').update(data).digest('hex')+'"'}});
  }};
}
const giveWrite=()=>{dbWrites++;throw Error('DB writes forbidden in staged read probe');};
const denv={ASSETS:assets(roots.demo),ASKS:{prepare(sql){assert.equal(sql,'SELECT 1 FROM access_requests LIMIT 1');
  dbReads++;return {first:async()=>({ready:1}),run:giveWrite};}}};
const syntheticEmail='staged-readonly@example.invalid', syntheticId='staged-readonly-id';
const secret=randomBytes(32);let approved=true;
const benv={ASSETS:assets(roots.beta),SESSION_SECRET:secret.toString('hex'),
  SAVES:{prepare(sql){assert.equal(sql,'SELECT approved FROM beta_allowlist WHERE email=?');
    return {bind(email){assert.equal(email,syntheticEmail);return {async first(){dbReads++;return {approved:approved?1:0};},run:giveWrite};}};}},
  FIREBASE_WEB_API_KEY:'AIza'+'x'.repeat(35),KM_GOOGLE_LOGIN:'1'};
const sites={demo:'https://demo-staged.example.invalid',beta:'https://beta-staged.example.invalid'};
function cookie({origin=sites.beta,exp=Math.floor(Date.now()/1000)+60}={}){
 const payload=Buffer.from(JSON.stringify({v:1,sub:syntheticId,email:syntheticEmail,origin,exp})).toString('base64url');
 return '__Host-kmbeta='+payload+'.'+createHmac('sha256',secret).update(payload).digest('base64url');
}
const session=cookie();
function request(which,p,init={}){const site=sites[which];return (which==='demo'?demo:beta).fetch(
  new Request(site+p,{...init,headers:{origin:site,...init.headers}}),which==='demo'?denv:benv);}
async function status(which,p,want,init={},noAsset=false){
 const before=assetReads;
 const r=await request(which,p,init);checks++;
 assert.equal(r.status,want,which+':'+p);
 if(noAsset)assert.equal(assetReads,before,'Protected/invalid request accessed staged static asset');
 return r;
}
const digest=buf=>createHash('sha256').update(buf).digest('hex');
async function sameBytes(which,p,r){
 assert.equal(digest(Buffer.from(await r.arrayBuffer())),digest(fs.readFileSync(path.join(roots[which],p.replace(/^\//,'')))));
}

// Public demo access is backed by the actual demo artifact set.
const dr=await status('demo','/',200);
const demoHtml=await dr.text();
assert.ok(demoHtml.includes('d2v1:'));assert.ok(demoHtml.includes('const KM2D='));
assert.equal((await (await status('demo','/version.json',200)).json()).release,sha);
assert.equal(await (await status('demo','/request/ready',200,{},true)).text(),'ready');
await status('demo','/request',405,{},true);
await status('demo','/request',400,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:'email=invalid'},true);
await status('demo','/request',403,{method:'POST',headers:{origin:'https://wrong.example.invalid','content-type':'application/x-www-form-urlencoded'},body:'email=invalid'},true);
for(const p of ['/signin.html','/assets/vo/not-distributed.mp3','/assets/snd/not-distributed.mp3',
 '/assets/varlik/not-distributed.glb','/editor/animasyon.html'])await status('demo',p,404);
const demoHero='/assets/hero/sovalye.glb';
if(fs.existsSync(path.join(roots.demo,demoHero.slice(1))))await sameBytes('demo',demoHero,await status('demo',demoHero,200));

// Beta public sign-in assets are actual package files, but protected files never reach ASSETS anonymously.
const root=await status('beta','/',302,{},true);assert.equal(root.headers.get('location'),'/signin.html');
await status('beta','/index.html',302,{},true);
for(const p of ['/signin.html','/signin.mjs','/signin.css','/signin-art/wordmark.svg',
 '/signin-art/class-sovalye.webp','/manifest.webmanifest','/icon-192.png','/icon-512.png'])
 await sameBytes('beta',p,await status('beta',p,200));
const hero='/assets/hero/sovalye.glb';
const splits=fs.readdirSync(roots.beta).filter(n=>/^game-[a-f0-9]{16}\.(?:js|css)$/.test(n)).sort();
assert.ok(splits.length>0);
for(const p of ['/version.json','/save-scope.js',hero,...splits.map(n=>'/'+n)])
 await status('beta',p,401,{headers:{'if-none-match':'"cached"'}},true);
await status('beta','/editor/animasyon.html',302,{},true);
await status('beta','/editor/animasyon.js',401,{},true);
const config=await (await status('beta','/api/auth/config',200,{},true)).json();
assert.equal(config.googleEnabled,true);assert.equal(config.apiKey,benv.FIREBASE_WEB_API_KEY);

// Approved synthetic, non-owner session: real package paths and cache headers.
const init={headers:{cookie:session}};
const br=await status('beta','/',200,init);assert.equal(br.headers.get('cache-control'),'private, no-store');
const bhtml=await br.text();
assert.ok(bhtml.includes('name="km-beta-save-mode" content="cloud"'));
assert.match(bhtml,/name="km-beta-save-scope" content="[0-9a-f]{64}"/);
assert.ok(!bhtml.includes(syntheticEmail));assert.ok(bhtml.includes('data-release="'+sha+'"'));
assert.equal((await (await status('beta','/version.json',200,init)).json()).release,sha);
for(const p of [hero,...splits.map(n=>'/'+n)]){
 const r=await status('beta',p,200,init);
 assert.equal(r.headers.get('cache-control'),'private, no-cache');
 assert.match(r.headers.get('vary'),/Cookie/i);
 await sameBytes('beta',p,r);
}
const head=await status('beta',hero,200,{method:'HEAD',headers:{cookie:session}});
assert.equal((await head.arrayBuffer()).byteLength,0);
await status('beta','/editor/animasyon.html',403,init,true);
await status('beta','/yonetim',403,init,true);
for(const invalid of [session+'x',cookie({exp:Math.floor(Date.now()/1000)-10}),cookie({origin:sites.demo})])
 await status('beta',hero,401,{headers:{cookie:invalid}},true);
approved=false;
await status('beta',hero,401,init,true);
assert.equal(networkAttempts,0);assert.equal(dbWrites,0);
console.log(JSON.stringify({outcome:'pass',checks,asset_reads:assetReads,synthetic_db_reads:dbReads,
  writes:dbWrites,network_attempts:networkAttempts,split_files:splits.length,scope:'local real artifacts; synthetic read-only session'}));
