/* ================= Ustalık hareketleri — level-gated "cool moves" that make 1→30 feel escalating ================= */
const MASTERY=[
 {lv:3,k:'finisher',n:'Bitirici Darbe',d:'Temel saldırı kombonun son vuruşu yeri yarar ve etrafa şok dalgası yollar.'},
 {lv:5,k:'ghost',n:'Gölge Takla',d:'Takla atarken ardında hayalet izler bırakırsın; takla %15 daha uzağa gider.'},
 {lv:7,k:'execute',n:'İnfaz',d:'Canı %12\'nin altına düşen sıradan ve büyülü düşmanları tek vuruşta parçalarsın.'},
 {lv:9,k:'rush',n:'Kan Hücumu',d:'Her öldürme 1,5 sn %25 hareket hızı ve kor izi verir.'},
 {lv:12,k:'combo4',n:'Dört Vuruşluk Kombo',d:'Temel kombona sıçrayıp dönerek yere çakılan 4. vuruş eklenir.'},
 {lv:15,k:'rollstrike',n:'Takla Darbesi',d:'Takladan hemen sonra yaptığın temel saldırı ileri atılarak iki kat hasar verir.'},
 {lv:18,k:'overkill',n:'Aşırı Öldürme',d:'Fazlasıyla öldürdüğün düşmanlar patlar ve yakındakilere hasar verir.'},
 {lv:21,k:'critwave',n:'Kritik Dalga',d:'Kritik vuruşlar küçük bir şok halkası yayar ve düşmanları geri savurur.'},
 {lv:25,k:'frenzy',n:'Katliam Hırsı',d:'20+ katliam serisinde %25 daha hızlı saldırırsın, kızıl aura kaplar.'},
 {lv:30,k:'avatar',n:'Kül Avatarı',d:'Her 60 öldürmede 6 sn avatara dönüşürsün: büyür, alev saçar, %40 daha fazla hasar verirsin.'}
];
const hasM=k=>{const m=MASTERY.find(x=>x.k===k);return m&&P.lvl>=m.lv;};
function feel(){return .75+Math.min(1,P.lvl/30)*.65+(P.buff.avatar?.3:0);}
function masteryLevelUp(){if(autoLoad())refreshSkillBtns();const m=MASTERY.find(x=>x.lv===P.lvl);if(m){after(1.6,()=>{banner('Yeni Ustalık: '+m.n,m.d);sfx('vo_lvl');ringFx(P.x,P.z,0xffd070,.4,5,.9);shake(.3);});}
 if(P.lvl===10||P.lvl===20||P.lvl===30)ascendFx(P.lvl);}
/* Seviye sütunlarının geometrisi paylaşılır: updateFx yalnız malzemeyi atar, her seviyede yeni geometri GPU'da kalıyordu. */
const LVLGEO07c={};
function ascendFx(l){const c=l>=30?0xff7a20:l>=20?0xffc050:0xffe8a0;cine(1.4);for(let i=0;i<5;i++)after(i*.12,()=>{ringFx(P.x,P.z,c,.3,2+i*1.2,.7);sparks(P.x,.4+i*.4,P.z,[[1,.85,.45]],24,4,1,.12,-1);});
 const col=new THREE.Mesh(LVLGEO07c.asc||(LVLGEO07c.asc=new THREE.CylinderGeometry(.6,.9,14,16,1,true)),fadeMat(c,.55));col.position.set(P.x,7,P.z);scene.add(col);addFx(col,1.6,(o,k)=>{o.material.opacity=.55*(1-k);o.scale.set(1+k*1.5,1,1+k*1.5);if(k>=1)scene.remove(o);});
 P.rig&&addFx(new THREE.Object3D(),1.2,(o,k)=>{if(P.rig)P.rig.root.position.y=Math.sin(k*Math.PI)*1.1;});shake(.7);rumble(1,1,500);sfx('boss');after(.4,()=>sfx('vo_lvl'));
 banner(l===30?'Kül Efendisi':l===20?'Uyanmış Savaşçı':'Kanla Sınanmış','Seviye '+l+' · hareketlerin artık daha ölümcül');}
/* hooks */
function mOnCombo(s,combo){if(!hasM('finisher'))return;const last=hasM('combo4')?3:2;if(combo!==last)return;
 after(.16,()=>{const[fx,fz]=fwd();const x=P.x+fx*1.5,z=P.z+fz*1.5;const hits=hitArea(x,z,2.4+(combo===3?.8:0),s,.6,{kb:5,local272:true});impactDecal(TEX.crack,x,z,3.2,0xffffff,.85,10);ringFx(x,z,0xffb060,.3,3.2,.4);smoke(x,.1,z,8,null,1,1.2);if(hits){rumble(.9,.6,160);sfx('slam');}});}
function mOnRoll(){if(hasM('rollstrike'))P.rollAtkT=.7;if(!hasM('ghost'))return;for(let i=0;i<4;i++)after(i*.06,()=>{if(!P.rig)return;const g=ghostOf(P.rig);if(g){scene.add(g);addFx(g,.35,(o,k)=>{o.traverse(m=>{if(m.material)m.material.opacity=.35*(1-k);});if(k>=1)scene.remove(o);});}});}
function ghostOf(rig){const g=new THREE.Group();const mat=new THREE.MeshBasicMaterial({color:CLASSES[P.cls]?new THREE.Color(CLASSES[P.cls].rc):0xffffff,transparent:true,opacity:.35,depthWrite:false,blending:THREE.AdditiveBlending});
 rig.root.updateMatrixWorld(true);rig.root.traverse(o=>{if(o.isMesh&&o.geometry&&o.visible&&o.geometry.type!=='PlaneGeometry'&&o!==rig.root){const m=new THREE.Mesh(o.geometry,mat);o.matrixWorld.decompose(m.position,m.quaternion,m.scale);g.add(m);}});return g.children.length?g:null;}
function mOnHit(e,s,tot,crit,melee){if(e.dead||e.hp<=0)return;
 if(hasM('execute')&&!e.boss&&e.rar<2&&e.hp<e.max*.12&&e.hp>0){e.hp=0;flashFx(e.x,1,e.z,0xffffff,1.6,.15);dmgNum(e.x,e.z,'İNFAZ','stun',true,2);sfx('crit');hitstop(.05);killEnemy(e,s,{dx:e.x-P.x,dz:e.z-P.z,crit:true,over:.8,el:'phys',force:2,big:true});return;}
 if(crit&&hasM('critwave')&&!P.cwT){P.cwT=.35;ringFx(e.x,e.z,0xfff0b0,.2,2.2,.3);for(const o of Z.enemies)if(!o.dead&&!o.boss&&o!==e&&dist(o.x,o.z,e.x,e.z)<2.2){const l=dist(o.x,o.z,e.x,e.z)||1;o.kb[0]+=(o.x-e.x)/l*4;o.kb[1]+=(o.z-e.z)/l*4;o.ail.stunB+=.25;}}}
function mOnKill(e,info){if(hasM('rush')){P.rushT=1.5;}
 if(hasM('overkill')&&info&&info.over>.5&&!e.boss){const dmg=e.max*.25;flashFx(e.x,.8,e.z,0xff4020,2,.2);for(let i=0;i<4;i++)spawnDebris(e.x,1,e.z,R(-3,3),R(3,6),R(-3,3),'gore',0x7a0a0a);for(const o of Z.enemies)if(!o.dead&&o!==e&&dist(o.x,o.z,e.x,e.z)<2.4){o.hp-=dmg;dmgNum(o.x,o.z,Math.round(dmg),'fire');if(o.hp<=0)killEnemy(o);}}
 if(hasM('avatar')&&!P.buff.avatar){P.avK=(P.avK||0)+1;if(P.avK>=60){P.avK=0;buff('avatar',6,'Kül Avatarı','#ff7a20');calcStats();banner('KÜL AVATARI','6 saniye boyunca durdurulamazsın');shake(.8);cine(.8);sfx('roar');flashFx(P.x,1,P.z,0xff7a20,4,.4);}}}
function mUpdate(dt){uTick(dt);ilahTick(dt);if(P.rollAtkT>0)P.rollAtkT-=dt;if(P.cwT>0)P.cwT=Math.max(0,P.cwT-dt);
 if(P.rushT>0){P.rushT-=dt;if(chance(.5))PA.emit(P.x+R(-.2,.2),.3,P.z+R(-.2,.2),0,.4,0,.3,.22,pick(C_FIRE),0,0,0);}
 const fr=hasM('frenzy')&&P.streak>=20;if(fr!==!!P.frenzy){P.frenzy=fr;if(fr){msg('<b style="color:#ff5a3a">KATLİAM HIRSI</b>');sfx('roar');}}
 if(P.frenzy&&chance(.3))PA.emit(P.x+R(-.4,.4),R(.2,1.6),P.z+R(-.4,.4),0,.6,0,.4,.2,[[1,.15,.1]],-.2,1,-.4);
 const av=!!P.buff.avatar;if(P.rig&&P.rig.av!==av){P.rig.av=av;P.rig.body.scale.setScalar((P.rig.sc||1)*(av?1.25:1));}
 if(av&&chance(.6))PA.emit(P.x+R(-.4,.4),R(.2,1.8),P.z+R(-.4,.4),0,1.2,0,.5,.3,pick(C_FIRE),-.3,1,-.5);}
function mSpeed(){return (P.rushT>0?1.25:1)*(P.buff.avatar?1.15:1);}
function mBusy(){return (P.frenzy?.8:1)*(P.buff.avatar?.85:1);}
let CFT=0;function critFlash(){const n=performance.now();if(n-CFT<140)return;CFT=n;const el=$('#critfx');if(!el)return;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}

let levelTimer229=0;
function levelNotice229(){
 let el=document.getElementById('levelToast229');
 if(!el){
  el=document.createElement('div');el.id='levelToast229';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el);
 }
 el.textContent=T16('Seviye ','Level ')+P.lvl+T16(' · +1 pasif puanı',' · +1 passive point');
 el.classList.add('on');clearTimeout(levelTimer229);
 levelTimer229=setTimeout(()=>el.classList.remove('on'),2250);
}
function levelUpFx(quiet=false){if(quiet)levelNotice229();else{const c=0xffc860;vRune(P.x,P.z,'magic_05',0xffd070,8,1.6,2.5);vSprite(P.x,2.5,P.z,'light_03',0x7a5a28,6,.9);slowmo(.6);hitstop(.08);shake(.55);rumble(1,.8,450);critFlash();
 const el=$('#lvlfx');if(el){el.innerHTML=`<b>SEVİYE ${P.lvl}</b><span>güç akıyor</span>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}
 const col=new THREE.Mesh(LVLGEO07c.lvl||(LVLGEO07c.lvl=new THREE.CylinderGeometry(.5,1.1,16,18,1,true)),fadeMat(c,.7));col.position.set(P.x,8,P.z);scene.add(col);addFx(col,1.3,(o,k)=>{o.material.opacity=.7*(1-k);o.scale.set(1+k*2,1,1+k*2);if(k>=1)scene.remove(o);});
 flashFx(P.x,1,P.z,0xfff0c0,4.5,.35);for(let i=0;i<3;i++)after(i*.1,()=>ringFx(P.x,P.z,i?0xffa040:0xfff0c0,.3,3+i*2.2,.55));
 sparks(P.x,.6,P.z,[[1,.9,.5],[1,.7,.3]],60,7,1.1,.14,-1);impactDecal(TEX.crack,P.x,P.z,4,0xffe0a0,.7,8);}
 for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<6.5){const l=dist(e.x,e.z,P.x,P.z)||1;if(!e.boss){e.kb[0]+=(e.x-P.x)/l*9;e.kb[1]+=(e.z-P.z)/l*9;}e.ail.stunB+=.6;const d=Math.round(10+P.lvl*9);e.hp-=d;dmgNum(e.x,e.z,d,'gold',true);if(e.hp<=0)killEnemy(e);}
 P.hp=ST.maxHp;P.mp=ST.rage?P.mp:ST.maxMp;}
