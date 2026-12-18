// 523 · söküm kancası: oyunun söküm fonksiyonu salvage'a bağlanır; kodeks yalnız eşya gerçekten çantadan çıkınca açılır.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.resolve(__dirname,'../../src/js/x/523_item_uretim.js'),'utf8');
const a=src.indexOf('/* Sökümde'),b=src.indexOf('/* gatherStats');
assert.ok(a>0&&b>a,'söküm bloğu bulunamadı');
const msgs=[],ctx={P:{inv:[],mats:{}},msgs,T16:t=>t,msg:h=>msgs.push(h),
 CRAFT523:{unlockFromItem:it=>it.rar>=3?{n:'Kor Gücü',d:'+ateş'}:null},
 salvage(it){if(it.lock)return;const i=ctx.P.inv.indexOf(it);if(i>=0)ctx.P.inv.splice(i,1);}};
vm.createContext(ctx);vm.runInContext(src.slice(a,b),ctx);
const leg={rar:3},locked={rar:4,lock:true},blue={rar:1};
ctx.P.inv.push(leg,locked,blue);
vm.runInContext('salvage(P.inv[1])',ctx);assert.equal(msgs.length,0,'kilitli eşya kodeks açmaz');
vm.runInContext('salvage(P.inv[2])',ctx);assert.equal(msgs.length,0,'mavi eşya kodeks açmaz');
vm.runInContext('salvage(P.inv[0])',ctx);assert.equal(msgs.length,1);assert.match(msgs[0],/Kodeks Açıldı/);
assert.equal(ctx.P.inv.length,1);
console.log('kodeks523: söküm kancası bağlı, kilitli ve sıradan eşya kodeks açmaz');
