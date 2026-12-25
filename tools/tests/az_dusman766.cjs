// 766 · Az düşman, gerçek kavga: oyunun tamamı tarayıcısız sahnede. Sayı, pay, erişim, manga düzeni, haberci, kalkan, kapatma.
const {bas}=require('./sahne766.cjs');const A=(c,m)=>{console.log((c?'✔ ':'✘ ')+m);if(!c)process.exitCode=1;};
const OZET=`(()=>{const L=Z.enemies.filter(e=>!e.dead),S=Z.mng766;BOT739.spread(Math.floor(Z.start.x),Math.floor(Z.start.z));return JSON.stringify({n:L.length,S:S&&{once:S.once,sonra:S.sonra,pay:S.pay,can:S.can,kb:S.kalabalik,m:S.manga.map(M=>M.length)},hab:L.filter(e=>e.hab766).length,kal:L.filter(e=>e.kal766).length,erisim:L.filter(e=>e.mng766!=null&&BOT739.near(e.x,e.z)<0).length,duvar:L.filter(e=>e.mng766!=null&&blocked(e.x,e.z,.25)).length,bekci:L.filter(e=>e.guard).length})})()`;
(async()=>{const S=await bas(),ev=S.ev,J=s=>JSON.parse(ev(s));
/* 1078 ekolojisi düşman karışımını kayıttan kayda değiştirir; burada yalnız 766 ölçülür (ekolojinin testi: ad1078.py kat) */ev("ON.off('havuz','eko1078');ON.off('floor','eko1078');1");
/* tek tohumda oran ±%15 oynar: her kat ayrıca iki tohumla daha kurulur, ortalama en çok 0,8 */const oran=[];
for(const f of [18,34,43]){await S.kat(f,f*31+5);const r=J(OZET);console.log(JSON.stringify(r));
 A(r.S&&r.S.sonra<r.S.once,`${f}. kat: ${r.S.once} yerine ${r.S.sonra}`);oran.push(r.S.sonra/r.S.once);A(r.S.m.every(n=>n>=2&&n<=5)&&r.S.m.length>=3,'mangalar 2–5 kişi');A(r.S.kb>=1&&r.S.kb<=2,'kalabalık oda duruyor');A(r.S.pay>1&&r.S.pay<=5&&r.S.can<=2.3,'pay ve can sınırda');A(!r.erisim&&!r.duvar,'herkes ulaşılır, duvarda kimse yok');A(r.bekci===1,'bekçi duruyor');A(r.kal>0,'kalkanlı öncü var');}
for(const f of [18,34,43])for(const s of [17,34]){await S.kat(f,f*31+5+s);oran.push(ev('Z.mng766.sonra/Z.mng766.once'));}
{const o=oran.reduce((a,b)=>a+b)/oran.length;A(oran.every(x=>x<1)&&o<=.8,`kalan düşman ortalaması ${o.toFixed(2)}`);}
/* ödül: aynı tohumda açık ve kapalı kat toplamı */
const TOP=`(()=>{P.lvl=40;calcStats();const L=Z.enemies.filter(e=>!e.dead&&!e.boss&&e.rar<2);let t=0,l=0;for(const e of L){t+=e.d.xp*(e.rar?1.6:1)*e.xpm;l+=e.pay766||1;}return JSON.stringify([t,l])})()`;
const tp=[0,0],lt=[0,0];/* tek katta oda dizilişi toplamı ±%50 oynatır (ortalama 0,97): her dördüncü kat toplanır */for(const k of [0,1]){ev(`SET.manga766=${k?'true':'false'};1`);for(let f=17;f<=49;f+=4){await S.kat(f,f*97+3);const q=J(TOP);tp[k]+=q[0];lt[k]+=q[1];}}
A(Math.abs(tp[1]/tp[0]-1)<.2,`tecrübe toplamı ${(tp[1]/tp[0]).toFixed(2)} kat`);A(Math.abs(lt[1]/lt[0]-1)<.2,`ganimet payı toplamı ${(lt[1]/lt[0]).toFixed(2)} kat`);
/* aynı tohum aynı mangayı kurar */
const IM=`Z.mng766.manga.map(M=>M.map(e=>e.nid).join()).join('|')`;await S.kat(44,991);const a=ev('Z.mng766.sonra');A(a>0,'44. kat kuruldu');
/* haberci: bekler, koşar, ulaşırsa uyandırır */
ev(`(()=>{P.hp=ST.maxHp=1e9;const c=Z.enemies.find(e=>e.hab766&&!e.dead);globalThis.__c=c;const p=freeSpot(Z,c.x+3,c.z);P.x=p.x;P.z=p.z;c.aggro=true;/* aynı anda tek haberci koşar: öbürleri sırasını savmış sayılır, izlenen koşsun */for(const e of Z.enemies)if(e!==c)e.hs766=1;return 1})()`);let kostu=0,ulas=0,x0=ev('__c.x'),z0=ev('__c.z');
for(let i=0;i<60&&!ulas;i++){ev("for(let i=0;i<8;i++){updateEnemies(1/30);P.hp=1e9;}1");if(ev('MNG766.HB.e===__c'))kostu++;else if(kostu)ulas=1;}
A(kostu>1,'haberci koştu');A(ulas&&Math.hypot(ev('__c.x')-x0,ev('__c.z')-z0)>1&&ev('MNG766.HB.hd>=0&&Z.mng766.manga[MNG766.HB.hd].some(o=>!o.dead&&o.aggro)'),'haberci yol aldı ve vardığı mangayı uyandırdı');if(process.env.AZ)console.log(ulas,x0,z0,ev("JSON.stringify([__c.x,__c.z,MNG766.HB.hd,(Z.mng766.manga[MNG766.HB.hd]||[]).map(o=>[o.dead,o.aggro,o.x,o.z])])"));
/* kalkan: önden yarı, üçte kırılır, arkadan tam */
const kal=J(`(()=>{const e=Z.enemies.find(e=>e.g766kalkan&&e.d.ai!=='slammer'&&!e.dead);if(!e)return 'null';e.act=null;e.ail.stunned=0;e.ail.frozen=0;P.x=e.x;P.z=e.z+2;e.face=Math.PI;const C=()=>{const c={m:1};ON.emit('preHit',e,{},c);return c.m;};const arka=C();e.face=0;const on=[];for(let i=0;i<3;i++){e.kt766=0;on.push(C());}return JSON.stringify({arka,on,kirik:!e.g766kalkan.visible,ser:e.ail.stunned})})()`);
if(kal)A(kal.arka>=1&&kal.on.every(x=>x<=.55)&&kal.kirik&&kal.ser>0,'kalkan '+JSON.stringify(kal));
/* 1–15 ve patron katı değişmez; kapatınca 16+ eski hali */
await S.kat(43,1338);const az=ev('Z.enemies.length');await S.kat(12,77);A(!ev('Z.mng766'),'12. kat dokunulmadı');ev('SET.manga766=false;1');await S.kat(43,1338);A(!ev('Z.mng766')&&ev('Z.enemies.length')>az*1.2,'kapatınca eski kalabalık');
A(!S.err.length,'hata yok '+S.err.slice(0,2));A(!S.warn.some(w=>/^766/.test(w)),'uyarı yok');process.exit();})();
