const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const g={buttons:Array.from({length:18},()=>({pressed:false})),axes:[0,0]};
let input=0,focus=null,game=0,skip=0;
const name={value:'',dispatchEvent(){input++;}};
const ship={querySelector(){return {getClientRects:()=>[1],click(){skip++;}};}};
const env={acik710:()=>true,T16:a=>a,SET:{},MODE:'create',SELCLS:'cadi',
 hudLayout(){},btEdit77(){},updatePad(){game++;},PAD:{prev:[],active:true},padGet:()=>g,
 requestAnimationFrame:()=>1,addEventListener(){},Event,touchEl:{addEventListener(){}},
 document:{querySelectorAll:()=>[],addEventListener(){},getElementById:id=>id==='shipIntro176'&&env.show?ship:null},
 $:id=>id==='#cName'?name:id,padMark:id=>{focus=id;}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../../src/js/x/1073_kontrol.js'),'utf8'),env);
function press(i){g.buttons[i].pressed=true;env.updatePad(.016);g.buttons[i].pressed=false;env.PAD.prev=[];}
press(2);
assert.equal(name.value,'Ayla');assert.equal(input,1);assert.equal(focus,'#cGo');
name.value='Emre';press(2);assert.equal(name.value,'Emre');assert.equal(game,1);
name.value='';env.SELCLS='sovalye';press(2);assert.equal(name.value,'Arden');
env.MODE='play';env.show=true;press(9);assert.equal(skip,1);
env.show=false;press(2);assert.equal(game,2);
console.log('Astra · name suggestion, custom name, intro and gameplay routing OK');
