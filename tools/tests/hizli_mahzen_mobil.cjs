'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const r=fs.readFileSync('src/js/cekirdek/76_r1.js','utf8'),m=fs.readFileSync('src/js/arayuz/80_mobile.js','utf8');
assert.doesNotMatch(m, /d\.id='qk9'/);
const code=r.split('\n').find(s=>s.includes("let b=$('#qkb6')"));
function run(coarse,cls){
 let e;const c=vm.createContext({MODE:'play',Z:{kind:'town'},PANEL:null,P:{maxFloor:2},matchMedia:()=>({matches:coarse}),
  $:()=>e,setInterval:fn=>fn(),quick6:()=>{},document:{createElement:()=>({}),body:{classList:{contains:n=>cls.includes(n)},appendChild:x=>{e=x;}}}});
 vm.runInContext(code,c);return e;
}
assert.equal(run(true,[]),undefined);
assert.equal(run(false,['mob']),undefined);
assert.equal(run(false,['hud-mob']),undefined);
assert.equal(run(false,['hud-pc']).id,'qkb6');
console.log('Quick Delve touch shortcut absent; desktop path intact.');
