const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const voices=[],clipIds=[],filters=[];
const ctx={state:'running',currentTime:1,decodeAudioData(a){return Promise.resolve({name:clipIds[a[0]]})},
 createBiquadFilter(){const f={frequency:{value:0},Q:{value:0},connect(){},disconnect(){}};filters.push(f);return f},
 createBufferSource(){return{playbackRate:{value:1},connect(){},disconnect(){},start(t){voices.push([this.buffer.name,t,this.playbackRate.value]);this.onended()}}},createGain(){return{gain:{value:1},connect(){},disconnect(){}}}};
const world={P:{cls:'avci'},Z:{kind:'dungeon'},MODE:'play',NET:{},SET:{sound:true,sfxVol:1,impact:1},LOW:false,AU:{ctx,m:{}},
 VOL10:{ok:true},ASSET_BASE:'assets/',auInit(){},audible10:()=>true,fetch(k){clipIds.push(k.split('/').pop());const n=clipIds.length-1;return Promise.resolve({ok:true,arrayBuffer:()=>Promise.resolve([n])});},clamp:(x,a,b)=>Math.max(a,Math.min(b,x))};
const code=fs.readFileSync(path.join(__dirname,'../../src/js/x/265_kayitli_darbe_sesi.js'),'utf8');
const api=vm.runInNewContext(code+';FOLEY281',world);
(async()=>{
 api.warm(ctx);await new Promise(r=>setImmediate(r));assert.equal(clipIds.length,16);assert(!clipIds.includes('bow2.mp3'));
 const shot={key:'a_hizli',p:{kind:'arrow'},sk:{tags:['attack']}},m={cue262:true,arrow281:'arrow'};
 assert(api.release(shot));assert(api.release(shot));assert.deepEqual(voices.map(x=>x[0]),['bow1.mp3','flight.mp3']);assert(voices[1][1]>voices[0][1]);
 ctx.currentTime=1.2;
 assert(!api.contact({pvp:null},shot,{arrow281:'arrow'},false,'phys'));assert.equal(voices.length,2);
 assert(api.contact({pvp:null,res:{phys:0}},shot,m,false,'phys'));assert(api.handled(shot));
 assert(api.contact({pvp:null,res:{phys:0}},shot,m,false,'phys'));assert.equal(voices.at(-1)[0],'soft.mp3');assert.equal(voices.length,3);
 ctx.currentTime=1.3;assert(api.block({},m));assert.equal(voices.at(-1)[0],'guard1.mp3');
 ctx.currentTime=1.4;assert(!api.wall({own:'e',kind:'arrow',s:{}}));assert(api.wall({own:'p',kind:'arrow',s:{}}));assert.equal(voices.at(-1)[0],'hard.mp3');
 world.P.cls='cadi';ctx.currentTime=1.5;
 assert(api.contact({pvp:null},{key:'c_buzhalka',sk:{tags:['spell']}},{cue262:true},true,'cold'));assert.equal(voices.at(-1)[0],'frost1.mp3');
 const spell={key:'c_atestopu',sk:{tags:['spell']}};
 ctx.currentTime=1.65;const start=voices.length;
 assert(api.blast({own:'p',s:spell},'fire'));
 assert(api.contact({pvp:null},spell,{cue262:true},false,'fire'));
 assert.deepEqual(voices.slice(start).map(v=>v[0]),['flame1.mp3']);
 world.P.cls='sovalye';ctx.currentTime=1.8;
 const slam={key:'s_ezici',sk:{tags:['attack','melee']}},target={pvp:null,res:{phys:30}};
 assert(!api.contact(target,slam,{kb:7},false,'phys'));
 assert(api.contact(target,slam,{cue262:true,kb:7},false,'phys'));
 assert(api.contact(target,slam,{cue262:true,kb:7},false,'phys'));
 assert.deepEqual(voices.slice(-2).map(v=>v[0]),['steel1.mp3','mass1.mp3']);
 assert(voices.at(-1)[1]>voices.at(-2)[1]&&voices.at(-1)[2]<1);
 assert.equal(filters.at(-1).frequency.value,930);
 world.SET.sfxVol=0;ctx.currentTime=2;const muted=voices.length;
 assert(!api.contact(target,{...slam},{cue262:true,kb:7},false,'phys'));
 assert.equal(voices.length,muted);
 world.SET.sfxVol=1;world.P.cls='avci';ctx.currentTime=3;
 assert(api.release({...shot}));assert(clipIds.includes('bow2.mp3'));
 assert.equal(voices.at(-2)[0],'bow1.mp3','cold alternate keeps original release voice');
 await new Promise(r=>setImmediate(r));ctx.currentTime=3.2;assert(api.release({...shot}));
 ctx.currentTime=3.4;assert(api.release({...shot}));assert.equal(voices.at(-2)[0],'bow2.mp3','decoded alternate takes over');
 assert.equal(clipIds.filter(k=>k==='bow2.mp3').length,1);
 console.log('16/23 startup requests; optional bow variant fetched once; original first contact/block and mute passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
