const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {test}=require('node:test');
const src=fs.readFileSync(path.join(__dirname,'../src/js/x/170_sovalye.js'),'utf8');
function load(){
 const i=src.indexOf('const EQ170='),j=src.indexOf(';',i),a=src.indexOf('function look170('),b=src.indexOf('function eq170(',a);
 assert.ok(i>=0&&j>i&&a>=0&&b>a);
 return vm.runInNewContext(src.slice(i,j+1)+src.slice(a,b)+';look170');
}
const mk=()=>Object.fromEntries(['kg_helm','kg_armor','kg_start_armor','kg_gloves','kg_start_gloves','kg_boots','kg_start_boots','kg_belt','kg_shoes'].map(s=>[s,{visible:false}]));
test('wearing any breastplate without a helmet never enables the Knight helmet',()=>{
 const look=load(), p=mk(),k=[{visible:false}];
 for(const armor of [undefined,{il:1,rar:0},{il:6,rar:0},{il:70,rar:3}]){
  look(p,k,{armor,helm:null},false);
  assert.equal(p.kg_helm.visible,false);
  const start=!armor||armor.il===1&&armor.rar===0;
  assert.equal(p.kg_start_armor.visible,start);assert.equal(p.kg_armor.visible,!start);
  assert.equal(k[0].visible,!start);assert.equal(p.kg_start_boots.visible,true);
 }
});
test('a real helmet shows, removing it hides it, character preview stays intact',()=>{
 const look=load(),p=mk(),k=[],armor={il:6,rar:1};
 look(p,k,{armor,helm:{base:'helmet'}},false);assert.equal(p.kg_helm.visible,true);
 look(p,k,{armor},false);assert.equal(p.kg_helm.visible,false);
 look(p,k,{},true);assert.equal(p.kg_helm.visible,true);assert.equal(p.kg_armor.visible,true);
 look(p,k,{armor},false);assert.equal(p.kg_helm.visible,false);
});
test('rigs without a separate starter chest piece keep wearing real equipment',()=>{
 const look=load(),p=mk();delete p.kg_start_armor;
 look(p,[],{armor:{il:6},gloves:{},boots:{},belt:{}},false);
 assert.equal(p.kg_helm.visible,false);assert.equal(p.kg_armor.visible,true);
 assert.equal(p.kg_gloves.visible,true);assert.equal(p.kg_boots.visible,true);assert.equal(p.kg_belt.visible,true);
 look(p,[],{helm:{}},false);assert.equal(p.kg_helm.visible,true);assert.equal(p.kg_armor.visible,false);
});
