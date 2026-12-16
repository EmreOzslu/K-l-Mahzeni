import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {patchAscensionArt} from '../../ops/cloudflare/account/ascension-art-portfolio.mjs';
// Run against the assembled authenticated HTML; optional second arg is the protected asset root.
const [file,root]=process.argv.slice(2);
assert.ok(file,'Usage: node tools/qa/ascension-art-checks.mjs /path/to/beta/index.html [/path/to/beta]');
const s=fs.readFileSync(file,'utf8');
const start=s.indexOf('const ASCART631_CLASSES='),end=s.indexOf('function yolS18(){',start);
assert.ok(start>=0&&end>start);
assert.throws(()=>patchAscensionArt(s)); // Duplicate application must fail loudly.
const classes=['sovalye','cadi','avci','rahip','rahibe','dansci','arbalet','bekci'];
const ctx=vm.createContext({
 CLASSES:Object.fromEntries(classes.map(c=>[c,{n:c}])),EMBLEM:{},
 yolP18:(c,i)=>({i,n:c+i,img:'assets/ui/paths/'+c+'_'+(i+1)+'.webp?v=ascfolio1'})
});
vm.runInContext(s.slice(start,end),ctx);
const expected=new Set();
for(const c of classes){
 assert.ok(ctx.ascArt631Base(c).startsWith('assets/intro/class-'+c+'.webp?'));
 for(let i=0;i<6;i++){
  const q={a:i<2?i:i<4?0:1,g:i<2?-1:i},out=ctx.ascArt631Path(c,q);
  assert.equal(out.i,i);assert.equal(ctx.ascArt631Name({cls:c,yol18:q}),out.n);
  assert.ok(ctx.ascArt631Hud({cls:c,yol18:q}).includes(out.img));
  expected.add(out.img.split('?')[0]);
 }
 assert.equal(ctx.ascArt631Path(c,{a:0,g:5}).i,0);
 assert.equal(ctx.ascArt631Path(c,{a:1,g:2}).i,1);
 assert.equal(ctx.ascArt631Path(c,{a:-1,g:4}),null);
}
assert.equal(expected.size,48);
if(root)for(const f of expected){const b=fs.readFileSync(root+'/'+f);assert.equal(b.toString('ascii',8,12),'WEBP');}
assert.ok(s.includes("chosen:ascArt631Path(m.cls,raw?.yol18)"));
assert.ok(s.includes("setT('#lvC',ascArt631Name(P))"));
console.log('PASS 48 distinct portrait/identity routes across 8 classes; base and invalid branch fallbacks');
