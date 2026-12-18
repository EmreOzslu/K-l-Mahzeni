// Damage labels must not repaint a matching canvas or alias a visible label.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const src=fs.readFileSync(__dirname+'/../../src/js/cekirdek/99zzz_perf12.js','utf8');
let paints=0;
const ctx={measureText:t=>({width:t.length*10}),clearRect(){},strokeText(){},fillText(){paints++}};
const DNS=[],SET={},scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera();
const document={createElement:()=>({getContext:()=>ctx})};
const {draw,state}=vm.runInNewContext(src.slice(src.indexOf('const DN12='),src.indexOf('{const _sh=setHTML;',src.indexOf('function drawDn12')))+';({draw:drawDn12,state:DN12})',
 {DNS,SET,scene,camera,document,THREE});
function wave(values){
 for(const n of DNS)n.el.isConnected=false;
 DNS.length=0;
 for(const value of values)DNS.push({el:{isConnected:true,textContent:value,style:{color:'red'}},
  fs:13,sx:50,sy:120,scale:1,ndc:0,visible:true,alpha:1});
 draw(851,393);
 assert.equal(new Set(DNS.map(n=>n.sprite)).size,values.length);
 assert.equal(scene.children.length,values.length);
 for(const n of DNS){
  assert.equal(n.sprite.userData.paintText,n.el.textContent);
  assert.equal(n.sprite.material.map.generateMipmaps,false);
 }
}
wave(['10','25!','3','10']);
for(let i=0;i<100;i++)wave(i%2?['10','25!','3','10']:['3','10','10','25!']);
assert.equal(paints,4);
DNS[0].el.style.color='blue';DNS[1].fs=17;DNS[2].el.textContent='322';draw(851,393);
assert.equal(paints,7);
state.fontVersion++;draw(851,393);assert.equal(paints,11);
SET.dnGL12=false;draw(851,393);assert.equal(state.pool.length,4);
SET.dnGL12=true;draw(851,393);assert.equal(paints,11);
wave([]);assert.equal(state.pool.length,4);
console.log('404 labels, 4 initial paints. Text, color, size, font and mode switches passed.');
