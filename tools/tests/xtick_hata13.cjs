// 13 · XTICK hata günlüğü: ilk hata aynen yazılır, tekrarlar 10 sn'de bir özetlenir; diğer işler çalışmaya devam eder.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.resolve(__dirname,'../../src/js/paket/13_content.js'),'utf8');
const a=src.indexOf('const XTICK=[]'),b=src.indexOf('}}',src.indexOf('function xtickErr13'))+2;
let now=0;const logs=[];
const ctx={MODE:'play',P:{},X0(){},mUpdate(){},performance:{now:()=>now},console:{error:(...x)=>logs.push(x)}};
vm.createContext(ctx);vm.runInContext(src.slice(a,b)+';this.XTICK=XTICK;this.run=dt=>mUpdate(dt);',ctx);
let ok=0;ctx.XTICK.push(()=>{throw new Error('bozuk');});ctx.XTICK.push(()=>{ok++;});
for(let i=0;i<500;i++){now=i*16.7;ctx.run(.016);}
assert.equal(ok,500,'hatalı işten sonraki işler her karede çalışır');
assert.equal(logs.length,1,'500 karede yalnız ilk hata yazıldı');
now=10001;ctx.run(.016);assert.equal(logs.length,2);assert.match(String(logs[1][0]),/501 kez/);
console.log('xtick_hata13: tekrar eden hata konsolu doldurmuyor, diğer işler sürüyor');
