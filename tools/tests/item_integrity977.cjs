'use strict';
/* Execute the actual native source functions and the transaction guard in an
   isolated synthetic state. No network, production account, or player save. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../..'),base=process.env.KM_977_BASELINE;
const EQS=['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2'];
const clone=v=>JSON.parse(JSON.stringify(v));
const fixture=(id,more={})=>({id,kind:'gear',slot:'armor',name:'g'+id,rar:0,il:1,imp:{},mods:[],def:{armor:15},...more});
function player(inv=[],eq={}){
 return {inv,eq,charms:[null,null],charmCh:[0,0],stash:[],cls:'sovalye',lvl:10,tree:[],acts:0,tier:1,auras:[],buff:{},asc:null,ascN:[],hp:100,mp:50,es:0,gold:1000,mats:{demir:20,ruh:10,kor:5},cur:{wis:4,boost:1},merc:'dora'};
}
function node(dataset={}){
 const event={},classList={add(){},remove(){},toggle(){}};
 return {dataset,isConnected:true,inert:false,classList,event,style:{setProperty(){}},addEventListener(k,f,capture=false){(event[k]||(event[k]=[])).push({f,capture});},closest(sel){return sel.split(',').some(p=>{const m=/^\[data-([a-z]+)(?:="([^"]+)")?\]$/.exec(p.trim());return m&&dataset[m[1]]!=null&&(m[2]==null||dataset[m[1]]===m[2]);})?this:null;},querySelector(){return this.button||(this.button=node());}};
}
function env(dir,guard){
 const code=p=>fs.readFileSync(path.join(dir,p),'utf8');
 const messages=[],sounds=[],B=node(),undoNode=node(),docEvents={};
 let buttons=[];
 B.querySelectorAll=sel=>buttons.filter(b=>sel.split(',').some(p=>{
  const m=/^\[data-([a-z]+)(?:="([^"]+)")?\]$/.exec(p.trim());
  return m&&b.dataset[m[1]]!=null&&(m[2]==null||b.dataset[m[1]]===m[2]);
 }));
 B.querySelector=sel=>B.querySelectorAll(sel)[0]||null;B.contains=b=>buttons.includes(b);
 const ctx=vm.createContext({P:player(),SEL:null,Z:{kind:'town',ground:[],allies:[{merc:'dora'}]},TOWN:{kind:'town'},MODE:'play',PANEL:'inv',NPCK:'smith',PTAB:'u',XP:{tezgah:{html(){return''},bind(){}},tav:{html(){return''}}},EQS,DOLL:EQS,INV_MAX:3,CHARM_MAX:2,STASH_MAX:10,ST:{charm:2},NORIG:false,CLASSES:{sovalye:{base:{charm:2},rage:true,wpn:['sword']},cadi:{base:{charm:2}}},TIERS:{1:{res:0}},TREE:{},AURAS:{},PERSIST:[],XTICK:[],ON:{add(){}},MOBILE:false,PAD:{glyph:false},innerWidth:1200,innerHeight:800,performance:{now:()=>1000},
  T16:(a,b)=>a,esc:s=>String(s),rarCls:()=>'',sfx:s=>sounds.push(s),msg:s=>messages.push(s),itemValue:it=>it.price??105,rumble(){},clamp:(v,min,max)=>Math.max(min,Math.min(max,v)),bonus424:()=>0,
  nameItem(){},CURR:{wis:{s:'Wis'},boost:{s:'Boost'}},CRAFT:{wis:{ok:it=>it.unid,do:it=>{it.unid=false;}},boost:{ok:()=>true,do:it=>{it.def.armor+=50;}}},
  iconSVG:()=>'',itemCol:()=>'',labelText:it=>it.name,tipHTML:()=>'',tipFull:()=>'',cellHTML:()=>'',bindSkills(){},bindPas(){},bindSet(){},bindNpc(){},
  document:{body:{appendChild(){}},createElement:()=>undoNode,getElementById:id=>id==='pBody'?B:undoNode,addEventListener(k,f,capture=false){(docEvents[k]||(docEvents[k]=[])).push({f,capture});}},$:(sel)=>sel==='#pBody'?B:null,setTimeout:()=>1,clearTimeout(){},calcStats(){},refreshSkillBtns(){},renderPanel(){ctx.renders++;},save(){ctx.saves++;},
  acik710:()=>true,MERCS:{dora:{n:'Dora'}},killAlly(){},pickup(o){const i=ctx.Z.ground.indexOf(o);if(i>=0)ctx.Z.ground.splice(i,1);},removeGround:i=>ctx.Z.ground.splice(i,1),
  invCnt:()=>ctx.P.inv.filter(it=>it.kind!=='charm').length,charmCnt:()=>ctx.P.inv.filter(it=>it.kind==='charm').length,
  renders:0,saves:0
 });
 const run=s=>vm.runInContext(s,ctx);
 const part=(name,start,end)=>{const s=code(name),a=s.indexOf(start),b=s.indexOf(end,a+start.length);assert(a>=0&&b>a,name+' '+start);run(s.slice(a,b));};
 part('src/js/oynanis/05_items.js','function applyCurrency(','function rollRarity(');
 part('src/js/oynanis/05_items.js','function gatherStats(','const ARCH_COEF=');
 part('src/js/arayuz/09_ui.js','function statSnap(','const SNNEN09=');
 part('src/js/arayuz/09_ui.js','function itemAction(','/* ---------- skills panel ---------- */');
 part('src/js/arayuz/09c_icons.js','const UPC=','let UPT=');
 const undoSrc=code('src/js/arayuz/99zzzzz_inv14.js');
 run(undoSrc.slice(undoSrc.indexOf('const INV14='),undoSrc.indexOf('const IC14=')));
 run(code('src/js/x/160_guclendir.js'));
 run(code('src/js/x/723_yoldas.js'));
 run(code('src/js/x/212_ux_canta.js'));
 if(guard)run(code('src/js/x/977_esya_islem_guvenligi.js'));
 return {ctx,run,messages,sounds,B,node,buttons:b=>{buttons=b;},fire(b,type='click',shiftKey=false){
  let stopped=false;
  const e={type,target:b,pointerType:'mouse',shiftKey,preventDefault(){},stopImmediatePropagation(){stopped=true;},stopPropagation(){stopped=true;}};
  for(const x of docEvents[type]||[]){if(x.capture)x.f(e);if(stopped)return;}
  for(const x of B.event[type]||[]){if(x.capture)x.f(e);if(stopped)return;}
  for(const x of b.event[type]||[]){if(x.capture)x.f(e);if(stopped)return;}
  if(type==='click')b.onclick?.(e);
  if(type==='contextmenu')b.oncontextmenu?.(e);
 }};
}
function set(e,p){e.ctx.P=p;e.ctx.SEL=null;e.run('calcStats()');}
let n=0;const test=(label,fn)=>{fn();n++;console.log('PASS',label);};
if(base){
 const b=env(base,false);
 const lost=fixture(1),keep=fixture(2);
 set(b,player([keep]));b.ctx.SEL={src:'inv',it:lost};b.run("itemAction('sell')");
 assert.equal(b.ctx.P.inv.length,0);assert.equal(b.ctx.P.gold,1105);
 set(b,player([keep],{armor:lost}));b.ctx.lost=lost;b.run('quickAct(lost)');assert.equal(b.ctx.P.inv.length,1);assert.equal(b.ctx.P.inv[0],lost);
 set(b,player([fixture(3),fixture(4),fixture(5)]));b.ctx.o={kind:'item',it:fixture(6)};b.ctx.Z.ground=[b.ctx.o];b.run('pickup(o);pickup(o)');
 assert.equal(b.ctx.P.yol723.c.length,2);
 set(b,player([]));b.ctx.it=fixture(7);b.run('upDo160(it)');assert.equal(b.ctx.P.gold,800);assert.equal(b.ctx.it.up,1);
 const p1=player([fixture(8)]),p2=player([fixture(9)]);set(b,p1);b.run('windowUndo=snap14()');set(b,p2);b.run('undo14(windowUndo)');assert.equal(p2.inv[0].id,8);
 const locked=fixture(10,{lock:true}),bound=fixture(11,{bound:1}),quest=fixture(12,{quest:1});set(b,player([locked,bound,quest]));const rarity=b.node({bulk:'0'});b.buttons([rarity]);b.run('bindPanel()');b.fire(rarity);assert.deepEqual(b.ctx.P.inv,[locked]);
 console.log('REPRO baseline: stale sale removed wrong item/credited 105; quick-action ghost duplicate; repeated companion pickup duplicated; stale forge deducted 200; undo overwrote next character; 212 bulk capture preserved only lock, sold bound and quest.');
}
const e=env(root,true),c=e.ctx,r=e.run;
test('stale sale, equip and currency preserve unrelated bag, funds and equipment',()=>{
 const lost=fixture(1,{unid:true}),keep=fixture(2);set(e,player([keep]));c.SEL={src:'inv',it:lost};c.lost=lost;
 r("itemAction('sell');itemAction('eq:armor');quickAct(lost)");
 assert.deepEqual(c.P.inv,[keep]);assert.equal(c.P.gold,1000);assert.equal(c.P.cur.wis,4);
 assert.equal(r("applyCurrency('wis',lost)"),false);assert.equal(c.P.cur.wis,4);assert.equal(lost.unid,true);
});
test('wrong slot, unidentified, wrong class and equipped item cannot be sold/equipped from false source',()=>{
 const a=fixture(1),b=fixture(2,{unid:true}),x=fixture(3,{cls:'cadi'}),p=player([a,b,x]);set(e,p);
 c.SEL={src:'inv',it:a};r("itemAction('eq:weapon')");assert.equal(p.eq.weapon,undefined);
 c.SEL={src:'inv',it:b};r("itemAction('eq:armor')");assert.equal(p.eq.armor,undefined);
 c.SEL={src:'inv',it:x};r("itemAction('eq:armor')");assert.equal(p.eq.armor,undefined);
 c.SEL={src:'inv',it:a};r("itemAction('eq:armor');itemAction('sell')");assert.equal(p.eq.armor,a);assert.equal(p.gold,1000);assert.deepEqual(p.inv,[b,x]);
});
test('repeated gear or charm quick action executes exactly once',()=>{
 const g=fixture(1),old=fixture(2),keep=fixture(3),ch=fixture(4,{kind:'charm'});set(e,player([g,keep,ch],{armor:old}));c.g=g;c.ch=ch;
 r('quickAct(g);quickAct(g);quickAct(ch);quickAct(ch)');
 assert.equal(c.P.eq.armor,g);assert.equal(c.P.charms[0],ch);assert.deepEqual(c.P.inv,[keep,old]);
});
test('native equipment preview matches actual stat snapshot and preserves HP/MP/ES and item JSON',()=>{
 const old=fixture(1,{def:{armor:42,es:21},mods:[{k:'life',v:12}]}),next=fixture(2,{q:20,up:3,def:{armor:98,es:29},mods:[{k:'life',v:23}]});
 set(e,player([next],{armor:old}));c.next=next;c.SEL={src:'inv',it:next};const before=JSON.stringify(c.P);
 const forecast=r("previewStats09(next,'armor',statSnap)");assert.equal(JSON.stringify(c.P),before);
 r("itemAction('eq:armor')");assert.equal(JSON.stringify(r('statSnap()')),JSON.stringify(forecast));assert.equal(c.P.eq.armor,next);
});
test('actual currency mutation invalidates upgrade cache; same-id different character invalidates cache',()=>{
 const base=fixture(5,{def:{armor:100}}),a=fixture(7,{def:{armor:80}}),b=fixture(7,{def:{armor:140}});
 set(e,player([a],{armor:base}));c.a=a;c.b=b;assert.equal(r('isUpgrade(a)'),-1);
 assert.equal(r("applyCurrency('boost',a)"),true);assert.equal(r('isUpgrade(a)'),1);assert.equal(c.P.cur.boost,0);
 set(e,player([b],{armor:fixture(5,{def:{armor:200}})}));assert.equal(r('isUpgrade(b)'),-1);
});
test('bulk normal/magic/rare sale protects locked, bound, quest and unidentified items; exact receipt',()=>{
 const a=fixture(1,{price:1049}),l=fixture(2,{lock:true}),b=fixture(3,{bound:1}),q=fixture(4,{quest:1}),u=fixture(5,{unid:true}),keep=fixture(6,{rar:1});
 set(e,player([a,l,b,q,u,keep]));const bulk=e.node({bulk:'0'});e.buttons([bulk]);r('bindPanel()');e.fire(bulk);
 assert.deepEqual(c.P.inv,[l,b,q,u,keep]);assert.equal(c.P.gold,2049);assert.equal(e.messages.at(-1),'+10 A 49 G · 3 korumalı eşya saklandı');
 assert.equal(r('saleValue09c(99.999)'),'1 A');assert.equal(r('saleValue09c(-105)'),'-1 A 5 G');assert.equal(r('saleValue09c(0)'),'0 G');
});
test('stale rendered index rejects sale/equip click; live shift-sale does not select the next item',()=>{
 const a=fixture(1),b=fixture(2),p=player([a,b]);set(e,p);const old=e.node({i:'0'});e.buttons([old]);r('bindPanel()');
 p.inv.shift();e.fire(old,'click',true);assert.deepEqual(p.inv,[b]);assert.equal(p.gold,1000);
 const fresh=e.node({i:'0'});e.buttons([fresh]);r('bindPanel()');e.fire(fresh,'click',true);assert.deepEqual(p.inv,[]);assert.equal(p.gold,1105);assert.equal(c.SEL,null);
});
test('companion full-bag pickup cannot collect same removed ground object twice',()=>{
 set(e,player([fixture(1),fixture(2),fixture(3)]));c.o={kind:'item',it:fixture(4)};c.Z.ground=[c.o];r('pickup(o);pickup(o)');
 assert.equal(c.P.yol723.c.length,1);assert.equal(c.P.yol723.c[0],c.o.it);assert.equal(c.Z.ground.length,0);
});
test('forge rejects stale and nonfinite cost, real owned attempt spends exact native 200/2 once',()=>{
 const item=fixture(1),gone=fixture(2);set(e,player([item]));c.item=item;c.gone=gone;assert.equal(r('upDo160(gone).ok'),false);assert.equal(c.P.gold,1000);
 c.P.gold=NaN;assert.equal(r('upDo160(item).ok'),false);assert.equal(item.up,undefined);assert.equal(c.P.mats.demir,20);
 c.P.gold=1000;assert.equal(r('upDo160(item).ok'),true);assert.equal(item.up,1);assert.equal(c.P.gold,800);assert.equal(c.P.mats.demir,18);
});
test('forge DOM callback owns displayed item/level and rejects second event or character switch',()=>{
 const item=fixture(1),other=fixture(2);set(e,player([item,other]));const upgrade=e.node({ugo:'1'});e.buttons([upgrade]);r("UG160.id=1;XP.tezgah.bind($('#pBody'))");e.fire(upgrade);e.fire(upgrade);
 assert.equal(item.up,1);assert.equal(other.up,undefined);assert.equal(c.P.gold,800);
 const again=e.node({ugo:'1'});e.buttons([again]);r("UG160.id=1;XP.tezgah.bind($('#pBody'))");c.P.inv.shift();e.fire(again);
 assert.equal(c.P.gold,800);assert.equal(other.up,undefined);
});
function snapshot(){r('INV14.snap=snap14()');}
function commitUndo(){r('undoBar14()');}
function undo(){r('undo14(INV14.snap);INV14.snap=null');}
test('undo restores immediate sale and prevents later pickup from being overwritten',()=>{
 const a=fixture(1),b=fixture(2),c3=fixture(3);set(e,player([a,b]));snapshot();c.P.inv.shift();c.P.gold+=105;commitUndo();undo();assert.deepEqual(c.P.inv,[a,b]);assert.equal(c.P.gold,1000);
 snapshot();c.P.inv.shift();c.P.gold+=105;commitUndo();c.P.inv.push(c3);undo();assert.deepEqual(c.P.inv,[b,c3]);assert.equal(c.P.gold,1105);
});
test('undo cannot overwrite another character or another zone',()=>{
 const a=fixture(1),b=fixture(2);const p1=player([a]),p2=player([b]);set(e,p1);snapshot();p1.inv.length=0;p1.gold+=105;commitUndo();set(e,p2);undo();assert.deepEqual(p2.inv,[b]);assert.equal(p2.gold,1000);
 set(e,p1);p1.inv=[a];snapshot();p1.inv.length=0;p1.gold+=105;commitUndo();c.Z={kind:'dungeon',ground:[],allies:[]};undo();assert.deepEqual(p1.inv,[]);assert.equal(p1.gold,1210);
});
test('undo of bulk identify restores metadata and scroll count, preserving item instance',()=>{
 const a=fixture(1,{unid:true});set(e,player([a]));snapshot();c.P.cur.wis--;a.unid=false;commitUndo();undo();assert.equal(c.P.inv[0],a);assert.equal(a.unid,true);assert.equal(c.P.cur.wis,4);
});
console.log('PASS',n,'native focused transaction/preview/receipt regression cases');
