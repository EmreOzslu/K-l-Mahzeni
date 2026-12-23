const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),a=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),read=p=>fs.readFileSync(path.join(root,'src/js',p),'utf8');
const qsrc=read('paket/13_content.js'),di=read('paket/99zzz_di15d.js'),reh=read('x/96_rehber.js');
let lang='tr',now=1000,goal=null,near=null;const messages=[],banners=[],drops=[],sounds=[],stats=[],els={},attrs={},save=[];
const cls={add(){},remove(){},toggle(){}};
const makeEl=()=>({style:{},classList:cls,textContent:'',innerHTML:'',hidden:false,addEventListener(){},setAttribute(k,v){this[k]=v;},getAttribute(k){return this[k]??null;}});
const line=makeEl(),extra=makeEl(),skip=makeEl();
const e=makeEl();e.querySelector=s=>s==='.line96'?line:s==='.tour96'?extra:s==='[data-reh96x]'?skip:makeEl();
const ctx={MODE:'play',P:{lvl:10,gold:100,mats:{},x:0,z:0,treePts:1,ach:{},maxFloor:1,qd:{day:'today',L:[]}},Z:{kind:'dungeon',floor:1,alvl:5,inter:[],enemies:[]},TOWN:{kind:'town'},
 LANG12:'tr',T16:(tr,en)=>lang==='en'?en:tr,esc:s=>String(s).replace(/</g,'&lt;').replace(/>/g,'&gt;'),
 today:()=> 'today',qEnsure(){},xpNeed:()=>1000,gainXp:n=>ctx.P.xp=(ctx.P.xp||0)+n,
 dropCur:(...v)=>drops.push(['cur',...v]),dropGold:(...v)=>drops.push(['gold',...v]),rollCurrency:()=> 'demir',R:()=>0,
 sfx:k=>sounds.push(k),banner:(...v)=>banners.push(v),msg:s=>messages.push(s),stat:k=>stats.push(k),save:()=>save.push('save'),
 XTICK:[],FST:{kills:0},performance:{now:()=>now},navGoal11:()=>goal,openPanel(){},closePanel(){},
 document:{getElementById:k=>els[k]||null,createElement:()=>makeEl(),body:{appendChild(el){if(el.id)els[el.id]=el;}},addEventListener(){},querySelector:()=>null,hidden:false},
 NET:{on:false},SET:{tut25:true},PRO10:{on:false,intro:false},IN27:{on:false},PANEL:null,DLG:{on:false},BOON_OPEN:false,
 realFloor:()=>true,dev131:()=> 'ptr',tch131:()=>true,nearestInter:()=>near,rehGoal96(){},rehVoice96(){},CONFP:null
};
vm.createContext(ctx);const run=x=>vm.runInContext(x,ctx);
run(qsrc.slice(qsrc.indexOf('const QPOOL='),qsrc.indexOf('function today()')));
run(qsrc.slice(qsrc.indexOf('function qReward('),qsrc.indexOf('{const _og=openGuardChest')));
run(qsrc.slice(qsrc.indexOf('const QEN13='),qsrc.indexOf('XP.board=')));
const rescue={k:'rescue',n:'{x} kayıp maceracı kurtar',x:1,p:0,done:0};
const kills={k:'kill',n:'{x} düşman öldür',x:80,p:20,done:0};
ctx.P.qd.L=[rescue,kills];
let snap=JSON.stringify(ctx.P.qd);
// 1. Canonical and custom titles; English singular, Turkish intact, no mutation.
a.equal(ctx.questTitle13(rescue),'1 kayıp maceracı kurtar');lang='en';a.equal(ctx.questTitle13(rescue),'Rescue 1 lost adventurer');
a.equal(ctx.questTitle13({...rescue,x:2}),'Rescue 2 lost adventurers');a.equal(ctx.questTitle13({...rescue,n:'Custom {x}'}),'Custom 1');a.equal(JSON.stringify(ctx.P.qd),snap);
// 2. ARIA and visible bounds are finite; null/broken historical data is read-only.
ctx.P.qd.L=[{...kills,p:-3},{...kills,p:900},{...kills,x:0,p:2},null];snap=JSON.stringify(ctx.P.qd);let html=ctx.dailyQuestBoard13();
a.match(html,/aria-valuenow="0"/);a.match(html,/aria-valuenow="80"/);a.doesNotMatch(html,/NaN|Infinity|width:-|width:1125%/);a.equal(JSON.stringify(ctx.P.qd),snap);
ctx.P.qd.L=null;html=ctx.dailyQuestBoard13();a.match(html,/unavailable/);
ctx.P.qd.L=[rescue,kills];
a.match(ctx.dailyQuestBoard13(),/extra board reward from Inventory/);
lang='tr';a.match(ctx.dailyQuestBoard13(),/günlük pano ödülünü alabilirsin/);
// 3. Actual quest reward formula unchanged, only bilingual feedback.
lang='en';ctx.qReward(rescue);a.equal(ctx.P.gold,1150);a.equal(ctx.P.xp,120);a.equal(drops.filter(x=>x[0]==='cur').length,2);a.deepEqual(stats,['quests']);
a.deepEqual(banners.at(-1),['Quest complete','Rescue 1 lost adventurer · +1050 gold']);
run(di);
// 4. Codex labels/claimed, pending, available states agree with real predicate.
let row=ctx.kdxRows15()[0];a.equal(row[0],'Daily quests');a.match(row[2],/Rescue 1 lost adventurer/);a.match(row[2],/Complete every quest/);a.equal(row[3],null);
ctx.P.qd.L=[{...rescue,done:1,p:1},{...kills,done:1,p:80}];row=ctx.kdxRows15()[0];a.equal(row[3],'claim');a.match(row[2],/reward ready/);
ctx.kdxOpen15();a.match(els.kdx15.innerHTML,/aria-label="Close"/);a.match(els.kdx15.innerHTML,/Claim reward/);
const gold=ctx.P.gold,xp=ctx.P.xp;ctx.brdClaim15();ctx.brdClaim15();a.equal(ctx.P.gold-gold,450);a.equal(ctx.P.xp-xp,60);a.deepEqual(ctx.P.mats,{demir:6,ruh:3});a.equal(save.length,1);a.match(ctx.kdxRows15()[0][2],/reward claimed/);
ctx.P.qd.L={bad:1};a.equal(ctx.brdReady15(),false);a.doesNotThrow(()=>ctx.kdxRows15());
// 5. Board notice belongs to current hero/day, not an old owner; no duplicates.
const notice=ctx.XTICK[2],ready=()=>({lvl:1,qd:{day:'today',L:[{...rescue,done:1}]}});
ctx.P=ready();notice();const n=messages.length;now+=3000;notice();a.equal(messages.length,n);ctx.P=ready();notice();a.equal(messages.length,n+1);a.match(messages.at(-1),/Daily quests complete/);
ctx.MODE='title';notice();a.equal(run('BRD15.owner'),null);ctx.MODE='play';
// 6. Cursed chest reports actual remaining kills; tier audio and bonus unchanged.
const curse=ctx.XTICK[0];ctx.P={x:3,z:4,dead:false};els.cch5=makeEl();ctx.FST.kills=10;now+=500;curse();a.match(els.cct15.innerHTML,/8 kills to Silver/);
ctx.FST.kills=17;now+=300;curse();a.match(els.cct15.innerHTML,/1 kill to Silver/);const soundCount=sounds.length;
ctx.FST.kills=18;now+=300;curse();a.match(els.cct15.innerHTML,/8 kills to Gold/);a.equal(sounds.length,soundCount+1);
ctx.FST.kills=19;now+=300;curse();a.equal(sounds.length,soundCount+1);
ctx.FST.kills=26;now+=300;curse();a.match(els.cct15.innerHTML,/highest/);
delete els.cch5;now+=300;curse();a.deepEqual(drops.at(-1),['gold',150,3,4]);
// 7. Destination arrow drops stale target/between-floor and dead in same frame.
run(`AR15.mesh={visible:false,position:{set(){}},rotation:{set(){}},rotateZ(){},material:{opacity:0}};AR15.pts={visible:false};`);
const arrow=ctx.XTICK[1];ctx.P={x:0,z:0,dead:false};goal={x:15,z:0};now+=300;arrow(.016);a.ok(run('AR15.mesh.visible'));
goal.used=1;now+=1;arrow(.016);a.equal(run('AR15.mesh.visible'),false);
goal={x:20,z:0};now+=300;arrow(.016);a.ok(run('AR15.mesh.visible'));
ctx.Z={kind:'town'};goal=null;now+=1;arrow(.016);a.equal(run('AR15.mesh.visible'),false);
goal={x:15,y:0};now+=300;arrow(.016);a.ok(run('AR15.mesh.visible'));
ctx.P.dead=true;now+=1;arrow(.016);a.equal(run('AR15.mesh.visible'),false);
// 8. Tutor step text refreshes on changed content even with same step key.
run(reh.slice(reh.indexOf('const REH96='),reh.indexOf('function rehVoice96')));
ctx.document.createElement=()=>e;ctx.LANG12='en';ctx.rehBox96('same','Old goal.','Wait.',null);a.equal(line.textContent,'Old goal. Wait.');
ctx.rehBox96('same','Goal.','Advance.',null);a.equal(line.textContent,'Goal. Advance.');a.equal(skip.textContent,'Skip');a.equal(skip['aria-label'],'Skip tutorial');
// 9. Far chest gives approach hint; near gives correct interaction; used gate never masks the chest.
run(reh.slice(reh.indexOf('function rehFirstFloor96('),reh.indexOf('// Lesson credit')));
run(reh.slice(reh.indexOf('function rehTick96('),reh.indexOf('{const redraw=hud')));
ctx.P={x:0,z:0,dead:false,maxFloor:1,lvl:2,kills:1};const chest={kind:'gchest',x:2,z:2};
ctx.Z={kind:'dungeon',floor:1,enemies:[],inter:[chest],exitIt:{x:30,z:30,used:true}};near=null;
ctx.rehTick96();a.match(line.textContent,/approach the chest/);near=chest;ctx.rehTick96();a.match(line.textContent,/interact icon/);
console.log('PASS 9 progression groups: titles, safe ARIA, original quest reward, Codex status and bonus parity, owner notice, cursed chest count and reward parity, immediate arrow, tutor current text, tutor approach/used gate.');
