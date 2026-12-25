'use strict';
// Exact game clock + delayed-delivery seam. Do not patch gameplay globals in production.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../../src/js/x/418_ganimet_temposu.js'),'utf8');
vm.runInNewContext(`
let P={inv:[],ak44:{s:900000}},Z={ground:[]},MODE='play',PANEL=null,BOON_OPEN=false;
const document={hidden:false},PERSIST=[],XTICK=[],hooks={},ON={add:(name,f)=>hooks[name]=f};
let saved=0,noticesSent=0,wardenDropOrigin08=null;function save(){saved++;}
Math.random=()=>{throw Error('clock drew RNG');};
function issue(it){Z.ground.push({it});}
function makeGear(rar,flags){return {rar,kind:'gear',...flags};}
function makeUnique(){return {kind:'gear',rar:4};}
function gear(rar,flags){return makeGear(rar,flags);}
function dropItem(it,x,z){if(it.err)throw Error('sentinel');return CAD418.emit(issue,it,x,z);}
`+src+`
const tick=XTICK[0];tick(.1);
const move=(s,fps=1)=>{P.moving=1;for(let i=0;i<s*fps;i++)tick(1/fps);P.moving=0;};
const idle=s=>{for(let i=0;i<s;i++)tick(1);};
const n=r=>Z.ground.filter(g=>g.it.rar===r).length;
assert.equal(PERSIST[0],'tempo418');assert(!CAD418.ready(3)&&!CAD418.ready(4));
for(const value of [null,0,'oops',[],{3:'7200',4:-1},{3:Infinity,4:NaN}]){
 P.tempo418=value;assert(!CAD418.ready(3)&&!CAD418.ready(4));
}
for(const r of [0,1,2,5,6]){dropItem(gear(r));assert.equal(n(r),1);}
for(const r of [3,4]){
 for(const flags of [{quest:1},{lock:1},{shop47:1},{kind:'charm'},{kind:'waystone'}])dropItem(gear(r,flags));
 CAD418.fixed(gear(r));assert.equal(n(r),6);
 for(const flags of [{bound:1},{_k:1},{uid:'random'},{bound:1,uid:'random'},{chase:'rare'}])dropItem(gear(r,flags));
 assert.equal(n(r),6);
}
assert.throws(()=>CAD418.fixed(gear(3,{err:true})),/sentinel/);
dropItem(gear(3));assert.equal(n(3),6);
const imported=JSON.parse(JSON.stringify(gear(3)));dropItem(imported);assert.equal(n(3),7);
Z.ground.pop();dropItem(makeUnique());assert.equal(n(4),6);assert.equal(saved,0);
hooks.skill();tick(1);idle(6);assert.equal(P.tempo418[3],1);
hooks.roll();tick(1);assert.equal(P.tempo418[3],8);
idle(99);assert.equal(P.tempo418[3],8);
const old=P;P={inv:[]};tick(1);idle(50000);assert(!CAD418.ready(3));P=old;tick(1);
move(7192,60);assert(CAD418.ready(3)&&!CAD418.ready(4));
const scheduled=CAD418.later(issue,gear(3));const before=Z;Z={ground:[]};scheduled();
assert.equal(Z.ground.length,0);assert(CAD418.ready(3));Z=before;
CAD418.emit(()=>{},gear(3));assert(CAD418.ready(3));
Z.reward='item';dropItem(gear(3));assert.equal(n(3),6);Z.reward=null;
CAD418.announce(gear(3),0,0,()=>noticesSent++);assert.equal(noticesSent,1);
CAD418.announce(gear(3),0,0,()=>noticesSent++);assert.equal(noticesSent,1);
assert.equal(n(3),7);assert.equal(saved,1);
move(28800,60);assert(CAD418.ready(3)&&CAD418.ready(4));
for(let i=0;i<10;i++)dropItem(gear(3));assert.equal(n(3),8);
assert(!CAD418.ready(3)&&CAD418.ready(4));assert.equal(saved,2);
const later=CAD418.later(issue,gear(4,{bound:1}));for(let i=0;i<100;i++)later();
assert.equal(n(4),7);assert.equal(saved,3);
`,{assert});
console.log('PASS 418: 10h @60Hz, protection, damaged saves, independent slots, cancelled/deferred delivery, reservation, notices and UID-free clock');
