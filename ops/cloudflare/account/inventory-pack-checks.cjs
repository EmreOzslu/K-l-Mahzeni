const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
class NodeStub{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.events={};this.isConnected=true;this.className='';
  this.classList={contains:k=>this.className.split(' ').includes(k),add:k=>this.className+=' '+k,toggle:k=>{if(this.classList.contains(k)){this.className=this.className.replace(k,'');return false}this.classList.add(k);return true}};}
 setAttribute(k,v){this[k]=v}
 get nextSibling(){const a=this.parentElement.children;return a[a.indexOf(this)+1]}
 addEventListener(k,f){this.events[k]=f}
 remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(n=>n!==this)}
 append(...nodes){for(let x of nodes){if(typeof x==='string')x={textContent:x};x.remove?.();this.children.push(x);x.parentElement=this}}
 prepend(x){this.children.unshift(x);x.parentElement=this}
 replaceChildren(...xs){this.children=[];this.append(...xs)}
 querySelectorAll(k){return this.children.flatMap(n=>[
  ...(k[0]==='.'?n.classList?.contains(k.slice(1)):k==='[data-itab]'?n.dataset?.itab:n.attr===k)?[n]:[],
  ...(n.querySelectorAll?.(k)||[])])}
 querySelector(k){return this.querySelectorAll(k)[0]}
 click(){this.events.click?.();this.onclick?.()}
}
const title=new NodeStub(),wallet=new NodeStub(),P={name:'Kül',cls:'sovalye',lvl:36,cur:{wis:3},mats:{kor:4}};
const ctx={P,document:{createElement:k=>new NodeStub(k),getElementById:k=>k==='pTitle'?title:wallet},
 CLASSES:{sovalye:{n:'Kül Şövalyesi'}},MATS:{kor:{n:'Kor'}},CURR:{wis:{n:'Teşhis'}},ITAB:'all',SEL:null,T16:x=>x};
vm.runInNewContext(fs.readFileSync(require.resolve('./inventory-pack.js'),'utf8')+';this.pack=ashPack',ctx);
function run(){
 const add=(p,c,attr)=>{const n=new NodeStub();n.className=c;n.attr=attr;p.append(n);return n};
 const body=new NodeStub(),root=add(body,'inv5'),bag=add(root,'bagw'),doll=add(root,'dollw'),tip=add(root,'tipw'),list=add(bag,'bag5'),bar=add(body,'bar14'),menu=add(bag,'menu14');
 const arm=add(body,'arm15'),search=add(body,'sr120'),tabs=add(bag,'bt5'),more=add(bar,'more615');
 const gear=add(bar,'g14'),sort=add(bar,'sort615','[data-bulk="sort"]'),smart=add(bar,'ib14','[data-bulk="smart"]');
 gear.onclick=()=>menu.classList.toggle('on');
 add(tabs,'cap5');add(doll,'ashVault');add(doll,'st5');add(doll,'chr');add(bag,'invHead615');
 add(more,'','summary');const bulk=add(more,'row'),currency=add(more,'cur5');
 for(const k of ['all','gear','jew','gem','charm']){const b=add(tabs,'tab');b.dataset.itab=k;b.onclick=()=>ctx.ITAB=k}
 ctx.pack.mount(root,doll,bag,tip,list,bar,menu);
 assert.equal(root.querySelectorAll('.tab').length,5);assert.equal(arm.parentElement.className,'apFeet');
 assert.equal(search.parentElement.className,'apTop');assert.equal(bulk.parentElement.className,'apDrawer');assert.equal(currency.parentElement,bulk.parentElement);
 assert.deepEqual(bar.children,[sort,gear,more,smart]);assert.ok(root.classList.contains('ashPack'));
 const button=root.querySelector('.apStats');button.click();assert.ok(doll.classList.contains('apShowStats'));
 return {list,gear,tip,menu,root};
}
const first=run();first.list.scrollTop=228;first.list.events.scroll();
ctx.SEL={it:{}};const next=run();assert.equal(next.list.scrollTop,228);assert.ok(next.tip.querySelector('.x593'));
next.gear.click();assert.ok(next.menu.classList.contains('on'));next.root.querySelectorAll('.tab')[2].click();
assert.equal(ctx.ITAB,'jew');assert.equal(ctx.SEL,null);assert.equal(run().list.scrollTop,0);
console.log('Inventory node retention, category changes, scroll, selection, filters and stats OK');
