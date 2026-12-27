'use strict';
// Requires hardened original game core; do not enable against unhardened legacy source.
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path');
const {extract,boot,DEFAULTS}=require('./source_settings_boot_guard.cjs');
const root=process.env.ASH_REPO_ROOT||path.resolve(__dirname,'../..');
const native=extract(root);const start=raw=>boot(native,{km2set:raw},{webdriver:true});
test('non-record settings JSON is ignored without creating numeric properties',()=>{for(const raw of ['"abc"','[1,2,3]','null','true','42','{broken'])assert.deepEqual(start(raw).set(),{...DEFAULTS,fps:60});});
test('root __proto__ key discarded; legitimate unknown own keys and nested data remain',()=>{const b=start('{"q":"high","sound":false,"__proto__":{"inheritedFixture":true,"fps":30},"constructor":"ordinary-own","prototype":{"safe":true},"unknown":{"__proto__":{"raw":1},"x":0}}');assert.equal(b.run('SET.inheritedFixture'),undefined);assert.equal(b.run('Object.getPrototypeOf(SET)===Object.prototype'),true);assert.equal(b.run('Object.prototype.hasOwnProperty.call(SET,"__proto__")'),false);assert.equal(b.run('({}).inheritedFixture'),undefined);assert.equal(b.set().q,'high');assert.equal(b.set().sound,false);assert.equal(b.set().fps,60);assert.equal(b.set().constructor,'ordinary-own');assert.deepEqual(b.set().prototype,{safe:true});assert.equal(b.run('Object.prototype.hasOwnProperty.call(SET.unknown,"__proto__")'),true);assert.equal(b.set().unknown.x,0);b.save();assert.equal(Object.hasOwn(JSON.parse(b.data.get('km2set')),'__proto__'),false);});
