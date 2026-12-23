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
S.adim(33,20);ev('cam.shake=0;for(let i=0;i<12;i++)shake(.2);1');A(ev('cam.shake')<=.51,'küçük sarsıntılar birikmez');ev('shake(.9);1');A(ev('cam.shake')>.6,'büyük sarsıntı durur');
/* kritik fırtınası birimi */
const k=J(`(()=>{delete P.buff.kfirtina;calcStats();const a=ST.critM;P.buff.kfirtina=4;calcStats();const b=ST.critM;delete P.buff.kfirtina;calcStats();return JSON.stringify([a,b])})()`);A(Math.abs(k[1]-k[0]-.6)<.01,`kritik fırtınası çarpanı ${k[0].toFixed(2)} → ${k[1].toFixed(2)}`);
/* çarpan yığını: tek fırsat aynen, hepsi birden en çok 8 */
const y=J(`(()=>{const s=skillInst(P.load[0]),z=Z,p=freeSpot(z,P.x+2,P.z),R0=Math.random;s.crit=0;const dene=(f,rar)=>{const e=spawnEnemy(z,'brute',p.x,p.z,rar,{});e.max=e.hp=1e12;e.aff=[];e.res={phys:0,fire:0,cold:0,light:0};f(e);Math.random=()=>.5;const h=e.hp;try{dealHit(e,s,1,{});}finally{Math.random=R0;}const d=h-e.hp;z.enemies.splice(z.enemies.indexOf(e),1);return d;};
 P.pdBuff=0;P.perfT=0;const t=dene(()=>{},2);P.pdBuff=2;const iki=dene(()=>{},2);const f=e=>{P.pdBuff=2;P.perfT=2;e.wp=1;e.stun=2;e.ail.stunned=2;e.ail.shock=2;e.ail.curse=2;};const hep=dene(f,2);const mob=dene(f,0);P.pdBuff=0;P.perfT=0;return JSON.stringify([iki/t,hep/t,mob/t])})()`);
A(y[0]>1.7&&y[0]<2.4,`tek fırsat ×${y[0].toFixed(1)}`);A(y[1]>2.6&&y[1]<=9.6,`seçkinde bütün fırsatlar ×${y[1].toFixed(1)} (sıradanda ×${y[2].toFixed(1)})`);A(y[2]>y[1],'sıradan düşmanda tavan yok');
/* takvim */
let mx=0,kal={};for(const f of [33,38,48]){await S.kat(f,f*131+5);const r=J(`JSON.stringify([new Set(Z.inter.filter(i=>!i.used&&TEMPO995.MEY.includes(i.kind)).map(i=>i.kind)).size,new Set(Z.inter.filter(i=>!i.used&&TEMPO995.PAZ.includes(i.kind)).map(i=>i.kind)).size,Z.inter.some(i=>i.kind==='portal'||i.pk),Z.tempo995])`);mx=Math.max(mx,r[0]*10+r[1]);A(r[0]<=(r[3]&&r[3].buyuk?1:2)&&r[1]<=3&&r[2],`${f}. kat: ${r[0]} meydan, ${r[1]} pazarlık, çıkış yerinde`);}
const im=`JSON.stringify(Z.tempo995)`;const i1=ev(im);await S.kat(12,9);await S.kat(48,48*131+5);const i2=ev(im);A(JSON.parse(i1).mey&&JSON.stringify(JSON.parse(i1).mey)===JSON.stringify(JSON.parse(i2).mey),'aynı kata dönünce aynı olaylar');
await S.kat(2,7);A(!ev('Z.tempo995'),'elle kurulu kat dokunulmadı');
A(!S.err.length,'hata yok '+S.err.slice(0,2));A(!S.warn.some(w=>/^99[45]/.test(w)),'uyarı yok');process.exit();})();
