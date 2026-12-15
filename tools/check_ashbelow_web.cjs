#!/usr/bin/env node
/* Local regression smoke, not an FPS, audio listening or physical-device measurement. */
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {readFileSync}=require('node:fs');
const {resolve}=require('node:path');

const root=resolve(__dirname,'..'), at=p=>resolve(root,p);
const account='ops/cloudflare/account/';
function run(command,args){
 const child=spawnSync(command,args,{cwd:root,stdio:'inherit',env:{...process.env,PYTHONDONTWRITEBYTECODE:'1'}});
 if(child.error)throw child.error;
 assert.equal(child.status,0,`Regression command failed: ${command} ${args.join(' ')}`);
}

const args=process.argv.slice(2);
if(args.length!==0&&(args.length!==3||args[0]!=='--demo'||!/^[a-f0-9]{40}$/.test(args[2]))){
 console.error('Usage: node tools/check_ashbelow_web.cjs [--demo LOCAL_PUBLIC_HTML RELEASE_SHA]');
 process.exit(2);
}
run(process.execPath,['--test','tools/test_input_lifecycle.cjs','tools/test_item_atlas_retry.cjs','tools/test_knight_helmet_slot.cjs',...[
 'first-five/check1.cjs','first-five/floor1.test.mjs','first-five/floor2.test.mjs',
 'first-five/check23.cjs','first-five/middle.test.mjs','first-five/check5.cjs',
 'audio-wake.test.mjs','health-notice.test.mjs','drop-rarity.test.mjs',
].map(n=>account+n)]);
run('python3',['-m','unittest','discover','-s','ops/cloudflare','-p','test_demo_audio.py']);

if(args.length){
 const page=readFileSync(args[1],'utf8');
 const normalized=s=>s.replace(/\r\n/g,'\n');
 assert.ok(page.includes(`data-release="${args[2]}"`),'Public HTML release differs from requested SHA');
 assert.ok(page.includes('const KM2D=')&&page.includes('d2v1:'),'Expected public demo');
 assert.ok(!page.includes('KM_PRIVATE_SAVE_BOOTSTRAP'),'Do not use a beta artifact here');
 const lifecycle=normalized(readFileSync(at(account+'audio-wake.js'),'utf8')).trim();
 const inputs=normalized(readFileSync(at('src/js/arayuz/79_input.js'),'utf8')).trim();
 const demo=normalized(page);
 assert.equal(demo.split(lifecycle).length,2,'Reviewed audio lifecycle missing or duplicated');
 assert.equal(demo.split(inputs).length,2,'Current input source missing or duplicated');
 console.log('Optional content check passed: the exact demo HTML contains the reviewed audio and input code.');
}
console.log('Local behavioral checks only. No accounts, live game session, APK or physical-device measurements.');
