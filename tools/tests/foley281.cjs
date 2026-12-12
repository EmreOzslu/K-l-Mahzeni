const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const voices=[],clipIds=[];
const ctx={state:'running',currentTime:1,decodeAudioData(a){return Promise.resolve({name:clipIds[a[0]]})},
 createBufferSource(){return{connect(){},disconnect(){},start(t){voices.push([this.buffer.name,t]);this.onended()}}},createGain(){return{gain:{value:1},connect(){},disconnect(){}}}};
const world={P:{cls:'avci'},Z:{kind:'dungeon'},MODE:'play',NET:{},SET:{sound:true,sfxVol:1,impact:1},LOW:false,AU:{ctx,m:{}},
 VOL10:{ok:true},ASSET_BASE:'assets/',auInit(){},audible10:()=>true,fetch(k){clipIds.push(k.split('/').pop());const n=clipIds.length-1;return Promise.resolve({ok:true,arrayBuffer:()=>Promise.resolve([n])});},clamp:(x,a,b)=>Math.max(a,Math.min(b,x))};
const code=fs.readFileSync(path.join(__dirname,'../../src/js/x/265_kayitli_darbe_sesi.js'),'utf8');
const api=vm.runInNewContext(code+';FOLEY281',world);
(async()=>{
 api.warm(ctx);await new Promise(r=>setImmediate(r));assert.equal(clipIds.length,10);
 const shot={key:'a_hizli',p:{kind:'arrow'},sk:{tags:['attack']}},m={cue262:true,arrow281:'arrow'};
 assert(api.release(shot));assert(api.release(shot));assert.deepEqual(voices.map(x=>x[0]),['bow1.mp3','flight.mp3']);assert(voices[1][1]>voices[0][1]);
 ctx.currentTime=1.2;
 assert(!api.contact({pvp:null},shot,{arrow281:'arrow'},false,'phys'));assert.equal(voices.length,2);
 assert(api.contact({pvp:null,res:{phys:0}},shot,m,false,'phys'));assert(api.handled(shot));
 assert(api.contact({pvp:null,res:{phys:0}},shot,m,false,'phys'));assert.equal(voices.at(-1)[0],'soft.mp3');assert.equal(voices.length,3);
 ctx.currentTime=1.3;assert(api.block({},m));assert.equal(voices.at(-1)[0],'metal.mp3');
 ctx.currentTime=1.4;assert(!api.wall({own:'e',kind:'arrow',s:{}}));assert(api.wall({own:'p',kind:'arrow',s:{}}));assert.equal(voices.at(-1)[0],'hard.mp3');
 world.P.cls='cadi';ctx.currentTime=1.5;
 assert(api.contact({pvp:null},{key:'c_buzhalka',sk:{tags:['spell']}},{cue262:true},true,'cold'));assert.equal(voices.at(-1)[0],'ice.mp3');
 world.SET.sfxVol=0;ctx.currentTime=1.6;assert(!api.contact({},{sk:{tags:['spell']}},{cue262:true},true,'fire'));
 console.log('10 decoded cues; release, flight, hit, guard, wall, magic, duplicate and mute guards passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
