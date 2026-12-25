/* ================= 1.0.7+ · Oynanabilir prolog (~2 dk): yeni karakter Kül Yolu geçidinde başlar → tek yavaş düşman → telgraflı ağır düşmana takla → kale kapısı → kesintisiz Kül Kalesi.
   Yalnız yeni karakterde (Sv 1, tecrübe 0, çevrimdışı), bir kez; "Prologu atla" düğmesi var ================= */
PERSIST.push('prolog10');
const PRO10={on:false,st:0,t:0,z:null,e:null,btn:null};
function proHint10(t){try{msg('<span style="color:#c8b090;opacity:.85">'+t+'</span>');}catch(e){}}
function proStart10(){if(PRO10.on)return;PRO10.on=true;PRO10.st=0;PRO10.t=0;
 const z=newZone('dungeon',{act:0,alvl:1,floor:1});z.seed=4242;z.ff=1;z.prolog10=1;seeded(4242,()=>genDungeon(z));seeded(4243,()=>decorate(z));buildTiles(z);z.name='İskele Yolu';
 if(DZ)disposeZone(DZ);DZ=z;switchZone(z,z.start);PRO10.z=z;banner('İSKELE YOLU','Kül Kalesi surlarına az kaldı');
 say('Anlatıcı',['Kül yağmuru başlayalı üç gün oldu. Yol yıkık, kılıcın çentikli.','Kale düşmek üzere; mahzenler uyanıyor. Kapıya ulaşman gerek.'],'#e8c890');
 if(!PRO10.btn){const b=document.createElement('button');b.id='pro10';b.className='btn sm';b.textContent='Prologu atla';b.onclick=()=>proEnd10(true);document.body.appendChild(b);PRO10.btn=b;}PRO10.btn.style.display='';}
function proSpawn10(t,d,rar){const a=P.face||0,fp=freeSpot(PRO10.z,P.x+Math.sin(a)*d,P.z+Math.cos(a)*d);const e=spawnEnemy(PRO10.z,t,fp.x,fp.z,rar||0,{aggro:1});if(e){e.spd=(e.spd||1.5)*.7;e.xp=(e.xp||5);}return e;}
function proGate10(){const z=PRO10.z;let best=z.start,bd=0;for(const r of z.rooms){const d=dist(r.cx+.5,r.cy+.5,P.x,P.z);if(d>bd&&d<26){bd=d;best={x:r.cx+.5,z:r.cy+.5};}}const fp=freeSpot(z,best.x,best.z);
 const g=new THREE.Group();g.position.set(fp.x,0,fp.z);const M=propMats();mesh(RG.box,M.woodD,g,0,1.3,0,2.2,2.6,.3);mesh(RG.box,M.metal,g,0,2.7,0,2.6,.25,.4);z.group.add(g);
 z.labels.push({x:fp.x,y:3,z:fp.z,t:'Kül Kalesi Kapısı',sub:'gir'});z.inter.push({kind:'npc3',x:fp.x,z:fp.z,r:2,label:'Kül Kalesi Kapısı · gir',g,act(){proEnd10(false);}});
 try{ringFx(fp.x,fp.z,0xffc060,.4,2.4,1.2);}catch(e){}proHint10('Kapı açık. Kül Kalesi Kapısı\'na git.');}
function proEnd10(skip){if(!PRO10.on)return;PRO10.on=false;P.prolog10=1;if(PRO10.btn)PRO10.btn.style.display='none';try{goTown();const pz=PRO10.z;setTimeout(()=>{try{if(Z!==pz&&DZ===pz){disposeZone(pz);DZ=null;}P.ret=null;}catch(e){}},2500);}catch(e){}
 const aft=PRO10.after;PRO10.after=null;if(!skip)banner('KÜL KALESİ','Ağır demir kapı ardından kapanır');
 if(aft)setTimeout(()=>{try{aft();}catch(e){}},1800);else if(!skip)say('Kâhya Velkren',['Hoş geldin, sürgün. Burada nefes alabilirsin… şimdilik.'],'#e8c890');try{save();}catch(e){}}
XTICK.push(dt=>{if(!P||MODE!=='play')return;
 if(!PRO10.on){if(P.prolog10)return;if(P.lvl>1||(P.xp||0)>0||(P.maxFloor||1)>1||(typeof NET!=='undefined'&&NET.on)){P.prolog10=1;return;}if(PRO10.intro||document.getElementById('w4intro')||(typeof DLG!=='undefined'&&DLG.on))return;/* açılış konuşması bitmeden başlama */
  if(Z===TOWN&&!PRO10.wait){PRO10.wait=1;setTimeout(()=>{PRO10.wait=0;if(!P.prolog10&&Z===TOWN&&MODE==='play')proStart10();},600);}return;}
 if(Z!==PRO10.z){if(Z===TOWN&&!P.prolog10){P.prolog10=1;PRO10.on=false;if(PRO10.btn)PRO10.btn.style.display='none';}return;}
 PRO10.t+=dt;const s=PRO10.st;
 if(s===0&&PRO10.t>4){PRO10.st=1;PRO10.e=proSpawn10('zombie',7);proHint10('Bir Çürümüş yaklaşıyor. Temel saldırınla vur.');}
 else if(s===1&&PRO10.e&&PRO10.e.dead){PRO10.st=2;PRO10.t=0;say('Anlatıcı',['Bu yalnızca başlangıçtı. Daha ağır adımlar duyuluyor…'],'#e8c890');}
 else if(s===2&&PRO10.t>2.5){PRO10.st=3;PRO10.e=proSpawn10('brute',8);proHint10('Mezar Devi yere vurmadan önce kızıl halka belirir: takla at ve kaç. Canın azalırsa iksir iç.');}
 else if(s===3&&PRO10.e&&(PRO10.e.dead||PRO10.t>75)){PRO10.st=4;proGate10();}
 if(P.dead&&s<4){P.dead=false;P.hp=ST.maxHp;}});
/* sıra: sinematik açılış (w4Intro) → prolog → kale; Demirci Aldrek'ın kale konuşması prolog bitince */
if(typeof w4Intro==='function'){const _wi=w4Intro;w4Intro=function(done){if(P&&!P.prolog10&&P.lvl<=1&&!(P.xp>0)&&!(typeof NET!=='undefined'&&NET.on)){PRO10.intro=1;return _wi.call(this,()=>{PRO10.intro=0;PRO10.after=done;setTimeout(()=>{if(!P.prolog10&&MODE==='play')proStart10();else if(done)done();},400);});}return _wi.apply(this,arguments);};}
