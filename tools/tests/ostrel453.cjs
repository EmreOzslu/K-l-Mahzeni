const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('src/js/x/453_ostrel_kronigi.js','utf8');
const wiki=fs.readFileSync('docs/wiki/index.html','utf8'),reg=new Map();
let english=false;
const g={SET:{},T16:(a,b)=>english?b:a,esc:s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;'),storyHTML:()=>'<div id="existing-pages"></div>',LOADCARD297:{register:(k,v)=>reg.set(k,v)}};
vm.createContext(g);
vm.runInContext(src,g);
assert.match(g.storyHTML(),/Batı Kıyı Kroniği/);
assert.match(g.storyHTML(),/id="existing-pages"/);
for(const m of g.storyHTML().matchAll(/docs\/wiki\/#([a-z0-9-]+)/g))assert(wiki.includes('id="'+m[1]+'"'),m[1]);
for(const [k,entry] of reg){
 assert.equal(entry.lore.length,2);
 assert(fs.existsSync(entry.art),entry.art);
 assert(wiki.includes('../../'+entry.art));
 assert(fs.statSync(entry.art).size<160000);
}
assert.deepEqual([...reg.keys()],['town','dungeon','act-0','floor-1','act-1','act-2','act-3','act-4']);
english=true;
assert.match(g.storyHTML(),/Chronicle of the West Coast/);
assert.doesNotMatch(g.storyHTML(),/Hakon|Vorh|Gerçek yağmur|Brenna/);
console.log('Ostrel: 6 valid wiki anchors, 8 localized load registrations, existing journal preserved');
