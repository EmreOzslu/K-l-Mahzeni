const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const base=path.resolve(__dirname,'../..','src/js');
const r=p=>fs.readFileSync(path.join(base,p),'utf8');
const h=r('x/268_donum.js'),rest=r('x/457_dinlenme_tasi.js'),mid=r('oynanis/20_mid.js');
const x={SET:{},FLOORS_PER_ACT:50};
vm.createContext(x);
vm.runInContext(mid.match(/function realFloor[^\n]+/)[0]+h.slice(h.indexOf('function on268'),h.indexOf('function room268'))+rest.slice(rest.indexOf('function restRoute507'),rest.indexOf('const DIN457={')),x);
for(let floor=1;floor<=50;floor++){
 const z=Object.freeze({kind:'dungeon',floor,ff:floor});
 const m=x.restRoute507(z),L=Array.from({length:50-floor},(_,i)=>floor+1+i);
 assert.equal(m.floor,floor);
 assert.equal(m.warden,L.find(n=>x.plan268(n).donum)||0);
 assert.equal(m.refuge,L.find(n=>x.plan268(n).safe)||0);
 assert.equal(m.gate,floor<25?25:floor<50?50:0);
}
for(const other of [{kind:'town',floor:2,ff:2},{kind:'map',floor:2,ff:2},{kind:'dungeon',floor:2,ff:2,kuyu:1},{kind:'dungeon',floor:51,ff:51},{kind:'dungeon',floor:2}])assert.equal(x.restRoute507(other),null);
x.SET.donum268=false;const m=x.restRoute507({kind:'dungeon',floor:2,ff:2});assert.equal(m.warden+m.refuge,0);assert.equal(m.gate,25);
console.log('PASS 50 floors, both realm cues, no special-mode or save mutation');
