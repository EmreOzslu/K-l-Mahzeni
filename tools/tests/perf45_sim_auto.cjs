/* PERF45: legacy auto-power state machine vs current actual module. No graphics/device FPS claims. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const file=path.join(__dirname,'../../src/js/oynanis/36_auto.js');
const source=fs.readFileSync(file,'utf8');
// Legacy module snapshot: fixed oracle, independent of future production changes.
const baseline="/* Y (Tanrı Çağrısı), V (Kül Mızrağı) ve 5-9 süper hareketler ekrandan kalktı: artık otomatik ve kombo ile tetiklenir */\n(function(){const st=document.createElement('style');st.textContent='#bCall,#bSpear,#sabar{display:none!important}';document.head.appendChild(st);\n const near=(r)=>(Z&&Z.enemies?Z.enemies.filter(e=>!e.dead&&!e.ally&&Math.hypot(e.x-P.x,e.z-P.z)<r):[]);\n const AU2={sp:2,call:0,hits:0,last:0,next:0,sa:3};\n /* kombo sayacı: art arda vuruşlar (1,4 sn içinde) */\n if(typeof dealHit==='function'){const o=dealHit;dealHit=function(e,s,m,x){const r=o.apply(this,arguments);try{if(r>0&&s&&!s.cosm&&!s.call&&!s.sa&&P&&!P.dead){const n=performance.now();AU2.hits=(n-AU2.last<1400)?AU2.hits+1:1;AU2.last=n;}}catch(_){}return r;};}\n XTICK.push(dt=>{if(!P||P.dead||MODE!=='play'||PANEL||BOON_OPEN||!inDungeon())return;\n  /* Tanrı Çağrısı: dolunca, etrafta kalabalık ya da güçlü düşman varken kendiliğinden */\n  if(typeof CALL!=='undefined'&&CALL>=100){const L=near(7);if(L.length>=4||L.some(e=>e.boss||e.rar>=2))godCall();}\n  /* Kül Mızrağı: 4,5 sn'de bir en yakın hedefe */\n  AU2.sp-=dt;if(AU2.sp<=0&&typeof SPEAR!=='undefined'&&!SPEAR.out){const L=near(11);if(L.length){castSpear();AU2.sp=4.5;}else AU2.sp=.5;}\n  /* Süper hareketler: 10'luk kombo zinciri ya da yakındaki patron/elit → sıradaki hazır hareket */\n  if(typeof saCast==='function'&&typeof SACD!=='undefined'){AU2.next-=dt;const big=near(8).some(e=>e.boss||e.rar>=3);\n   if(AU2.next<=0&&(AU2.hits>=10||(big&&AU2.hits>=4))){const L=saList();for(let k=0;k<L.length;k++){const i=(AU2.sa+k)%L.length;if(!(SACD[i]>0)&&near(9).length){AU2.sa=i+1;AU2.hits=0;AU2.next=2.5;try{saCast(i);}catch(_){}if(typeof bigMsg==='function'&&L[i])bigMsg('KOMBO · '+L[i].n,'#'+L[i].c.toString(16).padStart(6,'0'));break;}}}}});\n if(typeof SYSL!=='undefined')SYSL.push(['ϟ','Otomatik güçler','Tanrı Çağrısı dolunca kalabalıkta kendiliğinden patlar; Kül Mızrağı 4,5 sn\\'de bir fırlar; 10 vuruşluk kombo (patron/elite karşı 4) sıradaki süper hareketi tetikler.',null]);\n})();\n";
const old=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):baseline;
assert.notEqual(old,source);
function fixture(code) {
 let hypot=0,filter=0,log=[],now=0,random=0;
 const math=Object.create(Math); math.hypot=(...a)=>{hypot++;return Math.hypot(...a);};
 math.random=()=>{random++;return .5;};
 const c={document:{createElement:()=>({}),head:{appendChild(){}}},Math:math,performance:{now:()=>now},P:{x:0,z:0,dead:false},Z:{enemies:[]},MODE:'play',PANEL:false,BOON_OPEN:false,XTICK:[],CALL:0,SPEAR:{out:false},SACD:[0,0,0,0,0],SYSL:[],inDungeon:()=>c.dungeon,dealHit:(e)=>e.damage,dungeon:true};
 c.godCall=()=>{log.push('call');c.CALL=0;if(c.Z?.enemies.length&&c.mutate)c.Z.enemies[0].dead=true;};
 c.castSpear=()=>{log.push('spear');c.SPEAR.out=true;if(c.Z?.enemies.length&&c.mutate)c.Z.enemies.at(-1).dead=true;};
 c.saList=()=>Array.from({length:5},(_,i)=>({n:'test'+i,c:i}));
 c.saCast=i=>{log.push('sa'+i);if(c.throwSA)throw new Error('sim');c.SACD[i]=3;};
 c.bigMsg=(...a)=>log.push(a);
 const ctx=vm.createContext(c);
 vm.runInContext(code.replace(/(const AU2=\{[^}]+\};)/,'$1globalThis.__auto=AU2;'),ctx);
 assert.equal(c.XTICK.length,1);
 return {c,step(spec){
    ({now}=spec);const a=spec.enemies.map(x=>({...x}));a.filter=function(...args){filter++;return Array.prototype.filter.apply(this,args);};
    Object.assign(c,{P:{...spec.P},Z:spec.noZ?null:{enemies:a},CALL:spec.call,MODE:spec.mode,PANEL:spec.panel,BOON_OPEN:spec.boon,dungeon:spec.dungeon,mutate:spec.mutate,throwSA:spec.throwSA});
    c.SPEAR.out=spec.out;c.SACD=spec.cd.slice();
    for(const [damage,skill] of spec.hits) assert.equal(c.dealHit({damage},skill),damage);
    c.XTICK[0](spec.dt);
    return JSON.stringify([c.__auto,log,c.CALL,c.SPEAR,c.SACD,a,random]);},
    count:()=>({hypot,filter,random}),log:()=>log};
}
const A=fixture(old),B=fixture(source);
let seed=72913;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
let now=0;
for(let i=0;i<3600;i++){
 const r=[7,8,9,11][i%4],eps=2**-48;
 const count=i<240?100:i%37, P={x:i%11-5,z:i%7-3,dead:i%401===0};
 const enemies=Array.from({length:count},(_,j)=>({x:P.x+(j<5?[r,r-eps,r+eps,-r,-r+eps][j]:(rnd()-.5)*90),z:P.z+(j<5?0:(rnd()-.5)*90),boss:i%7===0&&j%6===0,rar:j%5,dead:j%9===0,ally:j%11===0}));
 const s={now:(now+=i%151===0?1400:i%113===0?1399:16.667),P,enemies,dt:i%83===0?1.4:1/60,call:i%43===0?100:0,out:i%11===0,cd:Array.from({length:5},(_,j)=>i%41===0?1:(j+i)%5===0?2:0),hits:i<240?[]:Array.from({length:i%8===0?6:i%3===0?1:0},(_,j)=>[j%5===4?0:1,[{},null,{cosm:true},{call:true},{sa:true},{}][(i+j)%6]]),mode:i%173===0?'town':'play',panel:i%97===0,boon:i%101===0,dungeon:i%127!==0,mutate:i%19===0,noZ:i%59===0,throwSA:i%23===0};
 assert.equal(B.step(s),A.step(s),'same events/state/order at tick '+i);
}
assert(A.log().includes('call')&&A.log().includes('spear')&&A.log().some(x=>typeof x==='string'&&x.startsWith('sa')));
const a=A.count(),b=B.count();
assert.equal(b.random,0);assert.equal(a.random,b.random);assert.equal(b.filter,0);assert(b.hypot<a.hypot*.3);
console.log(JSON.stringify({ticks:3600,events:A.log().length,baseline:a,candidate:b,hypotReduction:1-b.hypot/a.hypot}));
