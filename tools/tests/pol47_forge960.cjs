'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),code=p=>fs.readFileSync(path.join(root,p),'utf8');
let lang='tr',drawIcons=0,rng=0;
const math=Object.create(Math);math.random=()=>rng;
const ctx=vm.createContext({document:{createElement(){return{}},head:{append(){}}},queueMicrotask(){},
 T16:(tr,en)=>lang==='en'?en:tr,ECO11:{k:100},EQS:['armor','weapon'],
 P:null,esc:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),
 iconSVG:it=>{drawIcons++;return '<span>'+it.name+'</span>'},itemCol:()=> '#aaa',rarCls:()=> 'rare',
 tipHTML:()=>'<h3 class="rare">BASE</h3><div class="bs">base</div>',cellHTML:()=>'<button>base</button>',
 Math:math,calcStats(){},sfx(){}});
vm.runInContext(code('src/js/x/160_guclendir.js'),ctx);
vm.runInContext(code('src/js/x/960_demirci_onizleme.js'),ctx);
const run=s=>vm.runInContext(s,ctx);
for(const [value,expected] of [[99.999,'1 A'],[1049,'10 A 49 G'],[-1049,'-10 A 49 G'],[-.004,'0 G'],[101.234,'1 A 1,23 G'],[NaN,'—'],[Infinity,'—'],['99','—']]){
 ctx.v=value;assert.equal(run('ONIZ960.money(v)'),expected);
}
lang='en';ctx.v=101.234;assert.equal(run('ONIZ960.money(v)'),'1 G 1.23 S');lang='tr';
const gear=(id,more={})=>({id,name:'QA gear '+id,kind:'gear',slot:'armor',rar:2,il:9,def:{armor:100,eva:-10},imp:{},mods:[],...more});
const it=gear(1,{up:3,upF:-200}),hidden=gear(2,{unid:true,name:'SECRET_GEAR',up:'secret_plus'}),legacy=gear(3,{up:'bad',upF:'bad'});
const player=()=>({gold:9000,mats:{demir:40,ruh:20,kor:9},eq:{armor:it},inv:[legacy]});
ctx.P=player();ctx.it=it;
let a=run('ONIZ960.preview(it,P)');
assert.equal(a.chance,0);assert.equal(run('upChance160(it)'),-110);assert.equal(a.costs[0].need,3200);
assert.equal(a.costs[0].refund,1600);assert.equal(a.costs[0].loss,1600);
assert.equal(a.rows[0].from,112.00000000000001);assert.ok(a.rows.find(x=>x.k==='eva').to<a.rows.find(x=>x.k==='eva').from);
for(const invalid of [NaN,'',Infinity,'40']){
 ctx.P.mats.demir=invalid;a=run('ONIZ960.preview(it,P)');const row=a.costs.find(x=>x.k==='demir');
 assert.equal(row.valid,false);assert.equal(row.ok,false);assert.equal(a.can,false);assert.equal(run('upHave160(upCost160(4))'),false);
}
ctx.P.mats.demir=null;a=run('ONIZ960.preview(it,P)');assert.equal(a.costs.find(x=>x.k==='demir').have,0);
assert.equal(a.can,false);assert.equal(run('upHave160(upCost160(4))'),false);
ctx.P.mats.demir=NaN;let h=run('upHTML160()');
assert.match(h,/aria-label="QA gear 1 \+3"/);assert.match(h,/Başarı <b>%0<\/b>/);assert.doesNotMatch(h,/%-110/);assert.match(h,/Malzeme: — demir/);assert.match(h,/data-ugo="1" disabled/);
lang='en';assert.match(run('upHTML160()'),/Başarı <b>0%<\/b>/);lang='tr';
ctx.P=player();ctx.P.eq={armor:hidden};ctx.P.inv=[legacy];ctx.hidden=hidden;
const raw=JSON.stringify(ctx.P);drawIcons=0;h=run('upHTML160()');
assert.doesNotMatch(h,/SECRET_GEAR|secret_plus/);assert.match(h,/ Tanımlanmamış eşya|>Tanımlanmamış eşya/);assert.match(h,/Önce eşyayı tanımla/);assert.doesNotMatch(h,/data-ugo=/);
assert.equal(drawIcons,1);assert.equal(run('ONIZ960.preview(hidden,P)'),null);
assert.doesNotMatch(run('cellHTML(hidden)'),/up160/);assert.equal(JSON.stringify(ctx.P),raw);
ctx.P=player();ctx.legacy=legacy;run('UG160.id=3');const legacyRaw=JSON.stringify(legacy);
assert.match(run('upHTML160()'),/Bu deneme garantili/);
assert.equal(JSON.stringify(legacy),legacyRaw);
run('tipHTML(legacy);cellHTML(legacy)');assert.equal(JSON.stringify(legacy),legacyRaw);
const f=run('ONIZ960.preview(legacy,P)');assert.equal(f.u,0);assert.equal(f.chance,100);assert.equal(JSON.stringify(legacy),legacyRaw);
ctx.bad=gear(7,{up:10});assert.equal(run('ONIZ960.preview(bad,P)').reason,'max');ctx.bad.cor=true;assert.equal(run('ONIZ960.preview(bad,P)').reason,'corrupt');
// Real transaction functions, synthetic player: exact cost/success and half-refund/failure.
ctx.fresh=gear(9,{up:0});ctx.P={gold:9000,mats:{demir:40,ruh:20,kor:9},eq:{armor:ctx.fresh},inv:[]};rng=0;
assert.equal(run('upDo160(fresh)').ok,true);assert.equal(ctx.P.gold,8800);assert.equal(ctx.P.mats.demir,38);assert.equal(ctx.fresh.up,1);
ctx.fresh.up=3;ctx.fresh.upF=0;rng=.999;assert.equal(run('upDo160(fresh)').fail,true);assert.equal(ctx.P.gold,7200);assert.equal(ctx.P.mats.demir,34);assert.equal(ctx.P.mats.ruh,19);assert.equal(ctx.fresh.up,3);
console.log('PASS 160/960: currency carry/locale, invalid balances parity, effective chance, secret equipped legacy gear, nonmutating display, exact native payment and refund');
