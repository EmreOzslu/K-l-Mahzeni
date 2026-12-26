/* Run with: node --test tools/test_input_lifecycle.cjs */
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const assert=require('node:assert/strict');
const {runInNewContext}=require('node:vm');
const {test}=require('node:test');
const source=readFileSync(join(__dirname,'../src/js/arayuz/79_input.js'),'utf8');
// The isolated lifecycle source now calls the production controller helper.
// Load that exact definition, not a broad fake that masks stale touch holds.
const padSource=readFileSync(join(__dirname,'../src/js/arayuz/11_pad.js'),'utf8');
const helperStart=padSource.indexOf('const padSlots11='),helperEnd=padSource.indexOf('// Clear only controller-owned input');
assert.ok(helperStart>=0&&helperEnd>helperStart,'production pad ownership helper missing');
const padOwnership=padSource.slice(helperStart,helperEnd);

function rig(){
 const events=new Map(),docEvents=new Map(),panelEvents=new Map(),timers=new Map(),intervals=[];
 const add=(map,name,f)=>{if(!map.has(name))map.set(name,[]);map.get(name).push(f);};
 const emit=(map,name,e={})=>{for(const f of map.get(name)||[])f(e);};
 const inputs={hold:[false,false,false,false,false],keys:{},pad:null,
  mv:{x:0,z:0},joy:null,padAim:false,auto0:false,lockE:null,mDown:false,rDown:false,forceAtk:false};
 const joy={style:{display:'block'}};
 const touch={style:{},captured:new Set(),setPointerCapture(id){this.captured.add(id);},
  hasPointerCapture(id){return this.captured.has(id);},addEventListener:(name,f)=>add(panelEvents,name,f)};
 let tick=0,count=0;
 const cs={INP:inputs,AIMO:{i:-1,t:null,on:false,fire:false},CLK:{kind:null},PAD:{active:false,prev:[],idx:-1,cross:false},PANEL:null,MODE:'play',
  joyEl:joy,$:s=>s==='#touch'?touch:s==='#joy'?joy:null,window:{},
  document:{hidden:false,getElementById:()=>null,addEventListener:(n,f)=>add(docEvents,n,f)},
  addEventListener:(name,f)=>add(events,name,f),setTimeout:f=>{timers.set(++count,f);return count;},
  clearTimeout:id=>timers.delete(id),setInterval:f=>intervals.push(f),performance:{now:()=>tick},
  updatePad:()=>{},padGet:()=>null,vPlay:()=>{},aimShow:()=>{}};
 runInNewContext(padOwnership+'\n'+source,cs);
 return {cs,inputs,joy,touch,fire:(n,e)=>emit(events,n,e),doc:(n,e)=>emit(docEvents,n,e),
  pointer:(n,id)=>emit(events,n,{pointerId:id,pointerType:'touch'}),
  panel:(n,id,target=touch)=>emit(panelEvents,n,{pointerId:id,pointerType:'touch',target}),
  flush:()=>{for(const [id,f] of [...timers]){timers.delete(id);f();}},
  noFingers:()=>emit(events,'touchend',{touches:[]}),clearWatch:(t)=>{tick=t;intervals.forEach(f=>f());}};
}

test('touch release clears a stale skill but preserves a new Space or Digit1 hold',()=>{
 const x=rig();x.inputs.hold[2]=true;x.noFingers();
 x.inputs.keys={Space:true,Digit1:true};x.inputs.hold[0]=x.inputs.hold[1]=true;
 x.flush();assert.deepEqual(x.inputs.hold,[true,true,false,false,false]);
});
test('a newly pressed touch skill survives the earlier touch release timer',()=>{
 const x=rig();x.noFingers();x.pointer('pointerdown',4);x.inputs.hold[3]=true;x.flush();
 assert.equal(x.inputs.hold[3],true);
});
test('lost joystick capture releases only the same movement finger',()=>{
 const x=rig();x.inputs.joy={id:2};x.inputs.hold[3]=true;
 x.pointer('pointerdown',2);x.pointer('pointerdown',5);
 x.panel('lostpointercapture',19);assert.equal(x.inputs.joy.id,2);
 x.panel('lostpointercapture',2,{});assert.equal(x.inputs.joy.id,2);
 x.touch.captured.add(2);x.panel('lostpointercapture',2);assert.equal(x.inputs.joy.id,2);
 x.touch.captured.delete(2);x.panel('lostpointercapture',2);
 assert.equal(x.inputs.joy,null);assert.equal(x.joy.style.display,'none');assert.equal(x.inputs.hold[3],true);
 x.clearWatch(800);assert.equal(x.inputs.hold[3],true);
});
test('hiding a live session releases all transient inputs',()=>{
 const x=rig();x.inputs.keys={Space:true,KeyW:true};x.inputs.hold[0]=true;x.inputs.pad={};
 x.inputs.padAim=x.inputs.mDown=x.inputs.rDown=x.inputs.forceAtk=x.inputs.auto0=true;
 x.inputs.lockE={};x.inputs.mv.x=1;x.inputs.mv.z=-1;x.inputs.joy={id:5};x.cs.CLK.kind='attack';
 x.cs.document.hidden=true;x.doc('visibilitychange');
 assert.equal(Object.keys(x.inputs.keys).length,0);assert.deepEqual(x.inputs.hold,[false,false,false,false,false]);
 assert.deepEqual(x.inputs.mv,{x:0,z:0});assert.equal(x.inputs.pad,null);assert.equal(x.inputs.lockE,null);
 assert.equal(x.inputs.joy,null);assert.equal(x.cs.CLK.kind,null);
 for(const k of ['padAim','mDown','rDown','forceAtk','auto0'])assert.equal(x.inputs[k],false);
});
test('gamepad-owned skill survives a delayed touch cleanup',()=>{
 const x=rig();x.noFingers();x.inputs.pad={};x.cs.PAD.active=true;x.cs.PAD.prev[7]=true;x.inputs.hold[4]=true;
 x.inputs.hold[2]=true;x.flush();assert.equal(x.inputs.hold[4],true);assert.equal(x.inputs.hold[2],false);
});
