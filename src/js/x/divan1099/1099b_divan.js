/* 1099b · Divan'ın işleyişi ve kaledeki yüzü.
   Davalar  1097'nin iflası hırsızlığı, ağır kavgası yarayı, kaçmayan kavga katili cinayeti doğurur. Suçlanan her zaman suçlu değildir. Adlarda '@' oyuncu, '#' çarşıdır.
   Duruşma  açılan davaya oyuncu kaledeyken bakılır; gitmezse bir gün sonra onsuz karara bağlanır. Avluda üç yargıç, sanık ve seyirci toplanır.
   Hüküm    zindan (avludaki demir hücre, günler geçer), teşhir, sürgün, ip. Beraat eden de komşularını hatırlar: oylar 1097'nin bağlarına işlenir.
   Oyuncu   tezgâhtan çalabilir. Gören olursa kendisi yargılanır; gören olmazsa ertesi gün yerine bir başkası suçlanabilir. Hücredekini kaçırabilir. Mahkûm olup kaçarsa muhafız yakalar.
   Gerçek bazen günler sonra ortaya çıkar ve oyuncunun sözünün ağırlığını değiştirir. Kayıt P.k1099. Kapatma: ?c1099=0; ortak oyunda durur. */
PERSIST.push('k1099');
const DIVAN1099=(()=>{
 const T2=(a,b)=>T16(a,b),C=CK1078,Y=YER1097,G=Y.B,D=DAVA1099,AK=acik710(1099)&&Y.AK,EK=KATIL1094.ek,S={hu:null,hk:null,ds:null,tz:[],q:0,yk:0,soz:null};
 const on=()=>AK&&Y.on(),rec=()=>{const r=P.k1099||(P.k1099={});for(const k of['dv','es','tut'])if(!Array.isArray(r[k]))r[k]=[];if(r.gv==null)r.gv=50;r.no=r.no|0;if(!r.tz||typeof r.tz!=='object')r.tz={};return r;};
 const kisi=n=>G.B.get(n),bagi=(a,b)=>G.bag(Y.rec(),a,b)[0],L=()=>G.yas(),tut=n=>rec().tut.find(t=>t.n===n);
 const TUR={hirsiz:['hırsızlık','theft'],yara:['yaralama','wounding'],cinayet:['cinayet','murder']},CZ=[['beraat','acquitted'],['malı geri verecek','must return the goods'],['avluda teşhir','shown in the yard'],['demir hücre','the iron cell'],['sürgün','exile'],['ip','the rope']];
 const turAd=t=>T2(TUR[t][0],TUR[t][1]),cezaAd=c=>T2(CZ[c][0],CZ[c][1]);
 const gv=d=>{const r=rec();r.gv=D.kl(r.gv+d,5,100);};
 function ac(t,s,m,suclu,x,ek){const r=rec();if(r.dv.length>=2||r.dv.some(d=>d.s===s||d.m===s||(d.o&&ek&&ek.o))||(s!=='@'&&(tut(s)||Y.dokunma(s))))return null;const d=Object.assign({no:++r.no,t,s,m,d:suclu,k:D.kanit(t,suclu,x),y:[],g:C.rec().g},ek||{});/* yargıç avluya gelebilen biri olur */const V=L().filter(h=>HK29.by[h[0]]);d.y=D.yargic(V.length>9?V:L(),d,x);if(d.y.length<3)return null;r.dv.push(d);if(!d.o)C.yaz(`${s} ${TUR[t][0]} suçuyla Divan’a çağrıldı.`,`${s} was called before the Divan for ${TUR[t][1]}.`,'kale',2);return d;}
 /* suçlu değilse kim suçlanır: mağdurun sevmediği, parası az biri */
 function yanlis(m,x,haric){const R=Y.rec(),A=L().filter(h=>h[0]!==m&&h[0]!==haric&&h[4]!=='yasli'&&!tut(h[0])).map(h=>[h[0],-(m&&m!=='#'?bagi(m,h[0]):0)+(24-(R.v[h[0]]||0))+x()*40]).sort((a,b)=>b[1]-a[1]);return A.length?A[0][0]:null;}
 /* günlük */
 function gun(cr,g,x){const r=rec(),R=Y.rec(),O=Y.olu();
  for(const d of r.dv.slice()){if(O.has(d.s)||(d.m&&d.m!=='#'&&d.t!=='cinayet'&&O.has(d.m))){r.dv.splice(r.dv.indexOf(d),1);continue;}if(d.o?g-d.g>=2:g-d.g>=2){if(d.o){r.dv.splice(r.dv.indexOf(d),1);r.kac=g+7;gv(-15);C.yaz('Divan seni yokluğunda suçlu buldu. Muhafızlar adını biliyor.','The Divan found you guilty in your absence. The guards know your name.','kale',2);}else kapat(d,D.hukum(d,G.B,bagi,null),0,x);}}
  for(const t of r.tut.slice()){if(O.has(t.n)){r.tut.splice(r.tut.indexOf(t),1);continue;}if(g>=t.b){r.tut.splice(r.tut.indexOf(t),1);if(t.c===3)C.yaz(`${t.n} hücreden çıktı.`,`${t.n} was let out of the cell.`,'kale',1);}}
  if(r.kac&&g>=r.kac){r.kac=0;C.yaz('Muhafızlar seni aramayı bıraktı.','The guards have stopped looking for you.','kale',1);}
  /* gerçek ortaya çıkar */
  for(const e of r.es)if(!e.ac&&g-e.g>=3&&x()<.1){e.ac=1;const yan=(e.c>0)!==(e.d>0);if(e.d||!yan){if(e.taraf)gv(e.taraf*(e.d?-1:1)>0?9:-12);if(yan&&!O.has(e.s))C.yaz(`Yeni bir tanık çıktı: ${EK(e.s,'in')} suçu doğruymuş.`,`A new witness came forward: ${e.s} was guilty after all.`,'kale',1);}
   else{if(e.taraf)gv(e.taraf<0?9:-16);C.yaz(e.t==='cinayet'?`${e.s} suçsuzmuş. Bıçağı tutan başka bir elmiş.`:`${e.s} suçsuzmuş. ${e.t==='hirsiz'?'Mal başka bir evden çıktı.':'Vuran başkasıymış.'}`,`${e.s} was innocent.`,'kale',2);const t=tut(e.s);if(t&&t.c===3)r.tut.splice(r.tut.indexOf(t),1);}break;}
  if(r.es.length>24)r.es.splice(0,r.es.length-24);
  /* yeni davalar */
  if(r.tz.gun){const q=r.tz.gun;r.tz.gun=null;if(x()<.62){const s=yanlis(null,x);if(s)ac('hirsiz',s,'#',0,x,{ben:1});}}
  else if(R.ks&&Object.keys(R.ks).length){const s=Object.keys(R.ks)[0],m=R.ks[s];delete R.ks[s];if(!O.has(s))ac('cinayet',s,m,1,x);}
  else if(!r.dv.length&&x()<.17){const y=x();
   if(y<.62){const F=L().filter(h=>R.ifl[h[0]]||(R.v[h[0]]||0)<7),Z0=L().filter(h=>(R.v[h[0]]||0)>26);if(F.length&&Z0.length){const s=C.sec(F,x)[0],m=C.sec(Z0,x)[0];if(s!==m){const dg=x()<.66;const z=dg?s:yanlis(m,x,s);if(z){if(dg){const p=Math.min(14,R.v[m]);R.v[m]-=p;R.v[s]=(R.v[s]||0)+p;}ac('hirsiz',z,m,dg?1:0,x);}}}}
   else{const K=Object.keys(R.b).filter(k=>R.b[k][0]<=-45);if(K.length){let[a,b]=C.sec(K,x).split('|');if(x()<.5)[a,b]=[b,a];ac('yara',a,b,x()<.6?1:0,x);}}}}
 /* hükmü uygula. taraf: oyuncu lehte 1, aleyhte −1, yok 0 */
 function kapat(d,h,taraf,x){const r=rec(),R=Y.rec(),g=C.rec().g,i=r.dv.indexOf(d);if(i>=0)r.dv.splice(i,1);let c=h.c;if(!d.o&&(BAG1097.MUAF.includes(d.s)||kisi(d.s)[4]==='yasli'))c=Math.min(c,3);
  r.es.push({no:d.no,t:d.t,s:d.s,m:d.m,d:d.d,c,g,k:h.k,taraf:taraf||0,ben:d.ben||0,o:d.o||0,ac:d.o?1:0});if(d.o)return c;
  for(let j=0;j<3;j++)if(d.y[j]!==d.s){G.koy(R,d.s,d.y[j],h.o[j]?-22:14);if(d.m&&d.m!=='#'&&!Y.olu().has(d.m))G.koy(R,d.m,d.y[j],h.o[j]?8:-14);}
  if(c===1&&d.m!=='#'){const p=Math.min(10,R.v[d.s]||0);R.v[d.s]=(R.v[d.s]||0)-p;if(!Y.olu().has(d.m))R.v[d.m]=(R.v[d.m]||0)+p;}
  if(c===2)r.tut.push({n:d.s,c:2,b:g+2});if(c===3)r.tut.push({n:d.s,c:3,b:g+D.GUN[d.t]});
  if(c>3){const H=HALK721.rec();if(!H.olu.some(o=>o.n===d.s))H.olu.push({n:d.s,f:0,d:HALK721.friends(d.s),s:1,k97:c===4?3:4});HALK721.hide();HALK721.grave();}
  const ad=d.s;C.yaz(c?`Divan ${EK(ad,'i')} suçlu buldu: ${CZ[c][0]}.`:`Divan ${EK(ad,'i')} suçsuz buldu.`,c?`The Divan found ${ad} guilty: ${CZ[c][1]}.`:`The Divan found ${ad} not guilty.`,'kale',c>3?2:1);Y.tazele();return c;}
 /* ---------- hücre ve direk ---------- */
 const HY={x:20.5,z:32.5};let hy=null;const hucreYer=()=>hy||(hy=C.yer(TOWN,HY.x,HY.z,2.2)||{x:20.5,z:32.5});let dy=null;const direkYer=()=>dy||(dy=C.yer(TOWN,38.5,32.5,2)||{x:38.5,z:32.5});
 function hucreAg(p){const b=RG.box,c=RG.cyl,A=[[b,0,.09,0,2.5,.18,2.1,0x4a453d],[b,0,2.36,0,2.5,.14,2.1,0x33302c],[b,0,2.47,0,2.7,.1,2.3,0x2a2724],[b,0,1.25,-1,2.4,2.2,.12,0x2a2724]];for(let i=0;i<9;i++)A.push([c,-1.16+i*.29,1.24,1,.022,2.2,.022,0x1b1917]);for(const e of[-1,1])for(let i=0;i<7;i++)A.push([c,e*1.18,1.24,-.9+i*.3,.022,2.2,.022,0x1b1917]);A.push([b,0,1.2,1,2.4,.07,.07,0x1b1917],[b,.45,1.2,1.06,.2,.26,.08,0x6a5030],[b,-.6,.2,-.5,.9,.06,.6,0x6a5a3a]);return KIR718.ob(TOWN,KIR718.paint(A),p.x,0,p.z);}
 function direkAg(p){const b=RG.box,c=RG.cyl;return KIR718.ob(TOWN,KIR718.paint([[b,0,.12,0,1.7,.24,1.4,0x5a4632],[b,0,.27,0,1.5,.08,1.2,0x6a543c],[c,0,1.5,-.42,.09,2.5,.09,0x4a3624],[b,0,2.45,-.42,.9,.5,.06,0x7a684c],[b,0,2.5,-.38,.62,.05,.02,0x2a2018],[b,0,2.38,-.38,.5,.05,.02,0x2a2018],[RG.sph,.62,.3,.4,.09,.08,.09,0x7a3a26],[RG.sph,-.5,.3,.5,.08,.07,.08,0x8a8a4a]]),p.x,0,p.z);}
 const sok=o=>{if(!o)return;TOWN.group.remove(o.m);o.m.geometry.dispose();const i=TOWN.inter.indexOf(o.i);if(i>=0)TOWN.inter.splice(i,1);};
 function gorun(){const r=on()?rec():null,z=!!(r&&r.tut.some(t=>t.c===3)),t=!!(r&&r.tut.some(t=>t.c===2));
  if(z&&!S.hu){const p=hucreYer(),i={kind:'divan99',x:p.x,z:p.z+1.9,r:1.6,label:T2('Demir hücre · bak','Iron cell · look'),act(){PEN1099.ac('hucre');}};S.hu={m:hucreAg(p),i};TOWN.inter.push(i);}else if(!z&&S.hu){sok(S.hu);S.hu=null;}
  if(t&&!S.hk){const p=direkYer();S.hk={m:direkAg(p),i:null};}else if(!t&&S.hk){sok(S.hk);S.hk=null;}}
 const gunluk=o=>{if(!on()||!P.k1099)return null;const t=tut(o.n);if(!t)return null;const L0=rec().tut.filter(q=>q.c===t.c),i=L0.indexOf(t);if(t.c===3){const p=hucreYer();return[0,24,{t:'at',x:p.x+((i%3)-1)*.62,z:p.z-.1-(i/3|0)*.5,a:'idle',fx:p.x+((i%3)-1)*.62,fz:p.z+4,pl:'meydan'}];}const p=direkYer();return[8,20,{t:'at',x:p.x+(i%2?.4:-.05),z:p.z+.1,a:'idle',fx:p.x,fz:p.z+4,pl:'meydan'}];};
 /* ---------- duruşma ---------- */
 function masa(p){const b=RG.box,c=RG.cyl,A=[[b,0,.1,-1.7,5.4,.2,1.5,0x5a5348],[b,0,.62,-1.15,4.4,.09,.62,0x5e4630],[b,0,.36,-1.12,4.1,.5,.08,0x4a3626]];for(const x of[-2,0,2])A.push([b,x,.36,-1.15,.12,.5,.5,0x3e2d1e]);A.push([c,-.95,.72,-1.15,.09,.1,.09,0x8a7a58],[c,.95,.72,-1.15,.09,.1,.09,0x8a7a58],[b,.1,.69,-1.1,.5,.04,.34,0xb8a684],[b,0,.13,.9,1.1,.26,.9,0x4e483f]);for(const x of[-2.5,2.5])A.push([c,x,1.5,-2.2,.06,3,.06,0x4a3624],[b,x,2.35,-2.17,.75,1.25,.04,0x5c2a22],[b,x,2.4,-2.14,.3,.3,.03,0xb08a4a,0,.785]);return KIR718.ob(TOWN,KIR718.paint(A),p.x,0,p.z);}
 const BARK={sanik:[['Ben yapmadım. Yaptıysam da açtım.','I did not do it. And if I did, I was hungry.'],['Üçünüz de beni tanıyorsunuz.','All three of you know me.'],['Bitirin artık şunu.','Get it over with.']],yar:[['Kura bana çıktı, ben istemedim.','The lot fell to me. I did not ask for it.'],['Önce dinleyelim.','Let us hear it first.'],['Yarın aynı kuyudan su çekeceğiz.','Tomorrow we draw from the same well.']],halk:[['Kararı çoktan vermişler.','They made up their minds long ago.'],['Bugün o, yarın biz.','Them today, us tomorrow.'],['Susun, duyamıyorum.','Quiet, I cannot hear.']]};
 function topla(d){const p=C.yer(TOWN,30,38,3)||C.yer(TOWN,30,40,2);if(!p)return false;if(d.y.concat(d.o?[]:[d.s]).some(n=>!HK29.by[n]))return false;const m={},X=[-1.45,0,1.45],at=(x,z,fx,fz,a)=>({t:'at',x:p.x+x,z:p.z+z,a:a||'idle',fx:p.x+fx,fz:p.z+fz,pl:'meydan'});d.y.forEach((n,i)=>{m[n]=at(X[i],-1.85,X[i]*.3,3);});if(!d.o)m[d.s]=at(0,.95,0,-3);if(d.m&&d.m!=='#'&&HK29.by[d.m]&&!Y.olu().has(d.m))m[d.m]=at(-2.4,.7,0,-1);
  const H=HK29.list.filter(o=>!m[o.n]&&o.kind!=='kid'&&!['asci','sig'].includes(o.job)&&!tut(o.n)&&!o.talk).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z)).slice(0,5);H.forEach((o,i)=>{const w=.35+i*.6;m[o.n]=at(Math.cos(w)*3.5,1.5+Math.sin(w)*2,0,-1);});
  if(!Y.dik({tur:'dava',a:d.y[0],b:d.y[1],p,m,t:240,soz(i,t){const N=i%3===0&&!d.o?d.s:i%3===1?d.y[i%3===1?(i/3|0)%3:0]:H.length?H[(i*3)%H.length].n:d.y[2],o=HK29.by[N],q=BARK[N===d.s?'sanik':d.y.includes(N)?'yar':'halk'][(i/3|0)%3];if(o&&!(PANEL==='x'))bark29(o,T2(q[0],q[1]),4);}}))return false;
  const i={kind:'divan99',x:p.x+1.5,z:p.z+1.5,r:2.3,label:T2('Divan’ın önüne çık','Stand before the Divan'),act(){PEN1099.ac('dava',d.no);}};S.ds={no:d.no,m:masa(p),i,p};TOWN.inter.push(i);sfx('bell');msg(`<b style="color:#d4ba8a">${T2('Divan toplandı','The Divan is in session')}</b> · ${d.o?T2('Sanık sensin.','You are the accused.'):`${esc(d.s)}, ${turAd(d.t)}`}`);return true;}
 function dagit(){if(S.ds){sok(S.ds);S.ds=null;if(Y.S.tp&&Y.S.tp.tur==='dava')Y.bitir();}}
 /* ---------- tezgâh ---------- */
 const goren=()=>{const A=[];for(const o of HK29.list){if(o.hid||!o.vis)continue;const dx=P.x-o.x,dz=P.z-o.z,d=Math.hypot(dx,dz);if(d>8.5||!losClear(o.x,o.z,P.x,P.z))continue;const f=o.root?o.root.rotation.y:0,c=(Math.sin(f)*dx+Math.cos(f)*dz)/(d||1);if(d<2||c>.25)A.push(o);}return A.sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z));};
 function cal(i){const r=rec(),g=C.rec().g,x=Math.random;if(r.tz[i]===g)return;r.tz[i]=g;const W=goren(),u=Y.kur(10+x()*14);P.gold+=u;sfx('coins');r.cal=(r.cal|0)+1;
  if(W.length){const o=W[0];bark29(o,T2('Gördüm. Elini gördüm.','I saw that. I saw your hand.'),4);gv(-6);const d=ac('hirsiz','@','#',1,x,{o:1,t0:o.n,u});if(d){d.k=[0,1];msg(T2(`${esc(EK(o.n,'in'))} gözü üstündeydi. Divan’a çağrıldın.`,`${esc(o.n)} was watching. You are called before the Divan.`));}else{P.gold-=u;msg(T2('Geri koydurdular.','They made you put it back.'));}}
  else{r.tz.gun=1;msg(T2('Kimse görmedi. Yarın bir eksik sayacaklar.','No one saw. Tomorrow they will count one short.'));}save();}
 function tezgah(){for(const t of S.tz){const i=TOWN.inter.indexOf(t);if(i>=0)TOWN.inter.splice(i,1);}S.tz=[];if(!on())return;[0,2,3].forEach(k=>{const s=STALL29[k],p=C.yer(TOWN,s[0]+1.5,s[1]+1.2,1);if(!p)return;const it={kind:'divan99',x:p.x,z:p.z,r:1,label:T2('Tezgâhtan aşır','Steal from the stall'),get hidden(){return !on()||rec().tz[k]===C.rec().g||rec().dv.some(d=>d.o);},act(){cal(k);}};S.tz.push(it);TOWN.inter.push(it);});}
 /* ---------- hücre işleri ---------- */
 const bedel=t=>Y.kur(18+(t.b-C.rec().g)*7);
 function ode(n){const r=rec(),t=tut(n),m=t&&bedel(t);if(!t||t.c!==3||P.gold<m)return false;P.gold-=m;r.tut.splice(r.tut.indexOf(t),1);Y.rec().min=Object.assign(Y.rec().min||{},{[n]:C.rec().g});C.yaz(`${EK(n,'in')} cezasını sen ödedin.`,`You paid the fine for ${n}.`,'kale',1);Y.tazele();save();return true;}
 function kacir(n){const r=rec(),t=tut(n);if(!t||t.c!==3)return null;const w=HK29.list.filter(o=>o.kind==='guard'&&!o.hid&&Math.hypot(o.x-P.x,o.z-P.z)<11).length,ok=w===0||Math.random()<.35;if(!ok){gv(-12);const d=ac('hirsiz','@','#',1,Math.random,{o:1,kc:1});if(d)d.k=[1,0];save();return false;}r.tut.splice(r.tut.indexOf(t),1);const H=HALK721.rec();if(!BAG1097.MUAF.includes(n)&&!H.olu.some(o=>o.n===n)){H.olu.push({n,f:0,d:HALK721.friends(n),s:1,k97:2});HALK721.hide();}C.yaz(`Sabah hücre boştu. ${n} gitmiş.`,`In the morning the cell was empty. ${n} was gone.`,'kale',2);Y.tazele();save();return true;}
 /* kaçaksan muhafız yakalar */
 function yakala(){const r=rec();if(!r.kac)return;const o=HK29.list.find(o=>o.kind==='guard'&&!o.hid&&o.vis&&Math.hypot(o.x-P.x,o.z-P.z)<2.6);if(!o)return;const m=Math.min(P.gold,Y.kur(70));P.gold-=m;r.kac=0;gv(-5);bark29(o,T2('Dur. Kesen bende kalıyor.','Stop. I will take the purse.'),4);sfx('chain');msg(T2(`Yakalandın. Ceza: ${m} altın.`,`Caught. Fine: ${m} gold.`));save();}
 if(AK){
  C.gun('divan1099',70,gun);Y.EK.push(gunluk);
  ON.add('bolge',y=>{if(y===TOWN){S.bek=9;hy=dy=null;tezgah();}else dagit();},5,'divan1099');
  let son=null;XTICK.push(dt=>{if(Z!==TOWN||!P||!HK29.list.length||!(dt>0)||(S.q-=dt)>0)return;S.q=.5;if(son!==P){son=P;dagit();if(!S.tz.length)tezgah();S.bek=Math.max(S.bek||0,3);}gorun();/* hücredeki, bakılmıyorken yerine alınır; evden yürüyüp gelmez */if(on()&&P.k1099)for(const t of rec().tut){const o=t.c===3&&HK29.by[t.n],q=o&&gunluk(o);if(q&&!(Y.S.tp&&Y.S.tp.m[t.n])&&Math.hypot(o.x-q[2].x,o.z-q[2].z)>1.2&&(o.hid||Math.hypot(o.x-P.x,o.z-P.z)>12)){o.x=q[2].x;o.z=q[2].z;o.hid=false;o.hidAt=null;o.m='act';o.placed=1;o.seg=-2;}}if(!on()||MODE!=='play')return;yakala();if(S.ds&&!(Y.S.tp&&Y.S.tp.tur==='dava'))dagit();if(S.bek>0){S.bek-=.5;return;}
   const r=rec();if(!S.ds&&!Y.S.tp&&r.dv.length&&!(Y.rec().dg&&!Y.rec().dg.y)){const d=r.dv.find(q=>!q.gor)||null;if(d&&topla(d)){d.gor=1;save();}}});}
 return{AK,S,on,rec,ac,gun,kapat,topla,dagit,cal,goren,ode,kacir,bedel,gorun,tut,yakala,turAd,cezaAd,gv,kisi,bagi,yanlis,TUR,CZ,EK};
})();
