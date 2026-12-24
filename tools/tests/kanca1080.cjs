// 1080 · 'kill' olayına taşınan 13 tepki: gerçek katta öldürmeler sayaçları bekleneni kadar artırır, ikinci çağrı artırmaz.  node tools/tests/kanca1080.cjs [kök]
const assert=require('assert');
(async()=>{const S=await require('./sahne766.cjs').bas(process.argv[2]);await S.kat(12,7);await S.kos(1500);
 const r=JSON.parse(S.ev(`(()=>{const L=Z.enemies.filter(e=>!e.dead&&!e.summon&&!e.boss&&!e.guard&&!e.br10).slice(0,12);
  P.kills12={};P.par25=P.par25||{};P.par25.g={a:1};P.par25.gx={a:0};if(Z.clrK==null)Z.clrK=0;const t=L[0];t.rar=2;const o={k:0};t.br10={kills:0};
  const c0=Z.clrK,q0=WQ14().k,s0=SFR;SFR={z:Z,kills:0,tot:1e9,t0:0};BREP.e=null;const fate=fateProg;let f=[];fateProg=k=>f.push(k);const ke=K3qEvent;let k3=0;K3qEvent=k=>{if(k==='kill')k3++;};FLW10.kill=0;
  const n0=L.map(e=>[e.rar>=1||e.elite?1:0,e.t,e.dead]);for(const e of L){e.hp=0;killEnemy(e,null,{dx:1,dz:0,over:0});killEnemy(e,null,{dx:1,dz:0,over:0});}
  const out={n:L.length,olu:L.filter(e=>e.dead).length,sec:n0.filter(x=>x[0]).length,kit:Object.values(P.kills12).reduce((a,b)=>a+b,0),clr:Z.clrK-c0,hafta:WQ14().k-q0,sefer:SFR.kills,kader:f.filter(x=>x==='elit').length,rar2:L.filter(e=>e.rar>=2).length,gorev:k3,akis:FLW10.kill,br:t.br10.kills,glif:P.par25.gx.a};
  SFR=s0;fateProg=fate;K3qEvent=ke;return JSON.stringify(out);})()`));
 console.log(JSON.stringify(r));
 assert.ok(r.n>=8);assert.equal(r.olu,r.n);for(const k of['kit','clr','hafta','sefer','gorev'])assert.equal(r[k],r.n,k);
 assert.equal(r.kader,r.rar2,'kader');assert.equal(r.akis,3.5);assert.equal(r.br,1);assert.equal(r.glif,r.sec,'glif');assert.deepEqual(S.err,[]);console.log('✔ kanca1080 geçti');process.exit(0);
})().catch(e=>{console.log(e.message||e);process.exit(1);});
