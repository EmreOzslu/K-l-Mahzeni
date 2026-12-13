const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const code=fs.readFileSync(path.join(__dirname,'../../src/js/veri/01b_samples.js'),'utf8');
const body=code.slice(code.indexOf('const AMBIENT_SAMPLE_BUDGET'),code.indexOf('const LAYER='));
let created=0,rng=0,gains=0,disconnected=0,starts=0,fail=false;
const sources=[];
function context(){return {createBufferSource(){created++;const n={playbackRate:{},connect(){},disconnect(){disconnected++},start(){if(fail)throw Error('not playing');starts++;}};sources.push(n);return n;},
 createGain(){gains++;return {gain:{},connect(){},disconnect(){disconnected++}};}};}
const w={AU:{ctx:context(),m:{},rv:{}},SMP:{stepS:[{}],anvil:[{}],chains:[{}],hit:[{}],punchH:[{}],scrM:[{}]},LOW:false,Math:{random(){rng++;return .67},floor:Math.floor}};
const play=vm.runInNewContext(body+';playS;',w);
assert.equal(play('missing',.15),false);
for(let i=0;i<60;i++)assert.equal(play(i%2?'stepS':'chains',.14),true);
assert.equal(starts,4);assert.equal(created,4);assert.equal(gains,4);assert.equal(rng,120,'dropped playback keeps two game RNG draws');
for(const k of ['hit','punchH','scrM'])assert.equal(play(k,.25),true);
assert.equal(starts,7,'combat and voice ignore ambience cap');
sources[0].onended();sources[0].onended();assert.equal(disconnected,2);
assert.equal(play('anvil',.2),true);assert.equal(starts,8);
assert.equal(play('chains',.75),true);assert.equal(starts,9,'higher-volume chain cue is not treated as ambience');
w.AU.ctx=context();w.LOW=true;
for(let i=0;i<60;i++)assert.equal(play('stepS',.1),true);
assert.equal(starts,11,'new context gets independent 2-voice budget');
sources.at(-1).onended();fail=true;assert.equal(play('stepS',.1),false);
fail=false;assert.equal(play('stepS',.1),true);assert.equal(starts,12,'failed start releases slot');
console.log('60 overlapping requests start 4 normal / 2 low ambience voices; player hit, voice and higher-priority chain cues admitted; ended/failed sources release slots.');
