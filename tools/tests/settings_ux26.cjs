const assert=require('assert/strict'),vm=require('vm'),fs=require('fs');
const src=fs.readFileSync(process.argv[2]||require('path').join(__dirname,'../../src/js/arayuz/99zzzzzzzzzzzz_ux26.js'),'utf8');
const start=src.indexOf('const SQ26='),end=src.indexOf('{const _rp=renderPanel;',start),tabs=src.slice(src.indexOf('function tabStep26('),src.indexOf("addEventListener('keydown',e=>{if(MODE",src.indexOf('function tabStep26(')));
const items=['A','B','C'].map(name=>({classList:{contains:k=>k==='on'&&picked===name},click:()=>clicked=name}));
let picked='',clicked='',normal=0,filtered=0;const timers=[];
const ctx=vm.createContext({PANEL:'set',SET:{},find:'hud',setNorm26:()=>normal++,setFind26:()=>filtered++,setTimeout:f=>timers.push(f),
 $:()=>({querySelectorAll:()=>items}),document:{querySelector:()=>({querySelectorAll:()=>items}),querySelectorAll:()=>items}});
vm.runInContext(src.slice(start,end)+tabs,ctx);
const listeners=[],body={addEventListener:(name,fn)=>{assert.equal(name,'click');listeners.push(fn);}};
const f=vm.runInContext('settingsClick26',ctx);
for(let i=0;i<100;i++)f(body);
assert.equal(listeners.length,1);vm.runInContext("SQ26.q='karakter'",ctx);
for(let i=0;i<8;i++)listeners[0]();
assert.equal(timers.length,1);timers.shift()();
assert.equal(normal,1);assert.equal(filtered,1);
listeners[0]();ctx.PANEL='skills';timers.shift()();assert.equal(normal,1);
const tab=vm.runInContext('tabStep26',ctx);
for(const panel of ['set','skills']){
 ctx.PANEL=panel;picked='';tab(-1);assert.equal(clicked,'C');
 tab(1);assert.equal(clicked,'A');picked='A';tab(-1);assert.equal(clicked,'C');
 tab(1,1);assert.equal(clicked,'B');
}
console.log('PASS settings: 100 renders→1 listener; 8 clicks→1 update; no delayed normalization in another panel; keyboard no-active and wrap');
