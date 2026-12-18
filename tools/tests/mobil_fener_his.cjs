const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const folder=process.argv[2]||'.';
const f=fs.existsSync(folder+'/src/js/x/590_mobil_his.js')?folder+'/src/js/x/590_mobil_his.js':folder+'/590-new.js';
const callbacks={},events={},played=[];let tick=1000;
const base={TOUCH68:true,MODE:'play',SET:{hap:true},P:{load:['a','b','c','d','e'],cds:{},mp:100},ST:{},
 document:{hidden:false,readyState:'loading',addEventListener(){}},
 navigator:{},performance:{now:()=>tick},addEventListener:(k,fn)=>callbacks[k]=fn,
 padGet:()=>null,ON:{add:(k,fn)=>events[k]=fn},KMAndroid:{haptic:(...a)=>played.push(a),hapticCaps:()=>'t,c,h'},
 setInterval:()=>0,setTimeout:()=>0,Math};
vm.runInNewContext(fs.readFileSync(f,'utf8'),base);
const ev=(slot,id=11,kind='pointerdown')=>({target:{closest:()=>({id:'s'+slot,classList:{contains:()=>false}})},pointerType:'touch',pointerId:id,clientX:2,clientY:2,type:kind});
callbacks.pointerdown(ev(0));assert.equal(played.length,0);
events.skill(0);assert.equal(played.length,1);assert.equal(played[0][0],'t');
tick+=250;callbacks.pointerdown(ev(1));assert.equal(played.length,1);
events.skill(1);assert.equal(played[1][0],'c');
tick+=250;callbacks.pointerdown(ev(2));callbacks.pointercancel(ev(2,11,'pointercancel'));events.skill(2);assert.equal(played.length,2);
tick+=250;callbacks.pointerdown(ev(3));callbacks.pointerup(ev(3,11,'pointerup'));tick+=100;events.skill(3);assert.equal(played.length,3);
tick+=250;base.SET.hap=false;callbacks.pointerdown(ev(4));events.skill(4);assert.equal(played.length,3);
tick+=250;base.SET.hap=true;callbacks.blur();events.skill(0);assert.equal(played.length,3);
console.log('Touch intent, accepted cast, distinct base/skill feedback, cancel, aim release, disabled, blur passed.');
