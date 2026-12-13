const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const keys={sovalye:'s_yarma',bekci:'z_savur',avci:'a_hizli',arbalet:'b_atis',rahibe:'m_durtus',dansci:'y_kesik',cadi:'c_kivilcim',rahip:'r_kesik'};
const calls=[],legacy=[];
const F={contact(){legacy.push('hit');return true},release(){legacy.push('release');return false},ready(){return false},released(){return false},handled(){return false}};
const ctx={state:'running',currentTime:1,createBuffer(_,n,sr){const a=new Float32Array(n);return {getChannelData:()=>a};},
 createBufferSource(){return{playbackRate:{value:1},connect(n){this.g=n;},disconnect(){},start(){calls.push([this.buffer.getChannelData(),this.g.gain.value,this.playbackRate.value]);this.onended();}}},
 createGain(){return{gain:{},connect(){},disconnect(){}}}};
const w={FOLEY281:F,AU:{ctx,m:{}},VOL10:{ok:true},P:{},Z:{kind:'dungeon'},MODE:'play',NET:{},SET:{impact:1,sfxVol:1},LOW:false,audible10:()=>true};
const api=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/336_ana_darbe_sesi.js'),'utf8')+';WEIGHT336;',w);
let n=0;
for(const [cls,key] of Object.entries(keys)){
 w.P.cls=cls;ctx.currentTime+=.45;const s={key},e={pvp:null},cue={cue262:true};
 if(cls==='cadi'){assert(F.ready(s));assert(F.release(s));assert(F.release(s));assert(F.released(s));assert.equal(calls.length,++n);assert.equal(legacy.filter(x=>x==='release').length,0);}
 assert(F.contact(e,s,cue,false));assert(F.contact(e,s,cue,true));assert(F.handled(s));assert.equal(calls.length,++n);
 if(cls==='cadi')assert.equal(legacy.filter(x=>x==='hit').length,6);
}
assert.equal(legacy.filter(x=>x==='hit').length,7);
for(const [data,gain] of calls){assert.ok(data[0]===0);assert.ok(gain>0&&gain<=.8);assert.ok(data.length>=2205);assert.ok(Math.max(...data.map(Math.abs))>.69);assert.ok(data.every(x=>Number.isFinite(x)&&Math.abs(x)<.71));assert.ok(Math.abs(data.at(-1))<.002);}
assert.equal(new Set(calls.map(([a])=>Buffer.from(a.buffer).toString('base64'))).size,9);
const e={pvp:null},s={key:'c_kivilcim'}; w.P.cls='cadi';ctx.currentTime+=1;
F.contact(e,s,{},false);F.contact({...e,pvp:1},s,{cue262:true});F.contact(e,{...s,call:true},{cue262:true});F.contact(e,{key:'c_atestopu'},{cue262:true});
assert.equal(calls.length,n);
w.SET.sfxVol=0;F.release(s);F.contact(e,s,{cue262:true});assert.equal(calls.length,n);
w.SET.sfxVol=1;w.SET.impact=0;F.release(s);F.contact(e,s,{cue262:true});assert.equal(calls.length,n);
w.SET.impact=1;w.audible10=()=>false;F.release(s);F.contact(e,s,{cue262:true});assert.equal(calls.length,n);
console.log('336: nine finite distinct buffers; eight native contact routes; witch throw vs hit and no duplicates; misses/PvP/mute/settings.');
