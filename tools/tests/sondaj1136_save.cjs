const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../../src/js/x/sondaj1136/1136a_defter.js'),'utf8');
function run(search,initial){
 const sandbox={location:{search},PERSIST:[],P:JSON.parse(JSON.stringify(initial)),GECE1103:{},ARA940:{},NET:{on:false},clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),KADRO1090:{KISI:{}},T16:a=>a};
 vm.createContext(sandbox);vm.runInContext(src,sandbox);return {sandbox,rec:()=>vm.runInContext('SONDAJ1136.rec()',sandbox),on:()=>vm.runInContext('SONDAJ1136.on()',sandbox)};
}
const old={b:4,n:3,s:{son:6,ver:0},t:{d:2,n:7}};
let t=run('',{k1135:old});assert.deepStrictEqual(JSON.parse(JSON.stringify(t.rec())),old);assert(!('k1135' in t.sandbox.P));assert(t.sandbox.PERSIST.includes('k1136'));
let other={model:'kulsoy',n:9};t=run('',{k1135:other});assert.equal(t.rec().b,0);assert.deepStrictEqual(t.sandbox.P.k1135,other);
t=run('&c1135=0',{k1136:old,k1135:other});assert(t.on());assert.deepStrictEqual(JSON.parse(JSON.stringify(t.rec())),old);assert.deepStrictEqual(t.sandbox.P.k1135,other);
t=run('&c1136=0',{k1136:old});assert(!t.on());assert.deepStrictEqual(t.sandbox.P.k1136,old);assert(t.sandbox.PERSIST.includes('k1136'));
t=run('',{k1136:old,k1135:{b:1,n:1,s:{},t:{d:1,n:0}}});assert.deepStrictEqual(JSON.parse(JSON.stringify(t.rec())),old);
console.log('5 save isolation cases passed');
