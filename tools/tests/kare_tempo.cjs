/* KM-PC-AKICI: kare sınırlayıcı (69) + ekran hızı ölçümü (64) sahte vsync saatiyle.
   Ekran hızı doğru ölçülür; hedef ekranın tam böleni olur; çizilen kareler eşit aralıklıdır; biraz hızlı ekranda kare düşmez. */
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=path.resolve(__dirname,'../../src/js');
const hz64=fs.readFileSync(path.join(src,'x/64_hz.js'),'utf8').split('/* Ayarlar → Oyun:')[0];
const f69=fs.readFileSync(path.join(src,'cekirdek/69_fps.js'),'utf8');
const lim=f69.slice(f69.indexOf('/* 1) '),f69.indexOf('/* 2) '));
function setup({mobile=false,prefs={}}={}){
 const drawn=[];
 const c=vm.createContext({MOBILE:mobile,LOW:false,TV10:false,SET:{...prefs},NET:{on:false},GFX69:{lost:false},wake10:{native:false},
  FGOV:{next:0,lv:0,ema:16.7,last:0,grace:0},MODE:'play',document:{hidden:false,addEventListener(){}},navigator:{webdriver:true},
  location:{search:''},renderer:{debug:{}},performance:{now:()=>0},setInterval(){},requestAnimationFrame(){},last:0,
  loop(now){drawn.push(now);}});
 vm.runInContext(lim+hz64,c);
 // jitter: rAF zaman damgası ±0,25 ms oynar
 let t=0,i=0;const run=(hz,n)=>{const vs=1000/hz;for(let k=0;k<n;k++){i++;t+=vs;c.loop(t+((i*7919)%11-5)*.05);}};
 return {c,drawn,run,ev:s=>vm.runInContext(s,c)};
}
function gaps(d,vs){const g=[];for(let i=1;i<d.length;i++)g.push(Math.round((d[i]-d[i-1])/vs));return g;}
// 1) masaüstü: ölçüm ve doğal hedef; doğal hızda her yenilemede çizim (kayma yok)
for(const [hz,disp] of [[60,60],[59.94,60],[60.05,60],[75,75],[100,100],[144,144],[143.9,144],[165,165],[240,240]]){
 const s=setup();s.run(hz,95);
 assert.equal(s.ev('HZ64.disp'),disp,`disp ${hz}`);assert.equal(s.c.FGOV.hz,disp,`hedef ${hz}`);
 s.drawn.length=0;s.run(hz,3000);
 const g=gaps(s.drawn,1000/hz);
 assert.equal(s.drawn.length,3000,`${hz} Hz: ${3000-s.drawn.length} kare düştü`);assert.ok(g.every(x=>x===1),`${hz} Hz eşit değil`);
}
// 2) düşüş basamakları tam bölen: 144→72, 165→82,5, 240→120→80→60; çizim aralığı sabit
for(const [hz,steps] of [[144,[72]],[165,[82.5]],[240,[120,80,60]],[120,[60]]]){
 const s=setup();s.run(hz,95);
 steps.forEach((tg,j)=>{
  s.ev('hzDown64(0)');assert.equal(s.c.FGOV.hz,tg,`${hz} düşüş ${j}`);
  s.drawn.length=0;s.run(hz,1200);const g=gaps(s.drawn,1000/hz),k=Math.round(hz/tg);
  assert.ok(g.every(x=>x===k),`${hz}→${tg}: aralıklar ${[...new Set(g)]}`);
 });
}
// 3) bölen yoksa son çare 60 (zaman tabanlı, eskisi gibi); 75 Hz'de 60
{const s=setup();s.run(75,95);s.ev('hzDown64(0)');assert.equal(s.c.FGOV.hz,60);}
// 4) telefon: 85 Hz altı 60 (değişmedi); 90 Hz telefonda 90
{const s=setup({mobile:true});s.run(75,95);assert.equal(s.c.FGOV.hz,60);}
{const s=setup({mobile:true});s.run(90,95);assert.equal(s.c.FGOV.hz,90);}
// 5) pil tasarrufu: 60 Hz ekranda 30 = her ikinci yenileme
{const s=setup({prefs:{bat:true}});s.run(60,95);s.drawn.length=0;s.run(60,600);assert.ok(gaps(s.drawn,1000/60).every(x=>x===2));}
// 6) elle seçim korunur (144 Hz ekranda 120 → zaman tabanlı)
{const s=setup({prefs:{hz64:'120'}});s.run(144,95);assert.equal(s.c.FGOV.hz,120);}
console.log('PASS kare temposu: 60/59,94/60,05/75/100/144/165/240 Hz ölçüm, doğal hızda kayıpsız, tam bölen düşüşler eşit aralıklı, telefon/pil/elle değişmedi');
