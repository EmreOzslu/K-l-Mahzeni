// 626 panel sadeliği: sarmalayıcılar aslını çağırıyor mu, ayar gezinmesinde onay balonu susuyor mu.
const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('src/js/x/626_panel_sade.js','utf8');
const olay=[],s1119=fs.readFileSync('src/js/x/1119_panel_olayi.js','utf8');/* 626 artık 'panel' olayını dinler; tek sarmalayıcı 1119'da */
const ls={doc:{},win:{}},cls=new Set(['mob']);
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains:()=>false},dataset:{},append(){},before(){},remove(){}});
const nav={closest:s=>/ashSettingsNav/.test(s)?{}:null},row={closest:s=>null};
let toasts=[],rp=0;
const ctx={
 PANEL:'set',T16:(a)=>a,ON:{add:(e,f)=>{if(e==='panel')olay.push(f)},emit:e=>{if(e==='panel')olay.forEach(f=>f())}},
 performance:{now:()=>Date.now()},
 requestAnimationFrame:f=>{f();return 1},setTimeout:f=>{f();return 1},
 queueMicrotask:f=>f(),getComputedStyle:()=>({position:'static',fontSize:'16px'}),
 addEventListener:(t,f)=>{ls.win[t]=f},
 NodeFilter:{SHOW_TEXT:4},
 document:{
  head:{append(){}},
  body:{classList:{add:c=>cls.add(c),remove:c=>cls.delete(c),toggle:c=>cls.has(c)?cls.delete(c):cls.add(c),contains:c=>cls.has(c)}},
  createElement:el,getElementById:()=>null,createTreeWalker:()=>({nextNode:()=>null}),
  addEventListener:(t,f,cap)=>{(ls.doc[t+(cap?'C':'')]=ls.doc[t+(cap?'C':'')]||[]).push(f)}
 },
 renderPanel(){rp++;return 'r'},
 setToast20(t){toasts.push(t)}
};
vm.createContext(ctx);vm.runInContext(src+'\n'+s1119+'\n;globalThis.__rp=renderPanel;globalThis.__t=setToast20;',ctx);
const errs=[];if(olay.length!==1)errs.push('panel olayına bağlı değil');
if(ctx.__rp()!=='r'||rp!==1)errs.push('renderPanel sarmalayıcısı aslını döndürmüyor');
if(!cls.has('kh626'))errs.push('kilitli araçlar varsayılan katlı değil');
ls.doc.clickC.forEach(f=>f({target:nav}));ctx.__t('✓ x');
if(toasts.length)errs.push('geri/kategori tıklamasında balon çıktı');
ctx.performance.now=()=>Date.now()+5000;ls.doc.clickC.forEach(f=>f({target:row}));ctx.__t('✓ Ses: açık');
if(toasts.length!==1)errs.push('gerçek ayar değişikliğinde balon çıkmadı');
const html=fs.existsSync('index.html')?fs.readFileSync('index.html','utf8'):'';
if(html&&!html.includes('626 · Panel sadeliği'))errs.push('index.html içinde 626 yok (build.py çalıştır)');
if(errs.length){console.error(errs.join('\n'));process.exit(1)}
console.log('panel626.cjs tamam');
