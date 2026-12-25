// 994 akış + 995 tempo: gerçek oyun, tarayıcısız sahnede. node tools/tests/ferah994.cjs
const {bas}=require('./sahne766.cjs');const A=(c,m)=>{console.log((c?'✔ ':'✘ ')+m);if(!c)process.exitCode=1;};
(async()=>{const S=await bas(),ev=S.ev,J=s=>JSON.parse(ev(s));ev('render=function(){};1');
ev(`P.lvl=36;calcStats();P.hp=ST.maxHp=1e8;1`);await S.kat(22,700);ev('P.ifr=1e9;for(const e of Z.enemies){e.aggro=false;e.stun622=1;}1');
/* küçük ağır çekim: 3 sn boyunca her 0,2 sn'de istek; bütçe tutar, ilk istek geçer */
const say=(ist,n,g)=>{let y=0,ilk=0;for(let i=0;i<n;i++){if(i%g===0)ev(ist);S.adim(33);if(ev('SLOW>0||HS>0')){y++;if(i<3)ilk=1;}}return[y/n,ilk];};
S.adim(50,80);const a=say('slowmo(.3);1',90,6);A(a[1]&&a[0]<.4,`art arda ağır çekim: zamanın %${Math.round(a[0]*100)}'i (bütçesiz %100)`);
S.adim(50,80);const h=say('HS=Math.max(HS,.07);1',90,3);A(h[1]&&h[0]<.35,`kalabalıkta duraklama: %${Math.round(h[0]*100)}`);
S.adim(50,80);ev('slowmo(1.15);1');S.adim(33);A(ev('SLOW')>1,'büyük an (son darbe) tam oynar');
S.adim(50,110);ev('slowmo(.3);1');S.adim(33);const v=ev('SLOW');ev("ON.emit('roll');1");A(v>.1&&ev('SLOW')===0,'takla küçük ağır çekimi keser');
S.adim(33,20);ev('cam.shake=0;for(let i=0;i<12;i++)shake(.2);1');A(ev('cam.shake')<=.51,'küçük sarsıntılar birikmez');S.adim(33,20);ev('cam.shake=.45;shake(.9);1');A(ev('cam.shake')>.6,'büyük sarsıntı kısılmaz');
/* kritik fırtınası birimi */
const k=J(`(()=>{delete P.buff.kfirtina;calcStats();const a=ST.critM;P.buff.kfirtina=4;calcStats();const b=ST.critM;delete P.buff.kfirtina;calcStats();return JSON.stringify([a,b])})()`);A(Math.abs(k[1]-k[0]-.6)<.01,`kritik fırtınası çarpanı ${k[0].toFixed(2)} → ${k[1].toFixed(2)}`);
/* çarpan yığını, patron (994): ×4'e kadar aynen, üstünün onda biri, en çok ×8; seçkin (1081): ×2'ye kadar aynen, üstünün 0,15'i, en çok ×2,7; iç içe vuruş karışmaz; sıradan düşmana dokunmaz */
const y=J(`(()=>{const s={key:'x'},u={key:'x'},e={ail:{},boss:1},n={ail:{},rar:2},b={ail:{},rar:0};const d=(q,z,m)=>{ON.yd=2;ON.yE[0]=q;ON.yS[0]=z;ON.yM[0]=1.2;ON.yE[1]=b;ON.yS[1]=u;ON.yM[1]=9;const r=YUM994(q,z,m)/1.2;ON.yd=0;return r;};return JSON.stringify([d(e,s,1.2*3),d(e,s,1.2*4),d(e,s,1.2*14),d(e,s,1.2*200),d(b,s,1.2*14),d(n,s,1.2*2),d(n,s,1.2*3),d(n,s,1.2*14)])})()`);
A(Math.abs(y[0]-3)<.01&&Math.abs(y[1]-4)<.01&&Math.abs(y[2]-5)<.01&&Math.abs(y[3]-8)<.01&&Math.abs(y[4]-14)<.01,'patronda ×3 → ×3, ×14 → ×5, ×200 → ×8; sıradanda ×14 aynen: '+y.slice(0,5).map(v=>v.toFixed(1)));
A(Math.abs(y[5]-2)<.01&&Math.abs(y[6]-2.15)<.01&&Math.abs(y[7]-2.7)<.01,'seçkinde ×2 → ×2, ×3 → ×2,15, ×14 → ×2,7: '+y.slice(5).map(v=>v.toFixed(2)));
/* gerçek vuruş yolu: tavan bağlı mı */
const g=J(`(()=>{const s=skillInst(P.load[0]),e=spawnEnemy(Z,'brute',P.x+2,P.z,2,{});e.max=e.hp=1e12;e.res={phys:0,fire:0,cold:0,light:0};s.crit=0;const pk=Object.values(s.pk).reduce((a,b)=>a+b,0);P.pdBuff=2;P.perfT=2;e.wp=1;e.stun=2;e.ail.stunned=2;e.ail.shock=2;e.ail.curse=2;const h=e.hp;dealHit(e,s,1,{});const r=(h-e.hp)/pk;e.dead=true;P.pdBuff=0;P.perfT=0;return JSON.stringify([r,ON.yd])})()`);
A(g[0]>2&&g[0]<=8*2.2*1.1&&g[1]===0,`gerçek vuruşta bütün fırsatlar (kritik ×2,1 dahil) ×${g[0].toFixed(1)}, yığın boşaldı`);
/* takvim */
let mx=0,kal={};for(const f of [33,38,48]){await S.kat(f,f*131+5);const r=J(`JSON.stringify([new Set(Z.inter.filter(i=>!i.used&&TEMPO995.MEY.includes(i.kind)).map(i=>i.kind)).size,new Set(Z.inter.filter(i=>!i.used&&TEMPO995.PAZ.includes(i.kind)).map(i=>i.kind)).size,Z.inter.some(i=>i.kind==='portal'||i.pk),Z.tempo995])`);mx=Math.max(mx,r[0]*10+r[1]);A(r[0]<=(r[3]&&r[3].buyuk?1:2)&&r[1]<=3&&r[2],`${f}. kat: ${r[0]} meydan, ${r[1]} pazarlık, çıkış yerinde`);}
await S.kat(2,7);A(!ev('Z.tempo995'),'elle kurulu kat dokunulmadı');
/* 996 · bedava altın döngüleri */
ev("P.maxFloor=50;P.gold=1e7;P.vlt80={s:0,f:0};1");const gel=ev('PARA728.gelir(10)');
A(ev('bahis996(.2,1,10)')===gel&&ev('(P.gold=500,bahis996(.2,1,10))')===100,`bahis tavanı: 10 milyonluk keseden ${gel}, 500'lük keseden 100`);
const kasa=async(L,V)=>{ev(`P.gold=1000;P.vlt80=${JSON.stringify(V)};1`);for(const f of L){if(f)await S.kat(f,f*17+3);else{ev('switchZone(TOWN,{x:TOWN.start.x,z:TOWN.start.z});1');await S.kos(300);}}return ev('P.vlt80.s');};
A(await kasa([5,0,10],{s:100,f:10,y:0,l:5})===100,'kasa: kafesle atlayınca kazanmaz');
A(await kasa([5,6,7,8,9,10],{s:100,f:10,y:0,l:5})===0,'kasa: yürüyerek inen kazanır');
A(await kasa([10],{s:100,f:10})===0,'kasa: süren eski bahis eski kuralla biter');
await S.kat(8,55);const n=ev('Z.zar996');A(n>5&&ev('zar996(Z)')===true,'zar: dolu katta atılır');ev('let k9=0;for(const e of Z.enemies)if(k9++<Z.enemies.length*.7)e.dead=1;1');A(ev('zar996(Z)')===false,'zar: iş bitmişken atılmaz');
ev("tq10().mira={s:1,c:0,n:0};1");A(ev('kesif996(45)')&&!ev('(tq10().mira.c=1,kesif996(45))')&&!ev('kesif996(1)')&&ev('(tq10().mira.c=1,kesif996(46))'),'keşif: ayrı ve derin kat sayılır');
ev('P.dead=false;1');
A(!S.err.length,'hata yok '+S.err.slice(0,2));A(!S.warn.some(w=>/^99[45]/.test(w)),'uyarı yok');process.exit();})();
