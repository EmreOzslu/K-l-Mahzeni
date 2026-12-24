/* Source-level expansion parity: intentionally includes pre-existing named variants and duplicate input names/IDs. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process');
const path='src/js/oynanis/99zz_items11.js',base='5dcf095cf3125657491ef61df9f1f64c0f853bd6';
const old=cp.execFileSync('git',['show',`${base}:${path}`],{encoding:'utf8'}),next=fs.readFileSync(path,'utf8');
const input={BASES:{weapon:[{n:'X',m:'sword',t:0,imp:{physFlat:[3,8],crit:[1.5,2.5],str:'x'}},{n:'Y',m:'wand',t:4,imp:{mana:[1,1]}},{n:'Kadim X',v11:1},{n:'X',m:'staff',t:2}],ring:[{n:'Z',imp:{life:[5,8]}}]},UNI:[{id:'x',slot:'weapon',name:'One',mods:{a:2.9,b:.4,c:'hello'}},{id:'x_y1',v11:1,name:'Existing',mods:{a:1}},{id:'x',slot:'ring',name:'Duplicate input',mods:{v:-4}}]};
function run(s){const c=vm.createContext(JSON.parse(JSON.stringify(input)));vm.runInContext(s+'\nthis.out=JSON.stringify({BASES,UNI,IV11});',c);return JSON.parse(c.out)}
const a=run(old),b=run(next);assert.deepEqual(a,b);assert.equal(a.BASES.weapon.filter(r=>r.n==='Kadim X').length,1);assert.equal(a.UNI.filter(r=>r.id==='x_y2').length,2);assert.equal(a.BASES.weapon.find(r=>r.n==='Kararmış X').m,'sword');console.log('P45-03: duplicate input ordering, existing variants, numeric/string/array affixes and output JSON exact.');
