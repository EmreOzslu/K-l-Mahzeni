const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const levels=[],ducks=[],wet=[],ctx={SET:{sound:true}, Z:{kind:'dungeon'},STORY:[],DLG:{q:[],t:0,on:true},doc:{isConnected:true,classList:{toggle(){},contains:()=>true},querySelector:()=>({isConnected:true})},say(){},dlgNext(){},$:()=>ctx.doc,w4Story(){},w4Intro(){},startGame(){},ASSET_BASE:'', fetch:async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(0)}),AU:{out:{},rv:{},m:{gain:{setTargetAtTime:(v)=>ducks.push(v)}},ctx:{createGain:()=>({gain:{},connect(dest){if(dest===ctx.AU.out)levels.push(this.gain.value);else if(dest===ctx.AU.rv)wet.push(this.gain.value);}}),createBufferSource:()=>({connect(){},start(){},stop(){}}),decodeAudioData:(raw,ok)=>ok({duration:2}),currentTime:1}}};
vm.createContext(ctx);
const file=process.argv[2]||path.resolve(__dirname,'../../src/js/ses/42_vo.js');
vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
const wait=()=>new Promise(setImmediate),run=s=>vm.runInContext(s,ctx);
(async()=>{
 // Actual Hask trigger through say() wrapper, including native dialog queue and wet/dry gain.
 run("say('Kapı Bekçisi Hask',['asıl oyun repliği']);dlgNext()");
 assert.equal(ctx.DLG.q[0].vo,'hask'); await wait();
 assert.equal(ctx.DLG.t,3.2);assert.equal(levels[0],.875);
 for(const [key,zone,want] of [['a1pre','dungeon',.875],['a1epi','dungeon',.875],['a1pro','dungeon',1.25],['a1ozan','town',1.25],['hask','map',1.25]]){
  ctx.Z.kind=zone;ctx.DLG.q=[];run(`say('speaker',['line'],'#fff','${key}');dlgNext()`);await wait();assert.equal(levels.at(-1),want,key);
 }
 run("Z.kind='dungeon';voPlay('intro')");await wait();assert.equal(levels.at(-1),1.25);
 assert(wet.every(x=>x===.18)&&ducks.every(x=>x===.2));
 ctx.SET.sound=false;ctx.DLG.q=[];run("say('Kapı Bekçisi Hask',['line']);dlgNext()");await wait();assert.equal(levels.length,7);
 console.log('Native Hask say → dialogue → WebAudio dry gain .875 (70% of 1.25); wet ratio/ducking/duration, narrator, intro, town, map, mute unchanged');
})().catch(e=>{console.error(e);process.exitCode=1});
