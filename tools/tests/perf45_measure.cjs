'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../src/js/x/632_kare_olcum.js'),'utf8');
const setup=String.raw`
 let time=0,window={},MODE='play',Z={kind:'town'},P={dead:false},PANEL=null,FGOV={hz:60},HZ64={disp:60,gpu:'SwiftShader'};
 let current=null,invalid=0,created=0,deleted=0,begun=0,ended=0,governor=true,steal=false,fail=false;
 const ext={TIME_ELAPSED_EXT:1,GPU_DISJOINT_EXT:2};
 const gl={CURRENT_QUERY:3,QUERY_RESULT_AVAILABLE:4,QUERY_RESULT:5,drawingBufferWidth:200,drawingBufferHeight:100,
 getExtension:()=>ext,getQuery:()=>current,createQuery:()=>{created++;return {};},deleteQuery:()=>deleted++,
 beginQuery(_,q){if(current||fail)invalid++;else{current=q;begun++;}},endQuery(){if(!current)invalid++;else{current=null;ended++;}},
 getQueryParameter:(_,p)=>p===4?true:2000000,getParameter:()=>false};
 const renderer={info:{memory:{},programs:[]},getContext:()=>gl,getPixelRatio:()=>2};
 const AKICI706={on:()=>true,S:{s:.9,gpu:5.1,ex:ext},taban:()=>1.9};
 let render=()=>{if(governor){const q=gl.createQuery();gl.beginQuery(1,q);gl.endQuery(1);gl.deleteQuery(q);}if(steal)current={foreign:1};};
 let loop=t=>render(),performance={now:()=>time},document={hidden:false,loading:false,addEventListener(){},removeEventListener(){},getElementById:()=>({getClientRects:()=>document.loading?[1]:[]}),body:{appendChild(x){document.card=x;}},createElement(){return {style:{},appendChild(x){(this.children||=[]).push(x);},remove(){this.removed=true;},click(){}}}};
 let addEventListener=()=>{},removeEventListener=()=>{},location={search:QUERY};
 let iv=new Map(),tm=new Map(),nid=0,setInterval=f=>(iv.set(++nid,f),nid),clearInterval=id=>iv.delete(id),setTimeout=f=>(tm.set(++nid,f),nid);
 const tick=ms=>{time+=ms;for(const f of [...iv.values()])f();};
`;
function run(query,scenario){return new Function('QUERY',setup+src+scenario)(query);}
{
 const r=run('',`KO632.on||window.KO632.start({stage:'test'});for(let i=1;i<=40;i++){time=i*16.67;loop(time);}const r=window.KO632.stop();return {r,invalid,created,deleted};`);
 assert.equal(r.invalid,0);assert.equal(r.created,40);assert.equal(r.deleted,40);assert.equal(r.r.gpu.olculdu,false);assert.match(r.r.gpu.neden,/706/);assert.equal(r.r.gpu.yonetici.ms,5.1);assert.equal(r.r.asamalar[0].kalite.sahneYaklasikDpr.p50,1.8);assert.equal(r.r.asamalar[0].kalite.tabanAltiKare,0);assert.equal(r.r.asamalar[0].kalite.hedefHz.p95,60);
}
{
 const r=run('?c706=0',`governor=false;window.KO632.start();current={foreign:true};loop(16);const outer=current;current=null;loop(32);const r=window.KO632.stop();return {outer,r,invalid,created,deleted,ended};`);
 assert(r.outer.foreign);assert.equal(r.invalid,0);assert.equal(r.created,1);assert.equal(r.deleted,1);assert.equal(r.ended,1);assert.equal(r.r.gpu.mesgul,1);assert.equal(r.r.gpu.olculdu,true);
}
{
 const r=run('?c706=0',`governor=false;window.KO632.start();fail=true;loop(16);fail=false;steal=true;loop(32);const outer=current;const r=window.KO632.stop();return {outer,r,invalid,created,deleted,ended};`);
 assert(r.outer.foreign);assert.equal(r.invalid,1);assert.equal(r.created,2);assert.equal(r.deleted,2);assert.equal(r.ended,0);assert.equal(r.r.gpu.atilan,2);
}
{
 const r=run('?kare=mahzen',`for(let i=0;i<20;i++)tick(500);const town=KO632.on;Z={kind:'dungeon'};document.loading=true;for(let i=0;i<20;i++)tick(500);const loading=KO632.on;document.loading=false;for(let i=0;i<5;i++)tick(500);const early=KO632.on;tick(500);const active=KO632.on;for(let i=0;i<6;i++){time+=16.67;loop(time);}PANEL='inv';tick(500);PANEL=null;for(const f of [...tm.values()])f();return {town,loading,early,active,now:KO632.on,result:window.KO632.last,card:document.card};`);
 assert(!r.town&&!r.loading&&!r.early&&r.active&&!r.now);assert.equal(r.result.mahzenKesintisi,true);assert.equal(r.result.asamalar[0].asama,'dungeon');assert.equal(r.card.id,'ko632Export');assert.deepEqual(r.card.children.map(x=>x.textContent),['JSON','CSV','Kapat']);
}
{
 const r=run('?kare',`for(let i=0;i<6;i++)tick(500);return KO632.on;`);assert(r);
}
console.log('PASS: 706 coexistence, explicit disable/direct ownership, foreign owner/failure, real quality threshold, deferred dungeon export/interruption, legacy capture.');
