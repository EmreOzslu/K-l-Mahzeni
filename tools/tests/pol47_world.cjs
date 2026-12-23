const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),a=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),base=process.argv[2];
const read=(r,p)=>fs.readFileSync(path.join(r,'src/js',p),'utf8');
const section=(s,x,y)=>s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)));
const clean=x=>JSON.parse(JSON.stringify(x));
function quest(r,lang='tr'){
 const S=read(r,'ag/78_r3.js'),events=[],calls=[],banners=[],notes=[];
 const c={MODE:'play',P:{lvl:10,gold:123,kills:5,maxFloor:10,qe8:4,qb8:2,inv:[],qc8:{}},T16:(tr,en)=>lang==='en'?en:tr,esc:s=>String(s).replace(/</g,'&lt;').replace(/>/g,'&gt;'),
 document:{addEventListener:(k,fn)=>events.push(fn)},llPush:s=>notes.push(s),banner:(...v)=>banners.push(v),sfx:k=>calls.push(k),save:()=>calls.push('save'),renderPanel:()=>calls.push('render'),calcStats:()=>calls.push('calc'),makeGear:(...v)=>({gear:v})};
 vm.createContext(c);vm.runInContext(section(S,'const QC8=','{const _ke=killEnemy'),c);
 const fire=k=>events[0]({target:{closest:()=>({dataset:{q8:k}})}});
 const data=k=>vm.runInContext('QC8['+JSON.stringify(k)+']',c);
 const state=(k,stage)=>{c.P.qc8[k]={s:stage,acc:0,k0:0,f0:0,e0:0,b0:0,done:0,perk:{}};return c.P.qc8[k];};
 const complete=(k,i)=>{const g=data(k).s[i].goal;if(g.kills)c.P.kills+=g.kills;if(g.floors)c.P.maxFloor+=g.floors;if(g.elite)c.P.qe8+=g.elite;if(g.boss)c.P.qb8+=g.boss;};
 return {c,fire,data,state,complete,calls,banners,notes};
}
const Q=quest(root,'en'),{c,fire,data,state,complete}=Q;
// 1. Invalid/missing baselines don't produce NaN CSS or grant a reward.
let q=state('smith',0);fire('smith:acc');delete q.k0;
let snap=JSON.stringify(c.P);a.equal(c.qProg8('smith'),null);a.match(c.qHTML8('smith'),/Progress information unavailable/);a.doesNotMatch(c.qHTML8('smith'),/NaN|data-q8="smith:b"/);fire('smith:b');a.equal(JSON.stringify(c.P),snap);
// 2. Stored corrupt stages render safely (including array-prototype keys) without overwriting.
for(const bad of [99,'length','__proto__',null,-1]){q=state('smith',bad);snap=JSON.stringify(c.P);a.match(c.qHTML8('smith'),/unavailable/);fire('smith:b');a.equal(JSON.stringify(c.P),snap);}
c.P.qc8='bad legacy';snap=JSON.stringify(c.P);a.match(c.qHTML8('smith'),/unavailable/);a.equal(JSON.stringify(c.P),snap);c.P.qc8={};
// 3. Duplicate acceptance, invalid action and malformed choice don't change progress or rewards.
q=state('smith',0);fire('smith:acc');c.P.kills+=5;snap=JSON.stringify(c.P);fire('smith:acc');a.equal(JSON.stringify(c.P),snap);a.deepEqual(clean(c.qProg8('smith')),[5,40]);complete('smith',0);
snap=JSON.stringify(c.P);fire('smith:other');fire('smith:a:extra');fire('unknown:b');a.equal(JSON.stringify(c.P),snap);
q.perk=null;snap=JSON.stringify(c.P);a.match(c.qHTML8('smith'),/data-q8="smith:a" disabled/);fire('smith:a');a.equal(JSON.stringify(c.P),snap);
// 4. Actual 6×2 legitimate choices parity against baseline (all counters, rewards, calls).
const parity=r=>{const out=[];for(const k of ['smith','kahya'])for(let i=0;i<3;i++)for(const ch of ['a','b']){
 const f=quest(r);f.state(k,i);f.fire(k+':acc');f.complete(k,i);f.fire(k+':'+ch);
 out.push([k,i,ch,clean(f.c.P),f.calls]);}return out;};
const candidate=parity(root);a.equal(candidate.length,12);
if(base)a.deepEqual(candidate,parity(base)); // exact before/after; only localized banners intentionally differ
// 5. All six canonical EN stages and reward descriptions + bounded accessible progress.
for(const k of ['smith','kahya'])for(let i=0;i<3;i++){q=state(k,i);fire(k+':acc');const g=data(k).s[i].goal,field=g.kills?'kills':g.floors?'maxFloor':g.elite?'qe8':'qb8';c.P[field]-=2;
 let h=c.qHTML8(k);a.match(h,/role="progressbar"/);a.match(h,/aria-valuenow="0"/);a.doesNotMatch(h,/width:-/);c.P[field]+=2;complete(k,i);h=c.qHTML8(k);
 a.match(h,/QUEST CHAIN/);a.match(h,/data-q8="(?:smith|kahya):a"/);a.doesNotMatch(h,/Kabul et|Kalıcı|altın|Görev sürüyor/);}
q=state('smith','1');fire('smith:acc');a.match(c.qHTML8('smith'),/· 2\/3/);
function hud(r){
 const S=read(r,'paket/14_more.js'),el={dataset:{},innerHTML:''},calls=[],drops=[],notes=[],scheduled=[],banners=[];
 const H={P:{x:1,z:2,ftime:{},stt:{},ach:{}},Z:{kind:'dungeon',act:0,alvl:4,enemies:[],clrN:10,clrK:9,clr:.9,ft:100,floor:1},
 T16:(tr,en)=>en,esc:s=>String(s),$:()=>el,document:{createElement:()=>el},inDungeon:()=>true,markSVG16:()=>'',qTracker(){},PACT:null,ACTRULE:[{d:'rule',n:'rule'}],RULE:{},DPS:{v:0},BONDN:0,
 banner:(...v)=>banners.push(v),sfx:x=>calls.push(x),after:(d,f)=>scheduled.push([d,f]),dropItem:(...v)=>drops.push(['item',...v]),makeGear:(...v)=>v,rollRarity:()=>2,dropCur:(...v)=>drops.push(['cur',...v]),rollCurrency:()=> 'c',R:(a,b)=>(a+b)/2,dropGold:(...v)=>drops.push(['gold',...v]),stat:x=>calls.push(x),msg:s=>notes.push(s),
 ACHS:[['k100','title','100 kills'],['e50','title','50 elites']],PTAB:'a',XP:{board:{html:()=>'<small>100 kills</small><small>50 elites</small>'}}};
 vm.createContext(H);vm.runInContext(section(S,'const RULEIC=','/* ---------- günlük görev izleyici'),H);
 vm.runInContext(section(S,'const ACHP=','/* ===== YENİ 1)'),H);
 vm.runInContext(section(S,'function clrTick()','/* ===== YENİ 3)'),H);
 return {H,el,calls,drops,notes,scheduled,banners};
}
const F=hud(root),{H,el}=F;
// 6. Actual visible pillar total + no stale/departed goblin countdown.
H.Z.enemies=[{boss:true,bm:{pil:[{dead:true},{},{},{}]},shieldT:1},{gob:-1},{gob:14,gone:true}];H.xhud(.3);a.match(el.innerHTML,/Pillars 1\/4/);a.doesNotMatch(el.innerHTML,/Goblin/);
H.Z.enemies.push({gob:12.2,chestRun:1});H.xhud(.3);a.match(el.innerHTML,/Running Chest 13 s/);a.doesNotMatch(el.innerHTML,/Goblin 13 s/);H.Z.enemies.at(-1).chestRun=0;H.Z.enemies.at(-1).gobType='run';H.xhud(.3);a.match(el.innerHTML,/Rune Goblin 13 s/);
H.Z.enemies[0].hidden=true;H.xhud(.3);a.doesNotMatch(el.innerHTML,/Pillars/);
// 7. Floor progress stays readable at actual 90% goal, bounded on corrupt input.
H.Z.clr=.45;H.xhud(.3);a.match(el.innerHTML,/Cleared 45%/);a.match(el.innerHTML,/width:50%/);
for(const bad of [-1,NaN,Infinity]){H.Z.clr=bad;H.xhud(.3);a.doesNotMatch(el.innerHTML,/NaN|Infinity|width:-/);}
// 8. Floor first/record label accuracy and valid reward/state parity (including delayed drops).
const clear=(r,old,t)=>{const o=hud(r);o.H.P.ftime=old==null?{}:{1:old};o.H.Z.ft=t;o.H.clrTick();for(const [,fn]of o.scheduled)fn();return {state:clean([o.H.P.ftime,o.H.Z.clrDone,o.H.Z.ftStop,o.H.Z.clr]),drops:o.drops,calls:o.calls,notes:o.notes};};
const first=clear(root,null,100),record=clear(root,120,100),worse=clear(root,80,100);
a.match(first.notes[0],/First floor time recorded/);a.match(record.notes[0],/New floor record/);a.equal(worse.notes.length,0);
const invalid=clear(root,null,NaN);a.deepEqual(invalid.state[0],{});a.equal(invalid.state[2],1);
if(base){for(const old of [null,120,80]){const before=clear(base,old,100),after=clear(root,old,100);a.deepEqual([after.state,after.drops,after.calls],[before.state,before.drops,before.calls]);}
 const b=hud(base).H;for(const t of [0,.9,59.9,60,3601.2,'125'])a.equal(H.fmtT(t),b.fmtT(t));}
for(const bad of [NaN,Infinity,-5,null])a.equal(H.fmtT(bad),'—');
// 9. Achievement progression is bounded and ARIA reflects valid counts without changing records.
H.P.stt={kills:-2,elites:'bad'};let old=JSON.stringify(H.P.stt),html=H.XP.board.html();a.match(html,/aria-valuenow="0"/);a.match(html,/—\/50/);a.doesNotMatch(html,/NaN|width:-/);a.equal(JSON.stringify(H.P.stt),old);
H.P.stt={kills:35,elites:60};html=H.XP.board.html();a.match(html,/aria-valuenow="35"/);a.match(html,/aria-valuenow="50"/);
// Explicitly reproduce source defects on the baseline fixture, not merely assumptions.
if(base){const B=quest(base);let q=B.state('smith',0);B.fire('smith:acc');delete q.k0;a.match(B.c.qHTML8('smith'),/NaN/);const money=B.c.P.gold;B.fire('smith:b');a.equal(B.c.P.gold-money,400);
 B.state('smith',0);B.fire('smith:acc');B.c.P.kills+=5;B.fire('smith:acc');a.equal(B.c.qProg8('smith')[0],0);
 B.state('smith',0);B.fire('smith:acc');B.complete('smith',0);const old=B.c.P.gold;B.fire('smith:nope');a.equal(B.c.P.gold-old,400);
 const D=hud(base);D.H.Z.enemies=[{boss:true,bm:{pil:[{dead:true},{},{},{}]},shieldT:1}];D.H.xhud(.3);a.match(D.el.innerHTML,/Sütunlar 0\/3/);}
console.log('PASS 9 progression groups; 12 valid choice parity and first/record/worse reward parity'+(base?' (baseline defects reproduced)':''));
