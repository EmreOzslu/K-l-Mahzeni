/* 766 · Az düşman, gerçek kavga (Emre, 23 Ara). 1–49 arası katlarda oda başına 10 kişilik yığın yerine 3–5 kişilik manga (1–30. katlarda 26 Ara'dan beri hiç kalabalık oda yok; dalga temizleme geç oyunda kalır).
   Kalkanlı önde, okçu arkada, çevik kanatta. Çevik bazen haberci olur: seni görünce kaçar, yetişirse uyuyan mangayı kaldırır.
   • Kat eskisi gibi kurulur, sonra fazlası çekilir: tohum, kimlik (nid) ve rastgele sırası bozulmaz; misafir çekilenleri 'es' ile siler (bal11 gibi).
   • Çekilenlerin tecrübesi, ganimeti ve iksir payı kalanlara eşit dağılır (kat toplamı aynı). Can payın 0,8 üssü kadar artar, tavanı 2,3 kat:
     alan becerisi kalabalıkta daha çok kişiye değdiği için tam pay katı uzatırdı. Vuruş en çok %22 sertleşir (önce yarısından az düşman, aynı vuruşla oda yarı tehlikeli kalıyordu). Kalkanı olmayan mangada öncüye kalkan verilir: önden yarı hasar, üç engelde kırılır.
   • 30. kattan sonra her katta bir ya da iki kalabalık oda olduğu gibi kalır (öfke zinciri ve alan becerileri için).
   Seçkin, bekçi, lord, uç soy, kavga grupları, patron değişmez; elle kurulu ilk iki katta yalnız oda başına 5 tavanı geçerlidir. Kapatma: Ayarlar ya da ?c766=0 */
const MNG766=(()=>{
 const T=(a,b)=>T16(a,b),CFG={min:1,erken:31,max:49,usCan:.8,maxCan:2.3,maxPay:5,hasar:.18,maxHasar:1.22,boy:[4,4,3,5,4],kalabalik:14,yol:46,hiz:1.12,sure:12};
 const on=()=>acik710(766)&&!(typeof SET!=='undefined'&&SET.manga766===false);
 const uygun=z=>!!(on()&&z&&z.kind==='dungeon'&&realFloor(z)&&!z.boss&&!z.hand557&&!z.prolog10&&!(NET.on&&!NET.host)&&(z.ff||z.floor)>=CFG.min&&(z.ff||z.floor)<=CFG.max);
 const hash=(a,b)=>{let h=Math.imul((a|0)^Math.imul(b+1,0x9e3779b1),0x85ebca6b);h^=h>>>13;return Math.imul(h,0xc2b2ae35)>>>0;};
 /* sıradan mı: bal11'in koruduğu herkes + bekçi, çağrılan, uç soy */
 const sirad=e=>!!e&&!e.dead&&tempoMob11(e)&&!e.guard&&!e.summon&&!e.k716&&!e.neutral&&!e.ally&&!e.mapBoss&&!e.champ&&!e.ev&&!e.breach;
 const rol=e=>{const a=e.d&&e.d.ai;return a==='slammer'?'on':a==='ranged'||a==='summoner'?(e.d.rig==='robe'?'destek':'arka'):a==='flank'||a==='leaper'||a==='blink'?'cevik':a==='exploder'?'patlar':'orta';};
 const SIRA=[['on','orta','cevik'],['arka','destek','patlar'],['cevik','orta','patlar'],['destek','arka','orta'],['patlar','orta','cevik']];
 /* n kişilik kadro: önce roller, kalan yer sırayla */
 function sec(L,n){const M=L.slice(),R=[];for(let i=0;R.length<n&&M.length;i++){let k=-1;for(const r of SIRA[i%5]){k=M.findIndex(e=>rol(e)===r);if(k>=0)break;}R.push(M.splice(k<0?0:k,1)[0]);}return R;}
 function cek(z,e){if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);e.dead=true;e.hp=0;e.cek766=1;}
 const icinde=(r,e)=>e.x>=r.x&&e.x<r.x+r.w&&e.z>=r.y&&e.z<r.y+r.h;
 function yerles(z,r,L,ox,oz){const cx=r.x+r.w/2+ox,cz=r.y+r.h/2+oz,s=z.start||{x:cx,z:cz-1};let dx=s.x-cx,dz=s.z-cz;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;const lim=Math.max(1.2,Math.min(r.w,r.h)/2-1.2);
  const n={on:0,arka:0,yan:0};for(const e of L){const q=rol(e);let f,y;if(q==='on'||q==='orta'){f=1.5;y=(n.on++%2?-1:1)*(n.on>1?1.2:0);}else if(q==='arka'||q==='destek'){f=-2;y=(n.arka++%2?-1:1)*1.1;}else{f=.2;y=(n.yan++%2?-1:1)*2.3;}
   f=Math.max(-lim,Math.min(lim,f));y=Math.max(-lim,Math.min(lim,y));const p=freeSpot(z,cx+dx*f-dz*y,cz+dz*f+dx*y);if(cellAt(z,Math.floor(p.x),Math.floor(p.z))!==0)continue;
   e.x=p.x;e.z=p.z;e.face=Math.atan2(dx,dz);e.tm.w=1e9;e.tm.wa=null;if(e.rig){e.rig.root.position.x=p.x;e.rig.root.position.z=p.z;if(e.rig.yaw)e.rig.yaw.rotation.y=e.face;}}}
 /* ---------- görünüş: kalkan ve haberci flaması, iki ortak geometri ---------- */
 let G=null;const geo=()=>G||(G={kalkan:KIR718.paint([[RG.box,0,0,0,.62,.86,.06,0x4a3a28],[RG.box,0,0,.04,.1,.86,.03,0x6a625a],[RG.box,0,.05,.04,.62,.08,.03,0x6a625a],[RG.box,0,.05,.07,.18,.18,.05,0x8a8276]]),
  flama:KIR718.paint([[RG.box,0,.55,0,.05,1.3,.05,0x4a3624],[RG.box,.24,.98,0,.44,.3,.03,0xa03a1c],[RG.box,.2,.78,0,.3,.1,.03,0x7a2a14]])});
 function giydir(e,k){if(!e.rig||!e.rig.yaw||e['g766'+k])return;const m=new THREE.Mesh(geo()[k],KIR718.mt()),s=e.d.sc||1;if(k==='kalkan')m.position.set(.1*s,.85*s,.55*s);else m.position.set(-.16*s,1.05*s,-.24*s);m.scale.setScalar(Math.max(.8,Math.min(1.25,s)));e.rig.yaw.add(m);e['g766'+k]=m;}
 /* ---------- kat ---------- */
 function kur(z){
  const O=[...new Set(z.rooms)],L=z.enemies.filter(sirad);const erken=(z.ff||z.floor)<CFG.erken;if(O.length<3||L.length<(erken?10:24))return null;const ilk=O[0],R=O.map((r,i)=>({r,i,m:[],s:0}));
  for(const e of L){let b=null;for(const o of R)if(icinde(o.r,e)){b=o;break;}if(b)b.m.push(e);}
  for(const e of z.enemies)if(!e.dead&&!sirad(e)&&!e.boss)for(const o of R)if(icinde(o.r,e)){o.s++;break;}
  const sd=z.seed||1,aday=R.filter(o=>o.r!==ilk&&o.r!==z.exitRoom&&o.m.length>=8).sort((a,b)=>hash(sd,a.i)-hash(sd,b.i)),kb=new Set(erken?[]:aday.slice(0,O.length>=12?2:1));/* erken katta kalabalık oda yok */
  const S={manga:[],kalabalik:kb.size,once:z.enemies.length,pay:1};let bas=0,kalan=0;const son=[],oda=new Set();
  for(const o of R){for(const e of o.m)oda.add(e);if(o.r===ilk||o.m.length<4)continue;
   if(kb.has(o)){/* kalabalık oda: olduğu gibi, yalnız elle kurulu dev salonda tavan */for(const e of o.m.slice(CFG.kalabalik)){bas++;cek(z,e);}continue;}
   const al=o.r.w*o.r.h,q=al>420?3:al>200?2:1,uz=o.r.w>=o.r.h,ad=[];for(let k=0;k<q;k++)ad.push(o.r===z.exitRoom||o.s>2?3:CFG.boy[hash(sd,o.i*7+k)%5]);const n=ad.reduce((a,b)=>a+b,0);
   bas+=o.m.length;if(o.m.length<=n){kalan+=o.m.length;for(const e of o.m)son.push(e);continue;}
   const K=sec(o.m,n),kal=new Set(K);let c=0;ad.forEach((b,k)=>{/* roller mangalara dönüşümlü düşsün */const M=K.filter((_,i)=>i%q===k).slice(0,b);c+=M.length;const of=q>1?((k+.5)/q-.5)*(uz?o.r.w:o.r.h)*.8:0;yerles(z,o.r,M,uz?of:0,uz?0:of);if(M.length)S.manga.push(M);});
   for(const e of o.m)if(kal.has(e)){kalan++;son.push(e);}else cek(z,e);}
  /* oda dışında kalan tekler: üçte biri kalır */
  let t=0;for(const e of L)if(!oda.has(e)){bas++;if(t++%3===0){kalan++;son.push(e);}else cek(z,e);}
  z.enemies=z.enemies.filter(e=>!e.cek766);
  /* devasa katın uyuyan yedeği de aynı oranda paya katılır; katı yeniden doldurmasın */
  if(z.res10&&z.res10.length){bas+=z.res10.length;z.res10.length=0;}
  if(kalan&&bas>kalan){const pay=Math.min(CFG.maxPay,bas/kalan),can=Math.min(CFG.maxCan,Math.pow(pay,CFG.usCan)),h=Math.min(CFG.maxHasar,1+CFG.hasar*(pay-1));S.pay=pay;S.can=can;for(const e of son){e.max*=can;e.hp=e.max;e.dmg*=h;e.xpm=(e.xpm==null?1:e.xpm)*pay;e.pay766=pay;}}
  let hb=S.manga.length>2?Math.max(1,Math.min(5,Math.round(S.manga.length/3))):0;/* habercili manga sayısı */
  S.manga.forEach((M,k)=>{const f=M.find(e=>rol(e)==='on')||M.find(e=>rol(e)==='orta');if(f){f.kal766=1;giydir(f,'kalkan');}
   for(const e of M)e.mng766=k;if(hb>0&&(k+hash(sd,k))%2===0||hb>S.manga.length-k-1){const c=M.length>2&&M.find(e=>rol(e)==='cevik');if(c){hb--;c.hab766=1;c.aw622=1;c.name=T('Haberci','Herald')+' · '+c.name;giydir(c,'flama');}}});
  S.sonra=z.enemies.length;return z.mng766=S;}
 {const _sz=spawnZone;spawnZone=function(z){const r=_sz.apply(this,arguments);if(uygun(z))try{kur(z);}catch(e){console.warn('766',e);}return r;};}
 /* ---------- haberci ---------- */
 const HB={e:null,p:null,i:0,t:0,w:0,hd:-1,cd:0,son:null};
 function hedef(e){const S=Z.mng766;if(!S)return null;let b=null,bd=CFG.yol;S.manga.forEach((M,k)=>{if(k===e.mng766)return;let n=0,x=0,q=0;for(const o of M)if(!o.dead&&!o.aggro){n++;x+=o.x;q+=o.z;}if(!n)return;x/=n;q/=n;if(dist(x,q,e.x,e.z)<7)return;
   const d=dist(x,q,e.x,e.z);/* oyuncunun arkasındaki mangaya koşmaz */if(d<bd&&d<dist(x,q,P.x,P.z)+2){bd=d;b={k,x,z:q};}});return b;}
 function basla(e){if(HB.e||HB.cd>0||guestNet())return false;const h=hedef(e);if(!h)return false;let p=null;try{p=astar(e.x,e.z,h.x,h.z);}catch(_){}if(!p||!p.length)return false;
  HB.e=e;HB.p=p;HB.i=0;HB.t=CFG.sure;HB.w=.7;HB.hd=h.k;e.act=null;sfx('roar');try{ringFx(e.x,e.z,0xffc040,.3,2,.5);}catch(_){}msg(`<b style="color:#ffd070">${T('Haberci kaçıyor.','The herald is running.')}</b> ${T('Yetişirse uyuyanları kaldırır.','If it gets through, it wakes the sleepers.')}`);return true;}
 function bitir(){HB.e=null;HB.p=null;HB.cd=18;}
 function kos(e,dt,slow){HB.t-=dt;const p=HB.p;if(HB.t<=0||!p){bitir();return 0;}
  /* önce bağırır: oyuncuya tepki payı */if(HB.w>0){HB.w-=dt;e.face=Math.atan2(P.x-e.x,P.z-e.z);return 0;}
  while(HB.i<p.length&&dist(e.x,e.z,p[HB.i].x,p[HB.i].z)<.45)HB.i++;
  const M=Z.mng766&&Z.mng766.manga[HB.hd];let yak=HB.i>=p.length;if(!yak&&M)for(const o of M)if(!o.dead&&dist(o.x,o.z,e.x,e.z)<2.6){yak=true;break;}
  if(yak){let n=0;if(M)for(const o of M)if(!o.dead&&!o.aggro){o.aggro=true;o.aw622=1;o.tm.w=0;n++;try{ringFx(o.x,o.z,0xffc040,.3,1.6,.5);}catch(_){}}sfx('roar');if(n)msg(`<b style="color:#ff9070">${T('Haberci ulaştı.','The herald got through.')}</b> ${T('Uyandılar, geliyorlar.','They are awake and coming.')}`);bitir();return 0;}
  const q=p[HB.i],dx=q.x-e.x,dz=q.z-e.z,d=Math.hypot(dx,dz)||1,v=Math.min(4.3,Math.max(3,e.spd))*CFG.hiz*slow,s=Math.min(d,v*dt);moveEnt(e,dx/d*s,dz/d*s,e.r);e.face=Math.atan2(dx,dz);return v;}
 {const _ba=basicAI;basicAI=function(e,dt,d,dx,dz,slow){
  if(e.hab766&&on()){if(HB.e===e){if(e.ail&&(e.ail.stunned>0||e.ail.frozen>0))return 0;return kos(e,dt,slow);}
   if(!e.hs766&&!e.act){e.hs766=1;if(basla(e))return kos(e,dt,slow);}}
  return _ba.apply(this,arguments);};}
 ON.add('enemies',dt=>{if(HB.cd>0)HB.cd-=dt;const e=HB.e;if(!e)return;/* bütçe (621) habercinin karelerini atlamasın */if(HB.son!==Z||e.dead||P.dead){HB.e=null;HB.p=null;return;}e.lodSkip621=0;},6,'manga766');
 /* kat kurulurken eşya (sütun, sandık) çarpışması daha bilinmez: kat açılınca eşyaya denk gelen en yakın boş yere kayar */
 function ayikla(z){const S=z.mng766;if(!S)return 0;let n=0;for(const M of S.manga)for(const e of M){if(e.dead||!blocked(e.x,e.z,.35))continue;ara:for(let r=.5;r<=3.5;r+=.5)for(let a=0;a<6.28;a+=.52){const x=e.x+Math.cos(a)*r,q=e.z+Math.sin(a)*r;if(blocked(x,q,.4)||!losClear(x,q,e.x,e.z)&&r>1.5)continue;e.x=x;e.z=q;if(e.rig){e.rig.root.position.x=x;e.rig.root.position.z=q;}n++;break ara;}}return n;}
 /* erken kat: bütün katmanlar yerleştirdikten sonra hiçbir odada 5'ten çok düşman kalmaz; seçkinler ve bekçi önce tutulur, çekilenin payı odadakilere geçer */
 function tavan(z,uzak){if(!on()||!z||z.kind!=='dungeon'||z.boss||z.prolog10||z.train||!realFloor(z)||guestNet()||(z.ff||z.floor)>=CFG.erken)return 0;let n=0;const O=[...new Set(z.rooms)];
  for(const r of O){if(r===O[0]||uzak&&Math.hypot(r.x+r.w/2-P.x,r.y+r.h/2-P.z)<Math.max(r.w,r.h)/2+12)continue;const L=z.enemies.filter(e=>!e.aggro&&!e.dead&&!e.neutral&&!e.ally&&!e.amb10&&!e.dummy10&&icinde(r,e));if(L.length<=5)continue;L.sort((a,b)=>(b.guard?9:b.champ||b.lord?5:b.k716?1.5:b.rar||0)-(a.guard?9:a.champ||a.lord?5:a.k716?1.5:a.rar||0));
   const kal=L.slice(0,5),git=L.slice(5).filter(e=>sirad(e)||(e.rar||0)<2&&!e.guard&&!e.champ&&!e.lord&&!e.boss&&!e.summon&&!e.ev&&!e.breach&&!e.w4gate);if(!git.length)continue;for(const e of git){cek(z,e);n++;}const pay=Math.min(2.4,1+git.length/5);for(const e of kal)if(sirad(e)){e.max*=Math.pow(pay,.6);e.hp=e.max;e.xpm=(e.xpm==null?1:e.xpm)*pay;e.pay766=(e.pay766||1)*pay;}}
  if(n)z.enemies=z.enemies.filter(e=>!e.cek766);return n;}
 /* az düşman, çok akıl: 625'in yoğunluğu 5. katta .12 çıkıyor, kıskaç/siper/savunma/pusu 15. kata dek kapalı kalıyordu. 3. kattan başlayarak tabanı var; oyuncu zorlanınca yine iner. 6. kata kadar aynı anda en çok iki kişi vurur */
 if(typeof YZ625!=='undefined')ON.add('enemies',()=>{if(!YZ625.on()||!Z||Z.kind!=='dungeon'||!on())return;const f=Z.ff||Z.floor||1;if(f<3||f>=CFG.erken)return;const I=Math.max(0,Math.min(.72,.3+f*.018)-YZ625.str*.5);if(YZ625.I<I)YZ625.I=I;YZ621.tokBase=f<=6?2:YZ625.I>.7?4:3;},2,'akil766');
 /* 716 aileleri ve seçkin grupları 'floor'dan sonra eklenir: yükleme kartı kapanınca, sonra 12 sn boyunca saniyede bir yalnız uzak odalara bakılır */
 let tz=null,tt=0,ts=0;XTICK.push(dt=>{if(MODE!=='play'||!Z||HAZIR297.is())return;if(Z!==tz){tz=Z;tt=0;ts=0;}else if(tt>12||(ts-=dt)>0)return;else tt+=1;ts=1;try{tavan(Z,tt);}catch(e){console.warn('766 tavan',e);}});
 ON.add('floor',()=>{HB.e=null;HB.p=null;HB.cd=0;HB.son=Z;try{tavan(Z);ayikla(Z);}catch(e){console.warn('766',e);}},-40,'manga766');
 /* ---------- ödül ---------- */
 {const _el=enemyLoot08;enemyLoot08=function(e){const r=_el.apply(this,arguments);if(e&&e.pay766>1){const x=e.pay766-1;let n=Math.floor(x)+(chance(x%1)?1:0);while(n-->0)_el.call(this,e);}return r;};}
 ON.add('kill',e=>{if(!e||!(e.pay766>1)||!P)return;const x=e.pay766-1;if(P.flp)for(let f=0;f<2;f++){P.flp[f]=(P.flp[f]||0)+(e.rar===1?.4:.2)*x;while(P.flp[f]>=1){P.flp[f]-=1;if(P.fl[f]<P.flMax)P.fl[f]++;}}
  if(P.streakT>0)P.streakT=Math.max(P.streakT,4.6);
  /* öldürme sayan işler (günlük görev, Çukur) de payı görür: aynı oda aynı ilerleme */{const n=Math.floor(x)+(chance(x%1)?1:0);if(n>0){qProg('kill',n,e);if(RUN25.pit&&Z===RUN25.pit.z)RUN25.pit.k+=n;}}
  /* Altın Yağmuru Haftası öldürme sayısına bakar: çekilenlerin şansı da kalana geçer */if(SEAS===SEASON[1]&&!guestNet()&&chance(.03*x)){for(let k=0;k<5;k++)dropGold(Math.round(R(4,10)*(1+Z.alvl*.3)),e.x+R(-1.5,1.5),e.z+R(-1.5,1.5));sfx('coins');}
  if(HB.e===e){HB.e=null;HB.p=null;HB.cd=8;msg(`<b style="color:#b8e0a0">${T('Haberci sustu.','The herald is silent.')}</b>`);sfx('coin');dropGold(Math.round(6+(Z.ff||16)*1.5),e.x,e.z);}},0,'manga766');
 /* kalkan: ezicide engelleme 624'ün işi, burada yalnız kırıkken gizlenir */
 ON.add('preHit',(e,s,C)=>{const m=e&&e.g766kalkan;if(!m||!C)return;
  if(e.d.ai==='slammer'){const b=e.bl624||0;if(b===0&&e.kb766===2&&m.visible){m.visible=false;after(3.5,()=>{if(!e.dead)m.visible=true;});}e.kb766=b;return;}
  /* ezici olmayan öncünün kalkanı: önden yarı hasar, üçüncü engelde bir daha dönmemek üzere kırılır */
  if(!m.visible||e.act||e.ail&&(e.ail.stunned>0||e.ail.frozen>0)||Math.abs(angDiff(Math.atan2(P.x-e.x,P.z-e.z),e.face||0))>.9)return;const t=performance.now();C.m*=.5;if(t-(e.kt766||0)<180)return;e.kt766=t;
  sfx('clang');sparks(e.x+Math.sin(e.face)*.5,1.1,e.z+Math.cos(e.face)*.5,[[1,.85,.55]],LOW?4:8,3,.3,.08);
  if((e.kb766=(e.kb766||0)+1)>=3){m.visible=false;e.ail.stunned=Math.max(e.ail.stunned||0,.8);if(!HB.ks){HB.ks=1;msg(`<b style="color:#e8d0a0">${T('Kalkan kırıldı.','The shield broke.')}</b> ${T('Şimdi vur.','Strike now.')}`);}}},7,'manga766');
 {const _sh=setHTML;setHTML=function(){const a=!(SET.manga766===false);return _sh.apply(this,arguments)+`<div class="li"><span>${T('Az düşman, gerçek kavga','Fewer enemies, real fights')}<br><small style="opacity:.7">${T('Kapatırsan eski kalabalık döner. Yeni katta geçerli.','Off brings back the old crowds. Applies on a new floor.')}</small></span><button class="btn sm${a?' pri':''}" data-b766="1">${a?T('Açık','On'):T('Kapalı','Off')}</button></div>`;};}
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-b766]')){SET.manga766=SET.manga766===false;saveSet();renderPanel();}});
 return{CFG,kur,tavan,cek,rol,uygun,sirad,HB,basla,sec};})();
