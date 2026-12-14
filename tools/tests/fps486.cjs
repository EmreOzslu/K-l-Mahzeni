// 486 · Zayıf GPU otomatik kademesi: GPU sınıflama, Dengeli'ye düşüş, düşük tavandan başlama, öğrenilen tavan, keskinlik kapısı, 60 Hz, ayar, kapatma. node tools/tests/fps486.cjs
const fs=require('fs'),vm=require('vm'),path=require('path');const R=process.cwd();
const SRC=fs.readFileSync(path.join(R,'src/js/x/486_fps60.js'),'utf8');
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('HATA',m);}};
function boot(o){
 const store=Object.assign({},o.ls||{}),clicks=[],ints=[];
 const ctx={console,Math,JSON,Number,String,Array,Object,RegExp,
  navigator:{userAgent:o.ua||'Mozilla/5.0 (Linux; Android 14; SM-A165F) Chrome/131 Mobile',deviceMemory:o.mem},
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v);},removeItem:k=>{delete store[k];}},
  document:{addEventListener:(t,f)=>{if(t==='click')clicks.push(f);}},setInterval:(f)=>{ints.push(f);return ints.length;},STORE:store,CLICKS:clicks,INTS:ints};
 ctx.window=ctx;vm.createContext(ctx);
 vm.runInContext(`var SET=${JSON.stringify(o.set||{})};const MOBILE=${o.mobile!==false},TV10=false;var IP153={big:${!!o.big}};
var HZ64={gpu:${JSON.stringify(o.gpu||'')},tgt:90,low:0,disp:90};var FGOV={lv:0,hz:90,next:5};
var NET31={nat:2.625,min:1.5,cap:2.625,saved:false,saveT:0};var FGA=0;
function mode132(){let m=SET.netlik;if(m!=='ultra'&&m!=='dengeli'&&m!=='pil')m=SET.net31===false?'pil':'ultra';return m;}
function natDpr31(){return mode132()==='dengeli'?Math.min(2.625,2):2.625;}
function netInit31(){NET31.nat=Math.max(NET31.min,natDpr31());NET31.cap=NET31.nat;}
function on138(){return true;}function fgApply(){FGA++;}
function hzPick64(){const s=SET.hz64||'oto';HZ64.tgt=s==='oto'?HZ64.disp:+s;FGOV.hz=HZ64.tgt;}
function setHTML(){return 'ESKI';}function T16(a){return a;}function saveSet(){}`,ctx);
 vm.runInContext(SRC,ctx,{filename:'486_fps60.js'});
 return {E:s=>vm.runInContext(s,ctx),ctx};
}
// sınıflama
const W=[['Mali-G57 MC2','mali'],['ANGLE (ARM, Mali-G68 MC2, OpenGL ES 3.2)','mali'],['Adreno (TM) 610','adreno'],['Adreno (TM) 619','adreno'],['PowerVR Rogue GE8322','powervr']];
for(const [g,w] of W){const {E}=boot({gpu:g});ok(E('FPS486.why')===w,'zayıf: '+g+' → '+E('FPS486.why'));}
const S=['Adreno (TM) 730','Mali-G710 MC10','Mali-G615 MC6','Apple GPU','Xclipse 940'];
for(const g of S){const {E}=boot({gpu:g,mem:8});ok(E('FPS486.weak')===false,'güçlü sayılmalı: '+g);}
ok(boot({gpu:'Mali-G57 MC2',mobile:false}).E('FPS486.weak')===false,'masaüstü dokunulmaz');
ok(boot({gpu:'Mali-G57 MC2',big:true}).E('FPS486.weak')===false,'tablet (153) dokunulmaz');
ok(boot({gpu:'',mem:4}).E('FPS486.why')==='bellek','bilinmeyen GPU + 4 GB Android → zayıf');
ok(boot({gpu:'',mem:4,ua:'iPhone OS 17'}).E('FPS486.weak')===false,'iPhone bellek kuralına girmez');
// etki
{const {E}=boot({gpu:'Mali-G57 MC2'});
 ok(E('mode132()')==='dengeli','varsayılan → Dengeli');ok(E('NET31.cap')===1.5,'ilk açılış düşük tavan: '+E('NET31.cap'));ok(E('NET31.nat')===2,'tavan 2');
 ok(E('FGOV.hz')===60&&E('HZ64.tgt')===60,'Oto kare hızı 60');ok(E('FGA')>0,'fgApply çağrıldı');
 ok(E('on138()')===true,'lv0 keskinlik açık');E('FGOV.lv=1');ok(E('on138()')===false,'lv1 keskinlik kapalı');E('FGOV.lv=0');
 ok(/Zayıf GPU otomatiği/.test(E('setHTML()')),'ayar satırı');
 E('NET31.cap=1.75;NET31.saved=true');E('INTS.forEach(f=>f())');ok(E('STORE.km_fps486')==='1.75','öğrenilen tavan kaydı');
 E('CLICKS[0]({target:{closest:()=>({textContent:""})}})');ok(E('SET.fps486')===false,'ayar kapattı');ok(E('mode132()')==='ultra','kapalıyken Ultra');ok(E('NET31.cap')===2.625,'kapalıyken yerel tavan');ok(!('km_fps486' in E('STORE')),'kapatınca öğrenilen silindi');
}
{const {E}=boot({gpu:'Mali-G57 MC2',ls:{km_fps486:'1.75'}});ok(E('NET31.cap')===1.75,'öğrenilen tavandan başlar: '+E('NET31.cap'));}
{const {E}=boot({gpu:'Mali-G57 MC2',ls:{km_fps486:'9'}});ok(E('NET31.cap')===2,'öğrenilen tavan sınırlı');}
{const {E}=boot({gpu:'Mali-G57 MC2',set:{netlik:'ultra'}});ok(E('mode132()')==='ultra'&&E('NET31.cap')===2.625&&E('FGOV.hz')===90,'elle Ultra seçimine dokunulmaz');}
{const {E}=boot({gpu:'Mali-G57 MC2',set:{hz64:'90'}});ok(E('FGOV.hz')===90,'elle 90 Hz seçimine dokunulmaz');ok(E('mode132()')==='dengeli','hz seçimi netliği etkilemez');}
{const {E}=boot({gpu:'Mali-G57 MC2',set:{fps486:false}});ok(E('mode132()')==='ultra','SET.fps486=false kapatır');}
{const {E}=boot({gpu:'Adreno (TM) 730',mem:8});ok(E('mode132()')==='ultra'&&E('NET31.cap')===2.625&&E('FGOV.hz')===90,'güçlü cihazda davranış aynı');ok(!/Zayıf GPU/.test(E('setHTML()')),'güçlüde ayar satırı yok');}
console.log('fps486: hata '+bad);process.exit(bad?1:0);
