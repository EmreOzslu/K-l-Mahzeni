// 486 · Zayıf GPU: 474 otomatik netliğinde düşük bütçe başlangıcı + Oto 60 Hz; sınıflama, elle seçimler, kapatma. node tools/tests/fps486.cjs
const fs=require('fs'),vm=require('vm'),path=require('path');const R=process.cwd();
const SRC=fs.readFileSync(path.join(R,'src/js/x/486_fps60.js'),'utf8');
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('HATA',m);}};
function boot(o){
 const clicks=[];
 const ctx={console,Math,JSON,Number,String,Array,Object,RegExp,
  navigator:{userAgent:o.ua||'Mozilla/5.0 (Linux; Android 14; SM-A165F) Chrome/131 Mobile',deviceMemory:o.mem},
  document:{addEventListener:(t,f)=>{if(t==='click')clicks.push(f);}},CLICKS:clicks};
 ctx.window=ctx;vm.createContext(ctx);
 vm.runInContext(`var SET=${JSON.stringify(o.set||{})};const MOBILE=${o.mobile!==false},TV10=false;
var HZ64={gpu:${JSON.stringify(o.gpu||'')},tgt:90,low:0,disp:90,fall:0};var FGOV={lv:0,hz:90,next:5};var FGA=0;
${o.no474?'':`var AND474={step:2,budget:[3.3e6,2.8e6,2.4e6,2.05e6,1.68e6,1.36e6]};function auto474(){return ${o.auto474!==false}&&SET.netlik!=='ultra';}`}
function fgApply(){FGA++;}
function hzPick64(){const s=SET.hz64||'oto';HZ64.tgt=s==='oto'?HZ64.disp:+s;FGOV.hz=HZ64.tgt;}
function setHTML(){return 'ESKI';}function T16(a){return a;}function saveSet(){}`,ctx);
 vm.runInContext(SRC,ctx,{filename:'486_fps60.js'});
 return {E:s=>vm.runInContext(s,ctx)};
}
const W=[['Mali-G57 MC2','mali'],['ANGLE (ARM, Mali-G68 MC2, OpenGL ES 3.2)','mali'],['Adreno (TM) 610','adreno'],['Adreno (TM) 619','adreno'],['PowerVR Rogue GE8322','powervr']];
for(const [g,w] of W){const {E}=boot({gpu:g});ok(E('FPS486.why')===w,'zayıf: '+g+' → '+E('FPS486.why'));}
for(const g of ['Adreno (TM) 730','Mali-G710 MC10','Mali-G615 MC6','Apple GPU','Xclipse 940']){const {E}=boot({gpu:g,mem:8});ok(E('FPS486.weak')===false,'güçlü sayılmalı: '+g);ok(E('AND474.step')===2&&E('FGOV.hz')===90,'güçlüde 474 aynı: '+g);}
ok(boot({gpu:'Mali-G57 MC2',mobile:false}).E('FPS486.weak')===false,'masaüstü dokunulmaz');
ok(boot({gpu:'',mem:4}).E('FPS486.why')==='bellek','bilinmeyen GPU + 4 GB Android → zayıf');
ok(boot({gpu:'',mem:4,ua:'iPhone OS 17'}).E('FPS486.weak')===false,'iPhone bellek kuralına girmez');
{const {E}=boot({gpu:'Mali-G57 MC2'});
 ok(E('AND474.step')===4,'bütçe 5. kademeden başlar: '+E('AND474.step'));ok(E('FGOV.hz')===60&&E('HZ64.tgt')===60,'Oto kare hızı 60');ok(E('FGA')>0,'fgApply çağrıldı');
 E('AND474.step=1;hzPick64()');ok(E('AND474.step')===1,'sonraki yükseltmeye karışmaz');ok(E('FGOV.hz')===60,'sonraki Hz seçimi yine 60');
 ok(/Zayıf GPU otomatiği/.test(E('setHTML()')),'ayar satırı');
 E('CLICKS[0]({target:{closest:()=>({textContent:""})}})');ok(E('SET.fps486')===false,'ayar kapattı');ok(E('FGOV.hz')===90,'kapalıyken Oto 90 geri');}
{const {E}=boot({gpu:'Mali-G57 MC2',set:{netlik:'ultra'}});ok(E('AND474.step')===2&&E('FGOV.hz')===90,'elle Ultra (474 kapalı) dokunulmaz');}
{const {E}=boot({gpu:'Mali-G57 MC2',set:{hz64:'90'}});ok(E('FGOV.hz')===90,'elle 90 Hz dokunulmaz');ok(E('AND474.step')===4,'Hz seçimi bütçeyi etkilemez');}
{const {E}=boot({gpu:'Mali-G57 MC2',set:{fps486:false}});ok(E('AND474.step')===2&&E('FGOV.hz')===90,'SET.fps486=false kapatır');}
{const {E}=boot({gpu:'Mali-G57 MC2',no474:true});ok(E('FGOV.hz')===90,'474 yoksa hiçbir şey yapmaz');}
console.log('fps486: hata '+bad);process.exit(bad?1:0);
