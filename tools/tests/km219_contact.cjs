// node tools/tests/km219_contact.cjs · WebAudio çıkışına giden ses, tek tetik ve kombo.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const src=fs.readFileSync(path.resolve(__dirname,'../../src/js/x/219_darbe_sesi.js'),'utf8');
const hooks={},seen=[],P={rig:{},eq:{weapon:{}},actStamp:0,x:1,z:2},SET={sound:true,sfxVol:.8,impact:1};
let buffers=0;
const ctx={state:'running',currentTime:0,
 createBuffer(ch,n,hz){buffers++;assert.equal(ch,1);assert.equal(hz,22050);const a=new Float32Array(n);return {getChannelData:()=>a};},
 createBufferSource(){return {playbackRate:{value:1},connect(g){this.g=g;},start(){seen.push(this);},disconnect(){this.done=true;}};},
 createGain(){return {gain:{value:0},connect(node){assert.equal(node,sandbox.AU.m);},disconnect(){this.done=true;}};}};
const sandbox={P,SET,cue262:{handled:()=>false},audible10:()=>SET.sound,AU:{ctx,m:{}},MODE:'play',Z:{},PROJ:[],ON:{add(n,f){hooks[n]=f;}},uCast:()=>42};
vm.runInNewContext(src,sandbox);
function cast(m='sword',step=0,a='arc'){
 P.rig.wm10=m;P.actStamp++;const s={sk:{a}};P.actSk=s.sk;
 assert.equal(sandbox.uCast(s),42);
 if(a==='arc')s.combo=step;
 if(a==='proj')P.pc=step;
 hooks.skill(0);return s;
}
function contact(s,k=0,dmg=8,e={rar:k===1?2:0}){
 hooks.hit(e,s,dmg,k===2,{fx:P.x,fz:P.z,noLuck:false,kb:({proj:3,cone:3,line:5})[s.sk.a]??(s.combo===2?7:3.5)});
}
function end(n){
 assert.equal(seen.length,n);const src=seen.at(-1);
 assert(src.g.gain.value>0&&src.g.gain.value<=.65);
 src.onended();assert(src.done&&src.g.done);ctx.currentTime+=.2;
 return src;
}
const hashes=new Set();let count=0;
for(const m of ['sword','mace','flail','spear','bow','xbow','wand','scythe'])for(const k of [0,1,2]){
 let first;
 for(const step of [0,1,2]){
  const ranged=m==='bow'||m==='xbow'||m==='wand',s=cast(m,step,ranged?'proj':'arc'),e={rar:k===1?2:0};
  if(ranged){
   sandbox.PROJ=[{s,own:'p',hit:new Set([e]),x:3,z:5,vx:2,vz:3}];
  }
  contact(s,k,8,e);contact(s,k,8,e);
  const sample=end(++count),pcm=sample.buffer.getChannelData(0);
  if(!step){
   first=sample.buffer;assert(pcm.length<4800&&pcm.every(v=>Math.abs(v)<=.78001));
   hashes.add(crypto.createHash('sha256').update(pcm).digest('hex'));
  }else assert.equal(first,sample.buffer);
  assert.equal(sample.playbackRate.value,[1,1.06,.91][step]);
 }
}
assert.equal(hashes.size,24);assert.equal(buffers,24);
// Sonraki kullanım, uçuşta olan atışın önceden belirlenmiş ikinci vurgusunu değiştirmez.
const arrow=cast('bow',1,'proj'),enemy={};cast('bow',2,'proj');
sandbox.PROJ=[{s:arrow,own:'p',hit:new Set([enemy]),x:3,z:5,vx:2,vz:3}];
contact(arrow,0,8,{});assert.equal(seen.length,count);
contact(arrow,0,8,enemy);assert.equal(end(++count).playbackRate.value,1.06);
contact(cast('spear',0,'line'));end(++count);contact(cast('wand',0,'cone'));end(++count);
const s=cast();contact({...s});contact(s,0,0);P.pend={};contact(s);P.pend=null;P.roll=1;contact(s);P.roll=0;
s.cosm=true;contact(s);contact(cast('unknown'));const t=cast();P.eq.weapon={};contact(t);
for(const [o,k,v] of [[SET,'sound',false],[SET,'impact',0],[SET,'sfxVol',0],[P,'dead',true],[ctx,'state','suspended']]){
 const saved=o[k];o[k]=v;contact(cast());o[k]=saved;
}
assert.equal(seen.length,count);
SET.impact=.6;contact(cast());assert.equal(end(++count).g.gain.value,.45*.6);
for(let i=0;i<4;i++){contact(cast());contact(cast());ctx.currentTime+=.08;}
assert.equal(seen.length,count+3);
console.log('219 OK: 24 distinct bounded buffers, 72 articulations, reuse, in-flight order, contact guards, mute and voice limits.');
