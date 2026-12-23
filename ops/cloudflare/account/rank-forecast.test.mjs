import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {patchRankForecast} from './rank-forecast.mjs';
const native=fs.readFileSync(new URL('../../../src/js/x/160_guclendir.js',import.meta.url),'utf8');
const marker=fs.readFileSync(new URL('../../../src/js/x/607_su_rotasi.js',import.meta.url),'utf8').split('\n')[0];
const input=native+'\n'+marker+'\n',patched=patchRankForecast(input);
assert.throws(()=>patchRankForecast(patched),/unique anchor/);
assert.throws(()=>patchRankForecast(input.replace('if(!upCan160(display))h+=','if(!upCan160(it))h+=')),/unique anchor/);
assert.equal(patched.split('h+=ashUpgradeForecast22(display);').length,2);
const lang={en:false},ctx=vm.createContext({document:{createElement:()=>({}),head:{append(){}}},ECO11:{k:100},
 T16:(tr,en)=>lang.en?en:tr,esc:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),
 P:null,EQS:['armor','weapon'],itemCol:()=> '#aaa',rarCls:()=> 'rare',iconSVG:()=> '<svg></svg>',
 tipHTML:()=>'',cellHTML:()=>'<button></button>'});
vm.runInContext(patched,ctx);
const run=s=>vm.runInContext(s,ctx);
const gear=(id,more={})=>({id,kind:'gear',name:'QA '+id,slot:'armor',base:'Demir',rar:2,il:9,def:{armor:100,eva:25},imp:{},mods:[],...more});
ctx.it=gear(1,{up:3,upF:-200,q:'bad'});
ctx.P={eq:{armor:ctx.it},inv:[],gold:9000,mats:{demir:40,ruh:20,kor:9}};
const before=JSON.stringify(ctx.P);let h=run('upHTML160()');
assert.match(h,/class="ashUpgrade22"/);assert.match(h,/Başarı: %0/);assert.doesNotMatch(h,/%-110|NaN/);
assert.match(h,/Bu deneme başarılı olamaz; gösterilen artış teoriktir/);
assert.match(h,/Altın: 32 · Demir: 8 · Ruh Tozu: 2/);
assert.match(h,/İade: Altın: 16 · Demir: 4 · Ruh Tozu: 1/);
assert.match(h,/Zırh: 112 → 116/);assert.equal(JSON.stringify(ctx.P),before);
lang.en=true;h=run('upHTML160()');assert.match(h,/Success: 0%/);assert.match(h,/This attempt cannot succeed/);
lang.en=false;
ctx.it.up=0;ctx.it.upF=0;h=run('upHTML160()');assert.match(h,/Bu güçlendirme garantili/);assert.doesNotMatch(h,/İade: Altın/);
ctx.it.up=10;assert.match(run('upHTML160()'),/En üst güçlendirme/);
ctx.it.cor=true;assert.doesNotMatch(run('upHTML160()'),/class="ashUpgrade22"/);
ctx.it=gear(2,{unid:true,name:'SECRET GEAR',up:7});ctx.P.eq={armor:ctx.it};
h=run('upHTML160()');assert.doesNotMatch(h,/SECRET GEAR|ashUpgrade22|data-ugo=/);
assert.equal(run('ashUpgradeForecast22(it)'),'');
ctx.it=gear(3,{slot:'weapon',imp:{physFlat:12},mods:[null,{k:'physFlat',v:4},{k:'physFlat',v:'bad'}]});
assert.match(run('ashUpgradeForecast22(it)'),/Taban fiziksel hasar: 16 → 16,64/);
console.log('PASS rank forecast actual 160 anchor, duplicate/missing guard, native price/refund, effective odds, malformed read-only and hidden/corrupt privacy');
