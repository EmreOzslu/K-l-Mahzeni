/* 1154 · Boss dövüşü (Emre, 26 Ara: "gerçekten bir bossla dövüştüğümüzü hissettirmiyor… Dark Souls'taki düşmanlar gibi").
   Önce: patron oyuncuya yürüyor, 2 sn'de bir halka, yağmur ya da mermi saçıyordu; kılıcını hemen hiç kullanmıyordu.
   Şimdi: patron, lord, 25. kat muhafızı ve kat bekçisi (mini boss) aynı kuralla dövüşür:
     DOLAN  : 3–5 adımdan yüzünü sana dönüp çevrende döner, sırasını bekler;
     DİZİ   : 1–5 vuruşluk kombo. Her vuruşun ayrı hazırlığı var, adım atarak gelir, hazırlığın ilk %60'ında seni izler, sonra yönü kilitlenir;
     AÇIK   : dizinin sonunda soluklanır; bu pencerede %25 fazla hasar alır, duruşu da çabuk kırılır.
     Oku    : erken takla atana gecikmeli vuruş, iksir içene atılma, arkasına geçene dönerek savurma, uzakta durana atlayış.
   Eski alan hamleleri (d.pat) kalkmadı, seyreldi: uzakta ya da birkaç dizide bir gelir. Lord mekaniği (46) yarı sıklıkta; mühür totemi ve sütunu patronu en çok 6 sn korur.
   Süre: her dövüşün hedef süresi var (SURE). Güçlü takım süreyi kısaltır ama vuruşu en çok ×.35'e iner; çok geride kalana yardım eder. 50. kat 1031'in takviminde, saati yavaş akar.
   Alışma: canının %18'ini aynı elementle yiyen patron o elemente %9 direnç kazanır (en çok %36). Duruşu kırılınca kabuk çatlar, direnç sıfırlanır.
   Elle yazılmış bekçiler (1–2. kat, 557) kendi hamlesiyle kalır (can ×2.4); talim, düello, misafir dokunulmaz. Kapatma: SET.boss1154=false ya da ?c1154=0 */
const BOSS1154=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(1154),on=()=>AK&&SET.boss1154!==false&&!(NET.on&&!NET.host),S={err:null,say:{},n:0,vur:0,isabet:0};
 const K=(t,o)=>[t,o],dus=h=>{S.err=S.err||String(h&&h.stack||h).slice(0,300);};
 /* ---------- duruşlar: vuruş anı klibin %62'si; bir klibin sonu ötekinin başı ---------- */
 const E1={aR:.55,aRz:.55,aL:-.7,chX:.3,chY:-.7,sp:-.15,lg:.25},E2={aR:-1.2,aRz:-.95,aL:-.5,chX:.28,chY:.62,sp:.15,lg:.25},E3={aL:.45,aR:.6,chX:.62,lg:.42,hd:.2,y:-.08};
 Object.assign(ANIMS,{
  b54_sag:[K(0,{}),K(.3,{aR:-1.9,aRz:-.8,aL:-.6,aLz:.35,chX:-.05,chY:.7,sp:.2,lg:.15,e:'out'}),K(.55,{aR:-2.2,aRz:-1,aL:-.5,chX:.02,chY:.85,sp:.25,lg:.2}),K(.63,{aR:-.6,aRz:.35,aL:-.9,chX:.3,chY:-.5,sp:-.1,lg:.28,fw:.12,e:'snap'}),K(1,E1)],
  b54_sol:[K(0,E1),K(.5,{aR:-.95,aRz:.95,aL:-.4,chX:.1,chY:-.95,sp:-.25,lg:.22,e:'out'}),K(.63,{aR:-1.35,aRz:-.7,aL:-.8,chX:.3,chY:.5,sp:.1,lg:.28,fw:.12,e:'snap'}),K(1,E2)],
  b54_ust:[K(0,{}),K(.36,{aL:-2.5,aR:-2.7,chX:-.28,hd:-.15,lg:.08,y:.05,e:'out'}),K(.56,{aL:-2.95,aR:-3.05,chX:-.36,hd:-.2,y:.08}),K(.63,{aL:.35,aR:.5,chX:.72,lg:.5,y:-.12,fw:.18,e:'snap'}),K(1,E3)],
  b54_gec:[K(0,{}),K(.2,{aL:-2.4,aR:-2.6,chX:-.25,lg:.1,e:'out'}),K(.44,{aL:-2.55,aR:-2.7,chX:-.28,chZ:.06,lg:.14}),K(.57,{aL:-3.05,aR:-3.15,chX:-.42,hd:-.25,y:.1}),K(.63,{aL:.4,aR:.55,chX:.8,lg:.55,y:-.14,fw:.2,e:'snap'}),K(1,E3)],
  b54_dur:[K(0,{}),K(.32,{aR:.85,aRz:-.25,aL:-1.25,chX:.2,chY:.75,lg:.45,y:-.08,e:'out'}),K(.55,{aR:1,aRz:-.3,aL:-1.35,chX:.25,chY:.85,lg:.55,y:-.12}),K(.63,{aR:-1.6,aRz:.1,aL:.35,chX:.5,chY:-.4,lg:.6,fw:.35,e:'snap'}),K(1,{aR:-1.2,aL:.3,chX:.4,chY:-.25,lg:.4})],
  b54_don:[K(0,{}),K(.42,{aR:-1.35,aRz:-1.1,aL:-1.2,aLz:.9,chX:.12,chY:.9,sp:.5,lg:.4,y:-.06,e:'out'}),K(.63,{aR:-1.4,aRz:-1.3,aL:-1.3,aLz:1.2,chX:.15,sp:-4.2,lg:.35,e:'snap'}),K(.8,{aR:-1.1,aRz:-1,aL:-1,aLz:.9,chX:.2,sp:-6.283,lg:.3}),K(1,{aR:-.3,aL:-.3,chX:.3,sp:-6.283,lg:.3})],
  b54_geri:[K(0,{}),K(.3,{lg:.5,chX:.3,y:-.1,aL:-.5,aR:-.6}),K(.7,{lg:.15,chX:-.12,y:.12,aL:-.9,aR:-.9}),K(1,{lg:.4,chX:.25,y:-.05})],
  b54_acik:[K(0,E3),K(.2,{aL:.15,aR:.5,chX:.55,lg:.5,hd:.35,y:-.1,e:'out'}),K(.45,{aL:.1,aR:.45,chX:.48,lg:.46,hd:.28,y:-.08}),K(.7,{aL:.14,aR:.48,chX:.54,lg:.48,hd:.34,y:-.1}),K(1,{})]});
 /* ---------- vuruşlar: [klip, biçim, hazırlık sn, hasar, adım, menzil, genişlik] ---------- */
 const V={sag:['b54_sag','kon',.72,1,1.5,3.7,2.1],sol:['b54_sol','kon',.5,.95,1.3,3.7,2.1],ust:['b54_ust','hat',.86,1.35,1.4,5,1.9],gec:['b54_gec','hat',1.3,1.55,1.6,5.4,2.1],dur:['b54_dur','hat',.82,1.3,5.6,8.4,1.4],don:['b54_don','cem',.68,1.05,0,3.9,0],
  hizS:['b54_sag','kon',.46,.72,1.2,3.4,1.9],hizL:['b54_sol','kon',.4,.72,1.2,3.4,1.9],ez:['b54_ust','cem',.98,1.45,.6,4.3,0],gol:['b54_gec','hat',1.45,1.4,1.2,5.2,2.2]};
 /* takımlar: [ad, vuruşlar, en az uzaklık, en çok uzaklık, evre, ağırlık] */
 const TK={
  kilic:[['uclu','sag sol ust',0,5,1,3],['bekle','sag gec',0,5,1,2],['mizrak','dur don',3.5,9,1,3],['agir','gec',0,5.5,1,1.4],['firtina','sag sol sag sol gec',0,5,2,2.4],['kovala','dur sag sol',4,10,2,2.4],['idam','don sag gec ust',0,5,3,2.6]],
  suzul:[['kesik','hizS hizL hizS',0,5,1,3],['dalga','hizS don',0,5,1,2],['yil','dur hizL',3.5,9,1,3],['bogus','hizS hizL gec',0,5,1,2],['girdap','don hizS hizL don',0,5,2,2.4],['derin','dur dur hizS hizL',3,10,3,2.6]],
  pence:[['ikili','sag sol',0,5,1,3],['ezme','sag ez',0,5,1,2],['atil','dur ez',3.5,9,1,2.6],['kok','sag sol ez',0,5,2,2.6],['kudur','sag sol sag sol don',0,5,3,2.6]],
  cekic:[['ors','ez',0,4.6,1,1.6],['dov','ust ez',0,5,1,3],['yarim','sag gec',0,5,1,2.6],['kapan','dur ez',3.5,9,1,2.2],['ocak','ust sag ez',0,5,2,2.6],['demir','sag gec ez gec',0,5,3,2.6]],
  asa:[['vurgu','sag dur',0,6,1,2.6],['tirpan','don hizL',0,5,1,2],['ayin','sag sol gec',0,5,1,2.4],['bozgun','hizS hizL don gec',0,5,2,2.6],['hukum','dur hizS hizL ez',2,9,3,2.6]],
  /* Vorh: 25. katta gölgesi (ağır, okunur), 50. katta kendisi (gölgeye batar, arkandan çıkar, zinciri uzar) */
  vorh:[['ferman','sag sol gec',0,5,1,3],['mizrak','dur sag',3.5,9,1,3],['sabir','gec gec',0,5.5,1,2],['taht','ust ez',0,5,1,2],['cenaze','sag sol don gec',0,5,2,3],['cagri','gol sag',2,10,2,2.2],['son','gol sol gec ez',0,10,3,3]],
  vorh2:[['ferman','sag sol ust gec',0,5,1,3],['mizrak','dur dur don',3.5,10,1,3],['golge','gol sag sol',2,11,1,2.6],['taht','hizS hizL ez',0,5,1,2.4],['cenaze','sag sol don gec ust',0,5,2,3],['pusu','gol don gol',0,11,2,2.6],['suru','dur sol sag gec',3,10,2,2.4],['kiyamet','gol hizS hizL don ez',0,11,3,3],['son','sag sol sag sol gec ez',0,5,3,3]],
  mini:[['iki','sag sol',0,4.6,1,3],['agir','sag gec',0,4.6,1,2.4],['atil','dur',3.2,8,1,2.4],['uc','sag sol ust',0,4.6,2,3]]};
 const TIP={king:'kilic',nun:'suzul',kok:'pence',smith:'cekic',bishop:'asa'},YAKIN={cleave:1,slam:1,charge:1,leap:1};
 const elle=e=>!!e.k557,mini=e=>!!(e&&e.guard&&!e.boss&&!elle(e)&&!e.summon),bizim=e=>!!(e&&!e.dead&&e.pvp==null&&!e.practice10&&!e.dummy10&&!e.uber12&&!e.ally&&e.rig&&(e.boss&&!e.summon||mini(e)));
 const olcek=e=>mini(e)?.86:Math.max(.9,Math.min(1.15,(e.d.sc||2)/2.1));
 const evre=e=>mini(e)?(e.hp<e.max*.5?2:1):e.hp<e.max*.22?3:e.hp<e.max*.5?2:1;
 const st=e=>e.b54||(e.mid&&(e.max*=CAN25,e.hp*=CAN25),e.lord&&(e.dmg*=yumusa(Z.ff||1)),e.b54={m:'dolan',t:1.1,L:null,i:0,yon:Math.random()<.5?1:-1,yt:0,son:'',ara:2,ic:0,alan:0});
 const yaz=k=>{S.say[k]=(S.say[k]||0)+1;};
 const takim=e=>mini(e)?'mini':e.mid?'vorh':son50(e)?'vorh2':TIP[e.t]||'kilic';
 /* ---------- seçim ---------- */
 function sec(e,b,d){const ev=evre(e),L=TK[takim(e)];let t=0;const A=[];for(const q of L){if(q[4]>ev||d<q[2]-.4||d>q[3]+1.2)continue;const w=q[5]*(q[0]===b.son?.25:1)*(q[4]===ev?1.35:1);t+=w;A.push([q,w]);}if(!A.length)return null;let r=Math.random()*t;for(const[q,w]of A){r-=w;if(r<=0)return q;}return A[0][0];}
 const arkada=e=>Math.abs(angDiff(Math.atan2(P.x-e.x,P.z-e.z),e.face||0))>2;
 function basla(e,b,L,ad){b.m='dizi';b.L=L;b.i=0;b.son=ad;b.bekle=0;yaz(ad);vurus(e,b);}
 function vurus(e,b){const k=b.L[b.i],v=V[k],m=mini(e),ev=evre(e),o=olcek(e),ilk=b.i===0;
  /* erken takla atan oyuncuya gecikme: son vuruşları boşa çıkardıysa ara sıra uzatır */
  let w=v[2]*(ev===3?.88:ev===2?.94:1)*(ilk?1.08:1)*(m?1.12:1);if(b.bos>=2&&Math.random()<.45){w*=1.32;b.bos=0;yaz('gecikme');}
  const dur=w/(m?.55:.62),act=m?(v[1]==='kon'?'swing':'slam'):v[0];enemyAct(e,act,dur);e.hitAt=2;if(e.rig&&!m)e.rig.vA=null;
  let a=arkada(e)&&ilk&&k!=='don'?e.face:Math.atan2(P.x-e.x,P.z-e.z),vurdu=0,adim=0,tt=null,bat=0;const R1=v[5]*o,x0=e.x,z0=e.z;
  const uyar=()=>{/* yön kilitlenince uyarı çizilir: kalan süre kadar */const kal=Math.max(.22,w-e.actT),ad=v[4],x=e.x+Math.sin(a)*(v[1]==='hat'&&k==='dur'?0:ad*.55),z=e.z+Math.cos(a)*(v[1]==='hat'&&k==='dur'?0:ad*.55),col=e.lord?e.lord.c:e.d.el==='cold'?0x50a0ff:e.d.el==='light'?0xc060ff:0xff4a20;
   const q={x,z,delay:kal,dmg:e.dmg*v[3]*(m?.95:.92),el:e.d.el,own:'e',src:e,col,cancelOnDeath:1,b54:1,onRes:()=>etki(e,k,v,a,R1)};
   if(v[1]==='kon')Object.assign(q,{shape:'cone',ang:a,arc:v[6],r:R1});else if(v[1]==='cem')Object.assign(q,{shape:'circle',r:R1});else Object.assign(q,{shape:'line',ang:a,len:R1,w:v[6]*o});tele(q);tt=Z.tele[Z.tele.length-1];b.tt=tt;b.vd=0;};
  e.onAct=(dt,at)=>{const kil=w*.6;
   if(!tt&&at<kil){const h=Math.atan2(P.x-e.x,P.z-e.z),dn=angDiff(h,a);a+=Math.max(-dt*4.4,Math.min(dt*4.4,dn));e.face=a;}
   /* gölgeye batar, arkandan çıkar: çıktıktan sonra tam uyarı süresi kalır */
   if(k==='gol'&&!bat&&at>=w*.2){bat=1;smoke(e.x,.5,e.z,LOW?6:12,null,1.2,1.1,SURFACE_HAZE276);const h=P.face+Math.PI,q=freeSpot(Z,P.x+Math.sin(h)*3,P.z+Math.cos(h)*3);if(q&&Math.hypot(q.x-P.x,q.z-P.z)<6){e.x=q.x;e.z=q.z;}smoke(e.x,.5,e.z,LOW?6:12,null,1.2,1.1,SURFACE_HAZE276);sfx('shield');a=e.face=Math.atan2(P.x-e.x,P.z-e.z);}
   if(!tt&&at>=kil)uyar();
   /* adım: hazırlığın sonuna doğru üstüne gelir, dürtmede vuruşla birlikte akar */
   const b0=k==='dur'?w*.86:kil*.7,b1=k==='dur'?w*1.12:w,hed=v[4]*o;if(at>b0&&adim<hed){const s=Math.min(hed-adim,hed*dt/Math.max(.05,b1-b0));adim+=s;if(k==='dur'||Math.hypot(P.x-e.x,P.z-e.z)>e.r+1.1)moveEnt(e,Math.sin(a)*s,Math.cos(a)*s,e.r);}
   if(!vurdu&&at>=w-.03){vurdu=1;sfx('swing');}
   /* zincir: vuruştan kısa süre sonra sonraki vuruş, klibin sonunu beklemez */
   if(at>=w+(m?.3:.2)&&b.i<b.L.length-1){bitir(b);b.i++;const dd=Math.hypot(P.x-e.x,P.z-e.z);if(dd>9)return acik(e,b,.5);vurus(e,b);}
   else if(at>=dur-.02){bitir(b);acik(e,b);}};
  S.vur++;}
 function bitir(b){if(!b.vd)b.bos=(b.bos||0)+1;else b.bos=0;b.tt=null;}
 function etki(e,k,v,a,r){if(e.dead)return;const agir=v[1]!=='kon';const x=e.x+Math.sin(a)*(v[1]==='cem'?0:2),z=e.z+Math.cos(a)*(v[1]==='cem'?0:2);
  if(agir&&k!=='dur'&&k!=='don'){sfx('slam');shake(mini(e)?.18:.34);smoke(x,.2,z,LOW?5:10,null,1,1.2,SURFACE_HAZE276);impactDecal(TEX.crack,x,z,mini(e)?2.6:4,0xffffff,.75,14);}
  else sparks(x,1,z,[[1,.88,.66],[1,.6,.3]],LOW?5:11,4,.35,.08);
  /* son evrede ağır vuruşun ardından küçük element izi kalır */
  if(!mini(e)&&evre(e)===3&&agir)elBurst(x,.3,z,e.d.el,1.1);}
 function acik(e,b,s){const n=b.L?b.L.length:1,ev=evre(e);b.m='acik';b.t=(s||(.95+n*.17)*(ev===3?.82:ev===2?.92:1)*(mini(e)?1.15:1));e.onAct=null;enemyAct(e,'b54_acik',b.t);e.hitAt=2;if(e.rig&&!mini(e))e.rig.vA=null;}
 /* okçu ve büyücü bekçi: uzaktan üçlü yelpaze, yakında kısa dizi */
 const atici=e=>mini(e)&&(e.d.ai==='ranged'||e.d.ai==='summoner');
 function yelpaze(e,b){b.m='dizi';b.L=['x'];b.son='yelpaze';yaz('yelpaze');let n=0;enemyAct(e,e.d.bow?'shoot':'cast',1.5);e.hitAt=2;const u=evre(e)>1?5:3;
  e.onAct=(dt,at)=>{if(at<.55)e.face=Math.atan2(P.x-e.x,P.z-e.z);if(!n&&at>=.82){n=1;sfx(e.d.bow?'swing':'fire');for(let i=0;i<u;i++)spawnProj({kind:e.d.proj||'arrow',x:e.x+Math.sin(e.face)*.6,z:e.z+Math.cos(e.face)*.6,y:1.2,ang:e.face+(i-(u-1)/2)*.2,spd:e.d.bow?10.5:7.5,life:2.4,own:'e',dmg:e.dmg*.7,el:e.d.el,src:e,r:.25});}if(at>=1.45)acik(e,b);};}
 /* ---------- kare ---------- */
 function kare(e,dt,d,dx,dz,slow){const b=st(e);
  if(e.ail&&(e.ail.stunned>0||e.ail.frozen>0)){b.m='dolan';b.t=.5;return 0;}
  if(e.act)return b.m==='dizi'?1.2:0;
  /* düşük kare hızında klip, son adımdan önce bitebilir: açık pencere yine açılır */
  if(b.m==='dizi'&&b.L){if(b.L[0]!=='x')bitir(b);acik(e,b);b.L=null;return 0;}
  if(b.m!=='dolan'){b.m='dolan';const ev=evre(e);b.t=(ev===3?R(.2,.6):ev===2?R(.35,.9):R(.6,1.3))*(mini(e)?1.25:1);b.yon=Math.random()<.7?b.yon:-b.yon;b.ara--;}
  b.t-=dt;b.yt-=dt;e.face=(e.face||0)+Math.max(-dt*7,Math.min(dt*7,angDiff(Math.atan2(dx,dz),e.face||0)));
  /* iksir içene atılır */
  const fl=P.fl?P.fl[0]+P.fl[1]:0;if(b.fl!=null&&fl<b.fl&&d>2.5&&d<9.5&&Math.random()<.75){b.fl=fl;yaz('iksir');basla(e,b,evre(e)>1&&!mini(e)?['dur','sol']:['dur'],'iksir');return 0;}b.fl=fl;
  /* dibinde arkasına geçen: döner savurur */
  if(d<e.r+2.6&&arkada(e)&&b.t<.9){basla(e,b,mini(e)?['sag']:['don'],'arka');return 0;}
  if(b.t<=0){
   /* alan hamlesi: uzakta ya da birkaç dizide bir */
   if(!mini(e)&&e.d.pat&&(b.ara<=0||d>9.5)){const L=e.d.pat.filter(p=>!YAKIN[p]&&p!==b.alan&&!(p==='summon'&&evre(e)===1));if(d>5&&e.d.pat.includes('leap'))L.push('leap','leap');const p=L.length&&pick(L);if(p&&doPattern(e,p,d,dx,dz)){b.alan=p;b.ara=evre(e)>1?RI(2,3):RI(3,4);b.m='alan';yaz('alan');return 0;}b.ara=1;}
   if(atici(e)&&d>3.6&&d<12&&b.son!=='yelpaze'){yelpaze(e,b);return 0;}
   const q=sec(e,b,d);if(q){basla(e,b,q[1].split(' '),q[0]);return 0;}b.t=.12;}
  /* ayak oyunu: menzile gir, çevresinde dön, dibindeyse yarım adım çekil */
  const los=true,hz=e.spd*slow,ist=atici(e)?5:mini(e)?2.9:3.9*olcek(e);
  if(d>ist+1.4){chase(e,dx,dz,d,hz*(d>7?1.35:1.05)*dt,los);return e.spd;}
  const s=hz*.52*dt,ux=dx/(d||1),uz=dz/(d||1),rad=d<ist-.9?-.55:d>ist+.5?.5:0;if(b.yt<=0){b.yt=R(1.2,2.6);if(Math.random()<.35)b.yon=-b.yon;}
  const x1=e.x,z1=e.z;moveEnt(e,(uz*b.yon+ux*rad)*s,(-ux*b.yon+uz*rad)*s,e.r);if(Math.abs(e.x-x1)+Math.abs(e.z-z1)<s*.2)b.yon=-b.yon;return e.spd*.5;}
 if(AK){
  /* patron: iç akış (evre, 625 arena ısısı, hamle saati) çalışır ama kendi hamlesini seçmez, yürümez */
  const _b=bossAI;bossAI=function(e,dt,d,dx,dz,slow){if(!on()||!bizim(e)||P.dead)return _b.apply(this,arguments);try{e.tm.pat=9;const r=_b.call(this,e,dt,Math.min(d,2.7),dx,dz,slow);if(e.phT>0||e.act||e.dead){if(e.phT>0&&e.b54)e.b54.m='evre';return r;}return kare(e,dt,d,dx,dz,slow);}catch(h){dus(h);return _b.apply(this,arguments);}};
  const _m=basicAI;basicAI=function(e,dt,d,dx,dz,slow){if(!on()||!mini(e)||!bizim(e)||P.dead)return _m.apply(this,arguments);try{if(e.act){e.actT+=dt;if(e.onAct)e.onAct(dt,e.actT);if(e.act&&e.actT>=e.actDur){e.act=null;e.onAct=null;}}return kare(e,dt,d,dx,dz,slow);}catch(h){dus(h);return _m.apply(this,arguments);}};
 }
 /* ---------- süre hedefi, açık pencere, alışma ---------- */
 const CAN25=18;/* 25. kat: canı 20. kat lordunun sekizde biriydi, 20 sn'de eriyordu; 20 ile 30 arasındaki eğriye oturur */
 /* lord hasarı 20→30. katta ×3,6 sıçrıyordu, oyuncu canı ×1,2 artıyor: derinde tek vuruş canın %27–40'ı */
 const yumusa=f=>f<=20?1:f<=30?lerp(1,.62,(f-20)/10):Math.max(.4,.62-(f-30)*.0147);
 const SURE={mini:20,lord:[[5,40],[15,50],[30,58],[45,68]],mid:75};
 const sure=e=>{if(mini(e))return SURE.mini;if(e.mid)return SURE.mid;const f=Z.ff||1,L=SURE.lord;let i=1;while(i<L.length-1&&f>L[i][0])i++;return lerp(L[i-1][1],L[i][1],clamp((f-L[i-1][0])/(L[i][0]-L[i-1][0]),0,1));};
 const son50=e=>e.boss&&!e.mid&&!e.lord&&PAT1031&&PAT1031.bizim(e);
 const carpan=(p,t,H)=>{const o=p-t/H;return o>.05?Math.max(.35,1-(o-.05)*4):o<-.12?Math.min(3.5,1+(-o-.12)*6):1;};
 const ELAD={phys:['fiziksel hasara','physical damage'],fire:['ateşe','fire'],cold:['soğuğa','cold'],light:['yıldırıma','lightning']};
 const ust=s=>{let k='phys',m=-1;if(s&&s.pk)for(const q in s.pk)if(s.pk[q]>m){m=s.pk[q];k=q;}return k;};
 if(AK){
  ON.add('preHit',(e,s,C)=>{if(!C||!on()||!bizim(e)||s&&s.cosm)return;const b=st(e);if(b.s0==null){b.s0=0;b.al={};b.dr={};}
   if(b.m==='acik'&&e.act)C.m*=1.25;if(!son50(e))C.m*=carpan(1-e.hp/e.max,b.s0,sure(e));
   const k=ust(s),r=b.dr[k]||0;if(r)C.m*=1-r;b.ek=k;},-1002,'boss1154');
  ON.add('hit',(e,s,d)=>{if(!on()||!(d>0)||!bizim(e)||!e.b54||!e.b54.al)return;const b=e.b54,k=b.ek||'phys';b.al[k]=(b.al[k]||0)+d;if(b.al[k]>e.max*.18&&(b.dr[k]||0)<.36){b.al[k]=0;b.dr[k]=Math.min(.36,(b.dr[k]||0)+.09);yaz('alisma');
    if(!b.dm||b.dm!==k){b.dm=k;const a=ELAD[k]||ELAD.phys;msg(`<b style="color:#e8b070">${esc(e.name||'')}</b> ${T(a[0]+' alışıyor. Duruşunu kır ya da başka element kullan.','is adapting to '+a[1]+'. Break its stance or switch elements.')}`);}}},-900,'boss1154');
  let bk=null;XTICK.push(dt=>{if(!on()||!Z||!Z.enemies||P.dead)return;for(const e of Z.enemies){const b=e.b54;if(!b||e.dead)continue;if(b.s0!=null)b.s0+=dt;
    /* duruş kırıldı: kabuk çatlar */if(e.brkT!==b.bk){b.bk=e.brkT;if(b.dr&&Object.keys(b.dr).length){b.dr={};b.al={};b.dm=null;msg(T('Kabuk çatladı. Direnci gitti.','The shell cracked. Its resistance is gone.'));}}
    if(e.lord&&e.lm>0)e.lm+=dt*.5;
    /* totem (46) ve mühür sütunları (13) yıkılana dek patron süresiz dokunulmazdı: 6 sn sonra kendiliğinden çöker (50. katı 1031 yönetir) */
    const M=son50(e)?null:[...(e.ltot||[]),...(e.bm&&e.bm.pil||[])].filter(p=>p&&!p.dead);if(M&&M.length){b.tot=(b.tot||0)+dt;if(b.tot>6){b.tot=0;for(const p of M){p.hp=0;killEnemy(p,null,{dx:0,dz:1,over:.1,el:'phys'});}msg(T('Mühür kendi ağırlığıyla çöktü.','The seal collapsed under its own weight.'));}}else b.tot=0;if(son50(e)&&PAT1031.S.e===e&&PAT1031.S.t>0)PAT1031.S.t-=dt*.55;}});
  ON.add('hurt',(d,src)=>{if(src&&src.b54&&src.b54.tt){src.b54.vd=1;S.isabet++;}},-54,'boss1154');
  /* ---------- mini boss kartı ---------- */
  /* elle yazılmış 1–2. kat bekçileri (557) kendi hamlesini korur, yalnız daha dayanıklıdır */
  XTICK.push(()=>{if(!on()||!Z||!Z.enemies||Z.d1154)return;if(!Z.hand557){Z.d1154=1;return;}for(const e of Z.enemies)if(e.guard&&e.k557&&!e.dead){Z.d1154=1;e.max*=2.4;e.hp*=2.4;}});
  /* 25. kat düellosu teke tektir: Vorh'un çevresindeki sıradanlar dövüşten önce kalkar (seçkin, etkinlik ve sandık bekçileri kalır) */
  XTICK.push(()=>{const m=on()&&Z&&Z.mid;if(!m||m.dead||Z.v1154||!Z.enemies)return;Z.v1154=1;let n=0;for(const e of Z.enemies)if(e!==m&&!e.dead&&!e.neutral&&!e.ally&&!e.boss&&!e.guard&&!e.champ&&!e.ev&&!e.breach&&!e.w4gate&&(e.rar||0)<2&&Math.hypot(e.x-m.x,e.z-m.z)<20){if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);e.dead=true;e.hp=0;e.sil1154=1;n++;}if(n)Z.enemies=Z.enemies.filter(e=>!e.sil1154);});
  let gz=null;XTICK.push(()=>{if(!on()||!Z||!Z.enemies||Z===gz||MODE!=='play')return;for(const e of Z.enemies)if(mini(e)&&!e.dead&&e.aggro&&Math.hypot(e.x-P.x,e.z-P.z)<11){gz=Z;const n=String(e.name||'').replace(/^Kat Bekçisi · /,'');banner(n,T('Kat Bekçisi · iniş yolunu tutuyor','Floor Warden · holds the way down'));sfx('roar');shake(.25);break;}});
 }
 return{AK,on,S,V,TK,SURE,bizim,mini,kare,sure,carpan,evre,sec,st};
})();
