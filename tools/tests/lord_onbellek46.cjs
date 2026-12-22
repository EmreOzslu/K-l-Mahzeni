// 46 · lordActive önbelleği: aynı anda aynı sonucu döner, lord ölünce ve oyun anı ilerleyince yenilenir.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.resolve(__dirname,'../../src/js/oynanis/46_lords.js'),'utf8');
const a=src.indexOf('function lordRec'),b=src.indexOf('XSTAT.push',a);
const ctx={T:0,P:{tier:0},TIERS:[0,1,2,3],X3(){},clamp:(v,l,h)=>Math.max(l,Math.min(h,v)),
 LD_LORDS:[{id:'0:5'},{id:'0:10'},{id:'1:5'}]};
vm.createContext(ctx);vm.runInContext(src.slice(a,b)+';this.lordActive=lordActive;this.LDA=LDA;',ctx);
const ref=()=>{const R0=ctx.P.lords;return ctx.LD_LORDS.filter(L=>R0[L.id]).map(L=>L.id+':'+L.id.length);};
const ids=x=>x.map(o=>o.L.id+':'+o.L.id.length);
assert.deepEqual(ids(ctx.lordActive()),[]);
ctx.P.lords['0:10']={t:2,n:1};ctx.LDA.a=null;            // lord ölümü önbelleği sıfırlar
const A=ctx.lordActive();assert.deepEqual(ids(A),ref());assert.equal(ctx.lordActive(),A,'aynı anda önbellekten');
assert.ok(Math.abs(A[0].m-(1+2/3))<1e-9);
ctx.T=.016;ctx.P.lords['1:5']={t:0,n:1};assert.deepEqual(ids(ctx.lordActive()),ref(),'oyun anı ilerleyince yenilenir');
ctx.P={tier:0,lords:{'0:5':{t:0,n:1}}};assert.deepEqual(ids(ctx.lordActive()),['0:5:3'],'yeni oyuncu/kayıt yenilenir');
console.log('lord_onbellek46: önbellek doğru, ölüm/an/kayıt değişince yenileniyor');
