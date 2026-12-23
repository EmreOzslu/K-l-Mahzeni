const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
let rows=null;
const table={querySelector:sel=>['.ringDiff09','tbody td:nth-child(2).up','tbody td:nth-child(3).dn2'].includes(sel)};
const head={after:el=>{rows=el.children;}};
const tip={querySelector:s=>s==='.tih'?head:s==='.cmpStats'?table:null};
const env={T16:(a,b)=>b,acik710:()=>true,queueMicrotask:f=>f(),renderPanel(){},LANG12:'tr',
 PANEL:'inv',SEL:{src:'inv',it:{kind:'gear',slot:'ring',rar:1}},P:{lvl:10,eq:{ring1:{rar:1},ring2:{rar:2}}},
 ringLabel09:id=>id,document:{body:{classList:{add(){}}},getElementById:()=>tip,
 createElement:()=>({dataset:{},children:[],append(el){this.children.push(el);}})}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../../src/js/x/1072_dil.js'),'utf8')+';this.api=DIL1072',env);
const snapshot=JSON.stringify(env.P);
env.renderPanel();assert.deepEqual(rows.map(el=>el.dataset.sign),['up','down']);
assert.equal(JSON.stringify(env.P),snapshot);
env.P.eq.ring1.asp='rare';env.renderPanel();assert.match(rows[0].textContent,/special/);
assert.match(env.api.verdict(true,true,false),/Trade-off/);
rows=null;env.SEL.it.unid=true;env.renderPanel();assert.equal(rows,null);
env.SEL.it.unid=false;env.SEL.it.cls='other';env.renderPanel();assert.equal(rows,null);
console.log('Astra · ring slots, special effects, trade-offs, restrictions and no equip writes OK');
