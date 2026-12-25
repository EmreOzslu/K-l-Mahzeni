/* 1092a · Dikiş (öneri 50): patrondan kopardığın uzuv (860) artık yalnız sekiz vuruşluk silah değildir. Patron ölürse uzvu sarıp yukarı çıkarırsın; Mühürhane'deki masada Morwen onu sana diker.
     Taşıma   en çok üç uzuv; altı kat değişimi boyunca bozulmaz, sonra küle döner.
     Dikiş    sağ kol, sol kol, baş. Kalıcıdır: kendi kolun geri gelmez, üstüne ancak başka bir uzuv dikilir.
     Hüner    her uzvun tek bir işi vardır ve patronun o uzuvla yaptığı şeydir (HUN). Sayı değil olay: kaç vuruşta bir, ne zaman, ne olur.
     Bedel    beden yabancı eti taşır (uzuv başına en yüksek can −%6) ve kale bunu görür: esnaf malına daha az verir, halk yolunu değiştirir, Konsey'de Sote soğur, müritler çoğalır.
     Sahibi   uzvun eski sahibi onu tanır: ona karşı daha sert vurursun, o da sana.
   Kayıt P.k1092={c:[{u,f}],R,L,B,n}. Görünüş 1092b, masa ve pencere 1092c. Kapatma: ?c1092=0 (kayıt durur, etki ve görüntü kalkar). */
PERSIST.push('k1092');
const DIKIS1092=(()=>{
 const AK=acik710(1092)&&UZUV860.on!==undefined,T2=(a,b)=>T16(a,b),S={err:null,say:{},icd:{},dolu:0,son:0},kl=(v,a,b)=>v<a?a:v>b?b:v,OMUR=6,YER=3;
 const on=()=>AK&&!!(P&&P.k1092);
 const rec=()=>{let r=P.k1092;if(!r||typeof r!=='object'||!Array.isArray(r.c))r=P.k1092={v:1,c:[],n:0};r.c=r.c.filter(q=>q&&HUN[q.u]);for(const y of['R','L','B'])if(r[y]&&!HUN[r[y]])r[y]=null;return r;};
 const usta=()=>!!(SET.nf12||KOR182.reduce.matches);
 /* ---------- hasar: temel becerinin kendi gücünden, 861 ile aynı yol ---------- */
 const SK={};
 function vurus(el,m,ek){const b=skillInst(P.load[0]);let t=0;for(const k of ELS)t+=b.pk[k]||0;const pk={};for(const k of ELS)pk[k]=0;if(el==='phys')pk.phys=t*m;else{pk.phys=t*m*.35;pk[el]=t*m*.65;}
  const sk=SK[el]||(SK[el]={key:'dikis1092',n:'Dikili Uzuv',a:'arc',tags:['attack','melee'],el,anim:'',cost:0,gen:0,mult:1,cd:0,p:{r:3,arc:6,hits:1}});return Object.assign({},b,{sk,a:'arc',atk:true,pk,total:t*m,dk92:1,ign:el==='fire'?.6:b.ign,frz:(b.frz||1)*(el==='cold'?1.8:1),shk:el==='light'?.5:b.shk},ek||{});}
 const canli=e=>e&&!e.dead&&!e.ally&&e.pvp==null;
 function daire(x,z,r,el,m,o,sec){const s=vurus(el,m,o&&o.s);let n=0;for(const e of Z.enemies.slice()){if(!canli(e)||dist(e.x,e.z,x,z)>r+e.r||sec&&!sec(e))continue;dealHit(e,s,1,{fx:x,fz:z,kb:o&&o.kb||4,noLuck:true});if(o&&o.f)o.f(e);n++;}return n;}
 const RN={phys:0xd8c4a0,fire:0xff7a20,cold:0x7fe8d8,light:0xc890ff},ilk=(k,n)=>{S.say[k]=(S.say[k]||0)+1;if(S.say[k]<n)return false;S.say[k]=0;return true;},hazir=(k,sn)=>{if((S.icd[k]||0)>T)return false;S.icd[k]=T+sn;return true;};
 const patla=(x,z,el,r)=>{ringFx(x,z,RN[el],.4,r,.45);if(!usta())elBurst(x,.4,z,el,Math.min(1.5,r*.35));};
 /* ---------- on dört uzuv ----------
    y: yuva · a: ad · h: hüner · hit(e) kill(e) hurt(d,src) sk() dt(dt) */
 const HUN={
  'king:armR':{y:'R',a:['Vorh’un kılıç kolu','Vorh’s sword arm'],h:['Her 7 isabette kol kendi savurur: önündeki 8 metreyi yaran bir dalga.','Every 7th hit the arm swings on its own: a wave that splits the 8 metres ahead.'],m:['Bazı geceler elin kabza arıyor.','Some nights the hand feels for a hilt.'],
   hit(e){if(!ilk('a',7))return;const f=P.face,sx=Math.sin(f),cz=Math.cos(f),s=vurus('phys',1.7);for(const q of Z.enemies.slice()){if(!canli(q))continue;const dx=q.x-P.x,dz=q.z-P.z,u=dx*sx+dz*cz,v=Math.abs(dx*cz-dz*sx);if(u>0&&u<8+q.r&&v<1.25+q.r)dealHit(q,s,1,{fx:P.x,fz:P.z,kb:6,noLuck:true});}
    slashFx(P.x+sx*1.2,P.z+cz*1.2,f,0xff8a3a,5.6,false);for(let i=1;i<4;i++)after(i*.05,()=>slashFx(P.x+sx*(1.2+i*2),P.z+cz*(1.2+i*2),f,0xff8a3a,4.6,!(i%2)));sfx('swing');}},
  'king:armL':{y:'L',a:['Vorh’un sol kolu','Vorh’s left arm'],h:['Her 8 öldürmede avucunu açar: en yakın dört düşmanın üstüne kül iner.','Every 8 kills the palm opens: ash falls on the four nearest enemies.'],m:['Parmakları taç tutar gibi kıvrık duruyor.','Its fingers stay curled, as if around a crown.'],
   kill(){if(!ilk('b',8))return;const L=Z.enemies.filter(q=>canli(q)&&q.aggro&&dist(q.x,q.z,P.x,P.z)<12).sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z)).slice(0,4),z=Z;L.forEach((q,i)=>after(.12*i,()=>{if(Z!==z)return;smoke(q.x,3,q.z,4,[.5,.46,.42],.9,.8);after(.28,()=>{if(Z!==z)return;daire(q.x,q.z,1.6,'phys',1.3,{kb:3});patla(q.x,q.z,'phys',1.8);});}));}},
  'nun:armR':{y:'R',a:['Ilse’nin buhurdan kolu','Ilse’s censer arm'],h:['Her 9 isabette etrafında soğuk bir halka açılır, değdiğini dondurmaya çalışır.','Every 9th hit opens a cold ring around you that tries to freeze what it touches.'],m:['Kuru yerde bile damlıyor.','It drips even in dry places.'],
   hit(){if(!ilk('a',9))return;daire(P.x,P.z,4.2,'cold',1.25,{kb:2,s:{frz:2.6}});patla(P.x,P.z,'cold',4.4);sfx('ice');}},
  'nun:armL':{y:'L',a:['Ilse’nin sol kolu','Ilse’s left arm'],h:['Canın üçte birin altına inince yakındakileri geri iter ve dondurur (20 sn).','When you fall below a third of your life it shoves back and freezes those near you (20 s).'],m:['Suyun altındaymış gibi ağır hareket ediyor.','It moves slowly, as if under water.'],
   hurt(){if(P.hp>ST.maxHp*.34||!hazir('b',20))return;daire(P.x,P.z,5,'cold',.9,{kb:15,f:e=>{if(e.ail&&!e.boss)e.ail.frozen=Math.max(e.ail.frozen||0,1.6);}});patla(P.x,P.z,'cold',5.4);P.ifr=Math.max(P.ifr||0,.5);bigMsg(T2('SUYUN ALTINDA','UNDER THE WATER'),'#7fe8d8');sfx('ice');}},
  'kok:armR':{y:'R',a:['Verdra’nın kök kolu','Verdra’s root arm'],h:['Her 6 isabette vurduğun düşman ve yanındaki üçü köklenir.','Every 6th hit roots the enemy you struck and the three beside it.'],m:['Yağmurda tomurcuk veriyor.','It buds in the rain.'],
   hit(e){if(!ilk('a',6))return;const L=Z.enemies.filter(q=>canli(q)&&dist(q.x,q.z,e.x,e.z)<5).sort((a,b)=>dist(a.x,a.z,e.x,e.z)-dist(b.x,b.z,e.x,e.z)).slice(0,4),s=vurus('phys',.95);for(const q of L){dealHit(q,s,1,{fx:P.x,fz:P.z,kb:0,noLuck:true});if(q.ail)q.ail.stunned=Math.max(q.ail.stunned||0,q.boss?.4:1.4);ringFx(q.x,q.z,0xb8e060,1.1,.3,.5);}sfx('slam');}},
  'kok:head':{y:'B',a:['Verdra’nın boynuzu','Verdra’s antler'],h:['Beş saniye hasar almazsan boynuz filiz verir: her saniye canının %1,5’i döner.','If you go five seconds unhurt the antler sprouts: 1.5% of your life returns each second.'],m:['Kapılardan yan geçiyorsun.','You go through doors sideways.'],
   dt(dt){if(T-S.dolu<5||P.hp>=ST.maxHp||!inDungeon())return;P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.015*dt);},hurt(){S.dolu=T;}},
  'smith:armR':{y:'R',a:['Kethra’nın çekiç kolu','Kethra’s hammer arm'],h:['Her 8 isabet yere iner: ateşli bir çöküş, içindekiler sersemler.','Every 8th hit comes down on the ground: a burning crater that stuns whoever is in it.'],m:['Bacaları hâlâ sıcak. Yanına konan süt kesiliyor.','Its chimneys are still hot. Milk left beside it curdles.'],
   hit(e){if(!ilk('a',8))return;daire(e.x,e.z,3,'fire',2.1,{kb:8,f:q=>{if(q.ail&&!q.dead)q.ail.stunned=Math.max(q.ail.stunned||0,q.boss?.3:1);}});patla(e.x,e.z,'fire',3.2);if(typeof CMB750!=='undefined')CMB750.sars(.3);sfx('slam');}},
  'smith:armL':{y:'L',a:['Kethra’nın sol kolu','Kethra’s left arm'],h:['Yaralanınca bastığın yer kızışır: üç saniye boyunca çevreni yakar (7 sn).','When you are wounded the ground under you heats up and burns those near you for three seconds (7 s).'],m:['Tuttuğu bardak çatlıyor.','The cups it holds crack.'],
   hurt(){if(!hazir('b',7))return;const x=P.x,z=P.z,zz=Z;for(let i=0;i<4;i++)after(i*.75,()=>{if(Z!==zz||P.dead)return;daire(x,z,2.8,'fire',.62,{kb:0});patla(x,z,'fire',2.9);});}},
  'bishop:armR':{y:'R',a:['Aurel’in asa kolu','Aurel’s staff arm'],h:['Her 5 beceriden sonra ışıktan bir halka genişler.','After every 5 skills a ring of light spreads.'],m:['Dua ettiği dili tanımıyorsun.','You do not know the language it prays in.'],
   sk(){if(!ilk('a',5))return;daire(P.x,P.z,5,'light',1.45,{kb:4});patla(P.x,P.z,'light',5.2);sfx('light');}},
  'bishop:armL':{y:'L',a:['Aurel’in kutsayan kolu','Aurel’s blessing arm'],h:['Öldürdüğün her düşman canının %2’sini geri verir, seçkinler %8.','Every enemy you kill returns 2% of your life, elites 8%.'],m:['Ölenlerin alnına kendiliğinden uzanıyor.','It reaches for the foreheads of the dead by itself.'],
   kill(e){if(P.hp<ST.maxHp)P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*(e.boss?.15:e.rar>=2||e.lord?.08:.02));}},
  'ash_hask:armR':{y:'R',a:['Hask’ın topuz kolu','Hask’s mace arm'],h:['Her 7 isabette geniş bir savuruş: çevrendeki herkesi uzağa fırlatır.','Every 7th hit a wide sweep hurls everyone around you away.'],m:['Boş dururken kapı çalar gibi vuruyor.','When idle it raps, as if at a door.'],
   hit(){if(!ilk('a',7))return;daire(P.x,P.z,3.6,'phys',1.6,{kb:14});slashFx(P.x,P.z,P.face,0xff8a3a,6.4,false);slashFx(P.x,P.z,P.face+Math.PI,0xff8a3a,6.4,true);sfx('slam');}},
  'ash_hask:armL':{y:'L',a:['Hask’ın fener kolu','Hask’s lantern arm'],h:['Ağır bir vuruşun (canının beşte biri) yarısını kendine alır (12 sn).','It takes half of a heavy blow (a fifth of your life) upon itself (12 s).'],m:['Karanlıkta avucunun ortası parlıyor.','In the dark the middle of its palm glows.'],
   azalt(d){if(d<ST.maxHp*.2||!hazir('b',12))return d;ringFx(P.x,P.z,0xffb060,.4,1.8,.4);dmgNum(P.x,P.z,T2('Fener aldı','Lantern took it'),'evade',false,1);sfx('clang');return d*.5;}},
  'ash_gisli:armR':{y:'R',a:['Gisli’nin zincir kolu','Gisli’s chain arm'],h:['Uzaktaki bir düşmana isabet edince zincir onu ayağının dibine çeker (5 sn).','When you hit a distant enemy the chain drags it to your feet (5 s).'],m:['Uyurken bir şey çekiyor. Aşağıdan.','It pulls at something in your sleep. From below.'],
   hit(e){const q=dist(e.x,e.z,P.x,P.z);if(q<4.5||q>14||e.boss||e.dead||!hazir('a',5))return;const k=(q-1.7)/q;try{moveEnt(e,(P.x-e.x)*k,(P.z-e.z)*k,e.r||.4);}catch(x){return;}if(e.ail)e.ail.stunned=Math.max(e.ail.stunned||0,.7);const n=usta()?0:9;for(let i=0;i<n;i++)PA.emit(mix92(P.x,e.x,i/n),.9,mix92(P.z,e.z,i/n),0,.5,0,.4,.08,[.8,.7,.5],2,.6,0);sfx('clang');}}};
 const mix92=(a,b,t)=>a+(b-a)*t;
 const D860=u=>{const[p,k]=u.split(':');const L=UZUV860.TAB[p];return L&&L.find(d=>d.k===k);};
 const takili=()=>{const r=P&&P.k1092;if(!r)return[];const L=[];for(const y of['R','L','B'])if(r[y]&&HUN[r[y]])L.push(HUN[r[y]]);return L;};
 const say=()=>AK?takili().length:0;
 /* ---------- uzvu sarmak ---------- */
 function sar(e){const U=e&&e.uz860;if(!U||!U.n||!e.boss&&!e.k557&&!e.lord)return;const p=e.rig&&e.rig.p760;if(!p)return;const r=rec();let n=0;for(const q of U.L){if(!q.kop)continue;const u=p+':'+q.d.k;if(!HUN[u]||[r.R,r.L,r.B].includes(u)||r.c.some(c=>c.u===u))continue;r.c.push({u,f:OMUR});n++;S.son=u;}
  if(!n)return;while(r.c.length>YER)r.c.shift();const h=HUN[S.son];after(2.6,()=>msg(`<b style="color:#c9d8a0">${T2(h.a[0],h.a[1])}</b> ${T2(`bezine sarıldı. ${OMUR} kat dayanır. Mühürhane’de Morwen’in masası var.`,`is wrapped in cloth. It keeps for ${OMUR} floors. Morwen has a table in the Sealhouse.`)}`));if(!r.gor){r.gor=1;}save();}
 function bozul(){const r=P.k1092;if(!r||!r.c||!r.c.length)return;const L=[];r.c=r.c.filter(c=>{if(--c.f>0)return true;L.push(c.u);return false;});for(const u of L){const h=HUN[u];if(h)msg(`<i style="color:#b0a490">${T2(h.a[0]+' bezin içinde küle döndü.',h.a[1]+' turned to ash inside the cloth.')}</i>`);}}
 /* ---------- dikmek ---------- */
 const bedel=()=>Math.round((typeof CK1078!=='undefined'?CK1078.olcu():500)*.8);
 function dik(u){const r=rec(),h=HUN[u],i=r.c.findIndex(c=>c.u===u);if(!h||i<0||!AK)return false;const c=bedel();if(P.gold<c){sfx('ui_err');msg(`${T2('Yetersiz','Not enough')}: ${PARA728.yaz(c)}`);return false;}
  P.gold-=c;r.c.splice(i,1);r[h.y]=u;r.n=(r.n||0)+1;S.say={};S.icd={};calcStats();P.hp=Math.min(P.hp,ST.maxHp);
  try{if(CK1078.on()){KON1078.huy('sote',-1);const q=CK1078.rec();if(q.mur>=0)q.mur=Math.min(40,q.mur+1.5);CK1078.yaz(`Morwen’in masasından kalktın. ${h.a[0]} artık senin.`,`You rose from Morwen’s table. ${h.a[1]} is yours now.`,'murit',2);}}catch(x){}
  save();return true;}
 if(AK){
  XSTAT.push(add=>{const n=say();if(n)add('lifeP',-6*n);});
  ON.add('kill',e=>{if(e&&e.uz860&&e.uz860.n&&!e.ally)sar(e);if(!P||!P.k1092||!e||e.ally||e.summon||!inDungeon())return;for(const h of takili())if(h.kill)h.kill(e);},-75,'dik1092');
  ON.add('hit',(e,s)=>{if(!P||!P.k1092||!s||s.dk92||s.uz861||s.cosm||s.call||P.dead||!inDungeon()||guestNet())return;for(const h of takili())if(h.hit)h.hit(e);},-45,'dik1092');
  ON.add('skill',()=>{if(!P||!P.k1092||!inDungeon()||guestNet())return;for(const h of takili())if(h.sk)h.sk();},-45,'dik1092');
  ON.add('hurt',(d,src)=>{if(!P||!P.k1092||!(d>0))return undefined;let v=d;for(const h of takili()){if(src&&src.rig&&src.rig.p760&&P.k1092[h.y].startsWith(src.rig.p760+':'))v*=1.12;if(h.azalt)v=h.azalt(v);}return v===d?undefined:v;},-60,'dik1092');
  ON.add('hurtSon',()=>{if(!P||!P.k1092||P.dead||!inDungeon()||guestNet())return;for(const h of takili())if(h.hurt)h.hurt();},-60,'dik1092');
  ON.add('preHit',(e,s,C)=>{if(!P||!P.k1092||!e||!e.boss&&!e.k557||!e.rig||!e.rig.p760)return;for(const h of takili())if(P.k1092[h.y].startsWith(e.rig.p760+':')){C.m*=1.2;if(!e.tan92){e.tan92=1;const ad=h.a;after(.6,()=>{if(!e.dead)msg(`<i style="color:#d8a890">${T2('Eski sahibi seni süzüyor. Önce yüzünü değil, '+(h.y==='B'?'başındakini':'kolunu')+'.','Its old owner is looking you over. Not your face first. Your '+(h.y==='B'?'head':'arm')+'.')}</i>`);});}break;}},-997,'dik1092');
  ON.add('floor',()=>{if(P&&P.k1092&&inDungeon()&&!guestNet())bozul();},-240,'dik1092');
  XTICK.push(dt=>{if(!P||!P.k1092||P.dead||!P.k1092.B)return;const h=HUN[P.k1092.B];if(h&&h.dt)h.dt(dt||.016);});
 }
 /* kalenin gözü: satış payı (47) ve halkın araya koyduğu mesafe (29) */
 const satis=()=>1-.07*say(),uzak=()=>{const n=say();return n?1.5+.45*n:0;};
 return{AK,S,HUN,OMUR,YER,on,rec,say,takili,dik,sar,bozul,bedel,satis,uzak,D860,vurus};
})();
