const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function test(source){
 const block=source.slice(source.indexOf('const HGBAR='),source.indexOf('/* flask / orb feedback */'));
 assert.ok(block.length>2500&&block.length<20000,'actual HUD source');
 // HUD now names the portal using the shared dirty-write helper, defined before
 // HGBAR. Execute the genuine source rather than simulating the helper.
 if(block.includes('hudLabel09b(')){
  const start=source.indexOf('function hudLabel09b('),end=source.indexOf('function refreshSkillBtns()',start);
  assert.ok(start>=0&&end>start&&end-start<500,'actual HUD accessibility helper');
  return source.slice(start,end)+block;
 }
 return block;
}
const patch=fs.readFileSync(require.resolve('./patch-game.mjs'),'utf8');
const rules=JSON.parse(patch.match(/const ashOrbRules=(\[[^\n]+\]);/)[1]);
const raw=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):fs.readFileSync(require('node:path').resolve(__dirname,'../../../index.html'),'utf8');
const before=test(raw);let next=before;
for(const [a,b] of rules){assert.equal(next.split(a).length,2);next=next.replace(a,()=>b);}
const snapshots=source=>{
 const nodes=new Map(),queries=new Map(),frames=[],events=[],raf=[],ariaWrites=[];let look=0;
 function node(sel){
  let n=nodes.get(sel);if(n)return n;
  const c=new Set(),attrs={};n={c,dataset:{},attrs,setAttribute(k,v){attrs[k]=v;ariaWrites.push([sel,k,v]);},children:[],firstChild:{},get childElementCount(){return this.children.length},style:{setProperty(k,v){this[k]=v;}},
   classList:{toggle(k,f){if(f)c.add(k);else c.delete(k);},contains:k=>c.has(k),add:k=>c.add(k),remove:k=>c.delete(k)}};
  nodes.set(sel,n);return n;
 }
 const npc={label:'Kapı'};
 const ctx={HC:{},P:{load:['x'],cds:{x:0},cdMax:{x:3},lvl:19,mp:22,hp:100,es:0,hot:0,mot:0,streak:0,fl:[2,1],flMax:3,rollCd:0,charms:[],buff:{},buffN:{},ail:{}},ST:{maxHp:100,maxMp:30,maxEs:0,bloodMagic:false,costMul:1},SKILLS:{x:{a:'arc',cost:5}},CLASSES:{a:{rc:'#afa'},b:{rc:'#aaf'}},T:0,HMODE:'pc',Z:{kind:'dungeon',enemies:[]},DZ:null,
  $:sel=>{look++;queries.set(sel,(queries.get(sel)||0)+1);return node(sel)},clamp:(x,l,h)=>Math.max(l,Math.min(h,x)),
  setT:(id,v)=>{node(id).textContent=v;},setS:(id,k,v)=>{node(id).style[k]=v;},setH:(id,v)=>{node(id).innerHTML=v;},
  T16:(a,b)=>ctx.en?b:a, sfx:k=>events.push(k),nearestInter:()=>ctx.npc&&npc,
  hud09SkillsChanged:()=>false,refreshSkillBtns:()=>{},hud09Resource:s=>s,hud09Hero:()=>'',xpNeed:()=>100,ilahNeed:()=>100,partyN:()=>1,hasM:()=>false,requestAnimationFrame:f=>raf.push(f)};
 vm.createContext(ctx);vm.runInContext(source,ctx);
 for(let f=0;f<1200;f++){
  const p=ctx.P;ctx.T=f/60;ctx.en=f%300>149;ctx.HMODE=f%120>=60?'mob':'pc';
  p.cls=f%200<100?'a':'b';p.hp=[100,34,15,14,0,65,25,35][Math.floor(f/7)%8];p.dead=p.hp===0;p.mp=(f*7)%30;
  p.hot=f%33===0;p.mot=f%19===0;ctx.ST.bloodMagic=f%97<12;p.cds.x=f%8===0?2:0;p.rollCd=(f%9)/15;ctx.npc=f%15<8;
  if(f%149===0){nodes.delete('#oH');nodes.delete('#mbH');nodes.delete('#oM');}
  ctx.hud(1/60);for(const f of raf.splice(0))f();
  frames.push(JSON.stringify([...nodes.entries()].map(([k,n])=>[k,n.textContent,n.innerHTML,[...n.c],n.style,n.dataset,n.title,n.disabled,n.attrs])));
 }
 return {frames,events,look,queries,ariaWrites};
};
const a=snapshots(before),b=snapshots(next);
assert.deepEqual(b.frames,a.frames);assert.deepEqual(b.events,a.events);assert.deepEqual(b.ariaWrites,a.ariaWrites);
if(before.includes('hudLabel09b(')){
 // One portal label per genuine TR/EN transition, not 1200 repeated writes.
 assert.deepEqual(b.ariaWrites,Array.from({length:8},(_,i)=>['#sT','aria-label',i%2?'Town portal':'Kasabaya portal']));
}
assert.ok(a.look-b.look>=4*1200);
const count=(run)=>['#oH','#oM','#mbH'].reduce((t,k)=>t+(run.queries.get(k)||0),0);
console.log('HUD: 1200 frames with health/mana, warnings, heal flashes, language and replaced nodes unchanged. Orb/bar selectors',count(a),'→',count(b));
