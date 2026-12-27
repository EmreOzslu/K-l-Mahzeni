'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path');
const {extract,boot,verify,DEFAULTS}=require('./source_settings_boot_guard.cjs');
const root=process.env.ASH_REPO_ROOT||path.resolve(__dirname,'../..');
test('actual settings boot, normal save/reload migration and language tests',()=>{const r=verify(root);assert.equal(r.status,'PASS_SCOPED');assert.equal(r.summary.native_cases,7);assert.equal(r.summary.legacy_fields,21);assert.equal(r.summary.legacy_storage_keys,4);});
test('original settings own property order/descriptors and exact persisted unknown data',()=>{const native=extract(root),input={future:{a:0,b:false},q:'mid',sound:false,kare:1,pick:0};const b=boot(native,{km2set:JSON.stringify(input)},{webdriver:true});const expected={...DEFAULTS,...input,fps:60};assert.deepEqual(b.set(),expected);const descriptors=b.run('JSON.stringify(Object.getOwnPropertyDescriptors(SET))');assert.equal(descriptors,JSON.stringify(Object.getOwnPropertyDescriptors(expected)));b.save();assert.equal(b.data.get('km2set'),JSON.stringify(expected));});
