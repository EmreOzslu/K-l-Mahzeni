/* ================= 1.0.7+ · Antrenman alanı: 3 kukla (tek hedef, 4'lü grup, zırhlı patron) + canlı 5 sn DPS sayacı. Kaledeki "Talim Alanı" taşından girilir, kale portalıyla çıkılır ================= */
ENEMY.dummy10=Object.assign({},ENEMY.zombie,{n:'Talim Kuklası',spd:0,dmg:0,xp:0,hp:100,col:0x8a6a44,skin:0xb89a70,eye:0x302010,ai:'melee',reach:0});
ENEMY.dummyA10=Object.assign({},ENEMY.dummy10,{n:'Zırhlı Kukla',col:0x6a6a72,sc:1.5,res:{phys:50,fire:30,cold:30,light:30}});
const TR10={z:null,hits:[],el:null,tot:0,t0:0};
function enterTrain10(){if(typeof guestNet==='function'&&guestNet()){msg('Partide lider girer');return;}const z=newZone('dungeon',{act:0,alvl:Math.max(1,P.lvl),floor:0});z.train=1;z.seed=5150;z.name='Talim Alanı';
 seeded(5150,()=>genDungeon(z));buildTiles(z);if(DZ)disposeZone(DZ);DZ=z;switchZone(z,z.start);TR10.z=z;TR10.hits.length=0;TR10.tot=0;TR10.t0=performance.now();
 const a=P.face||0,f=(d,s)=>freeSpot(z,P.x+Math.sin(a+s)*d,P.z+Math.cos(a+s)*d);
 const mk=(t,p,lab)=>{const e=spawnEnemy(z,t,p.x,p.z,0,{});if(e){e.max=e.hp=1e9;e.dummy10=1;e.name=lab;}return e;};
 mk('dummy10',f(4,0),'Tek Hedef');for(let i=0;i<4;i++)mk('dummy10',f(7,-1.1+i*.25),'Grup');mk('dummyA10',f(6,1.2),'Zırhlı Patron');
 banner('TALİM ALANI','Kuklalara vur · DPS sayacı altta · çıkmak için kale portalı');}
{const _dh=dealHit;dealHit=function(e,s,m,o){const r=_dh.apply(this,arguments);try{if(Z&&Z.train&&e&&e.dummy10&&r>0){TR10.hits.push([performance.now(),r]);TR10.tot+=r;e.hp=e.max;}}catch(x){}return r;};}
setInterval(()=>{try{const on=MODE==='play'&&Z&&Z.train;if(!TR10.el){if(!on)return;const d=document.createElement('div');d.id='dps10';document.body.appendChild(d);TR10.el=d;}TR10.el.style.display=on?'':'none';if(!on)return;
 const now=performance.now();while(TR10.hits.length&&now-TR10.hits[0][0]>5000)TR10.hits.shift();let s=0;for(const h of TR10.hits)s+=h[1];const dps=s/5,el=(now-TR10.t0)/1000;
 TR10.el.innerHTML=`<b>${fmtN?fmtN(Math.round(dps)):Math.round(dps)}</b> DPS <small>(son 5 sn)</small> · toplam ${fmtN?fmtN(Math.round(TR10.tot)):Math.round(TR10.tot)} · ${el.toFixed(0)} sn <button class="btn sm" data-dps10="1">Sıfırla</button>`;}catch(e){}},250);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-dps10]')){TR10.hits.length=0;TR10.tot=0;TR10.t0=performance.now();}});
/* kuklalar ölmez, saldırmaz, ganimet/tecrübe vermez */
{const _ke=killEnemy;killEnemy=function(e){if(e&&e.dummy10){e.hp=e.max;e.dead=false;return;}return _ke.apply(this,arguments);};}
try{townStation('train10',29,36,0xd0b080,'Talim Alanı','kukla + DPS sayacı',()=>enterTrain10());}catch(e){console.warn('train10',e);}
/* patron provası: antrenman alanında ganimet/tecrübe vermeyen bölge patronu; saldırı kalıplarını güvenle öğren */
function practiceBoss10(){if(!Z||!Z.train)return;const old=Z.enemies.find(e=>e.practice10&&!e.dead);if(old){msg('Prova patronu zaten sahnede');return;}const a=Math.min(ACTS.length-1,Math.max(0,P.acts||0));const fp=freeSpot(Z,P.x+Math.sin(P.face||0)*7,P.z+Math.cos(P.face||0)*7);
 const e=spawnEnemy(Z,ACTS[a].boss,fp.x,fp.z,3,{boss:1,aggro:1});if(!e)return;e.practice10=1;e.name=(BOSS[ACTS[a].boss]||{}).n+' · prova';banner('PATRON PROVASI','Ganimet ve tecrübe yok · saldırı kalıplarını öğren');}
{const _ke=killEnemy;killEnemy=function(e){if(e&&e.practice10){e.dead=true;e.hp=0;try{if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);}catch(x){}msg('<b style="color:#7fe0ff">Prova tamam · patron yenildi</b>');return;}return _ke.apply(this,arguments);};}
{const _et=enterTrain10;enterTrain10=function(){const r=_et.apply(this,arguments);try{const z=Z;if(z&&z.train){const fp=freeSpot(z,z.start.x-3,z.start.z+2);const g=new THREE.Group();g.position.set(fp.x,0,fp.z);mesh(RG.box,propMats().stoneD,g,0,.5,0,.8,1,.8);z.group.add(g);
  z.labels.push({x:fp.x,y:1.6,z:fp.z,t:'Patron provası',sub:'ganimetsiz'});z.inter.push({kind:'npc3',x:fp.x,z:fp.z,r:1.6,label:'Patron provası · çağır',g,act(){practiceBoss10();}});}}catch(e){}return r;};}
