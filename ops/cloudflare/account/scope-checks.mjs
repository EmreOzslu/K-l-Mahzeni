import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const src=readFileSync(new URL('./save-scope.js',import.meta.url),'utf8');
const db=new Map(),slot='kulmahzeni_e20261213_s0';
class Storage{getItem(k){return db.get(k)??null;}setItem(k,v){db.set(k,String(v));}removeItem(k){db.delete(k);}key(i){return [...db.keys()][i]??null;}get length(){return db.size;}}
const old=new Storage();old.setItem(slot,'legacy');
const ctx=scope=>{
 const c={Storage,localStorage:old,document:{querySelector:()=>({content:scope})},
 Event:class{},dispatchEvent(){},stop(){this.stopped=true;},location:{replace(p){this.path=p;}}};
 c.window=c;return c;
};
function start(scope){const c=ctx(scope);vm.runInNewContext(src,c);return c;}
const a='a'.repeat(64),b='b'.repeat(64);
let A=start(a),B=start(b);assert.equal(A.localStorage.getItem(slot),null);
const pre=A.localStorage.setItem;A.localStorage.setItem=function(k,v){return pre.apply(this,arguments);};
A.localStorage.setItem(slot,'a');B.localStorage.setItem(slot,'b');
assert.equal(start(a).localStorage.getItem(slot),'a');
assert.equal(start(b).localStorage.getItem(slot),'b');
A.localStorage.other='value';assert.equal(A.localStorage.other,'value');assert.equal(A.localStorage.length,2);
A.localStorage.clear();assert.equal(A.localStorage.getItem(slot),null);
assert.equal(old.getItem(slot),'legacy');assert.equal(B.localStorage.getItem(slot),'b');
const bad=ctx('bad');assert.throws(()=>vm.runInNewContext(src,bad));
assert.equal(bad.location.path,'/signin.html?session=storage');
console.log('10 isolated storage VM checks passed');
