/* ================= combos · unique green effects · chapter boon cards · enemy variants · item variety ================= */
/* ---------- enemy variants (doubles enemy variety) ---------- */
const VSTY=[
 {k:'zir',pre:'Zırhlı',f:(d)=>({col:mixC(d.col,0x8a8a92,.45),hp:d.hp*1.45,spd:d.spd*.86,res:Object.assign({},d.res,{phys:(d.res.phys||0)+30})})},
 {k:'kan',pre:'Kanlı',f:(d)=>({col:mixC(d.col,0x8a1010,.5),eye:0xff2020,dmg:d.dmg*1.3,spd:d.spd*1.08})},
 {k:'dev',pre:'Dev',f:(d)=>({sc:(d.sc||1)*1.35,hp:d.hp*1.9,dmg:d.dmg*1.35,xp:d.xp*1.9,spd:d.spd*.82})},
 {k:'cil',pre:'Çılgın',f:(d)=>({col:mixC(d.col,0xb06010,.35),spd:d.spd*1.38,dmg:d.dmg*1.08,hp:d.hp*.82,eye:0xffe040})},
 {k:'zeh',pre:'Zehirli',f:(d)=>({col:mixC(d.col,0x3a7a20,.5),eye:0xa0ff40,el:'cold',res:Object.assign({},d.res,{cold:(d.res.cold||0)+30})})},
 {k:'kul',pre:'Küllü',f:(d)=>({col:mixC(d.col,0x2a2420,.55),eye:0xff8a20,el:'fire',res:Object.assign({},d.res,{fire:(d.res.fire||0)+40})})}];
function mixC(a,b,t){const A=new THREE.Color(a),B=new THREE.Color(b);return A.lerp(B,t).getHex();}
{const base=Object.keys(ENEMY);base.forEach((k,i)=>{const d=ENEMY[k],v=VSTY[i%VSTY.length];const nd=Object.assign({},d,v.f(d));nd.n=v.pre+' '+d.n;nd.res=nd.res||{};ENEMY['v_'+k]=nd;});
 ACTS.forEach(A=>{A.mobs=A.mobs.concat(A.mobs.filter(m=>ENEMY['v_'+m]).map(m=>'v_'+m));});}

/* ---------- item variety: regional base variants (×3 bases) ---------- */
{const REG=[['Mahzen',{life:[6,12]}],['Katakomb',{coldRes:[6,10]}],['Orman',{eva:[10,20]}],['Dökümhane',{fireRes:[6,10]}],['Katedral',{es:[8,14]}],['Kral',{allRes:[3,6]}]];
 for(const sl of ['helm','armor','gloves','boots','belt','amulet','ring']){const orig=BASES[sl].slice();orig.forEach((b,i)=>{for(let j=0;j<2;j++){const[rn,imp]=REG[(i*2+j)%REG.length];const nb=Object.assign({},b,{n:rn+' '+b.n,imp:Object.assign({},b.imp||{},imp)});BASES[sl].push(nb);}});}
 const ow=BASES.weapon.slice();ow.forEach((b,i)=>{const[rn,imp]=REG[i%REG.length];BASES.weapon.push(Object.assign({},b,{n:rn+' '+b.n,imp:Object.assign({},b.imp||{},imp)}));});}

/* ---------- unique green effects ---------- */
const UEFF={
 korfirt:{d:'Her 7. vuruşun etrafa bir kor fırtınası çağırır.',hit(e,s){P.uc7=(P.uc7||0)+1;if(P.uc7>=7){P.uc7=0;fireBurst(e.x,.8,e.z,1.3);sfx('boom');hitArea(e.x,e.z,2.6,s,1.4,{kb:4});shake(.2);}}},
 kafabomba:{d:'Öldürdüğün düşmanların %25\'inin kafası bomba gibi patlar.',kill(e){if(chance(.25)){flashFx(e.x,1.2,e.z,0xff6020,2,.2);sfx('boom');const s=uS();if(s)hitArea(e.x,e.z,2.2,s,.9,{kb:5});for(let i=0;i<3;i++)spawnDebris(e.x,1.4,e.z,R(-3,3),R(4,7),R(-3,3),'gore',0x7a0a0a);}}},
 alevizi:{d:'Takla attığında arkanda 3 sn yanan bir iz bırakırsın.',roll(){const s=uS();if(!s)return;for(let i=0;i<4;i++)after(i*.07,()=>hazard({x:P.x,z:P.z,r:.8,t:3,s,mult:.25,own:'p',kind:'fire'}));}},
 altin:{d:'Kritik vuruşlar %15 ihtimalle düşmanı altın heykele çevirir; heykel ölünce 3 kat altın düşer.',hit(e,s,t,cr){if(cr&&!e.boss&&chance(.15)){e.ail.frozen=2;e.gold=1;flashFx(e.x,1,e.z,0xffd040,1.4,.2);sfx('coins');}},kill(e){if(e.gold)for(let i=0;i<3;i++)dropGold(RI(6,14)*(1+Z.alvl*.4),e.x+R(-.6,.6),e.z+R(-.6,.6));}},
 umutsuz:{d:'Canın %35\'in altındayken %40 daha hızlı saldırırsın.',busy(){return P.hp<ST.maxHp*.35?.72:1;}},
 bedava:{d:'Her 10 saniyede sonraki becerin bedelsiz ve iki kat hasarlı olur; hazır olunca parlarsın.',tick(dt){P.ubd=(P.ubd||0)+dt;if(P.ubd>=10&&!P.ubdR){P.ubdR=1;ringFx(P.x,P.z,0x7fe0ff,.3,1.4,.4);}},cast(s){if(P.ubdR){P.ubdR=0;P.ubd=0;for(const el of ELS)s.pk[el]*=2;P.mp=Math.min(ST.maxMp,P.mp+s.cost);flashFx(P.x,1,P.z,0x7fe0ff,1.5,.2);}}},
 simsekgeri:{d:'Sana vuran düşmana %20 ihtimalle şimşek geri döner.',hurt(src){if(src&&src.x!=null&&!src.net&&chance(.2)){const s=uS();if(s){const cs=Object.assign({},s,{pk:{phys:0,fire:0,cold:0,light:ST.maxHp*.15+P.lvl*3}});chainFrom(P.x,P.z,1.2,cs,new Set(),true);sfx('zap');}}}},
 donenkilic:{d:'Her öldürme 3 sn boyunca etrafında dönen hayalet kılıçlar yaratır.',kill(){P.udk=3;},tick(dt){if(P.udk>0){P.udk-=dt;P.udkT=(P.udkT||0)-dt;if(P.udkT<=0){P.udkT=.35;const s=uS();if(s){hitArea(P.x,P.z,2.4,s,.3,{kb:2,noLuck:1});ringFx(P.x,P.z,0xd0e0ff,1.8,2.4,.25);}}}}},
 yigin:{d:'Her öldürme 4 sn %3 hasar yığını verir (en fazla 20 yığın).',kill(){P.uyg=Math.min(20,(P.uyg||0)+1);P.uygT=4;},tick(dt){if(P.uygT>0){P.uygT-=dt;if(P.uygT<=0)P.uyg=0;}},hit(e,s,t){if(P.uyg){const x=t*P.uyg*.03;e.hp-=x;}}},
 yaryik:{d:'Sersemlemiş düşmanlara vurduğunda yer yarılır ve etraftakiler de sersemler.',hit(e,s){if(e.ail.stunned>0&&!P.uyy){P.uyy=.5;impactDecal(TEX.crack,e.x,e.z,2.6,0xffffff,.8,8);for(const o of Z.enemies)if(!o.dead&&dist(o.x,o.z,e.x,e.z)<2.6)o.ail.stunB+=.4;shake(.15);sfx('slam');}},tick(dt){if(P.uyy>0)P.uyy-=dt;}},
 kure3:{d:'Her 3. öldürme bir can küresi düşürür.',kill(e){P.uk3=(P.uk3||0)+1;if(P.uk3>=3){P.uk3=0;dropOrb(e.x,e.z,'life');}}},
 buzdiken:{d:'Donmuş düşmanlar parçalanınca etrafa buz dikenleri saçar.',kill(e){if(e.ail.frozen>0){frostBurst(e.x,1,e.z,1.2);sfx('shatter');const s=uS();if(s)for(let i=0;i<6;i++){const a=i/6*6.28;spawnProj({kind:'ice',x:e.x,z:e.z,y:1,ang:a,spd:12,life:.5,own:'p',s,r:.25,pierce:1,bounce:0,mult:.4});}}}},
 koryagmur:{d:'Tutuşan düşmanlar ölünce etrafına kor yağdırır.',kill(e){if(e.ail.ign>0){const s=uS();if(s)for(let i=0;i<3;i++){const x=e.x+R(-2,2),z=e.z+R(-2,2);after(.2+i*.12,()=>{fireBurst(x,.3,z,.8);hitArea(x,z,1.4,s,.6,{kb:2});});}}}},
 sarj:{d:'Hareket ettikçe şarj olursun; durduğunda ilk vuruşun üç kat hasar verir.',tick(dt){if(P.moving)P.uch=Math.min(1,(P.uch||0)+dt*.5);},hit(e,s,t){if(P.uch>=1){P.uch=0;e.hp-=t*2;dmgNum(e.x,e.z,'ŞARJ!','stun',true,2);flashFx(e.x,1,e.z,0xffe080,1.8,.2);sfx('crit');}}},
 seri50:{d:'Katliam serin 50\'yi geçince her vuruşun hedefe şimşek indirir.',hit(e,s){if(P.streak>=50&&chance(.5)){flashFx(e.x,2,e.z,0xb0d0ff,1,.12);e.hp-=s.pk.phys*.3+P.lvl*2;sfx('zap');}}},
 olumsuz:{d:'Ölümcül darbe aldığında 60 sn\'de bir ölmezsin, patlayıp %40 can kazanırsın.',lethal(){if(P.uol>0)return false;P.uol=60;P.hp=ST.maxHp*.4;flashFx(P.x,1,P.z,0xffffff,5,.4);shake(.7);sfx('boss');const s=uS();if(s)hitArea(P.x,P.z,4,s,2,{kb:8});banner('Ölümü reddettin','');return true;},tick(dt){if(P.uol>0)P.uol-=dt;}},
 sifirla:{d:'Becerilerin %12 ihtimalle bekleme süresini sıfırlar.',cast(s){if(s.sk&&s.sk.cd&&chance(.12)){after(.05,()=>{P.cds[s.key]=0;});ringFx(P.x,P.z,0x7fffd0,.3,1.2,.3);}}},
 elitkal:{d:'Elit öldürdüğünde 5 sn boyunca canının %40\'ı kadar kalkan kazanırsın.',kill(e){if(e.rar>=2){P.shield=ST.maxHp*.4;P.shieldT=5;P.shieldC=0xffd060;sfx('shield');}}},
 cekim:{d:'Vuruşların düşmanları sana doğru çeker.',hit(e){if(!e.boss){const l=dist(e.x,e.z,P.x,P.z)||1;if(l>1.4){e.kb[0]-=(e.x-P.x)/l*3;e.kb[1]-=(e.z-P.z)/l*3;}}}},
 sonsuztakla:{d:'Taklanın bekleme süresi yoktur ama her takla canının %3\'ünü yakar.',roll(){after(.01,()=>{P.rollCd=0;});P.hp=Math.max(1,P.hp-ST.maxHp*.03);}},
 goktasi:{d:'Her 15 saniyede gökten en güçlü düşmanın üstüne bir göktaşı düşer.',tick(dt){P.ugk=(P.ugk||0)+dt;if(P.ugk>=15){let b=null;for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,P.x,P.z,12)&&(!b||e.max>b.max))b=e;if(b){P.ugk=0;const s=uS();if(s)tele({shape:'circle',x:b.x,z:b.z,r:2.6,delay:.7,dmg:0,own:'p',s,mult:3,col:0xff8030,onRes:()=>{fireBurst(b.x,.5,b.z,2);shake(.4);sfx('boom');hitArea(b.x,b.z,2.6,s,3,{kb:6});}});}}}},
 altin3:{d:'Düşmanlar her zaman fazladan altın düşürür.',kill(e){if(chance(.6))dropGold(RI(3,9)*(1+Z.alvl*.3),e.x,e.z);}},
 manadolu:{d:'Manan dolu olduğunda %35 daha fazla hasar verirsin.',hit(e,s,t){if(P.mp>=ST.maxMp*.98)e.hp-=t*.35;}},
 lanetli:{d:'Lanetli: %50 daha fazla hasar, ama maksimum canın %20 azalır.',st:{physMore:50,fireMore:50,coldMore:50,lightMore:50,lifeP:-20}},
 morparla:{d:'Vurduğun düşmanlar 2 sn yavaşlar ve mor parlar.',hit(e){e.ail.cslow=2;}},
 ruhorb:{d:'Öldürülen düşmanların %12\'si seni iyileştiren bir ruh bırakır.',kill(e){if(chance(.12))dropOrb(e.x,e.z,'life');}},
 iksirpat:{d:'İksir içtiğinde etrafında bir şifa patlaması olur ve düşmanlar savrulur.',flask(i){const s=uS();ringFx(P.x,P.z,i?0x4a8aff:0xff4030,.3,4,.4);if(s)hitArea(P.x,P.z,3.5,s,.8,{kb:7});sfx('boom');}},
 yansima:{d:'Kalkanın varken aldığın hasarın yarısı saldırgana geri döner.',hurt(src,a){if(P.shield>0&&src&&src.hp!=null&&!src.dead&&!src.net){src.hp-=a*.5;if(src.hp<=0)killEnemy(src);}}},
 hayalet:{d:'Takla attığında 1,5 sn görünmez olursun; görünmezken vuruşların kritik olur.',roll(){P.uinv=1.5;},tick(dt){if(P.uinv>0){P.uinv-=dt;if(P.rig)P.rig.root.traverse(o=>{if(o.material&&o.material.opacity!==undefined){o.material.transparent=true;o.material.opacity=P.uinv>0?.35:1;}});}},hit(e,s,t,cr){if(P.uinv>0&&!cr){e.hp-=t*(ST.critM-1);}}}
};
const UKEYS=Object.keys(UEFF);
function uEffOf(it){if(!it||it.rar!==4||!it.uid)return null;const all=UNI.concat(BUNI);const i=all.findIndex(u=>u.id===it.uid);if(i<0)return null;const u=all[i];return u.fx||UKEYS[i%UKEYS.length];}
function uActive(){const out=[];for(const sl in P.eq){const k=uEffOf(P.eq[sl]);if(k&&UEFF[k])out.push(UEFF[k]);}for(const b of activeBoons())if(b.fx&&UEFF[b.fx])out.push(UEFF[b.fx]);let mn=0;for(const sl in P.eq){const f=myFxOf(P.eq[sl]);if(f){out.push(f);mn++;}}P.myN=mn;if(mn)out.push(MYAURA);return out;}
let UCACHE={sig:'',list:[]};function uList(){const sig=Object.values(P.eq).map(i=>i&&i.id).join(',')+'|'+(P.boons||[]).join(',');if(UCACHE.sig!==sig){UCACHE={sig,list:uActive()};}return UCACHE.list;}
function uS(){const k=P.load[0];return k?skillInst(k):null;}
function uHit(e,s,t,cr){if(!s||s.cosm)return;for(const u of uList())if(u.hit)try{u.hit(e,s,t,cr);}catch(x){}}
function uKill(e){for(const u of uList())if(u.kill)try{u.kill(e);}catch(x){}}
function uRoll(){for(const u of uList())if(u.roll)try{u.roll();}catch(x){}}
function uCast(s){for(const u of uList())if(u.cast)try{u.cast(s);}catch(x){}}
function uHurt(src,a){for(const u of uList())if(u.hurt)try{u.hurt(src,a);}catch(x){}}
function uFlask(i){for(const u of uList())if(u.flask)try{u.flask(i);}catch(x){}}
function uTick(dt){for(const u of uList())if(u.tick)try{u.tick(dt);}catch(x){}}
function uBusy(){let m=1;for(const u of uList())if(u.busy)m*=u.busy();return m;}
function uLethal(){for(const u of uList())if(u.lethal&&u.lethal())return true;return false;}
function uStats(add){for(const u of uList())if(u.st)for(const k in u.st)add(k,u.st[k]);for(const b of activeBoons())if(b.st)for(const k in b.st)add(k,b.st[k]*b.m);}

/* ---------- 20 new handcrafted uniques with their own green effect ---------- */
UNI.push(
 {id:'n_kor',slot:'weapon',base:'Kül Palası',name:'Yedinci Kor',mods:{physFlat:9,fireP:35,ignite:20},fx:'korfirt',fl:'Yedi kez vur, yedinci kez yak.'},
 {id:'n_kafa',slot:'gloves',base:'Kül Eldiven',name:'Kafa Avcısı',mods:{physP:30,crit:3},fx:'kafabomba',fl:'Koleksiyon büyüyor.'},
 {id:'n_iz',slot:'boots',base:'Kül Çizme',name:'Alev İzi',mods:{move:15,fireRes:25,life:30},fx:'alevizi',fl:'Arkana bakma; zaten yanıyor.'},
 {id:'n_heykel',slot:'ring',base:'Lal Yüzük',name:'Midas\'ın Laneti',mods:{crit:3,critM:30,luck:20},fx:'altin',fl:'Dokunduğun her şey para eder.'},
 {id:'n_umut',slot:'amulet',base:'Kurt Dişi Kolye',name:'Son Nefes',mods:{life:40,leech:1.5},fx:'umutsuz',fl:'En tehlikeli kurt, köşeye sıkışandır.'},
 {id:'n_bedava',slot:'helm',base:'Mühürlü Başlık',name:'Sabırlı Akıl',mods:{spellP:30,mana:40,es:30},fx:'bedava',fl:'On saniye. Sonra fırtına.'},
 {id:'n_geri',slot:'armor',base:'Pul Zırh',name:'Fırtına Postu',mods:{armor:120,lightRes:40,life:50},fx:'simsekgeri',fl:'Bana dokunan çarpılır.'},
 {id:'n_kilic',slot:'amulet',base:'Yıldız Kolye',name:'Hayalet Kılıçlar',mods:{physP:25,aspd:8},fx:'donenkilic',fl:'Onlar senin için döner.'},
 {id:'n_yigin',slot:'gloves',base:'Kuzgun Pençesi',name:'Kan Sayacı',mods:{aspd:10,crit:2},fx:'yigin',fl:'Bir. İki. Yirmi.'},
 {id:'n_yar',slot:'weapon',base:'Cellat Baltası',name:'Yer Kıran',mods:{physFlat:12,stunP:80},fx:'yaryik',fl:'Toprak bile dizlerini kırdı.'},
 {id:'n_buz',slot:'weapon',base:'Buz Değneği',name:'Kırık Ayna',mods:{spellP:45,coldP:40,freezeP:40},fx:'buzdiken',fl:'Her parça bir yara.'},
 {id:'n_sarj',slot:'boots',base:'Rüzgâr Çizmesi',name:'Fırtına Koşucusu',mods:{move:20,eva:80},fx:'sarj',fl:'Koş. Dur. Vur.'},
 {id:'n_olum',slot:'armor',base:'Kül Levha',name:'Ölümü Reddeden',mods:{life:110,armP:50},fx:'olumsuz',fl:'Bugün değil.'},
 {id:'n_cekim',slot:'weapon',base:'Zehir Dişi',name:'Kara Kanca',mods:{physFlat:8,crit:5},fx:'cekim',fl:'Gel buraya.'},
 {id:'n_takla',slot:'boots',base:'Gölge Adımı',name:'Bitmeyen Dans',mods:{move:12,evaP:40},fx:'sonsuztakla',fl:'Durmak yok.'},
 {id:'n_gok',slot:'helm',base:'Yıldız Hâlesi',name:'Gökyüzü Gözü',mods:{spellP:35,fireP:25},fx:'goktasi',fl:'Yukarı bak.'},
 {id:'n_lanet',slot:'ring',base:'Kemik Yüzük',name:'Lanetli Mühür',mods:{critM:40},fx:'lanetli',fl:'Güç bir bedel ister.'},
 {id:'n_iksir',slot:'belt',base:'Avcı Kayışı',name:'Patlayan Şişeler',mods:{flaskP:40,life:40},fx:'iksirpat',fl:'Afiyet olsun.'},
 {id:'n_ayna',slot:'helm',base:'Çelik Tolga',name:'Ayna Miğfer',mods:{armor:90,life:40},fx:'yansima',fl:'Kendi kılıcına bak.'},
 {id:'n_hayalet',slot:'armor',base:'Gölge Derisi',name:'Hiç Kimse',mods:{evaP:60,crit:3,move:8},fx:'hayalet',fl:'Kimse görmedi.'});

/* ---------- skill combos (chain two skills within 1.6 s) ---------- */
const COMBO=[
 {n:'Buhar Patlaması',t:(a,b)=>a.el==='fire'&&b.el==='cold'||a.el==='cold'&&b.el==='fire',c:0xe0f0ff,go(s,x,z){frostBurst(x,1,z,1.2);fireBurst(x,1,z,1.2);hitArea(x,z,3.4,s,1.8,{kb:6});for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,x,z,3.4))e.ail.stunB+=.6;}},
 {n:'Kırılgan Şimşek',t:(a,b)=>a.el==='cold'&&b.el==='light',c:0xb0d0ff,go(s,x,z){for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,x,z,5)&&e.ail.frozen>0){e.hp-=e.max*.18;dmgNum(e.x,e.z,'PARÇALANDI','cold',true,2);if(e.hp<=0)killEnemy(e);}chainFrom(x,z,1.2,s,new Set(),true);}},
 {n:'Hücum Darbesi',t:(a,b)=>['dash','leap'].includes(a.a)&&b.tags.includes('attack'),c:0xffb060,go(s,x,z){hitArea(x,z,2.8,s,1.6,{kb:7});impactDecal(TEX.crack,x,z,3,0xffffff,.8,10);}},
 {n:'Öfke Patlaması',t:(a,b)=>a.a==='buff'&&b.tags.includes('attack'),c:0xff6030,go(s,x,z){fireBurst(x,1,z,1.5);hitArea(x,z,3.2,s,1.4,{kb:5});}},
 {n:'Lanet Yayılımı',t:(a,b)=>a.a==='curse'&&b.tags.includes('area'),c:0xc060ff,go(s,x,z){for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,x,z,6)){e.ail.curse=6;e.ail.vuln=6;}ringFx(x,z,0xc060ff,.4,6,.6);}},
 {n:'Yaylım Ateşi',t:(a,b)=>a.tags.includes('projectile')&&b.tags.includes('projectile')&&a.key!==b.key,c:0xfff0b0,go(s,x,z){const b0=Math.atan2(x-P.x,z-P.z);for(let i=-3;i<=3;i++)spawnProj({kind:'arrowbig',x:P.x,z:P.z,y:1.2,ang:b0+i*.12,spd:26,life:.8,own:'p',s,r:.3,pierce:2,bounce:0,mult:.6});}},
 {n:'Kemik Fırtınası',t:(a,b)=>a.tags.includes('minion')&&(b.a==='corpse'||b.tags.includes('spell')),c:0xe8dcc0,go(s,x,z){for(let i=0;i<10;i++){const an=i/10*6.28;spawnProj({kind:'spear',x:P.x,z:P.z,y:1,ang:an,spd:16,life:.6,own:'p',s,r:.3,pierce:3,bounce:0,mult:.5});}}},
 {n:'Fırtına Çarpması',t:(a,b)=>a.el==='light'&&b.el==='light'&&a.key!==b.key,c:0xd0e0ff,go(s,x,z){for(let i=0;i<5;i++)after(i*.08,()=>{const px=x+R(-2.5,2.5),pz=z+R(-2.5,2.5);flashFx(px,2,pz,0xd0e0ff,1.2,.12);hitArea(px,pz,1.5,s,.8,{kb:2});sfx('zap');});}},
 {n:'Kor Zinciri',t:(a,b)=>a.el==='fire'&&b.el==='fire'&&a.key!==b.key,c:0xff8a30,go(s,x,z){for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,x,z,4.5)){e.ail.ign=Math.max(e.ail.ign,4);e.ail.ignD=Math.max(e.ail.ignD,s.pk.fire*.4+P.lvl);}fireBurst(x,.6,z,1.8);}},
 {n:'Demir Yankısı',t:(a,b)=>a.el==='phys'&&b.el==='phys'&&a.key!==b.key&&a.tags.includes('area')&&b.tags.includes('area'),c:0xd0d0e0,go(s,x,z){after(.35,()=>{ringFx(x,z,0xe0e0f0,.3,3.6,.4);hitArea(x,z,3.6,s,1.1,{kb:5});shake(.3);sfx('slam');});}}
];
let LASTSK=null;
function comboCheck(sk,s,t){const now=performance.now();const prev=LASTSK;LASTSK={sk,t:now};if(!prev||now-prev.t>1600||prev.sk===sk)return;
 const a=Object.assign({key:prev.sk.key},prev.sk),b=Object.assign({key:sk.key},sk);for(const c of COMBO)if(c.t(a,b)){const x=t?t.x:P.x,z=t?t.z:P.z;LASTSK=null;
  after(.18,()=>{try{c.go(s,x,z);}catch(e){}flashFx(x,1,z,c.c,3,.3);ringFx(x,z,c.c,.3,4,.5);shake(.45*feel());hitstop(.08);rumble(1,.8,250);sfx('phase');comboPop(c.n);P.combos=(P.combos||0)+1;});return;}}
function comboPop(n){const el=$('#cmbfx');if(!el)return;el.innerHTML=`<small>KOMBO</small><b>${esc(n)}</b>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}
for(const k in SKILLS)SKILLS[k].key=k;

/* ---------- chapter boon cards (every 5 floors, pick 1 of 3; lasts for this 50-floor chapter) ---------- */
const BFAM={ates:{n:'Kor Ruhu',c:'#ff7a30'},buz:{n:'Kış Ruhu',c:'#7fd8ff'},firt:{n:'Fırtına Ruhu',c:'#e8e070'},kan:{n:'Kan Ruhu',c:'#ff4050'},golge:{n:'Gölge Ruhu',c:'#b08aff'},demir:{n:'Demir Ruhu',c:'#d0d0d8'}};
const BOONS=[
 {k:'b1',f:'ates',n:'Kor Kalp',d:'%{a} artırılmış ateş hasarı',st:{fireP:30}},{k:'b2',f:'ates',n:'Yanan İz',d:'Taklan yanan iz bırakır',fx:'alevizi'},{k:'b3',f:'ates',n:'Kor Yağmuru',d:'Tutuşanlar ölünce kor yağdırır',fx:'koryagmur'},{k:'b4',f:'ates',n:'Gök Ateşi',d:'Her 15 sn bir göktaşı',fx:'goktasi'},
 {k:'b5',f:'buz',n:'Kış Nefesi',d:'%{a} artırılmış soğuk hasar, +%{a} donma',st:{coldP:30,freezeP:30}},{k:'b6',f:'buz',n:'Buz Dikenleri',d:'Donmuşlar parçalanınca diken saçar',fx:'buzdiken'},{k:'b7',f:'buz',n:'Mor Ayaz',d:'Vurduğun düşmanlar yavaşlar',fx:'morparla'},
 {k:'b8',f:'firt',n:'Fırtına Gözü',d:'%{a} artırılmış yıldırım hasarı, +%{s} şok',st:{lightP:30,shock:15}},{k:'b9',f:'firt',n:'Geri Tepen Şimşek',d:'Sana vurana şimşek döner',fx:'simsekgeri'},{k:'b10',f:'firt',n:'Elli Şimşek',d:'50+ seride her vuruş şimşek indirir',fx:'seri50'},{k:'b11',f:'firt',n:'Statik Hız',d:'%{s} saldırı ve büyü hızı',st:{aspd:15,cspd:15}},
 {k:'b12',f:'kan',n:'Kan Emici',d:'%{x} can emme',st:{leech:2}},{k:'b13',f:'kan',n:'Kafa Toplayıcı',d:'Öldürülenlerin kafası patlar',fx:'kafabomba'},{k:'b14',f:'kan',n:'Kızıl Hasat',d:'Her 3. öldürme can küresi',fx:'kure3'},{k:'b15',f:'kan',n:'Son Direniş',d:'Düşük canda %40 hızlı saldırı',fx:'umutsuz'},
 {k:'b16',f:'golge',n:'Gölge Dansı',d:'Takladan sonra görünmez ve kritik',fx:'hayalet'},{k:'b17',f:'golge',n:'Keskin Göz',d:'+%{c} kritik şansı, +%{a} kritik çarpanı',st:{crit:4,critM:30}},{k:'b18',f:'golge',n:'Durmak Yok',d:'Takla bekleme süresi yok',fx:'sonsuztakla'},{k:'b19',f:'golge',n:'Hayalet Kılıçlar',d:'Öldürmeler dönen kılıç yaratır',fx:'donenkilic'},
 {k:'b20',f:'demir',n:'Demir Deri',d:'%{a} artırılmış zırh, %{s} can',st:{armP:30,lifeP:15}},{k:'b21',f:'demir',n:'Yer Yaran',d:'Sersemlere vurmak yer yarar',fx:'yaryik'},{k:'b22',f:'demir',n:'Elit Kalkanı',d:'Elit öldürünce büyük kalkan',fx:'elitkal'},{k:'b23',f:'demir',n:'Kanca',d:'Vuruşlar düşmanı çeker',fx:'cekim'},{k:'b24',f:'demir',n:'Yedinci Darbe',d:'Her 7. vuruş kor fırtınası',fx:'korfirt'}
];
const BRAR=[{n:'Sıradan',m:1,c:'#c8c8c8',w:60},{n:'Nadir',m:1.5,c:'#5aa0ff',w:30},{n:'Destansı',m:2.2,c:'#c060ff',w:10}];
function activeBoons(){if(!P||!P.boons)return[];if(P.boonAct!==(Z&&Z.kind==='dungeon'?Z.act:P.boonAct))return[];return P.boons.map(s=>{const[k,r]=s.split(':');const b=BOONS.find(x=>x.k===k);return b?Object.assign({},b,{m:BRAR[+r].m,r:+r}):null;}).filter(Boolean);}
let BOON_OPEN=false,BOONC=[];
function boonText(b,r){const m=BRAR[r].m;return b.d.replace(/{a}/g,Math.round(30*m)).replace(/{s}/g,Math.round(15*m)).replace(/{c}/g,Math.round(4*m)).replace(/{x}/g,(2*m).toFixed(1));}
function offerBoons(){if(!Z||Z.kind!=='dungeon')return;const act=Z.act;if(P.boonAct!==act){P.boonAct=act;P.boons=[];}const key=act+':'+Z.floor;P.boonF=P.boonF||[];if(P.boonF.includes(key))return;P.boonF.push(key);
 const have=new Set((P.boons||[]).map(s=>s.split(':')[0]));const fams=new Set((P.boons||[]).map(s=>(BOONS.find(x=>x.k===s.split(':')[0])||{}).f));const duo=shuffle(BOONS.filter(b=>b.req&&!have.has(b.k)&&b.req.every(f=>fams.has(f))));const pool=duo.slice(0,1).concat(shuffle(BOONS.filter(b=>!b.req&&!have.has(b.k))));BOONC=pool.slice(0,hasI(4)?4:3).map(b=>({b,r:wpick([0,1,2],i=>BRAR[i].w*(1+(i?Z.ff/100:0))*(i===2&&hasI(4)?3:1))}));
 const o=$('#boonO');o.innerHTML=`<div class="bo-t"><small>${esc(ACTS[act].n)} · ${Z.ff}. kat</small><h2>Bir Ruh Seç</h2><p>Bu bölümün sonuna kadar seninle kalır</p></div><div class="bo-c">${BOONC.map((c,i)=>{const F=BFAM[c.b.f];return`<button class="bcard" data-bc="${i}" style="--fc:${F.c};--rc:${BRAR[c.r].c};animation-delay:${i*.12}s"><i>${F.n}</i><div class="bsig"><svg viewBox="0 0 24 24">${ICON[c.b.fx?'curse':'buff']}</svg></div><b>${esc(c.b.n)}</b><span>${esc(boonText(c.b,c.r))}</span><em>${BRAR[c.r].n}</em></button>`;}).join('')}</div>`;
 o.classList.remove('hide');BOON_OPEN=true;sfx('vault');PAD.focus=-1;$$('#boonO [data-bc]').forEach(b=>b.onclick=()=>pickBoon(+b.dataset.bc));}
function pickBoon(i){const c=BOONC[i];if(!c)return;P.boons=(P.boons||[]).concat(c.b.k+':'+c.r);UCACHE.sig='';calcStats();const el=$$('#boonO .bcard')[i];if(el)el.classList.add('picked');sfx('smart');sfx('lvl');
 setTimeout(()=>{$('#boonO').classList.add('hide');BOON_OPEN=false;banner(c.b.n,BFAM[c.b.f].n+' seninle');flashFx(P.x,1,P.z,parseInt(BFAM[c.b.f].c.slice(1),16),4,.4);ringFx(P.x,P.z,parseInt(BFAM[c.b.f].c.slice(1),16),.3,5,.6);shake(.4);save();},650);}
function boonListHTML(){const L=activeBoons();if(!L.length)return'';return `<div class="sub">Bu bölümün ruhları</div><div class="bl5">${L.map(b=>`<div class="bli" style="--fc:${BFAM[b.f].c};--rc:${BRAR[b.r].c}"><b>${esc(b.n)}</b><small>${esc(boonText(b,b.r))}</small></div>`).join('')}</div>`;}
