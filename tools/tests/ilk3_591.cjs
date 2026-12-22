const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const ROOT=path.join(__dirname,'../..');
const boxes=[];let clicks=null,saved=0;
const c=vm.createContext({
 LANG12:'tr',SET:{},ST:{maxHp:100},P:{hp:100,dead:false,fl:[2,1],reh96:1},Z:{floor:1},REH96:{on:true,el:{hidden:false}},
 rehBox96:(key,label,line,control)=>{boxes.push({key,label,line,control});},rehTick96:()=>{},rehClear96:()=>{},
 inDungeon:()=>true,dev131:()=>'ptr',tch131:()=>true,save:()=>{},saveSet:()=>{saved++;},renderPanel:()=>{},
 setHTML:()=>'<div class="list"></div>',
 document:{addEventListener:(t,fn)=>{if(t==='click')clicks=fn;}},
});
vm.runInContext(fs.readFileSync(path.join(ROOT,'src/js/x/591_ilk3.js'),'utf8'),c);
/* 1 · numaralı adım */
c.rehBox96('attack:ptr','Düşmana yaklaş.','Sağ alttaki ana saldırıya dokun.','s0');
assert.equal(boxes.at(-1).label,'Adım 3/6 · Düşmana yaklaş.');
c.rehBox96('tour:han:true:ptr','Han.','x',null);assert.equal(boxes.at(-1).label,'Han.');
c.rehBox96('portal:ptr:true:false','Açık portal.','x',null);assert.match(boxes.at(-1).label,/^Adım 6\/6/);
/* 2 · can yarının altında iksir adımı; üstünde yok */
boxes.length=0;c.rehTick96();assert.equal(boxes.length,0);
c.P.hp=40;c.rehTick96();assert.equal(boxes.at(-1).key,'pot:ptr');assert.equal(boxes.at(-1).control,'f0');
c.P.fl[0]=0;boxes.length=0;c.rehTick96();assert.equal(boxes.length,0);
c.P.fl[0]=1;c.Z.floor=2;c.rehTick96();assert.equal(boxes.length,0);
/* 3 · ayar satırı ve anahtar */
assert.match(c.setHTML(),/data-r591="off"/);
const ev=v=>({target:{closest:()=>({dataset:{r591:v}})}});
clicks(ev('off'));assert.equal(c.SET.tut25,false);
clicks(ev('reset'));assert.equal(c.SET.tut25,true);assert.equal(c.P.reh96,0);assert.equal(saved,2);
/* 4 · CSS: mahzende rehber artık gizlenmiyor; 335 rehberi süreyle silmiyor */
const apk=fs.readFileSync(path.join(ROOT,'src/css/472_apk_panel.css'),'utf8');
assert.ok(!/body\.dun60 :is\([^)]*#reh96/.test(apk));
assert.ok(!/'reh96'/.test(fs.readFileSync(path.join(ROOT,'src/js/x/335_hud_sure.js'),'utf8')));
console.log('591: adım numarası, iksir adımı, ayar anahtarı, mahzende görünür rehber');
