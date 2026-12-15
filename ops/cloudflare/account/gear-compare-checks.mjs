import assert from 'node:assert/strict';
import vm from 'node:vm';
import {patchGearCompare} from './gear-compare.mjs';
const fixture='<head></head><script>'+String.raw`
const DOLL=['helm','weapon','ring1','ring2'],SNN={maxHp:'Can',maxMp:'Mana',armor:'Zırh',fire:'Ateş dir.',move:'Hız'},SNNEN09={maxHp:'Life',maxMp:'Mana',armor:'Armor',fire:'Fire res.',move:'Speed'};
const T16=(tr,en)=>EN?en:tr,esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function tipHTML(it){return '<b>'+esc(it.name||'')+'</b>';}
function statSnap(){return {maxHp:100,maxMp:100,armor:24,fire:29,move:4.2};}
function previewStats09(it,sl,snapshot){calls.push(sl);return {...snapshot(),...(it.preview||{})};}
function compareHTML(){return '<div class="cmpStats">legacy</div>';}
function compareIt(){return true;}
function slotFor(it){return it.slot==='ring'?'ring1':it.slot;}
function tipFull(S){const it=S.it;let h=tipHTML(it)+'<button data-act="keep">Act</button>';
 if(S.src==='inv'&&it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===P.cls)){const sl=slotFor(it);h+=compareHTML(it,sl);if(P.eq[sl])h+=@T@<div class="cmp">@D@{tipHTML(P.eq[sl])}</div>@T@;}
 return h;}
{const _tf3=tipFull;tipFull=function(sel){let h=_tf3(sel);if(sel&&sel.it&&sel.src==='inv'&&sel.it.kind==='gear'){const c=compareIt(sel.it);if(c)h+='<i class="legacyScore"></i>';}return h;};}
`.replaceAll('@T@',String.fromCharCode(96)).replaceAll('@D@',String.fromCharCode(36))+'</script>';
const patched=patchGearCompare(fixture),engine=patched.match(/<script>([\s\S]*)<\/script>/)[1];
assert.throws(()=>patchGearCompare(patched),/source anchor changed/);
assert.match(patched,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(patched,/min-height:44px/);
function render({item={},slot='weapon',src='inv',panel='inv',detailed=false,en=false,empty=false}={}){
 const old={name:'<Eski & Güzel>',slot,kind:'gear'},newItem={name:'Yeni & Temiz',slot,kind:'gear',preview:{maxHp:120,maxMp:110,armor:16,fire:33,move:4.28},...item};
 const c={SET:{detailedHUDAsh:detailed},PANEL:panel,CLASSES:{sovalye:{rage:true}},P:{cls:'sovalye',eq:empty?{}:{[slot]:old}},EN:en,calls:[],S:{it:newItem,src}};
 const prior=JSON.stringify(c.P),html=vm.runInNewContext(engine+'\ntipFull(S);',c);assert.equal(JSON.stringify(c.P),prior);
 return {html,calls:c.calls};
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
for(const args of [{slot:'ring'},{src:'eq'},{panel:'npc'},{detailed:true},{item:{unid:true}},{item:{cls:'cadi'}},{item:{kind:'charm'}},{slot:'not-a-slot'}]){
 const r=render(args);assert.doesNotMatch(r.html,/ashGearCmp/);assert.equal(r.calls.length,0);assert.match(r.html,/data-act="keep"/);
}
assert.match(render({slot:'ring'}).html,/legacyScore/);
console.log('Ash gear comparison: exact old/new/delta, wrapped slots, untouched legacy actions; 11 cases.');
