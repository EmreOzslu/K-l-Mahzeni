/* 1090d · İsimli kale sakinleri: beden, konuşma penceresinde görülen portredeki kişidir (assets/ui/npc-dialog-arc1). Saçı, sakalı, yaşı, başlığı, şalının rengi oradan okundu.
   Kurulum yükleme kartının altında (754); kart yoksa oyuncudan uzaktayken birer birer. Meydandaki eski devriyeler de nöbetçi zırhını giyer. */
const ESNAF1090=(()=>{
 const Z=TERZI1090,{LR,yon,mix,PI,hs,L}=Z,K=KADRO1090,{R,DR}=K,S={n:0,err:null,ad:[]};
 const SIYAH=[0x1c1410,0x54443a],KOYU=[0x34200f,0x74502e],KIZIL=[0x7a2e10,0xc06a30],SARI=[0x8a6234,0xd0a868],KIR=[0x5e574e,0xa8a094],AK=[0x9c968a,0xdcd6ca],BAKIR=[0x744018,0xb87c40];
 const E={
  vardek:{yas:.62,ten:0x9a6a48,sac:KIR,s:'kel',sakal:'tam',en:1.10,kilo:.3,dur:'kemer',zirh:R.zeytin,pel:[R.zeytin,1.05]},
  kell:{yas:.68,ten:0xc49070,sac:KIR,s:'kisa',sakal:'biyik',en:1.08,dur:'kol',gom:R.kul,yelek:DR.koyu,yt:'deri',yen:1,kolo:DR.orta,sal:['deri',DR.koyu,.20],tunik:R.toprak},
  garrod:{yas:.45,ten:0xc08058,sac:KIZIL,s:'kisa',sakal:'tam',en:1.20,kilo:.5,yen:.3,gom:R.ceviz,yelek:0,onluk:['deri',[0x3a2416,0x7e5636],.64],arac:['cekic','hammer work'],a:'hammer'},
  brann:{yas:.5,ten:0xcf9a76,sac:KOYU,s:'kel',sakal:'tam',kilo:1.0,en:1.06,gom:R.ham,yelek:R.kiremit,yen:1,onluk:['deri',[0x3e362e,0x7e7466],.56],dur:'bel',a:'wipe',arac:['fircap','wipe']},
  halvard:{yas:.55,ten:0xc88e68,sac:BAKIR,s:'uzun',sakal:'biyik',kilo:.7,en:1.16,gom:R.zeytin,yelek:DR.orta,yt:'deri',yen:1,sal:['deri',DR.orta,.22],konc:.34,dur:'kemer'},
  ziska:{yas:.5,ten:0xb88460,sac:KOYU,s:'daginik',sakal:'biyik',kilo:-.3,gom:R.keten,yelek:R.hardal,yen:1,yama:1,dur:'kavus',a:'count',arac:['kese','count']},
  rurik:{yas:.42,ten:0xb07850,sac:SIYAH,s:'kisa',sakal:'tam',kilo:.7,gom:R.ham,yelek:R.kiremit,tunik:R.kiremit,tuz:.40,yen:1,sal:['kat',R.pas,.24],bas:['bere','kat',R.hardal],a:'count',arac:['terazi','count idle'],dur:'kavus'},
  bjorvek:{yas:.68,ten:0xb8805c,sac:KIR,s:'daginik',sakal:'tam',gom:R.katran,yelek:DR.kara,yt:'deri',yen:1,konc:.38,pel:[R.civit,.92],sal:['kat',R.civit,.26],dur:'kol'},
  dorn:{yas:.35,ten:0xb88460,sac:SIYAH,s:'kisa',sakal:'tam',gom:R.kul,yelek:[0x33363a,0x7a8086],yt:'kat',yen:1,kolo:DR.koyu,sal:['bez',R.kiremit,.20],konc:.34,dur:'kemer',ok:1},
  edrun:{yas:.95,ten:0xc09474,sac:KIR,s:'uzun',sakal:'uzun',goz:0xc8ccd0,kilo:-.3,gom:R.toprak,yelek:0,yen:1,tunik:R.toprak,tuz:.66,sal:['bez',R.hardalk,.36],ut:1,egik:.12,dur:'baston',arac:['baston','idle']},
  aric:{yas:.2,ten:0xcfa07c,sac:SARI,s:'uzun',kir:.35,gom:R.ham,yelek:R.erik,yen:1,tunik:R.erik,tuz:.34,sal:['kat',R.erik,.20],ut:1,dur:'bel'},
  holt:{yas:.4,ten:0xb8a08c,sac:SIYAH,s:'daginik',kilo:-.4,gom:R.kul,yelek:R.katran,yen:1,sal:['kat',R.katran,.28,.3],bas:['kukuleta','kat',R.katran],kurek:1,egik:.06,dur:'fener',arac:['fener','idle']},
  kerrick:{yas:.12,ten:0xc89472,sac:SIYAH,s:'daginik',kilo:-.2,gom:R.ham,yelek:R.zeytin,yen:.6,aski:1,balta:1,konc:.32,dur:'kol'},
  mord:{yas:.62,ten:0x6a4630,sac:KIR,s:'kisa',sakal:'tam',gom:R.kul,yelek:0,yen:1,tunik:R.civit,tuz:.52,sal:['kat',R.civit,.30],bas:['kukuleta','kat',R.civit],dur:'fener',arac:['fener','idle']},
  velkren:{yas:.4,ten:0xc89c7c,sac:KOYU,s:'kisa',kilo:-.4,gom:R.kul,yelek:R.hardalk,yo:{ac:.16,uz:-.18},tunik:R.hardalk,tuz:.62,yen:1,sal:['deri',DR.koyu,.15],kem:{anahtar:1},dur:'okur',sol:'defter',arac:['kalem','idle']},
  rillik:{cocuk:1,yas:0,ten:0xc48e68,sac:KOYU,s:'daginik',gom:R.keten,yelek:0,tunik:R.hardalk,tuz:.18,yen:1,sal:['bez',R.toprak,.24,.6],canta:1,dur:'bel'},
  rhovan:{yas:.45,ten:0xb07a54,sac:KIR,s:'kisa',sakal:'keci',gom:R.ham,yelek:R.sarap,yen:1,kolo:DR.orta,tunik:R.sarap,tuz:.44,konc:.36,sal:['kurk',[0x4a3a28,0x9a8260],.18,.3],kem:{kese:1,bicak:1},ip:1,dur:'kemer'},
  ilka:{g:'f',yas:.2,ten:0xc48a64,sac:SIYAH,s:'orgu',gom:R.ham,etek:R.sarap,sal:['kat',R.sarap,.32],toka:1,yen:1,dur:'kavus'},
  ysolt:{g:'f',yas:.4,ten:0xc89470,sac:SIYAH,s:'orgu',gom:R.ham,etek:R.erik,sal:['kat',R.sarap,.30],toka:1,bas:['ortu','bez',R.hardal],yen:1,sise:1,a:'stir',arac:['kepce','stir'],dur:'kavus'},
  wenna:{g:'f',yas:.42,ten:0xc48a64,sac:SIYAH,s:'orgu',gom:R.keten,etek:R.zeytin,sal:['kat',[0x24361e,0x6a8450],.34],toka:1,yen:1,sise:1,a:'work',arac:['havan','work'],dur:'kavus'},
  morwen:{g:'f',yas:.85,ten:0xc09478,sac:KIR,s:'uzun',gom:R.katran,etek:R.katran,sal:['kat',R.sarap,.36],bas:['kukuleta','kat',R.kul],yen:1,dur:'kitap',sol:'kitap'},
  myrwen:{g:'f',yas:.15,ten:0xc08a66,sac:SIYAH,s:'orgu',gom:R.ham,izci:R.zeytin,sal:['kat',R.zeytin,.30,.25],bas:['kukuleta','kat',R.zeytin],yen:1,sargi:1,ok:1,dur:'sarin'},
  svala:{g:'f',yas:.75,ten:0xb88462,sac:KIR,s:'topuz',kilo:.4,gom:R.ham,etek:R.zeytin,onluk:['deri',[0x4a2e1a,0x8e6440],.60],sal:['bez',R.zeytin,.22],bas:['ortu','bez',[0x33421e,0x7a8a50]],yen:.6,dur:'bel',a:'groom',arac:['fircap','groom']},
  vesla:{g:'f',yas:.25,ten:0xc48e6e,sac:SIYAH,s:'uzun',gom:R.katran,izci:R.sarap,pel:[R.sarap,.95],sal:['kat',R.sarap,.28],bas:['kukuleta','kat',R.sarap],yen:1,dur:'kol'},
  signe:{g:'f',yas:.9,ten:0xc89a7c,sac:AK,s:'orgu',gom:R.ham,etek:R.erik,sal:['kat',[0x38304e,0x706890],.34],pel:[[0x38304e,0x706890],1.0],bas:['kukuleta','kat',[0x38304e,0x706890]],toka:1,yen:1,dur:'kitap',sol:'kitap'},
  sigrun:{g:'f',yas:1,ten:0xb89880,sac:AK,s:'orgu',gom:R.ham,etek:R.keten,sal:['bez',R.keten,.34],bas:['ortu','bez',R.keten],gerdan:1,egik:.16,yen:1,dur:'mizrak',arac:['asa','idle']},
  lenna:{g:'f',yas:.5,ten:0xc48a68,sac:SIYAH,s:'topuz',kilo:.9,gom:R.sarap,etek:R.sarap,onluk:['bez',R.keten,.60],bas:['ortu','bez',R.kul],yen:.6,dur:'bel',a:'work',arac:['fircap','work']}};
 /* portre → dikiş */
 function diz(e){return(Y,p)=>{const b=p.b,f=p.f,ka=p.ka,w=b.en;
  if(e.zirh){K.zirh(Y,p,{tab:e.zirh});}
  else if(e.izci){K.alt(Y,p,'kat',R.ceviz,DR.koyu,{konc:.34});Z.govde(Y,b,'bez',e.gom);K.kollar(Y,p,'bez',e.gom,1,{kol:DR.koyu});Z.etek(Y,b,'kat',e.izci,{uz:.36,gen:.215,n:18,s:4});Z.yelek(Y,b,'deri',DR.koyu,{uz:-.02,bag:1});Z.kemer(Y,b,DR.orta,{bicak:1,kese:1});}
  else if(ka)K.kadin(Y,p,{gom:e.gom,etek:e.etek,yen:e.yen,onluk:e.onluk?1:0,kem:e.kem});
  else K.erkek(Y,p,{gom:e.gom,yelek:e.yelek,yt:e.yt,yo:e.yo,yen:e.yen,kolo:e.kolo?{kol:e.kolo}:{},tunik:e.tunik,tuz:e.tuz,konc:e.konc,kem:e.onluk?{kese:0,bicak:0}:e.kem});
  if(e.onluk)Z.onluk(Y,b,e.onluk[0],e.onluk[1],{uz:e.onluk[2]});if(e.pel)Z.pelerin(Y,b,'kat',e.pel[0],{uz:e.pel[1],n:e.zirh?14:18});if(e.sal)Z.sal(Y,b,e.sal[0],e.sal[1],{len:e.sal[2],yir:e.sal[3]??.06,n:21});
  if(e.aski){Y.k('chest').m('deri',...DR.orta);for(const q of[-1,1])Y.boru([[q*.085*w,.10,.150],[q*.095*w,.36,.158],[q*.105*w,.56,.075],[q*.06,.44,-.145],[0,.12,-.150]],[[.013,.004],[.013,.004]],{n:4,s:9,bas:0,uc:0});}
  if(e.yama){Y.k('chest');[[-.9,.36,R.kiremit],[.95,.24,R.zeytin],[2.6,.30,R.ceviz]].forEach(([a0,y0,c])=>{Y.m('bez',...c);Y.yuz(2,2,(u,t)=>{const a=a0+.40*(u-.5);return[Math.sin(a)*.205*w,y0-.10*t,Math.cos(a)*(.150+.02*b.kilo),u===.5&&t===.5?.1:.8,1];});});}
  if(e.ut){/* sırtta lavta */Y.k('chest').m('deri',0x5a3418,0xa8703c);Y.top(.04,.20,-.215,.125,.165,.070,{n:10,m:7,rz:-.5});Y.m('kat',0xb08a50,0xd8b878);Y.top(.04,.20,-.262,.105,.145,.030,{n:10,m:5,rz:-.5});Y.m('deri',0x2a1a10,0x6a4a2c);Y.boru([[-.04,.34,-.235],[-.17,.58,-.225],[-.215,.665,-.235]],[[.020,.012],[.017,.012],[.024,.014]],{n:5,s:4});}
  if(e.ok){/* sadak */Y.k('chest').m('deri',0x3a2416,0x8a603a);Y.boru([[.13,.62,-.185],[.02,.30,-.200],[-.06,.08,-.195]],[.044,.050,.040],{n:8,s:4,uc:.2});for(let i=0;i<5;i++){const x=.135+(hs(i)-.5)*.045,z=-.185+(hs(i,3)-.5)*.045;Y.m('kat',0xa08a60);Y.boru([[x,.58,z],[x+.035,.735,z]],.0045,{n:3,s:1});Y.m('bez',i%2?0x9a3a28:0xb8b0a0);Y.boru([[x+.020,.665,z],[x+.036,.745,z]],[[.014,.002],[.012,.002]],{n:4,s:1});}}
  if(e.kurek){Y.k('chest').m('deri',0x4a321c,0x9a7446);Y.boru([[-.22,-.30,-.20],[.16,.70,-.205]],.014,{n:6,s:2});Y.m('demir',0x4a4642,0xa89e8c,-.8);Y.boru([[-.215,-.28,-.20],[-.255,-.39,-.20],[-.31,-.53,-.19]],[[.030,.012],[.085,.010],[.030,.006]],{n:6,s:4});}
  if(e.balta){Y.k('hips').m('deri',0x4a321c,0x9a7446);Y.boru([[.19,.12,-.05],[.205,-.36,-.10]],.0125,{n:5,s:2});Y.m('demir',0x4a4642,0xb8b0a0,-.9);Y.kutu(.192,.105,-.005,.010,.040,.062,{n:1,ust:1.1});}
  if(e.canta||e.sise||e.ip){Y.k('chest').m('deri',...DR.orta);Y.boru([[-.15*w,.55,.05],[-.05,.36,.155],[.10,.16,.158],[.19*w,-.02,.06]],[[.017,.004],[.017,.004]],{n:4,s:9,bas:0,uc:0});if(e.canta){Y.k('hips');Y.kutu(.205*w,-.08,.02,.040,.085,.105,{n:1,ust:.86});}
   if(e.sise){Y.k('hips');for(let i=0;i<3;i++){const a=.8+.30*i,x=Math.sin(a)*.20,z=Math.cos(a)*.165;Y.m('kabuk',[0x7a2a3a,0x2e6a5a,0xa07a28][i],0xe0d8c0,.3);Y.boru([[x,.055,z],[x,.0,z],[x,-.035,z]],[.010,.022,.017],{n:5,s:2});}}
   if(e.ip){Y.k('hips').m('sac',0x6a5230,0xb89a64);for(let i=0;i<2;i++)Y.halka(.205*w+.012*i,-.09,.01,.095,.013,{n:12,k:3,ry:PI/2,ov:1.15});}}
  if(e.toka||e.gerdan){Y.k('chest').m('demir',0x7a5c28,0xe8c470,-1);if(e.toka)Y.top(.055,.520,.135,.024,.024,.010,{n:7,m:3});else{Y.boru([[-.095,.585,.045],[-.055,.545,.110],[0,.530,.130],[.055,.545,.110],[.095,.585,.045]],[[.018,.005],[.018,.005]],{n:3,s:7});Y.top(0,.505,.140,.026,.026,.010,{n:7,m:3});}}
  if(e.sargi){Y.k('elbL').m('bez',...R.ham);for(let i=0;i<4;i++)Y.halka(0,-.03-.055*i,.0,.050-.003*i,.015,{n:7,k:3,rx:PI/2+.22*(i%2?1:-1)});}
  p.sapka=!!e.bas;const B=e.bas;if(B&&B[0]==='ortu'&&/orgu|uzun/.test(e.s)||!B||B[0]!=='ortu')K.basi(Y,p);if(e.zirh)Z.migfer(Y,f);if(B)Z[B[0]](Y,f,B[1],B[2],B[0]==='kukuleta'?{ol:1,ac:.84,siv:.035}:{});};}
 for(const n in E){const e=E[n],j='e_'+n;K.IS[j]=diz(e);K.KISI[n]={yas:e.yas,ten:e.ten,sacR:e.sac,s:e.s,sakal:e.sakal||'yok',kilo:e.kilo||0,en:e.en,goz:e.goz,kir:e.kir};K.DUR[j]=e.dur;K.EG[j]=e.egik??.01;if(e.arac)K.ELDE[j]=e.arac;if(e.sol)K.SOLDA[j]=e.sol;}
 const kim=(l,k0)=>{if(k0==='xs_tav')return'brann';const k=l&&npcPortrait233(l);return k&&E[k]?k:/rhovan/i.test(l||'')?'rhovan':'';};
 /* kasabadaki kurulu bedenler: hareketli listeden rig, en yakın etkileşimden isim */
 function liste(){const z=typeof TOWN!=='undefined'&&TOWN,O=[];if(!z||!z.anim)return O;const I=z.inter.filter(i=>i.kind==='npc'||i.kind==='npc2'||i.kind==='npc3'||i.kind==='selvi'||i.kind==='xs_tav');
  for(const a of z.anim){const r=a.t==='npc'&&a.r;if(!r||!r.root||!r.armL||r.p760||r.y1090)continue;const p=r.root.position,q=r.root.parent&&r.root.parent!==z.group?r.root.parent.position:null,x=p.x+(q?q.x:0),y=p.z+(q?q.z:0);let k='',m=5.5;for(const i of I){const n=kim(i.label,i.kind);if(!n)continue;const d=Math.hypot(i.x-x,i.z-y);if(d<m&&(i.kind==='npc'||i.kind==='xs_tav'||d<1.6)){m=d;k=n;}}if(k&&!O.some(o=>o.n===k))O.push({n:k,job:'e_'+k,rig:r,x,z:y});else if(!k)r.y1090=1;}
  if(typeof TL10!=='undefined')for(const o of TL10.act)if(!o.h29&&o.kind==='guard'&&o.rig&&o.rig.armL&&!o.rig.p760&&!o.rig.y1090)O.push({n:'Muhafız '+o.i,job:'nobet',dev:o,rig:o.rig,x:o.x,z:o.z});return O;}
 function giy(q){const e=E[q.n],o={n:q.n,job:q.job,kind:e?e.cocuk?'kid':'work':'guard',g:e&&e.g||'m',trait:'',k:q.n.length+q.n.charCodeAt(q.n.length-1),rig:q.rig,m:'act',a:'idle',ph:q.x*1.7%6,tp:0,vis:true,sabit:1,dev:q.dev||null,x:q.x,z:q.z,is:e&&e.a||''};q.rig.y1090=1;HALK1090.giy(o);if(q.rig.h1090){S.n++;S.ad.push(o.n);}}
 /* sabit duran esnaf: işini yapar, arada durur; oyuncu konuşunca ona döner ve konuşur. 760 zincirinin sonundan çağrılır */
 function adim(o,r,dt,s){if(!dt)return;o.tp+=dt;const sp=s&&s.spd||0;if(o.dev){o.m=sp>.12?'walk':'act';o.a='idle';}else{const k=(o.tp*.05+o.k*.31)%1;o.a=o.is&&k<.62?o.is:'idle';const d=typeof P!=='undefined'&&P?Math.hypot(P.x-o.x,P.z-o.z):99;o.talk=!!(typeof DLG!=='undefined'&&DLG.on&&d<4.2)||null;}HALK1090.poz(o,r,dt);}
 if(HALK1090.AK){const kur=()=>{const L=liste();if(!L.length)return;let q=L[0],m=1e9;for(const x of L){const d=Math.hypot(x.x-P.x,x.z-P.z);if(d>14&&d<m||m>1e8){if(d<=14&&m<1e9)continue;m=d;q=x;}}try{giy(q);}catch(e){S.err=String(e.stack||e);console.warn('1090 esnaf',e);}};
  let t=0;XTICK.push(dt=>{if((t-=dt)>0)return;t=.7;if(kasaba1090()&&!(typeof AKICI754!=='undefined'&&AKICI754.S.on))kur();});}
 /* yakındaki sakinin vurgusu (76): eski dış hat ince kumaşın içini dolduruyordu; artık kendi kenar ışığı parlar, ek çizim yok */
 if(HALK1090.AK&&typeof glObj76==='function'){const g0=glObj76;glObj76=function(it){if(it&&it._g76===undefined&&it.g){let m=null;it.g.traverse(o=>{if(!m&&o.name==='yontu760'&&o.material.k79)m=o;});if(m){let a=false;const K9=()=>m.material.k79&&m.material.k79.value;return it._g76=[{get visible(){return a;},set visible(v){a=v;const k=K9();if(k)k.w=it.kind==='selvi'?(v?6:2):1e-4;/* aura yalnız ana görev verende (Sigrun) */}}];}}return g0.apply(this,arguments);};}
 return{E,S,liste,giy,adim};
})();
/* yukarıda Z terzinin kısa adı: bölge dışarıdan sorulur */
function kasaba1090(){return typeof Z!=='undefined'&&Z===TOWN;}
