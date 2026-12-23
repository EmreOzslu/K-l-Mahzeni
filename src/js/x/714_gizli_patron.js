/* 714 · V9-B05 · Üç gizli patron. Haritada yok, defterde yok: dokuz iz okunur, ne yapılacağı oradan çıkarılır.
     Umbar, Sessiz Olan     13, 23, 33 ve 43. katlarda düşmansız bir yerde otuz nefes kıpırdamadan dur. Dövüşü: dinlerken hareket edeni bulur.
     Morwe, Altın Yiyen     17, 27, 37 ve 47. katlarda bekçi düştükten sonra iniş mührünün eşiğine adak bırak. Dövüşü: yerdeki altını kim önce alırsa o güçlenir.
     Senin Gölgen           bir Kat Lordu düşerken canın dörtte birin altındaysa ayağa kalkar. Dövüşü: attığın her beceriyi durduğun yere geri yollar.
   Kat Lordu mahzeni (57) aynen kullanılır: mühür, giriş kartı, çıkış. Üç eşya yalnız buradan düşer. Kapatma: ?c714=0 */
const SIR714=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(714);
 const K={
  umbar:{n:T('Umbar, Sessiz Olan','Umbar the Silent'),c:0x8fa6c8,el:'cold',base:'bishop',hp:2.9,mec:T('Dinliyor','Listening'),md:T('Dinlerken hareket eden ya da vuran bulunur. Kıpırdama.','While it listens, whoever moves or strikes is found. Be still.'),uid:'s714_umbar',
   iz:[[T('Kulağını duvara dayamış biri','Someone with an ear to the wall'),T('“Üçüncü basamaklarda oturur. On üç, yirmi üç… Saymayı seversen devam et.”','“He sits on the thirds. Thirteen, twenty-three… go on, if you like to count.”')],[T('Dili kesik rahip','Priest with no tongue'),T('Yere yazmış: “Düşman kalmasın yanında. Otuz nefes. Ayağını oynatma.”','Written on the floor: “Leave no enemy near. Thirty breaths. Do not move your feet.”')],[T('Yarım mezar taşı','Half a headstone'),T('“Kapıyı ben çalmadım. Sustum, kapı beni buldu.”','“I did not knock. I fell silent, and the door found me.”')]]},
  morwe:{n:T('Morwe, Altın Yiyen','Morwe the Gold-Eater'),c:0xe0b040,el:'fire',base:'nun',hp:3.1,mec:T('Açlık','Hunger'),md:T('Yere saçılan altını o yerse iyileşir, sen alırsan sert vurursun.','If she eats the scattered gold she heals. If you take it, you hit harder.'),uid:'s714_morwe',
   iz:[[T('Isırılmış sikke','A bitten coin'),T('“Diş izi insan dişi. Yedinci basamakların her birinde bir tane var.”','“The teeth were human. There is one on every seventh step.”')],[T('Boş kese','An empty purse'),T('“Bekçi düşünce eşiğe bıraktım. Teşekkür etmedi. Yedi.”','“When the keeper fell I left it on the threshold. She did not thank me. She ate.”')],[T('Vergi defteri','A tax ledger'),T('“Kapıya değil, mührün üstüne. Az bırakana hiç görünmez.”','“Not at the door. On the seal. She never shows herself to the stingy.”')]]},
  golge:{n:T('Senin Gölgen','Your Own Shadow'),c:0x9a70e0,el:'light',base:'king',hp:2.7,mec:T('Geri Yollar','Returns It'),md:T('Attığın her beceri bir nefes sonra durduğun yere döner. Vur ve yer değiştir.','Every skill you use comes back to where you stood a breath later. Strike and move.'),uid:'s714_golge',
   iz:[[T('Duvarda iki siluet','Two shapes on the wall'),T('“Lord düştüğünde ikisi de sayılmıştı. Kalkan üç kişiydi.”','“When the lord fell, two were counted. Three stood up.”')],[T('Kanlı el izi','A bloody handprint'),T('“Son damlama kadar bekledim. Dörtte birim kalmıştı. O da görmek istiyormuş.”','“I waited to my last drops. A quarter of me was left. It wanted to see that.”')],[T('Kırık ayna','A broken mirror'),T('“İyileşip de vurma son darbeyi. Sağlam olanın gölgesi yerde kalır.”','“Do not heal before the last blow. The shadow of the whole stays on the floor.”')]]}};
 const KEYS=Object.keys(K);
 PERSIST.push('sir714');
 const rec=()=>P.sir714||(P.sir714={iz:{},yen:{}});
 const plain=z=>AK&&z&&z.kind==='dungeon'&&realFloor(z)&&!z.boss&&!z.train&&!z.pvp&&!z.hand557&&!z.prolog10;

 /* ---------- ödüller: yalnız bu üç patrondan ---------- */
 const act=()=>uS();
 Object.assign(UEFF,{
  s714_umbar:{get d(){return T('Bir nefes kıpırdamadan durursan sessizliğe girersin: düşman seni unutur, sessizlikten çıkan ilk vuruş üç kat vurur.','Stand still for a breath and you enter silence: enemies forget you, and the first blow out of silence hits three times as hard.');},
   tick(dt){const m=Math.hypot(P.x-(P.s714x||0),P.z-(P.s714z||0));P.s714x=P.x;P.s714z=P.z;if(m>.02||P.act){P.s714t=0;return;}P.s714t=(P.s714t||0)+dt;
    if(P.s714t>1.1&&!P.s714s){P.s714s=1;ringFx(P.x,P.z,0x8fa6c8,1.8,.3,.4);if(!guestNet())for(const e of Z.enemies)if(!e.dead&&!e.boss&&dist(e.x,e.z,P.x,P.z)<14){e.aggro=false;e.act=null;}}}},
  s714_morwe:{get d(){return T('Her sekizinci öldürme yere altın saçar; altının üstünden geçince altı saniye iki kat hızlı vurursun, ama iksir içemezsin.','Every eighth kill scatters gold; walk over it and you strike twice as fast for six seconds, but cannot drink potions.');},
   kill(e){P.m714=(P.m714||0)+1;if(P.m714>=8){P.m714=0;P.m714g={x:e.x,z:e.z,zz:Z};dropGold(5,e.x,e.z);ringFx(e.x,e.z,0xe0b040,.2,1.3,.6);}},
   tick(dt){const g=P.m714g;if(g&&g.zz===Z&&dist(g.x,g.z,P.x,P.z)<1.1){P.m714g=null;P.m714b=6;ringFx(P.x,P.z,0xe0b040,.3,2,.4);sfx('gold');}if(P.m714b>0)P.m714b-=dt;},busy(){return P.m714b>0?.5:1;}},
  s714_golge:{get d(){return T('Takla attığın yerde gölgen kalır; bir sonraki becerini oradan o da kullanır. Aldığın her vuruş gölgeyi siler.','Your shadow stays where you rolled from and uses your next skill from there. Any hit you take erases it.');},
   roll(){P.g714={x:P.x,z:P.z,t:6,zz:Z};smoke(P.x,.7,P.z,LOW?2:5,[.35,.2,.55],.7,1.4);},hurt(){P.g714=null;},
   tick(dt){const g=P.g714;if(!g)return;g.t-=dt;if(g.t<=0||g.zz!==Z){P.g714=null;return;}g.f=(g.f||0)-dt;if(g.f<=0){g.f=.5;ringFx(g.x,g.z,0x9a70e0,.3,.7,.5,.06,.6);}}}});
 [['s714_umbar','boots','Keçe Pabuç',T('Umbar’ın Son Adımı','Umbar’s Last Step'),{move:10,eva:40,life:35},T('Bir kez atıldı. Yankısı hâlâ gelmedi.','Taken once. The echo has yet to come.')],
  ['s714_morwe','gloves','Demir Eldiven',T('Morwe’nin Diş İzleri','Morwe’s Bite'),{physP:20,spellP:20,life:30},T('Avuç içinde otuz iki küçük yara.','Thirty-two small wounds in the palm.')],
  ['s714_golge','amulet','Kemik Kolye',T('İkinci Sen','The Second You'),{crit:2,critM:25,life:25},T('Takınca hafifledin. Bir şey eksildi.','You felt lighter putting it on. Something was missing.')]
 ].forEach(([id,slot,base,name,mods,fl])=>BUNI.push({id,slot,base:baseOf(base)?base:BASES[slot][0].n,name,boss:-1,mods,fl,fx:id}));
 ON.add('preHit',(e,s,C)=>{if(P.s714s&&P.eq&&hasU('s714_umbar')){P.s714s=0;P.s714t=0;C.m*=3;ringFx(e.x,e.z,0x8fa6c8,.2,1.6,.3);}},0,'sir714');
 ON.add('preSkill',()=>{if(P.m714b>0)P.m714p=1;},0,'sir714');
 if(typeof flask==='function'){const _f=flask;flask=function(){if(P&&P.m714b>0&&hasU('s714_morwe')){msg(T('Ağzın altın dolu: iksir içemezsin.','Your mouth is full of gold: you cannot drink.'));return;}return _f.apply(this,arguments);};}
 ON.add('skill',i=>{const g=P.g714;if(!g||g.zz!==Z||!hasU('s714_golge'))return;const k=P.load[i]||P.load[0],s=k&&skillInst(k);if(!s||s.a==='buff'||s.a==='summon')return;P.g714=null;const c=Object.assign({},s,{call:1}),x=g.x,z=g.z;after(.15,()=>{ringFx(x,z,0x9a70e0,.4,2.8,.35);hitArea(x,z,2.8,c,1.1,{kb:3});});},0,'sir714');
 function hasU(id){for(const sl in P.eq){const it=P.eq[sl];if(it&&it.uid===id)return true;}return false;}

 /* ---------- izler: 4. kattan sonra her katta en çok bir tane ---------- */
 function trace(z){const f=z.ff||z.floor;if(f<4||(z.el713&&!z.ds767)||guestNet())return;const r=rec();const open=KEYS.filter(k=>(r.iz[k]||0)<3);if(!open.length)return;
  const h=Math.imul((z.seed||1)^(f*977),2654435761)>>>0;if(h%100>=(f<20?42:30))return;const k=open[(h>>>8)%open.length],n=r.iz[k]||0;
  const L=z.rooms.filter(q=>q!==z.rooms[0]&&q!==z.exitRoom&&!q.pool);if(!L.length)return;const q=randIn(z,L[(h>>>12)%L.length],1.4);if(!q)return;const[lab,tx]=K[k].iz[n];
  const g=new THREE.Group();g.position.set(q.x,0,q.z);const M=propMats();mesh(RG.box,M.stoneD,g,0,.45,0,.7,.9,.22).rotation.x=-.18;mesh(RG.sph,M.bone,g,.4,.1,.25,.12,.11,.14);z.group.add(g);decal(TEX.rune,q.x,q.z,1.5,K[k].c,.35,1e9,true,z);
  z.inter.push({kind:'iz714',x:q.x,z:q.z,r:1.6,label:lab,g,act(){if(this.used)return;this.used=true;const n2=r.iz[k]=Math.min(3,(r.iz[k]||0)+1);say(lab,[tx],'#c8c0d8');sfx('ui_open');save();
   after(1,()=>msg(`<b style="color:#c8b0ff">${T('İz','Trace')} ${n2} / 3</b> · ${n2<3?T('Bu hikâyenin devamı var.','There is more to this tale.'):T('Artık ne yapılacağını biliyorsun.','Now you know what must be done.')}`));}});}

 /* ---------- giriş ---------- */
 let busy=0;
 function enter(k){const pz=Z,p=P,S=K[k];if(busy||!pz||!P||P.dead||guestNet())return;busy=1;const ff=pz.ff||pz.floor;
  const Lr={id:'s:'+k,a:pz.act,ff,n:S.n,k:'sir_'+k,c:S.c,el:S.el,pw:{n:S.mec,d:S.md,st:{},k:'yok'}};
  sfx('phase');shake(.5);bossWipe(()=>{busy=0;if(Z!==pz||P!==p||P.dead)return;
   const az=newZone('dungeon',{act:pz.act,alvl:pz.alvl,floor:pz.floor,boss:true});az.seed=(pz.seed||1)+714;az.ff=pz.ff;az.depth=pz.depth;seeded(az.seed,()=>genDungeon(az));seeded(az.seed+1,()=>decorate(az));buildTiles(az);
   az.bossOn=1;az.lordArena=1;az.sir714=k;az.name=S.n;az.lord={L:Lr,x:az.arena.x,z:az.arena.z,started:true,dead:false};az.lordWait=1;
   if(DZ&&DZ!==az)disposeZone(DZ);DZ=az;P.ret=null;switchZone(az,az.start);setAmbience('boss');});}
 for(const k of KEYS)LD_ARCH['sir_'+k]={n:K[k].mec,ic:'mirror',d:K[k].md};
 {const _ls=lordSpawn;lordSpawn=function(z){const k=z&&z.sir714;if(!k)return _ls.apply(this,arguments);
  /* beden tablosu yalnız lord katlarını tanır: doğuş anında karşılık gelen kat verilir */
  const L=z.lord.L,a=L.a,ff=L.ff;L.a=0;L.ff=LD_LFL[Math.max(0,LD_LBOSS.indexOf(K[k].base))];let r;try{r=_ls.apply(this,arguments);}finally{L.a=a;L.ff=ff;}const e=z.lord.e;if(e){const f=K[k].hp/2.6;e.max*=f;e.hp=e.max;e.sir714=k;}return r;};}
 const TL=o=>tele(Object.assign({shape:'circle',own:'e',el:'phys',delay:1},o));
 /* Umbar: dinleme penceresi. Kıpırdayan ya da vuran bulunur; duranı görmez. */
 LD_LMECH.sir_umbar=(e,L,dt)=>{const c=e.u7||(e.u7={t:4,l:0,x:0,z:0,hit:0,say:0});const f=e.hp/e.max;
  if(c.l>0){c.l-=dt;e.act=null;const mv=Math.hypot(P.x-c.x,P.z-c.z);c.x=P.x;c.z=P.z;if((c.gt+=dt)>.35&&!c.hit&&(mv>.03||P.act||P.roll>0)){c.hit=1;const x=P.x,z=P.z;msg(`<b style="color:#a8c0e8">${T('Duydu.','It heard you.')}</b>`);for(let i=0;i<(f<.5?5:3);i++){const a=i*2.1;TL({x:x+(i?Math.cos(a)*2:0),z:z+(i?Math.sin(a)*2:0),r:1.7,delay:.75+i*.12,dmg:e.dmg*1.9,el:'cold',src:e,col:L.c,onRes:()=>sfx('ice')});}}
   if(c.l<=0){if(!c.hit){e.ail.stunned=Math.max(e.ail.stunned||0,2.2);msg(`<b style="color:#e8d8a0">${T('Seni bulamadı: şimdi vur!','It could not find you: strike now!')}</b>`);ringFx(e.x,e.z,0xe8d8a0,.4,2.4,.5);}}return;}
  c.t-=dt;if(c.t<=0){c.t=f<.5?5.5:7.5;c.l=1.9;c.gt=0;c.hit=0;c.x=P.x;c.z=P.z;sfx('phase');ringFx(P.x,P.z,L.c,6,.6,1.6,.06,.8);bigMsg(T('DİNLİYOR','LISTENING'),'#a8c0e8');return;}
  c.s=(c.s||2.5)-dt;if(c.s<=0){c.s=f<.5?2.2:3.1;const a=Math.atan2(P.x-e.x,P.z-e.z);for(let i=-1;i<=1;i++)TL({shape:'line',x:e.x,z:e.z,ang:a+i*.5,w:1.2,len:10,delay:.95,dmg:e.dmg*1.2,el:'cold',src:e,col:L.c});}};
 /* Morwe: altın saçar, sonra ona yürür. Önce alan güçlenir. */
 LD_LMECH.sir_morwe=(e,L,dt)=>{const c=e.u7||(e.u7={t:3,g:[],s:4,b:0});const f=e.hp/e.max;
  for(let i=c.g.length-1;i>=0;i--){const g=c.g[i];g.t+=dt;g.m.rotation.y+=dt*3;let who=0;if(dist(g.x,g.z,P.x,P.z)<1)who=1;else if(dist(g.x,g.z,e.x,e.z)<e.r+.7&&g.t>1.2)who=2;if(!who&&g.t<14)continue;Z.group.remove(g.m);c.g.splice(i,1);
   if(who===1){c.b=Math.min(5,c.b+1);P.b714=c.b;P.b714t=9;sfx('gold');ringFx(P.x,P.z,L.c,.2,1.3,.3);}else if(who===2){e.hp=Math.min(e.max,e.hp+e.max*.022);e.dmg*=1.012;sfx('gold');ringFx(e.x,e.z,0xff6040,.4,1.8,.4);}}
  if(P.b714t>0){P.b714t-=dt;if(P.b714t<=0){P.b714=0;c.b=0;}}
  if(c.g.length&&!e.act){let b=null,d=1e9;for(const g of c.g){const q=dist(g.x,g.z,e.x,e.z);if(q<d){d=q;b=g;}}if(b&&d>.6){moveEnt(e,(b.x-e.x)/d*dt*(1.9+(1-f)*1.2),(b.z-e.z)/d*dt*(1.9+(1-f)*1.2),e.r);}}
  c.t-=dt;if(c.t<=0){c.t=f<.5?7:9;const n=f<.5?7:5;if(!c.geo){c.geo=new THREE.CylinderGeometry(.34,.34,.09,12);}for(let i=0;i<n;i++){const a=i/n*6.283+R(0,.6),r=R(4,8),p=freeSpot(Z,e.x+Math.cos(a)*r,e.z+Math.sin(a)*r);TL({x:p.x,z:p.z,r:1,delay:.8,dmg:e.dmg*.9,el:'fire',src:e,col:L.c,onRes:()=>{if(e.dead||c.g.length>14)return;const m=new THREE.Mesh(c.geo,propMats().gold);m.position.set(p.x,.45,p.z);m.rotation.z=1.2;m.userData.dyn=1;Z.group.add(m);c.g.push({x:p.x,z:p.z,m,t:0});}});}sfx('coins');}
  c.s-=dt;if(c.s<=0){c.s=f<.5?3.4:4.8;const a=Math.atan2(P.x-e.x,P.z-e.z);TL({shape:'cone',x:e.x,z:e.z,ang:a,arc:1.7,r:5.2,delay:.95,dmg:e.dmg*1.6,src:e,col:0xff6040,onRes:()=>sfx('slam')});}};
 ON.add('preHit',(e,s,C)=>{if(P.b714>0&&e.sir714==='morwe')C.m*=1+.16*P.b714;},0,'sir714b');
 /* Gölge: becerini durduğun yere geri yollar; yarı canda ikizlenir. */
 LD_LMECH.sir_golge=(e,L,dt)=>{const c=e.u7||(e.u7={s:3,q:0,tw:0});const f=e.hp/e.max;if(c.q>0)c.q-=dt;
  c.s-=dt;if(c.s<=0){c.s=f<.5?3:4.4;const a=R(0,6.283),r=3.4,p=freeSpot(Z,P.x+Math.cos(a)*r,P.z+Math.sin(a)*r);smoke(e.x,1,e.z,LOW?3:7,[.35,.2,.55],1,1.2);e.x=p.x;e.z=p.z;if(e.rig)e.rig.root.position.set(p.x,0,p.z);smoke(e.x,1,e.z,LOW?3:7,[.35,.2,.55],1,1.2);sfx('tele');TL({x:p.x,z:p.z,r:3.1,delay:.95,dmg:e.dmg*1.5,el:'light',src:e,col:L.c});}
  if(f<.5&&!c.tw){c.tw=1;bigMsg(T('İKİNİZ DE GERÇEKSİNİZ','BOTH OF YOU ARE REAL'),'#c0a0ff');for(let i=0;i<2;i++){const p=freeSpot(Z,e.x+(i?3:-3),e.z+2),m=spawnEnemy(Z,'knight',p.x,p.z,2,{aggro:1,hpMul:1.3});if(m){m.summon=1;m.name=m.champ=T('Eski Sen','A Former You');}}}};
 ON.add('skill',i=>{const e=Z&&Z.sir714==='golge'&&Z.lord&&Z.lord.e;if(!e||e.dead)return;const c=e.u7;if(!c||c.q>0)return;c.q=.45;const x=P.x,z=P.z;TL({x,z,r:1.7,delay:.95,dmg:e.dmg*1.15,el:'light',src:e,col:0x9a70e0,onRes:()=>ringFx(x,z,0xb090ff,.2,1.8,.3)});},0,'sir714c');
 ON.add('kill',e=>{const k=e&&e.sir714;if(!k)return;const r=rec(),n=r.yen[k]=(r.yen[k]||0)+1,x=e.x,z=e.z;P.b714=0;
  if(k==='morwe'&&e.u7)for(const g of e.u7.g)Z.group.remove(g.m);
  if(n===1||chance(.35))after(.9,()=>{const it=makeUnique(Z.alvl+3,null,K[k].uid);it.unid=false;CAD418.fixed(it,x,z+1,true);banner(it.name,T('Yalnız burada bulunur','Found nowhere else'));});save();},0,'sir714');

 /* ---------- üç koşul ---------- */
 let still=0,sx=0,sz=0,acc=0;
 function tick(dt){const z=Z;if(!AK||!plain(z)||MODE!=='play'||P.dead||z.lordArena||guestNet()||!(dt>0)){still=0;return;}
  const f=z.ff||z.floor;
  if(f>=13&&f%10===3&&!z.umb714){const m=Math.hypot(P.x-sx,P.z-sz);sx=P.x;sz=P.z;if(m>.03||P.act||P.roll>0)still=0;else still+=dt;
   if((acc+=dt)>.5){acc=0;if(still>1)for(const e of z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<11){still=0;break;}}
   if(still>12&&!z.umbA714){z.umbA714=1;msg(`<i style="color:#a8b8d0">${T('Sesler çekiliyor.','The sounds draw back.')}</i>`);}
   if(still>24&&z.umbA714===1){z.umbA714=2;msg(`<i style="color:#a8b8d0">${T('Kendi nefesin de susmak üzere.','Even your own breath is about to stop.')}</i>`);}
   if(still>=30){z.umb714=1;still=0;enter('umbar');}}
 }
 XTICK.push(tick);
 const price=()=>Math.max(120,Math.round((P.gold||0)*.25));
 function offer(z){const f=z.ff||z.floor,ex=z.exitIt;if(!ex||f<17||f%10!==7||!((rec().iz.morwe||0)>=1))return;
  z.inter.push({kind:'adak714',x:ex.x+1.9,z:ex.z+.6,r:1.5,g:null,get hidden(){return !!z.adak714||ex.hidden;},get label(){return T('Eşiğe adak bırak · altının dörtte biri','Leave an offering · a quarter of your gold');},act(){if(z.adak714||ex.hidden)return;const v=price();if((P.gold||0)<v){msg(T('Bu kadarı az. Görünmez.','Too little. She will not show.'));sfx('ui_err');return;}z.adak714=1;P.gold-=v;sfx('coins');save();msg(`<i style="color:#e0b040">${T('Karanlıkta bir diş sesi.','A sound of teeth in the dark.')}</i>`);after(1.4,()=>enter('morwe'));}});}
 ON.add('floor',()=>{still=0;const z=Z;if(!plain(z))return;try{trace(z);offer(z);}catch(e){console.warn('714',e);}},-40,'sir714');
 /* gölge: lord düşerken can dörtte birin altındaysa, çıkış açılmadan önce ayağa kalkar */
 ON.add('kill',e=>{if(!AK||!e||!e.lord||e.sir714||!Z||!Z.lordArena||guestNet()||P.dead)return;if(P.hp>ST.maxHp*.25)return;const z=Z;
  after(2.1,()=>{if(Z!==z||P.dead||z.golge714)return;z.golge714=1;P.hp=Math.max(P.hp,ST.maxHp*.5);msg(`<i style="color:#c0a0ff">${T('Lord yattı. Yanında biri daha vardı.','The lord lies still. There was one more beside it.')}</i>`);after(1.2,()=>{if(Z===z&&!P.dead)enter('golge');});});},5,'sir714g');
 return{K,rec,enter,trace,price,hasU};
})();
