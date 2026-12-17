import assert from 'node:assert/strict';
import vm from 'node:vm';
import {patchGearCompare} from './gear-compare.mjs';
const fixture='<head></head><script>'+String.raw`
const DOLL=['helm','weapon','ring1','ring2'],SNN={maxHp:'Can',maxMp:'Mana',armor:'Zırh',fire:'Ateş dir.',move:'Hız'},SNNEN09={maxHp:'Life',maxMp:'Mana',armor:'Armor',fire:'Fire res.',move:'Speed'};
const T16=(tr,en)=>EN?en:tr,esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function tipHTML(it){return '<b>'+esc(it.name||'')+'</b>';}
function labelText(it){return it.name;}
function ringLabel09(sl){return T16('Yüzük ','Ring ')+(sl==='ring1'?1:2);}
function statSnap(){return {maxHp:100,maxMp:100,armor:24,fire:29,move:4.2};}
function previewStats09(it,sl,snapshot){calls.push(sl);return {...snapshot(),...(it.previewBySlot?.[sl]||it.preview||{})};}
function compareHTML(){return '<div class="cmpStats">legacy</div>';}
function compareIt(){return true;}
function slotFor(it){return it.slot==='ring'?'ring1':it.slot;}
function quickAct(it){if(it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===P.cls)){const sl=it.slot==='ring'?(P.eq.ring1?(P.eq.ring2?'ring1':'ring2'):'ring1'):it.slot;return sl;}}
function tipFull(S){const it=S.it;let h=tipHTML(it)+'<button data-act="keep">Act</button>',acts='';
 if(S.src==='inv'&&it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===P.cls)){if(it.slot==='ring')acts+=@T@<button class="btn pri sm" data-act="eq:ring1">@D@{ringLabel09('ring1')}</button><button class="btn pri sm" data-act="eq:ring2">@D@{ringLabel09('ring2')}</button>@T@;}
 h+=acts;
 if(S.src==='inv'&&it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===P.cls)){const sl=slotFor(it);h+=compareHTML(it,sl);if(P.eq[sl])h+=@T@<div class="cmp">@D@{tipHTML(P.eq[sl])}</div>@T@;}
 return h;}
function bindPanel(){const apply=b=>{if(!b||b.inert||!SEL)return;if(b.dataset.act)actions.push(b.dataset.act);};return apply;}
{const _tf3=tipFull;tipFull=function(sel){let h=_tf3(sel);if(sel&&sel.it&&sel.src==='inv'&&sel.it.kind==='gear'){const c=compareIt(sel.it);if(c)h+='<i class="legacyScore"></i>';}return h;};}
`.replaceAll('@T@',String.fromCharCode(96)).replaceAll('@D@',String.fromCharCode(36))+'</script>';
const patched=patchGearCompare(fixture),engine=patched.match(/<script>([\s\S]*)<\/script>/)[1];
assert.throws(()=>patchGearCompare(fixture.replace("P.eq.ring2?'ring1':'ring2'","P.eq.ring2?'ring2':'ring1'")),/quick-equip slot rule changed/);
assert.throws(()=>patchGearCompare(patched),/source anchor changed/);
assert.match(patched,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(patched,/min-height:44px/);
function render({item={},slot='weapon',src='inv',panel='inv',detailed=false,en=false,empty=false,occupied=null}={}){
 const old={name:'<Eski & Güzel>',slot,kind:'gear'},newItem={name:'Yeni & Temiz',slot,kind:'gear',preview:{maxHp:120,maxMp:110,armor:16,fire:33,move:4.28},...item};
 const eq=occupied?Object.fromEntries(occupied.map(key=>[key,{...old,name: key==='ring1'?'İlk Yüzük':'İkinci Yüzük'}])):empty?{}:{[slot]:old};
 const c={SET:{detailedHUDAsh:detailed},PANEL:panel,CLASSES:{sovalye:{rage:true}},P:{cls:'sovalye',eq,inv:[newItem]},EN:en,calls:[],actions:[],S:{it:newItem,src}};
 const prior=JSON.stringify(c.P),ctx=vm.createContext(c);
 const run=body=>vm.runInContext(body,ctx);
 run(engine);
 const html=run('tipFull(S);');assert.equal(JSON.stringify(c.P),prior);
 return {html,calls:c.calls,run};
}
const {html,calls}=render();assert.deepEqual(calls,['weapon']);
assert.match(html,/Takılı<\/span><strong>&lt;Eski &amp; Güzel&gt;/);
assert.match(html,/Seçilen<\/span><strong>Yeni &amp; Temiz/);
assert.match(html,/Can<\/th><td>100<\/td><td>120<\/td><td class="up">\+20/);
assert.match(html,/Zırh<\/th><td>24<\/td><td>16<\/td><td class="dn2">-8/);
assert.match(html,/>\+4 puan</);assert.match(html,/>4,28</);assert.match(html,/>Öfke</);
assert.match(html,/<details>/);assert.match(html,/data-act="keep"/);
assert.doesNotMatch(html,/legacyScore/);
const empty=render({en:true,empty:true,item:{preview:{}}}).html;
assert.match(empty,/Empty slot/);assert.match(empty,/No change to the stats shown here/);assert.doesNotMatch(empty,/<details>/);
assert.match(render({en:true}).html,/>\+4 pp<|>Rage</);
for(const args of [{src:'eq'},{panel:'npc'},{detailed:true},{item:{unid:true}},{item:{cls:'cadi'}},{item:{kind:'charm'}},{slot:'not-a-slot'}]){
 const r=render(args);assert.doesNotMatch(r.html,/ashGearCmp/);assert.equal(r.calls.length,0);assert.match(r.html,/data-act="keep"/);
}
const mods={id:104,previewBySlot:{ring1:{maxHp:85,fire:31},ring2:{maxHp:122,fire:25}}};
for(const [occupied,quick] of [[['ring1','ring2'],'ring1'],[['ring1'],'ring2'],[['ring2'],'ring1'],[[],'ring1']]){
 const {html:two,calls:seen,run}=render({slot:'ring',occupied,item:mods,en:true});
 assert.deepEqual(seen,['ring1','ring2']);
 assert.match(two,/aria-label="Ring comparison"/);
 assert.match(two,new RegExp('data-ash-quick-ring="'+quick+'"'));
 assert.equal(run('quickAct(S.it)'),quick);
 assert.deepEqual([...two.matchAll(/data-ash-delta="(-?\d+)"/g)].map(m=>Number(m[1])),[-15,22,2,-4]);
 assert.equal([...two.matchAll(/data-act="eq:ring[12]"/g)].length,2,'only the actions for the two ring cards');
 for(const key of occupied)assert.match(two,new RegExp('data-ash-ring-target="'+key+'"'));
 assert.equal([...two.matchAll(/Empty slot/g)].length,2-occupied.length);
 assert.doesNotMatch(two,/legacyScore/);
 const action='bindPanel()';
 run('var SEL=S;var apply='+action+';apply({inert:false,dataset:{act:"eq:ring2",ashRingId:"103"}});');
 assert.equal(run('actions.length'),0,'reject a stale item target');
 run('apply({inert:true,dataset:{act:"eq:ring2",ashRingId:"104"}});');
 assert.equal(run('actions.length'),0,'hover actions remain inert');
 run('P.inv=[];apply({inert:false,dataset:{act:"eq:ring2",ashRingId:"104"}});');
 assert.equal(run('actions.length'),0,'reject a ring no longer in the bag');
 run('P.inv=[S.it];apply({inert:false,dataset:{act:"eq:ring2",ashRingId:"104"}});');
 assert.equal(run('actions.join(",")'),'eq:ring2','accept the explicitly chosen native action');
}
const legacy=render({slot:'ring',occupied:['ring1'],item:mods,detailed:true}).html;
assert.match(legacy,/legacyScore/);assert.doesNotMatch(legacy,/ashRingCmp/);
assert.match(legacy,/data-act="eq:ring1"/);assert.match(legacy,/data-act="eq:ring2"/);
const mystery=render({slot:'ring',occupied:[],item:{...mods,unid:true}});
assert.doesNotMatch(mystery.html,/ashRingCmp|data-act="eq:ring/);assert.deepEqual(mystery.calls,[]);
console.log('Ash gear comparison: existing non-ring paths, both ring deltas and targets, native fallback and stale-item protection.');
const summary=s=>s.match(/<div class="ashGearDecision">(.+?)<\/ul><\/div>/)?.[1]||'';
const mixed=summary(html);
assert.match(mixed,/Artış ve kayıp/);
assert.match(mixed,/Can<\/span> <b class="up">\+20/);
assert.match(mixed,/Zırh<\/span> <b class="dn2">-8/);
assert.equal([...mixed.matchAll(/<li>/g)].length,3);
assert.match(summary(render({en:true,item:{preview:{armor:16}}}).html),/<strong>Loss<\/strong>/);
assert.match(summary(render({en:true,item:{preview:{armor:26}}}).html),/<strong>Gain<\/strong>/);
assert.equal(summary(empty),'');
assert.equal(summary(render({slot:'ring',item:mods}).html),'');
