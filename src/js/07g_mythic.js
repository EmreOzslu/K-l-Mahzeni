/* ================= MİTİK EŞYALAR (rar 5) ================= */
RARN[5]='Mitik';
const MYCOL=0x2ee8bc,C_MY=[[.12,.8,.62],[.05,.7,.5],[.35,.9,.72],[.6,.95,.35]];
const MY_ODDS=1/20000;
const MYGEN={sovalye:"Kül Kralı'nın",cadi:"Fırtına Tanrıçası'nın",avci:"Gölgelerin Efendisi'nin",rahip:"Kan Peygamberi'nin",arbalet:"Demir Kıyamet'in"};
const MYWPN={sovalye:'Dünyayı Yaran',cadi:'Göğü Delen',avci:'Sessiz Son',rahip:'Kanlı Ayin',arbalet:'Son Mermi'};
const MYWN={sword:'Kılıcı',great:'Kılıcı',axe:'Baltası',mace:'Gürzü',dagger:'Hançeri',staff:'Asası',wand:'Değneği',orb:'Küresi',bow:'Yayı',scythe:'Tırpanı',xbow:'Arbaleti'};
const MYSLOT={helm:'Yanan Tacı',armor:'Sönmeyen Zırhı',gloves:'Kor Pençeleri',boots:'Hayalet Adımları',belt:'Zincir Kuşağı',amulet:'Atan Kalbi',ring:'Ebedi Mührü'};
function myNear(r){const L=[];if(!Z)return L;for(const e of Z.enemies)if(!e.dead&&e.hp>0&&!e.summon&&dist(e.x,e.z,P.x,P.z)<r)L.push(e);return L;}
function myBlast(x,z,r,mult){const s=uS();flashFx(x,1,z,0x14a884,r*.6,.25);ringFx(x,z,0x0e7a60,.3,r,.4);for(let i=0;i<qn(18);i++)PA.emit(x+R(-.5,.5),.3,z+R(-.5,.5),R(-3,3),R(3,7),R(-3,3),R(.5,1),R(.1,.22),C_MY,-2,1,0);if(s)hitArea(x,z,r,s,mult,{kb:5});}
const MYFX={
 weapon:{n:'Ruh Yangını',d:'Vuruşların %20 ihtimalle fosforlu bir ruh alevi patlatır (alan, 2.5x hasar). Tüm hasarın %60 daha fazla.',st:{allMore:60,critM:60},
  hit(e,s){if(chance(.2)&&!(P.myC>0)){P.myC=.15;myBlast(e.x,e.z,3.2,2.5);sfx('boom');}}},
 helm:{n:'Kıyamet Gözü',d:'Her 4 sn yakındaki bir düşmana gökten fosforlu bir meteor indirir (4x hasar).',st:{allMore:25,cdr:20,lifeP:20},
  tick(dt){P.myM=(P.myM||4)-dt;if(P.myM<=0){P.myM=4;const L=myNear(13);if(L.length){const e=pick(L);flashFx(e.x,8,e.z,MYCOL,2,.3);after(.35,()=>{myBlast(e.x,e.z,3.6,4);fireBurst(e.x,.5,e.z,1.6);shake(.3);sfx('slam');});}}}},
 armor:{n:'Ölümsüzlük Yemini',d:'Ölümcül darbeden 45 sn\'de bir kurtulursun: canın tamamen dolar, etrafa dev bir nova saçarsın.',st:{lifeP:60,armP:100,allRes:25},
  lethal(){if(P.myL>0)return false;P.myL=45;P.hp=ST.maxHp;myBlast(P.x,P.z,6,5);shake(.8);sfx('myth');return true;},tick(dt){if(P.myL>0)P.myL-=dt;}},
 gloves:{n:'Zaman Büken Eller',d:'Saldırı ve büyü hızı %40 artar. Öldürmelerin %12 ihtimalle çevreyi 2 sn dondurur.',st:{aspd:40,cspd:40,crit:5},
  kill(e){if(chance(.12)){for(const o of myNear(9)){o.ail.frozen=Math.max(o.ail.frozen||0,2);}ringFx(P.x,P.z,0x0e7a60,.5,7,.5);sfx('ice');}}},
 boots:{n:'Hayalet Yürüyüşü',d:'%30 daha hızlı hareket. Takla attığında arkanda 4 sn yanan fosforlu alev izi kalır.',st:{move:30,eva:400,evaP:60},
  roll(){const s=uS();if(!s)return;for(let i=0;i<6;i++)after(i*.06,()=>{hazard({x:P.x,z:P.z,r:1,t:4,s,mult:.6,own:'p',kind:'fire'});for(let j=0;j<4;j++)PA.emit(P.x+R(-.4,.4),.2,P.z+R(-.4,.4),0,R(1,2.5),0,.8,.2,C_MY,0,1,0);});}},
 belt:{n:'Zincirli Şimşek',d:'Öldürdüğün her düşman 4 yakın düşmana sıçrayan fosforlu şimşek salar (1.5x).',st:{lifeP:25,flaskP:60,leech:2},
  kill(e){const s=uS();if(!s)return;const L=Z.enemies.filter(o=>!o.dead&&o.hp>0&&o!==e&&dist(o.x,o.z,e.x,e.z)<8).slice(0,4);let a=[e.x,1,e.z];for(const o of L){boltFx([a,[o.x,1,o.z]],MYCOL,2);a=[o.x,1,o.z];hitArea(o.x,o.z,1,s,1.5,{});}if(L.length)sfx('zap');}},
 amulet:{n:'Atan Kalp',d:'Her 6 sn bir kalp atışı: canının %8\'ini yeniler, etrafa 3x hasarlı dalga yollar.',st:{allMore:30,lifeP:30,regen:40},
  tick(dt){P.myH=(P.myH||6)-dt;if(P.myH<=0){P.myH=6;P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.08);if(myNear(6).length)myBlast(P.x,P.z,5,3);else ringFx(P.x,P.z,0x0e7a60,.3,3,.4);sfx('beat');}}},
 ring:{n:'Ebedi Mühür',d:'Kritik vuruşlar %35 ihtimalle düşmana ikinci bir hayalet vuruş indirir. Eşya bulma şansı +%80.',st:{crit:8,critM:80,rares:80},
  hit(e,s,t,cr){if(cr&&chance(.35)&&!(P.myR>0)){P.myR=.12;after(.12,()=>{if(!e.dead){vSprite(e.x,1.2,e.z,'star_06',MYCOL,2.4,.3);hitArea(e.x,e.z,.9,s,1.2,{});}});}}},
};
const MYAURA={tick(dt){if(P.myC>0)P.myC-=dt;if(P.myR>0)P.myR-=dt;const n=P.myN||0;if(!n||P.dead||!P.rig)return;P.myE=(P.myE||0)+dt*(5+Math.min(n,8)*2.5);while(P.myE>1){P.myE--;const a=R(0,6.283),r=R(.25,.55);PA.emit(P.x+Math.cos(a)*r,R(.1,1.6),P.z+Math.sin(a)*r,0,R(.8,1.8),0,R(.35,.7),R(.08,.17),C_MY,-.3,1,0);}
 if(chance(dt*.25*Math.min(n,4)))vSprite(P.x,1,P.z,'flare_01',0x0f8a6c,1.2+Math.min(n,4)*.15,.3);}};
function myCount(){let n=0;for(const s in P.eq)if(P.eq[s]&&P.eq[s].rar===5)n++;return n;}
function makeMythic(il,slot,cls){cls=cls||(P&&P.cls)||'sovalye';slot=slot||pick(GSLOTS);
 let it;for(let t=0;t<12;t++){it=makeGear(Math.max(il,40),2,slot);if(slot!=='weapon'||it.cls===cls)break;}
 const wb=slot==='weapon'?(BASES.weapon.filter(b=>b.cls===cls).sort((a,b)=>(b.t||0)-(a.t||0))[0]):null;if(wb&&it.cls!==cls){it.base=wb.n;it.m=wb.m;it.cls=cls;}
 for(const k in it.imp)if(k!=='charm')it.imp[k]=k==='crit'?Math.round(it.imp[k]*1.6*10)/10:Math.round(it.imp[k]*1.6);
 it.mods=[];for(let i=0;i<6;i++)addRandMod(it);it.mods.forEach(m=>{if(typeof m.v==='number')m.v=Math.round(m.v*2.5*10)/10;});
 it.rar=5;it.unid=false;it.cor=false;it.mx=slot;it.mcls=cls;it.name=MYGEN[cls]+' '+(slot==='weapon'?MYWPN[cls]+' '+(MYWN[it.m]||'Silahı'):MYSLOT[slot]);setDefs(it);return it;}
function myFxOf(it){return it&&it.rar===5&&MYFX[it.mx]?MYFX[it.mx]:null;}
function myDropFx(x,z){msg('<span class="r5">✦ MİTİK EŞYA DÜŞTÜ ✦</span>');sfx('mythdrop');shake(.9);rumble(1,1,700);
 flashFx(x,2,z,0x14a884,4.5,.7);for(let i=0;i<5;i++)after(i*.12,()=>{ringFx(x,z,0x0e7a60,.4,2+i*1.3,.6);vSprite(x,1.5+i,z,'flare_01',0x14a884,2.6-i*.3,.5);});
 vSprite(x,3,z,'light_03',0x0f8a6c,5,1.3);vRune(x,z,'magic_02',0x1fbf9a,4.5,2.5,1);
 for(let i=0;i<qn(90);i++)PA.emit(x+R(-.6,.6),.3,z+R(-.6,.6),R(-4,4),R(5,13),R(-4,4),R(1,2),R(.1,.26),C_MY,-3,1,0);
 const el=$('#mythfx');if(el){el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}
 if(typeof hitstop==='function')hitstop(.12);}
