import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('audio-wake.js',import.meta.url),'utf8');
function rig(){
 const pending=new Map(), log={mix:0}, make=(state='running')=>{
  let handler=null;
  return {state,resumes:0,suspends:0,adds:0,removes:0,
   addEventListener(n,f){assert.equal(n,'statechange');this.adds++;handler=f;},
   removeEventListener(n,f){assert.equal(handler,f);handler=null;this.removes++;},
   change(s){this.state=s;handler?.();},
   resume(){this.resumes++;return new Promise(()=>{});},
   suspend(){this.suspends++;return new Promise(()=>{});}
  };
 };let next=0;
 const old=make(),doc={hidden:false,addEventListener(){}},g={value:1};
 const c={AU:{ctx:old,gate:{gain:g}},SET:{sound:true},document:doc,NET:{on:false},
  landscapeBlock87:()=>false,dmusSync:()=>log.mix++,performance:{now:()=>1000},addEventListener(){},save(){},
  setTimeout:f=>{pending.set(++next,f);return next;},clearTimeout:id=>pending.delete(id)};
 runInNewContext(source,c);return {old,c,doc,g,log,pending,make};
}
test('audio-only interruption resumes, and hardware recovery clears watchdog',()=>{
 const x=rig();x.c.auWake();x.c.auWake();assert.equal(x.old.adds,1);
 x.old.change('interrupted');assert.equal(x.old.resumes,1);assert.equal(x.g.value,0);
 x.old.change('running');assert.equal(x.g.value,1);assert.equal(x.log.mix,1);assert.equal(x.pending.size,0);
});
test('background or muted hardware recovery never unmutes',()=>{
 for(const hide of [true,false]){
  const x=rig();x.c.auWake();x.doc.hidden=hide;x.c.SET.sound=hide;
  x.old.change('interrupted');x.old.change('running');
  assert.equal(x.old.resumes,0);assert.equal(x.g.value,0);assert.equal(x.old.suspends,1);
 }
});
test('new context replaces listener and cancels old watchdog',()=>{
 const x=rig();x.c.auWake();x.old.change('interrupted');assert.equal(x.pending.size,1);
 const fresh=x.make();x.c.AU.ctx=fresh;x.c.auWake();
 assert.equal(x.old.removes,1);assert.equal(fresh.adds,1);assert.equal(x.pending.size,0);
 x.old.change('interrupted');assert.equal(x.old.resumes,1);assert.equal(fresh.resumes,0);
});
test('unsupported or closed context is safe',()=>{
 const x=rig();x.c.auWake();x.old.change('interrupted');
 x.c.AU.ctx=null;x.c.auWake();assert.equal(x.old.removes,1);assert.equal(x.pending.size,0);
 x.c.AU.ctx={state:'closed'};x.c.auWake();
});
