/* 962 · Kuyu oltası: çıkrıktan kuyuya ip salınır. Basılı tut iner, bırak bekle; ip kıpırdadığında asıl. Kıpırtının ritmi ne geldiğini söyler: ağır ağır (eser), iki kısa tık (mektup), delice (yaratık).
   Çekerken ip gerilir; karşı koyarken bırakmazsan kopar. Yaratık çıkarsa kalede dövüşülür: yalnız o dövüş sürerken kale zindan kuralıyla işler, halk kaçışır, ölüm yoktur (düşersen geri kaçar).
   İp sayısı 3; yeni bir mahzen katına her inişte biri geri gelir, yani olta mahzenin yerini tutmaz. Ganimet: bir düz eşya, ya da kat gelirinin dörtte biri kadar altın.
   Kayıt: P.olta962={ip,es:[eser],mk:okunan mektup,n}. Ortak oyunda yaratık çıkmaz. Kapatma: ?c962=0 */
PERSIST.push('olta962');
const OLTA962=(()=>{
 const T=KB961.T,AK=acik710(962)&&KB961.A!=null,V=T('kulaç','fathoms');
 const R0=()=>{let r=P.olta962;if(!r||typeof r!=='object')r=P.olta962={};if(!(r.ip>=0))r.ip=3;if(!Array.isArray(r.es))r.es=[];r.mk=r.mk|0;r.n=r.n|0;return r;};
 const ipMax=()=>R0().es.length>=ESER.length?4:3;
 /* ---------- eserler: ilk yılların buluntuları (HIKAYE_KUYU) ---------- */
 const b=RG.box,c=RG.cyl,s=RG.sph,o=RG.oct,t=RG.tor;
 const ESER=[
  ['tas',T('Soğuk Yanan Taş','The Cold-Burning Stone'),T('Alevi var, sıcaklığı yok. İlk kafes bunun parasıyla kuruldu.','It has a flame and no heat. The first cage was paid for with one of these.'),()=>[[o,0,.2,0,.16,.2,.16,0x4a5a62],[o,0,.42,0,.07,.17,.07,0xa8f0e8]]],
  ['saat',T('Kendini Kuran Saat','The Clock That Winds Itself'),T('Her gece yarısı on üç kez çalıyor. Kimse kurmuyor.','It strikes thirteen every midnight. No one winds it.'),()=>[[b,0,.2,0,.26,.34,.16,0x5a4028],[c,0,.24,.09,.1,.03,.1,0xd8c89a,1.5708],[b,0,.42,0,.3,.06,.2,0x7a5a36]]],
  ['uc',T('Matkabın Ucu','The Tip of the Drill'),T('Otuz yıl önce kopup düşen uç. Isırılmış.','The tip that broke off thirty years ago. It has been bitten.'),()=>[[RG.cone,0,.26,0,.12,.5,.12,0x8a8078,.5],[t,0,.16,.04,.1,.1,.6,0x5b544b,1.2],[t,0,.28,-.04,.08,.08,.6,0x5b544b,1.2]]],
  ['cizme',T('Sigvald’ın Sol Çizmesi','Sigvald’s Left Boot'),T('Kırk gün sonra tek çizmeyle dönmüştü. Hanedekiler hep hangi tek diye tartışırdı.','He came back after forty days wearing one boot. The inn never agreed on which one.'),()=>[[b,0,.24,-.04,.14,.36,.15,0x4a2f20],[b,0,.08,.07,.14,.12,.3,0x4a2f20],[b,0,.42,-.04,.17,.05,.18,0x6a4a34]]],
  ['kapak',T('Büyük Kapak’tan Kırık','A Shard of the Great Lid'),T('Çatlak iç taraftan başlıyor.','The crack starts on the inside.'),()=>[[b,0,.2,0,.42,.34,.08,0x6a645a,-.25,.2],[b,.04,.24,.06,.3,.04,.05,0x8a5a36,-.25,.2]]],
  ['can',T('Dilsiz Çan','The Tongueless Bell'),T('Sallayınca ses yukarıdan gelmiyor. Kuyudan geliyor.','Swing it and nothing rings up here. It rings in the well.'),()=>[[RG.cone,0,.2,0,.19,.32,.19,0x9a7a3e],[t,0,.08,0,.18,.18,.6,0x7a5e2e,1.5708],[s,0,.38,0,.05,.05,.05,0x7a5e2e]]],
  ['kutu',T('İçten Kilitli Kutu','The Box Locked from Inside'),T('Vurunca cevap veriyor. İki vurursan iki.','Knock and it answers. Knock twice, and it answers twice.'),()=>[[b,0,.15,0,.36,.24,.26,0x3e2a1c],[b,0,.29,0,.39,.06,.29,0x55504a],[b,0,.17,.14,.07,.1,.03,0xb89b6a]]],
  ['ayna',T('Geç Kalan Ayna','The Late Mirror'),T('Seni gösteriyor, ama bir nefes geriden.','It shows you, one breath behind.'),()=>[[c,0,.28,0,.17,.04,.17,0x8c734b,1.35],[c,0,.285,.025,.14,.03,.14,0x9fc4c4,1.35],[b,0,.05,-.02,.2,.08,.12,0x5a4028]]],
  ['fener',T('Küçük Fener','The Small Lantern'),T('Bir çocuğun boyuna göre yapılmış. Hâlâ yanıyor.','Made to a child’s height. It is still lit.'),()=>[[c,0,.06,0,.1,.04,.1,0x55504a],[c,0,.2,0,.07,.22,.07,0xffb050],[c,0,.33,0,.1,.04,.1,0x55504a],[t,0,.42,0,.06,.06,.4,0x55504a]]],
  ['kul',T('Islak Kül Kavanozu','A Jar of Wet Ash'),T('Kapağını açma. Yağmur kokuyor.','Leave the lid on. It smells of rain.'),()=>[[c,0,.17,0,.12,.28,.12,0x5c6a68],[c,0,.13,0,.123,.16,.123,0x39363a],[c,0,.34,0,.08,.06,.08,0x8a5a36]]]
 ];
 /* ---------- mektuplar: hepsi aynı elden, sırayla gelir ---------- */
 const MEK=[
  [T('İpi salan kimse, sağ ol. Burada yukarısı var mı yok mu diye tartışıyorduk. Ben kazandım.','Whoever let the rope down, thank you. We had been arguing whether there was an up. I won.'),'H.'],
  [T('Kaçıncı katta olduğumu soracak olursan: saymayı bıraktığım kattayım. Rahat bir kat. Tavanı alçak.','If you ask which floor I am on: the one where I stopped counting. It is a comfortable floor. Low ceiling.'),'H.'],
  [T('Bana ekmek sallama. Ekmek inerken değişiyor.','Do not send bread. Bread changes on the way down.'),'H.'],
  [T('Bugün biri adımı seslendi. Cevap vermedim, çünkü sesin sahibi yanımda oturuyordu ve ağzı kapalıydı.','Someone called my name today. I did not answer, because the owner of the voice was sitting next to me with a closed mouth.'),'H.'],
  [T('Yaratıklar senden korkuyor, biliyor muydun? Aşağıda çocuklarına “uslu dur, yukarıdaki gelir” diyorlar.','The creatures fear you, did you know? Down here they tell their young: behave, or the one from above will come.'),'H.'],
  [T('Kül sizde yağıyormuş. Bizde yerden kalkıyor. Demek ki ortada bir yerde buluşuyor.','I hear the ash falls where you are. Here it rises. So somewhere in between it must meet.'),'H.'],
  [T('Birinin çizmesini yolladım. Sahibi istemedi. Diğer tekini de geri vermiyor.','I sent up someone’s boot. The owner did not want it. He will not give back the other one either.'),'H.'],
  [T('Duvara çentik atıyordum. Bu sabah çentikler benden bir fazlaydı.','I was keeping notches on the wall. This morning there was one more than I had made.'),'H.'],
  [T('Artık yazdıklarım inceliyor, kâğıt bitiyor. Sen de ara sıra bir şey yaz. İpe bağlama, sadece düşün. Geliyor.','My writing gets smaller, the paper is running out. Write me something too, now and then. Do not tie it to the rope, just think it. It arrives.'),'H.'],
  [T('Dün düşündüğün şey geldi. Evet. Ben de özledim.','What you thought yesterday arrived. Yes. I miss it too.'),'H.'],
  [T('En dipte bir çıkrık var. Seninkinin aynısı. İpi yukarı doğru iniyor.','At the very bottom there is a winch. The same as yours. Its rope goes down, upwards.'),'H.'],
  [T('Anladım sonunda. Bu ipi ben tutuyorum, sen de. İkimiz de çektiğimizi sanıyoruz. Bırakma.','I see it at last. I am holding this rope, and so are you. We each think we are the one pulling. Do not let go.'),T('H. · yazı seninkine benziyor','H. · the hand looks like yours')]
 ];
 /* ---------- oturum ---------- */
 const S={st:0,d:0,M:20,v:null,bek:3,ger:0,dr:0,dt:0,n:0,a:0,e:null,L:{},obj:null,t:0,k:'',yar:null};
 const dip=()=>Math.min(46,Math.round(14+(P.maxFloor||1)*.45));
 const seviye=()=>Math.max(1,Math.round((P.maxFloor||1)*.9));
 function basla(){const r=R0();if(S.st||S.yar||Z!==TOWN)return false;if(r.ip<1){sfx('ui_err');return false;}r.ip--;r.n++;closePanel();S.st=1;S.d=0;S.M=dip();S.v=null;S.bek=R(1.2,2.6);S.ger=0;S.n=0;S.k='';S.x=KB961.G.it.x;S.z=KB961.G.it.z;P.x=S.x;P.z=S.z;P.face=KB961.A+Math.PI;
  const E=KB961.katman('olta962',`<div class="o9s"><div class="o9u" aria-hidden="true"><i class="o9i"></i><b class="o9k"></b></div><div class="o9y"><b class="o9d">0</b><small>${V}</small></div></div><div class="o9t" hidden><i></i><em></em></div><p class="o9m" role="status"></p><div class="o9b">${dmg781('in')}<span></span></div><button type="button" class="btn o9x" data-kapat961>${T('İpi topla','Pull it in')}</button>`,{kapat:()=>bitir(T('İpi topladın.','You pulled the rope in.'))});
  S.e={k:E.querySelector('.o9k'),i:E.querySelector('.o9i'),d:E.querySelector('.o9d'),t:E.querySelector('.o9t'),ti:E.querySelector('.o9t i'),m:E.querySelector('.o9m'),b:E.querySelector('.o9b'),bs:E.querySelector('.o9b span'),u:E.querySelector('.o9u')};S.L={};soz(T('Basılı tut, ip insin. Bırakınca bekler.','Hold to lower the rope. Let go and it waits.'));dug(T('Basılı tut','Hold'));save();sfx('chain');return true;}
 const soz=m=>{if(S.L.m!==m){S.L.m=m;S.e.m.textContent=m;S.e.m.classList.remove('yn');void S.e.m.offsetWidth;S.e.m.classList.add('yn');}};
 const dug=m=>{if(S.L.b!==m){S.L.b=m;S.e.bs.textContent=m;}};
 function temizle(){if(S.obj){KB961.G.g.remove(S.obj);S.obj=null;}KB961.katmanKapat();S.st=0;S.e=null;KB961.ip(1.1);}
 function bitir(m){if(!S.st)return;temizle();if(m)msg(m);}
 /* kıpırtı: ritmi avın kendisini söyler */
 const RITIM={eser:p=>{const q=p%1.15;return q<.5?Math.sin(q/.5*Math.PI):0;},mektup:p=>{const q=p%.95;return q<.09||q>.2&&q<.29?.45:0;},yaratik:p=>Math.min(1,Math.abs(Math.sin(p*13.7)+Math.sin(p*23.1)*.8)*.8)};
 const HIS={eser:T('Bir şey ağır ağır asıldı…','Something leans on the rope, slowly…'),mektup:T('İki kısa tık…','Two short taps…'),yaratik:T('İp delirdi!','The rope has gone mad!')};
 function sec(){const q=S.d/S.M,r=R0(),x=Math.random();const w={eser:.42,mektup:r.mk<MEK.length?.3:0,yaratik:NET.on?0:.14+.2*q};const top=w.eser+w.mektup+w.yaratik;let y=x*top;for(const k in w)if((y-=w[k])<0)return k;return 'eser';}
 const sesT=(f,d,v,f2,ty)=>KB961.ses(()=>tone(f,d,ty||'sine',v,f2,0,1));
 function tik(dt){const g=KB961.G,b0=KB961.bas();if(Z!==TOWN||P.dead||PANEL||Math.hypot(P.x-S.x,P.z-S.z)>1.1){bitir(T('İpi bıraktın.','You let the rope go.'));return;}
  P.face=KB961.A+Math.PI;S.t+=dt;let tr=0;
  if(S.st===1){
   if(S.v){S.v.p+=dt;tr=RITIM[S.v.k](S.v.p);if(tr>.35&&!S.v.u){S.v.u=1;sesT(S.v.k==='eser'?70:S.v.k==='mektup'?620:R(160,320),S.v.k==='eser'?.4:.07,S.v.k==='eser'?.3:.1,S.v.k==='eser'?48:null,S.v.k==='yaratik'?'sawtooth':'sine');hap(S.v.k==='mektup'?12:26);}else if(tr<.1)S.v.u=0;
    if(b0&&S.v.p>.12&&S.v.bosta){tut();return;}if(!b0)S.v.bosta=1;
    if(S.v.p>S.v.sure){S.v=null;S.bek=R(1.8,3.6);S.n++;soz(S.n>=4?T('Aşağısı sustu. İpi topla ya da daha derine sal.','It has gone quiet down there. Pull in, or go deeper.'):T('Kaçtı. Bekle ya da daha derine sal.','Gone. Wait, or go deeper.'));dug(T('Basılı tut','Hold'));}}
   else if(b0&&S.d<S.M){S.d=Math.min(S.M,S.d+dt*(5+S.d*.16));S.a-=dt*7;S.bek=Math.max(S.bek,1.1);S.cl=(S.cl||0)-dt;if(S.cl<=0){S.cl=.16;KB961.ses(()=>nz(.03,2600,.05,6));}if(S.d>=S.M){soz(T('Kanca dibe değdi. Daha aşağısı mahzenin işi.','The hook has touched bottom. Further down is work for your feet.'));sesT(90,.3,.2,60);}}
   else if(S.d>5){if((S.bek-=dt)<=0&&S.n<5){const k=sec();S.v={k,p:0,sure:k==='yaratik'?1.9:2.7,u:0,bosta:!b0};soz(HIS[k]);dug(T('Asıl!','Pull!'));}else if(!S.L.s1){S.L.s1=1;soz(T('Bekle. İp kıpırdarsa asıl.','Wait. When the rope stirs, pull.'));}}}
  else if(S.st===2){/* çekiş: karşı koyduğunda bırak */
   S.dt-=dt;if(S.dt<=0){S.di=!S.di;const k=S.k;S.dt=S.di?(k==='yaratik'?R(.55,.95):k==='eser'?R(.9,1.3):R(.35,.6)):(k==='yaratik'?R(.6,1.1):R(1.1,1.9));if(S.di){soz(T('Karşı koyuyor, bırak!','It is fighting back, let go!'));hap(20);}else soz(T('Şimdi çek!','Now pull!'));}
   const h=S.di?1:0;S.dr+=(h-S.dr)*Math.min(1,dt*9);
   if(b0){S.d-=dt*(8.4-4.6*S.dr);S.a+=dt*8;S.ger+=dt*(.10+1.15*S.dr*(S.k==='yaratik'?1.15:S.k==='mektup'?1.35:1));S.cl=(S.cl||0)-dt;if(S.cl<=0){S.cl=.13;KB961.ses(()=>nz(.03,1700,.06,6));}}else{S.d+=dt*(.5+1.5*S.dr);S.ger-=dt*.62;}
   S.ger=Math.max(0,S.ger);S.d=Math.min(S.M+2,S.d);tr=S.dr*.8+S.ger*.4;
   if(S.ger>=1){KB961.ses(()=>{nz(.2,3200,.3,2,500);tone(320,.3,'triangle',.16,70);});shake(.25);hap(60);bitir();msg(`<b style="color:#e0a080">${T('İp koptu.','The rope snapped.')}</b> ${T('Aşağıda bir şey güldü.','Something laughed, far below.')}`);KB961.ip(.5);after(1.2,()=>{if(!S.st)KB961.ip(1.1);});return;}
   if(S.d<=0){cikar();return;}}
  /* sahne: ip, kol; HUD yalnız değişince ve saniyede en çok 15 kez */
  const L=S.st===3?0:Math.min(15,1.1+S.d*.62);if(S.st<3)KB961.ip(L,(Math.sin(S.t*41)*.05+Math.sin(S.t*17)*.05)*tr,Math.cos(S.t*37)*.05*tr);KB961.kol(S.a);
  if((S.h=(S.h||0)-dt)<=0&&S.e){S.h=.066;const y=S.d/(S.M+2),k=Math.round(y*100);if(S.L.y!==k||tr>.05){S.L.y=k;S.e.i.style.transform=`scaleY(${Math.max(.01,y).toFixed(3)})`;S.e.k.style.transform=`translate(${(Math.sin(S.t*47)*7*tr).toFixed(1)}px,${(y*S.e.u.clientHeight+Math.sin(S.t*31)*4*tr).toFixed(1)}px)`;}
   const dd=Math.round(S.d);if(S.L.d!==dd){S.L.d=dd;S.e.d.textContent=dd;}if(S.st===2){const gg=Math.round(S.ger*40);if(S.L.g!==gg){S.L.g=gg;S.e.ti.style.transform=`scaleX(${(gg/40).toFixed(3)})`;}S.e.t.classList.toggle('uy',S.ger>.68);S.e.b.classList.toggle('dur',!!S.di);}S.e.b.classList.toggle('bas',b0);}}
 function tut(){S.k=S.v.k;S.v=null;S.st=2;S.di=false;S.dt=.9;S.dr=0;S.ger=0;S.der=S.d;S.e.t.hidden=false;soz(T('Tuttun! Çek, ama gerilince bırak.','Hooked! Wind it in, and ease off when it strains.'));dug(T('Çek','Wind'));shake(.12);hap(40);sfx('chain');}
 /* ---------- yukarı çıkan ---------- */
 const AMB={eser:()=>[[b,0,-.36,0,.5,.34,.36,0x5a3a22],[b,0,-.17,0,.54,.06,.4,0x3b3733],[b,0,-.36,.19,.1,.14,.03,0xb89b6a]],mektup:()=>[[c,0,-.34,0,.1,.3,.1,0x6f8f86],[c,0,-.14,0,.045,.14,.045,0x6f8f86],[c,0,-.05,0,.05,.05,.05,0x8a5a36],[c,0,-.36,0,.05,.22,.05,0xe4d6b0]]};
 function cikar(){S.st=3;S.t=0;KB961.katmanKapat();S.e=null;const k=S.k,g=KB961.G;if(k==='yaratik'){S.st=0;KB961.ip(1.1);yaratik();return;}
  const m=S.obj=new THREE.Mesh(KB961.boya(AMB[k](),.75),KIR718.mt());g.g.add(m);sfx('chest');S.st=3;}
 function sonTik(dt){S.t+=dt;const y=KB961.yT;if(S.t<1.1){const e=S.t/1.1,L=6-5.2*(1-Math.pow(1-e,2));KB961.ip(L,Math.sin(S.t*9)*.05*(1-e));S.obj.position.set(0,y-L,1.78);KB961.kol(S.a+=dt*8);}
  else if(S.t<1.75){const e=(S.t-1.1)/.65;KB961.ip(.8);S.obj.position.set(0,lerp(y-.8,.45,e*e)+Math.sin(e*Math.PI)*.7,lerp(1.78,-1.5,e));S.obj.rotation.x=-e*5;}
  else{const k=S.k,q=Math.min(1,S.der/S.M);const p={x:0,z:0};S.obj.getWorldPosition(VV);p.x=VV.x;p.z=VV.z;smoke(p.x,.1,p.z,6);shake(.12);sfx('step');temizle();k==='mektup'?mektup():eser(p,q);}}
 const VV=new THREE.Vector3();
 function kart(kucuk,bas,ic,alt,son){BOON_OPEN=true;modal(`<div class="rcw k962m" data-dur><small>${kucuk}</small><h3>${bas}</h3>${ic}${alt?`<p class="k962a">${alt}</p>`:''}<div class="row"><button type="button" class="btn pri">${T('Kapat','Close')}</button></div></div>`,E=>{E.querySelector('.btn.pri').onclick=()=>{BOON_OPEN=false;modalClose();son&&son();};});sfx('ui_open');}
 function eser(p,q){const r=R0(),kal=ESER.filter(e=>!r.es.includes(e[0]));if(kal.length&&(r.es.length===0||chance(.5))){const e=pick(kal);r.es.push(e[0]);const al=Math.round(PARA728.gelir(P.maxFloor||1)*.25);P.gold+=al;raf();save();stat('eser962');
    kart(T('Kuyudan çıktı','Out of the well'),e[1],`<p>${e[2]}</p>`,`${T('Konsey payını verdi','The Council paid your share')}: ${PARA728.yaz(al)}. ${T('Eser kuyunun yanındaki rafta.','It now stands on the shelf by the well.')} ${r.es.length}/${ESER.length}`,()=>{if(r.es.length===ESER.length)banner(T('Raf doldu','The shelf is full'),T('Artık dört ipin var','You now have four ropes'));});sfx('rare');return;}
  const f=seviye(),ra=Math.min(3,Math.max(1,rollRarity(.4+q*.9)));dropItem(makeGear(floorAlvl(f)+1,ra),p.x,p.z);if(chance(.35+q*.3))dropCur(rollCurrency(),p.x+.6,p.z+.3);msg(T('Kuyu, birinin düşürdüğünü geri verdi.','The well gave back what someone dropped.'));save();}
 function mektup(){const r=R0(),i=r.mk,m=MEK[i];if(!m)return;r.mk++;save();oku(i,()=>{if(r.mk===MEK.length){const n=P.name||'';banner(T('Son mektup','The last letter'),n);}});}
 function oku(i,son){const m=MEK[i];kart(`${T('Şişedeki kâğıt','Paper in a bottle')} · ${i+1}/${MEK.length}`,T('Aşağıdan bir mektup','A letter from below'),`<blockquote class="k962k">${esc(m[0])}<cite>${esc(m[1])}</cite></blockquote>`,'',son);}
 /* ---------- yaratık: kale kısa süreliğine savaş yeri olur ---------- */
 const SUR=[['ghoul',T('Kuyu Leşçisi','The Well Ghoul')],['crawler',T('Zincir Sürüngeni','The Chain Crawler')],['leech',T('Şişmiş Sülük','The Swollen Leech')],['brute',T('Dipten Gelen','The One from Below')],['fiend',T('İp Kemiren','The Rope Gnawer')]];
 /* yalnız beceri, düşman ve yol hesabı zindan sayılır; kare işleri (XTICK) ve ölüm ödülleri kalede kalır, böylece "kat temizlendi" gibi mahzen ödülleri doğmaz */
 const W={},kind=(k,f,t,a)=>{const o=TOWN.kind;TOWN.kind=k;try{return f.apply(t,a);}finally{TOWN.kind=o;}},sar=(k,f)=>function(){return Z===TOWN&&S.yar?kind(k,f,this,arguments):f.apply(this,arguments);};
 function kur(){W.us=useSkill;W.ue=updateEnemies;W.fl=updateFlow;W.ke=killEnemy;useSkill=W.us2=sar('dungeon',W.us);updateEnemies=W.ue2=sar('dungeon',W.ue);updateFlow=W.fl2=sar('dungeon',W.fl);killEnemy=W.ke2=sar('town',W.ke);}
 function sok(){if(useSkill===W.us2)useSkill=W.us;if(updateEnemies===W.ue2)updateEnemies=W.ue;if(updateFlow===W.fl2)updateFlow=W.fl;if(killEnemy===W.ke2)killEnemy=W.ke;}
 function yaratik(tur){if(S.yar||NET.on)return null;const f=seviye(),z=TOWN,q=tur?SUR.find(x=>x[0]===tur):SUR[Math.floor(Math.random()*SUR.length)],p=KB961.nokta(KB961.A+R(.5,.8),6.6),y=freeSpot(z,p.x,p.z)||p;
  const alv=z.alvl;z.alvl=floorAlvl(f);let e;try{e=spawnEnemy(z,q[0],y.x,y.z,2,{aggro:true});}finally{if(!e)z.alvl=alv;}if(!e)return null;e.name=q[1];e.rise=1;e.max*=1.5;e.hp=e.max;S.yar={e,alv,tir:1,t:0,ey:y,a:Math.atan2(y.x-K21.cx,y.z-K21.cz),st:0,kor:0};kur();e.rig.root.userData.k21=1;e.rig.root.position.set(0,-9,0);
  sfx('bell');after(.5,()=>sfx('roar'));shake(.5);banner(T('Kuyudan bir şey çıkıyor','Something is climbing out'),q[1]);halk();return e;}
 /* yakındaki halk kaçar; sonra kendi programına döner */
 function halk(){try{let n=0;for(const h of HK29.list){if(h.hid||h.talk||n>9)continue;const dx=h.x-K21.cx,dz=h.z-K21.cz,d=Math.hypot(dx,dz);if(d>12)continue;const k=(11+n%3*1.4)/(d||1);goal29(h,K21.cx+dx*k,K21.cz+dz*k);h.spd0962=h.spd;h.spd*=2.1;h.k962=1;n++;}S.kac=n;}catch(e){}
  try{const o=TL10.act.find(o=>o.kind==='guard'&&Math.hypot(o.x-P.x,o.z-P.z)<14);if(o){barkShow10(o);TL10.bark.textContent=T('Kuyudan uzak durun! Kapağı getirin!','Away from the well! Bring the lid!');}}catch(e){}}
 function donsun(){try{for(const h of HK29.list)if(h.k962){h.spd=h.spd0962||h.spd;h.k962=0;h.seg=-1;}}catch(e){}}
 function yarBitir(ka){const y=S.yar;if(!y)return;S.yar=null;sok();TOWN.alvl=y.alv;donsun();const e=y.e;if(!e.dead){const i=TOWN.enemies.indexOf(e);if(i>=0)TOWN.enemies.splice(i,1);TOWN.group.remove(e.rig.root);disposeRig(e.rig);}
  for(let i=TOWN.tele.length-1;i>=0;i--){const o=TOWN.tele[i];TOWN.group.remove(o.g);TOWN.tele.splice(i,1);}
  if(ka)msg(ka);save();}
 function tirman(dt){const y=S.yar;if(!y||!y.tir||Z!==TOWN)return;const e=y.e,r=e.rig.root;e.rise=1;
  /* duvara tutunup tırmanır, ağızda durur, atlar */const X=K21.cx,Zz=K21.cz,s0=Math.sin(y.a),c0=Math.cos(y.a),q=y.t;let R1=3.15,h;if(q<1.9){h=-7.5+q/1.9*8.4+Math.abs(Math.sin(q*7))*.18;}else if(q<2.45){R1=lerp(3.15,4.3,(q-1.9)/.55);h=lerp(.9,1.5,Math.min(1,(q-1.9)/.3));}else{const k=Math.min(1,(q-2.45)/.5),D=Math.hypot(y.ey.x-X,y.ey.z-Zz);R1=lerp(4.3,D,k);h=lerp(1.5,0,k*k)+Math.sin(k*Math.PI)*1.1;if(k>=1){e.rise=0;y.tir=0;h=0;shake(.45);sfx('slam');smoke(e.x,.1,e.z,10);ringFx(e.x,e.z,0xff8030,.4,3,.5);e.cd=.6;}}
   r.position.set(X+s0*R1,h,Zz+c0*R1);r.visible=true;e.rig.yaw.rotation.y=y.a;if(chance(dt*14))PA.emit(X+s0*R1,h+.4,Zz+c0*R1,R(-.4,.4),R(.2,1),R(-.4,.4),.6,.1,[[1,.45,.15]],1.5,1,0);}
 ON.add('enemies',tirman,0,'olta962');
 function yarTik(dt){const y=S.yar,e=y.e,r=e.rig.root;if(Z!==TOWN){yarBitir();return;}y.t+=dt;
  if(e.dead){if(!y.gn){y.gn=1;dropItem(makeGear(TOWN.alvl+1,2),e.x,e.z);}if(e.dead>1.5&&!y.od){y.od=1;const n=R0();n.av=(n.av||0)+1;msg(`<b style="color:#ffd9a0">${T('Kale nefesini bıraktı.','The keep breathes out.')}</b>`);yarBitir();}return;}
  if(y.tir){r.position.y=-9;return;}/* updateEnemies yükselen gövdeyi 0'da keser: asıl yer onun ardından yazılır */
  /* kuyudan çok uzaklaşırsa ya da çok sürerse döner */
  if(Math.hypot(P.x-K21.cx,P.z-K21.cz)>30||y.t>150)yarBitir(T('Yaratık kuyuya geri kaydı.','The creature slid back into the well.'));}
 ON.add('die',()=>{if(!S.yar||Z!==TOWN)return undefined;P.hp=Math.max(1,ST.maxHp*.35);P.ail.ign=0;P.ifr=1.5;ringFx(P.x,P.z,0xffc080,.4,4,.6);shake(.5);sfx('bell');yarBitir(T('Nöbetçiler mızraklarla araya girdi. Yaratık kuyuya döndü.','The guards stepped in with spears. The creature went back down.'));return true;},9000,'olta962');
 /* ---------- raf: meydanın batısında, çıkrığın gerisinde ---------- */
 let rf=null;function raf(){if(!TOWN||!TOWN.group)return;if(rf&&rf.parent)rf.parent.remove(rf);rf=null;const r=R0().es;if(!r.length)return;const S0=0x4a453e,S1=0x5c554b,D=[[b,0,.22,-.3,2.9,.44,.5,S0],[b,0,.12,.2,3.1,.24,.6,S1],[b,0,.47,-.3,3,.06,.58,S1]];
  r.forEach((k,i)=>{const e=ESER.find(q=>q[0]===k);if(!e)return;const ust=i<5,X0=-1.16+(i%5)*.58,Y0=ust?.5:.24,Z0=ust?-.3:.26;for(const g of e[3]()){const a=g.slice();a[1]=X0+a[1]*1.15;a[2]=Y0+a[2]*1.15;a[3]=Z0+a[3]*1.15;a[4]*=1.15;a[5]*=1.15;a[6]*=1.15;D.push(a);}});
  rf=new THREE.Mesh(KB961.boya(D,.6),KIR718.mt());rf.castShadow=true;rf.userData.k21=1;rf.userData.keep12=1;rf.position.set(21.4,0,31.6);rf.rotation.y=.22;TOWN.group.add(rf);rf.imza=r.length;
  if(!TOWN.raf962){TOWN.raf962=1;TOWN.inter.push({kind:'raf962',x:21.5,z:32.5,r:1.4,g:null,label:T('Eser Rafı','The Relic Shelf'),get hidden(){return !(P&&P.olta962&&R0().es.length);},act(){KB961.ac('olta');}});}}
 if(AK){KB961.ekle({id:'olta',sira:1,ikon:'in',ad:()=>T('İp salla','Let down a rope'),alt:()=>`${R0().ip} ${T('ip','ropes')}`,var:()=>true,html(){const r=R0(),m=ipMax();
    return `<div class="o962"><div class="o962a"><h4>${T('Kuyu oltası','Fishing the well')}</h4><p>${T('Basılı tut, ip insin. Kıpırtının ritmini dinle, sonra asıl: ağır ağır gelen eserdir, iki kısa tık mektup, delice çeken yaratık.','Hold to lower the rope. Read the rhythm, then pull: slow and heavy is a relic, two short taps a letter, frantic tugging a creature.')}</p><div class="o962i">${Array.from({length:m},(_,i)=>`<i class="${i<r.ip?'v':''}"></i>`).join('')}<small>${r.ip<m?T('Yeni bir kata her inişte bir ip geri gelir.','Each new descent brings back one rope.'):T('İplerin tam.','All ropes ready.')}</small></div><button type="button" class="btn pri" data-o962="git" ${r.ip?'':'disabled'}>${T('İpi sal','Let it down')}</button></div>
     <div class="o962r"><h4>${T('Raf','The shelf')} ${r.es.length}/${ESER.length}</h4><div>${ESER.map(e=>r.es.includes(e[0])?`<span class="v" title="${esc(e[2])}">${esc(e[1])}</span>`:`<span>···</span>`).join('')}</div>${r.mk?`<h4>${T('Mektuplar','Letters')} ${r.mk}/${MEK.length}</h4><div class="o962l">${MEK.slice(0,r.mk).map((_,i)=>`<button type="button" class="xwo" data-o962="m${i}">${i+1}</button>`).join('')}</div>`:''}</div></div>`;},
   bind(E){E.querySelectorAll('[data-o962]').forEach(q=>q.onclick=()=>{const v=q.dataset.o962;if(v==='git')basla();else{const i=+v.slice(1);closePanel();oku(i);}});}});
  /* ip iadesi: gerçek bir kata inince; aynı kata girip çıkmak saymaz */
  let sk=null;ON.add('floor',()=>{const z=Z;if(!z||!realFloor(z)||guestNet()||sk===z)return;sk=z;const r=R0();if(r.sf===z.floor)return;r.sf=z.floor;if(r.ip<ipMax())r.ip++;},-140,'olta962');
  let tt=0;XTICK.push(dt=>{if(!P||MODE!=='play')return;if(S.yar)yarTik(dt);if(S.st===3){if(Z!==TOWN)temizle();else sonTik(dt);}else if(S.st)tik(dt);if((tt-=dt)<=0){tt=1;if(Z===TOWN&&P.olta962&&(rf?rf.parent!==TOWN.group||rf.imza!==R0().es.length:R0().es.length))raf();}});}
 return{S,R0,ESER,MEK,basla,yaratik,eser,mektup,oku,bitir,tut,sec,raf,ipMax};
})();
