const assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs'), path=require('node:path');
const filename=process.argv[2]||path.join(__dirname,'../../src/js/arayuz/99zzzzzzzzzzzz_ux26.js');
const src=fs.readFileSync(filename,'utf8'), start=src.indexOf('const SEARCH_ADV26='), end=src.indexOf('const SQ26=',start);
assert.ok(start>=0&&end>start);
const ctx=vm.createContext({});
vm.runInContext(src.slice(start,end),ctx);
function node(textContent){const c=new Set();
 return {textContent,classList:{contains:k=>c.has(k),remove:k=>c.delete(k),toggle(k,on){if(on)c.add(k);else c.delete(k);}},matches:()=>false};}
const normal=node('Ses ayarları'),a=node('Bloom'),x=node('Gölgeler'),h=node('Gelişmiş görüntü'),d=node(h.textContent+a.textContent+x.textContent),z={style:{}},body=node('');
d.open=false;d.matches=()=>true;d.querySelector=()=>h;d.querySelectorAll=()=>[a,x];
body.dataset={st15:'gorsel'};body.querySelector=()=>z;
body.querySelectorAll=s=>s==='[data-t14]'?[normal,d]:[d];
const has=(e,k='h26')=>e.classList.contains(k);
ctx.setFind26(body,'bloom');assert.equal(d.open,true);assert.equal(has(a),false);assert.equal(has(x),true);assert.equal(has(normal),true);assert.equal(z.style.display,'none');
ctx.setFind26(body,'gelişmiş');assert.equal(has(a),false);assert.equal(has(x),false);assert.equal(z.style.display,'none');
ctx.setFind26(body,'eksik');assert.equal(has(d),true);assert.equal(z.style.display,'');assert.equal(d.open,false);
ctx.setFind26(body,'');assert.equal(body.dataset.st15,'gorsel');assert.equal(d.open,false);assert.equal([d,a,x,normal].some(e=>has(e)),false);
d.open=true;ctx.setFind26(body,'ses');assert.equal(d.open,false);ctx.setFind26(body,'');assert.equal(d.open,true);
console.log('PASS advanced row/section matching, truthful empty state and expansion restoration');
