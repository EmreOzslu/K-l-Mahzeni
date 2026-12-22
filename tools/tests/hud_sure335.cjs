const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let now=1000,seq=0,skips=0;const timers=new Map(),els=new Map();
class Observer{constructor(fn){this.fn=fn;}observe(){}disconnect(){}}
function el(id,text,classes=[]){
 const a=new Set(classes),attrs=new Set(),e={id,textContent:text,hidden:false,isConnected:true,attrs,
 classList:{contains:x=>a.has(x),add:(...ks)=>ks.forEach(k=>a.add(k)),remove:(...ks)=>ks.forEach(k=>a.delete(k))},
 querySelector:()=>({textContent:e.textContent}),setAttribute:x=>attrs.add(x),removeAttribute:x=>attrs.delete(x)};
 els.set(id,e);return e;
}
const doc={getElementById:id=>els.get(id),addEventListener(){},body:{}};
const c=vm.createContext({Z:{kind:'dungeon'},Date:{now:()=>now},document:doc,window:{addEventListener(){}},
 MutationObserver:Observer,setTimeout:(fn,ms)=>{const i=++seq;timers.set(i,[fn,now+ms]);return i;},clearTimeout:i=>timers.delete(i),
 skip131:()=>{skips++;els.get('dlg').classList.remove('on');}});
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../../src/js/x/335_hud_sure.js'),'utf8')+';globalThis.aut=AUTO335;',c);
const a=el('xtip','Lorem',['on','q60']),b=el('reh96','First guide'),d=el('dlg','first line',['on','thin146']),menu=el('panel','do not touch');
c.aut.refresh();
now=15999;
d.textContent='second line same session';
c.aut.refresh();
assert.equal(a.classList.contains('on'),true);assert.equal(b.attrs.size,0);assert.equal(skips,0);
now=16000;c.aut.refresh();
assert.equal(a.classList.contains('on'),false);assert.equal(a.classList.contains('q60'),false);
assert.equal(b.attrs.has('data-expired335'),false);assert.equal(skips,1);assert.equal(menu.attrs.size,0);
const g=el('gate27','Gate');c.aut.refresh();now=32001;c.aut.refresh();assert.equal(g.attrs.has('data-expired335'),true);g.textContent='New gate';c.aut.refresh();assert.equal(g.attrs.size,0);
c.Z.kind='town';d.classList.add('on');now=36000;c.aut.refresh();assert.equal(skips,1);
assert.equal(b.attrs.size,0);assert.equal(c.aut.limit,15000);
console.log('335: wall-clock 15s, same line sequence cannot renew, new card can show, Thyra guide (591) and town/manual panels untouched');
