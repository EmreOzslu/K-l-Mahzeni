/* ================= Alfa 1.1 · Destansı patron savaşları: sinematik giriş (sinema bantları, ağır çekim, isim kartı), 3–4 faz, faz geçişinde şok halkaları,
   kademe arttıkça yeni mekanikler (II: yardımcı çağırma · III: kül yağmuru · IV: daha sık yağmur + öfke fazı). Bölge patronu, kat lordu ve muhafız ================= */
const BOSS11={b:null,ph:0,rain:0};
function bossOf11(){if(!Z||!Z.enemies||Z.kind==='town'||Z.pvp)return null;let best=null;for(const e of Z.enemies)if(!e.dead&&(e.boss||e.lord)&&!e.dummy10)if(!best||(e.max||0)>(best.max||0))best=e;return best;}
function bossTitle11(b){return b.lord?'KAT LORDU':b.mid?'BÖLÜM ORTASI MUHAFIZI':b.practice10?'PROVA':'BÖLÜM PATRONU';}
function cine11(on){document.body.classList.toggle('cine11',!!on);}
function intro11(b){b.inv11=1.8;try{slowmo(1.1);shake(.5);sfx('roar');ringFx(b.x,b.z,0xff3020,.5,6.5,.9);ringFx(b.x,b.z,0xffd070,.3,3.5,.6);}catch(e){}
 cine11(true);setTimeout(()=>cine11(false),2400);banner(b.name||(b.d&&b.d.n)||'Patron',bossTitle11(b)+(P.tier?' · '+TIERS[P.tier].n:''));}
function ringWave11(b,r,r2,delay,mul){try{tele({own:'e',src:b,x:b.x,z:b.z,shape:'ring',r,r2,delay,dmg:(b.dmg||18)*mul,el:(b.d&&b.d.el)||'phys',col:0xff5030,cancelOnDeath:true});}catch(e){}}
function phase11(b,n){BOSS11.ph=n;b.inv11=1.2;try{shake(.7);hitstop(.14);sfx('roar');bigMsg('FAZ '+(n+1),n>=3?'#ff2020':'#ff7a3a');flashFx(b.x,1.5,b.z,0xff6030,3,.3);}catch(e){}
 ringWave11(b,9,7.3,1.45,1.6);after(1.7,()=>{if(!b.dead)ringWave11(b,5.6,3.9,1.15,1.4);});
 if((P.tier||0)>=1){const n2=1+(P.tier||0)+(n>=2?1:0);for(let i=0;i<n2;i++){const a=i/n2*6.28,fp=freeSpot(Z,b.x+Math.cos(a)*3,b.z+Math.sin(a)*3);if(fp){const e=spawnEnemy(Z,pick(ACTS[Z.act].mobs),fp.x,fp.z,1,{aggro:1});if(e)e.add11=1;}}}
 if(n===2)b.spd=(b.spd||2)*1.12;if(n===3){b.spd=(b.spd||2)*1.25;b.dmg=(b.dmg||18)*1.2;b.enr11=1;try{bigMsg('ÖFKE','#ff2020');}catch(e){}}}
function ashRain11(b,n){for(let i=0;i<n;i++){const a=R(0,6.28),d=R(0,4.6);try{tele({own:'e',src:b,x:P.x+Math.cos(a)*d,z:P.z+Math.sin(a)*d,shape:'circle',r:R(1.05,1.55),delay:R(1.05,1.45),dmg:(b.dmg||18)*.85,el:'fire',col:0xff6a20,cancelOnDeath:true});}catch(e){}}}
XTICK.push(dt=>{if(typeof guestNet==='function'&&guestNet())return;const b=bossOf11();if(!b){if(BOSS11.b){BOSS11.b=null;cine11(false);}return;}
 if(BOSS11.b!==b){if(dist(b.x,b.z,P.x,P.z)>15)return;BOSS11.b=b;BOSS11.ph=0;BOSS11.rain=4;intro11(b);}
 if(b.inv11>0)b.inv11-=dt;const k=b.hp/Math.max(1,b.max),tier=P.tier||0;
 if(BOSS11.ph===0&&k<.66)phase11(b,1);else if(BOSS11.ph===1&&k<.33)phase11(b,2);else if(BOSS11.ph===2&&k<.15&&tier>=3)phase11(b,3);
 if(tier>=2&&BOSS11.ph>=1){BOSS11.rain-=dt;if(BOSS11.rain<=0){BOSS11.rain=Math.max(1.5,3.8-tier*.55-BOSS11.ph*.3);ashRain11(b,1+tier+BOSS11.ph);}}});
{const _dh=dealHit;dealHit=function(e,s,m,o){if(e&&e.inv11>0){const now=performance.now();if(now-(e.invT11||0)>500){e.invT11=now;try{dmgNum(e.x,e.z,'BAĞIŞIK','evade',false,1.3);}catch(x){}}return 0;}return _dh.apply(this,arguments);};}
