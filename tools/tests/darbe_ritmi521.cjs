const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.argv[2]||path.resolve(__dirname,'../..');
const get=f=>fs.readFileSync(path.join(root,'src/js/x',f),'utf8');
const keys=()=>[0,.16,.28,.42,.56,.78,1].map(t=>[t,{aL:-1,chX:0,lg:.1}]);
const knight=keys(),witch=keys(),wc={mode:'pose',cue:.42,id:'witch',keys:witch},shot={};
const events=[];
const ctx={state:'running',currentTime:6,decodeAudioData:async()=>({}),createBufferSource(){return {playbackRate:{value:1},connect(){},disconnect(){},start(t){events.push([t,this.playbackRate.value]);this.onended();}}},createGain(){return {gain:{},connect(){},disconnect(){}}},createBiquadFilter(){return {frequency:{},Q:{},connect(){},disconnect(){}}}};
const P={cls:'sovalye'}, env={P,MODE:'play',Z:{kind:'dungeon'},NET:{},SET:{sound:true,impact:1,sfxVol:1},AU:{ctx,m:{}},VOL10:{ok:true},LOW:false,audible10:()=>true,clamp:(n,l,h)=>Math.min(h,Math.max(n,l)),ASSET_BASE:'',fetch:async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(16)}),auInit:()=>0,ANIMS:{scene353_ezici_darbe:knight,witch},SKILLS:{c_atestopu:shot},SKILLPOSE279:{find:(c,s)=>s===shot?wc:null}};
const whole=[knight,witch].map(k=>JSON.parse(JSON.stringify(k)));
vm.runInNewContext(get('521_darbe_ritmi.js'),env);
for(const [i,k] of [knight,witch].entries()){
 for(const index of [0,3,6])assert.deepEqual(k[index],whole[i][index]);
 for(const index of [2,4,5])assert.notDeepEqual(k[index],whole[i][index]);
}
vm.runInNewContext(get('265_kayitli_darbe_sesi.js')+';this.foley=FOLEY281',env);
env.foley.warm(ctx);
setImmediate(()=>{
 const crush={key:'s_ezici',sk:{tags:['attack','melee'],a:'line'}}, o={cue262:true,local272:true,kb:5};
 assert.equal(env.foley.contact({},crush,{...o,cue262:false},false,'phys'),false);
 assert(env.foley.contact({},crush,o,false,'phys'));
 assert.deepEqual(events,[[6,.79]]);
 env.foley.contact({},crush,o,false,'phys');assert.equal(events.length,1);
 P.cls='cadi';ctx.currentTime=7;
 const ball={own:'p',kind:'fireball',s:{key:'c_atestopu',sk:{tags:['spell']}}};
 assert(env.foley.blast(ball,'fire'));assert(env.foley.contact({},ball.s,o,false,'fire'));
 assert.deepEqual(events,[[6,.79],[7,.88]]);
 env.SET.impact=0;assert(!env.foley.blast({...ball,s:{...ball.s}},'fire'));assert.equal(events.length,2);
 console.log('521: unchanged guard/contact/times; distinct movement keys; same-tick Foley, no duplicate cast contact, mute preserved');
});
