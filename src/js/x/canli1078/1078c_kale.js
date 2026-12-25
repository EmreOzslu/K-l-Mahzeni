/* 1078c · Kalenin nabzı: mevsim, kül, ambar, kül öksürüğü ve kafesçilerin öfkesi. Hepsi birbirini besler.
   Mevsim   dört, onar gün: Yağmur (kül iner, tahıl iyi), Kül Kışı (ekin yok, sürü yavaş), Sis (öksürük yayılır), Kurak (kül uçuşur, tahıl bol).
   Kül      0–100. Her yeni derinlik ve her kazı kaleye kül çıkarır; süpürücüler ve yağmur indirir. Yükseldikçe sokaklarda yığın büyür: önce barakalar, sonra rıhtım, pazar, en son meydan.
   Ambar    0–100. Mevsim ve avladığın hayvan doldurur, 71 ağız boşaltır. Yirminin altı kıtlıktır.
   Öksürük  eşikli salgın: kül 40'ı geçmedikçe kendi söner, geçerse yayılır. Kalede kalabalık hastayken sen de kaparsın (3 kat, canın %8 az). Ölen, adı bilinen bir sakindir; kaleden gerçekten gider.
   Öfke     kayıp ekip, kıtlık, hastalık ve kül biriktirir. 65'te kafesçiler greve gider: kafes ücreti ×1,8, süpürücü durur, kazı ekibi inmez.
   Oyuncunun eli: süpürücü tut, kervan getirt, ilaç dağıt, talepleri karşıla ya da grev kırıcı tut (panel: 1078j). Sokaktaki yığın tek InstancedMesh, ışık yok. */
const KAL1078=(()=>{
 const C=CK1078,T=C.T,kl=C.kl;
 const MEV=[['Yağmur','Rains'],['Kül Kışı','Ash Winter'],['Sis','Fog'],['Kurak','Drought']],EKIN=[3.3,1.1,2.5,3.8],YEL=[-.55,.1,0,.42];
 /* öksürükten ölebilecekler: görev vermeyen, dükkân açmayan sakinler */
 const CAN=['Unn','Grima','Runa','Vem','Finna','Thora','Orm','Sander','Frode','Inga','Koll','Kaja'];
 const S={g:null,im:null,n:0,son:-1,t:1};
 function rec(){const r=C.rec();if(!(r.kul>=0))r.kul=14;if(!(r.amb>=0))r.amb=62;if(!(r.ofk>=0))r.ofk=18;if(!(r.has>=0))r.has=0;if(!(r.bag>=0))r.bag=0;if(!(r.mev>=0))r.mev=0;return r;}
 const grev=()=>{const r=P&&P.k1078;return !!(r&&r.grv&&C.dy());};
 const kitlik=()=>{const r=P&&P.k1078;return !!(r&&r.amb<20&&C.dy());};
 /* 728'e giden iki çarpan */
 function kafesCarp(){const kp=typeof KAPAK1103!=='undefined'?KAPAK1103.kafes():1;if(!C.dy()||!P.k1078)return C.on()?kp:1;const r=P.k1078;return (r.grv?1.8:1)*(r.amb<20?1.25:1)*(r.kul>60?1.15:1)*(C.yasa('kafes')?.5:1)*kp;}
 const pay=()=>!C.dy()?.1:C.yasa('pay5')?.05:C.yasa('supur')?.13:C.yasa('pay15')?.15:.1;
 function adim(r,g,x){rec();const m=Math.floor(g/10)%4;
  if(m!==r.mev){r.mev=m;C.yaz(['Yağmur başladı. Oluklardan gri su akıyor.','Kül Kışı geldi. Gökten yağan kar değil.','Sis çöktü. Kafesin ipi üç adım ötede kayboluyor.','Hava kurudu. Kül yerinde durmuyor.'][m],['The rains have begun. Grey water runs in the gutters.','Ash Winter is here. What falls from the sky is not snow.','Fog has settled. The cage rope vanishes three steps away.','The air has dried out. The ash will not lie still.'][m],'kule',2);}
  /* kül */
  const yeni=P.floor>(r.dip||0);let k=.16+YEL[m];if(yeni){r.dip=P.floor;k+=.55+P.floor*.006;}/* süpürücü ne kadar çok kül varsa o kadar çok kaldırır: denge kendi oturur */k-=grev()?0:.55*r.kul/26;if(C.yasa('supur'))k-=.6;if(C.yasa('kapak'))k-=.7;if(C.yasa('derin'))k+=.3;if(r.kur>0){r.kur--;k-=grev()?0:1.6;}
  const e=r.kul;r.kul=kl(r.kul+k,0,100);
  for(const[v,a,b]of[[30,'Kül barakaların eşiğini geçti. Sığınmacılar kapılarını içeri açıyor artık.','Ash has crossed the thresholds of the barracks. The refugees now hang their doors to open inward.'],[50,'Rıhtım küle gömülüyor. Balıkçılar ağlarını kaldırmadan önce silkeliyor.','The docks are going under ash. The fishers shake their nets before they lift them.'],[68,'Pazarın alt sırası kapandı. Tezgâhların yalnız tenteleri görünüyor.','The lower row of the market has closed. Only the awnings still show.'],[85,'Kül meydanda, kuyunun dibinde. Aşağısı yukarı çıktı.','The ash has reached the square, at the lip of the well. The depths have come up.']])if(e<v&&r.kul>=v)C.yaz(a,b,'kul',2);
  /* ambar */
  r.amb=kl(r.amb+EKIN[m]-3.05*(1-(HALK721.rec().olu.length)/90)-(r.kul>50?.6:0)-(C.yasa('karan')?.5:0)+(C.yasa('pay15')?1:0),0,100);
  if(r.amb<20&&!r.kit){r.kit=1;C.yaz('Ambarın dibi göründü. Agna ekmeği tartıyla kesiyor.','The granary floor is showing. Agna cuts the bread by weight.','kale',2);}else if(r.amb>38&&r.kit){r.kit=0;C.yaz('Kıtlık bitti. Fırından yeniden koku geliyor.','The famine is over. The bakery smells of bread again.','kale');}
  /* öksürük: eşikli yayılma */
  const N=71-HALK721.rec().olu.length,b=(.05+r.kul*.0052+(m===2?.045:0)+(r.amb<20?.05:0))*(C.yasa('karan')?.4:1);
  if(r.has<=0&&r.kul>26&&x()<.13){r.has=2+Math.floor(x()*2);/* her dalganın şiddeti ayrı: kimi beş yatakta söner, kimi kaleyi yatırır */r.vir=.9+x()*1.5;C.yaz('Barakalarda iki kişi öksürüyor. Odni bunu sevmedi.','Two people are coughing in the barracks. Odni does not like it.','salgin',1);}
  if(r.has>0){const S0=Math.max(0,N-r.has-r.bag),eski=r.has,yn=b*r.has*(S0/N)*1.25*(r.vir||1),iy=r.has*.165;r.has=kl(r.has+yn-iy+(x()-.5)*.6,0,N);r.bag=kl(r.bag+iy-r.bag*.008,0,N);if(r.has<.8)r.has=0;
   if(eski<14&&r.has>=14)C.yaz('Kül öksürüğü yayıldı. On dörtten fazla sakin yatakta.','The ash cough has spread. More than fourteen residents are bedridden.','salgin',2);
   if(eski>=14&&r.has<6)C.yaz('Öksürük çekiliyor. Geceler yine sessiz.','The cough is receding. The nights are quiet again.','salgin');
   if(r.has>9&&x()<r.has*.0065){const O=HALK721.rec().olu,L=CAN.filter(n=>!O.some(o=>o.n===n));if(O.filter(o=>o.s).length<5&&L.length){const n=C.sec(L,x);O.push({n,f:0,s:1,d:HALK721.friends(n)});r.ofk=kl(r.ofk+7,0,100);C.yaz(`${n} sabaha çıkmadı. Kül öksürüğü.`,`${n} did not live to see morning. The ash cough.`,'salgin',2);HALK721.hide();HALK721.grave();}}}
  else r.bag=kl(r.bag*.98,0,71);
  /* öfke ve grev */
  r.ofk=kl(/* sakin dönemde 18'e oturur, dert üst üste binince tırmanır */r.ofk+(18-r.ofk)*.075+(r.amb<20?3.1:0)+(r.has>14?1.1:0)+(r.kul>60?.9:0)+(C.yasa('kafes')?1.3:0)+(C.yasa('karan')?.7:0)+(C.yasa('derin')?.8:0),0,100);
  if(!r.grv&&r.ofk>=65){r.grv=g;C.yaz('Kafesçiler kolu bıraktı. Grim çıkrığın önüne oturdu: “Adam başı iki gümüş ve ölenlerin adı deftere.”','The cage crews have let go of the crank. Grim sat down in front of it: “Two silver a head, and the names of the dead in the ledger.”','grev',2);}
  else if(r.grv&&(r.ofk<36||g-r.grv>14)){const s=r.ofk<36;r.grv=0;if(!s)r.ofk=48;C.yaz(s?'Grev bitti. Kafes yine gıcırdıyor.':'Grev kendi yorgunluğundan bitti. Kimse kazanmadı.',s?'The strike is over. The cage creaks again.':'The strike ended of its own exhaustion. Nobody won.','grev',2);}}
 C.dgun('kale',20,adim);
 /* ---------- oyuncunun eli ---------- */
 const E={
  supur:{f:()=>Math.round(C.olcu()*.22),ok:()=>!grev()&&rec().kul>4&&!(rec().kur>3),yap(){const r=rec();r.kur=(r.kur||0)+6;return T('Arne ve Gyda altı kişi daha buldu. Altı gün gece de süpürecekler.','Arne and Gyda found six more hands. For six days they will sweep at night too.');}},
  kervan:{f:()=>Math.round(C.olcu()*.5),ok:()=>rec().amb<80,yap(){const r=rec();r.amb=kl(r.amb+26,0,100);r.ofk=kl(r.ofk-4,0,100);C.yaz('Parasını verdiğin kervan geldi: on iki çuval arpa.','The caravan you paid for has arrived: twelve sacks of barley.','kale');return T('Kervan yola çıktı bile. On iki çuval arpa.','The caravan is already on the road. Twelve sacks of barley.');}},
  ilac:{f:()=>Math.round(C.olcu()*.3),ok:()=>rec().has>0,yap(){const r=rec(),b=r.has*.55;r.has=r.has-b<.8?0:r.has-b;r.bag=kl(r.bag+b,0,71);r.ofk=kl(r.ofk-5,0,100);if(r.oks){r.oks=0;calcStats();}return T('Odni sabaha kadar şişe doldurdu. Yarısı ayağa kalktı bile.','Odni filled bottles until morning. Half of them are already up.');}},
  talep:{f:()=>Math.round(C.olcu()*.9),ok:()=>grev(),yap(){const r=rec();r.grv=0;r.ofk=12;C.yaz('Kafesçilerin taleplerini sen karşıladın. Grim kolu sana çevirtti.','You met the crews’ demands. Grim let you turn the crank yourself.','grev',1);if(typeof KON1078!=='undefined')KON1078.huy('torvek',2);return T('Grim avucuna tükürdü, elini uzattı. Kafes çalışıyor.','Grim spat in his palm and held it out. The cage is running.');}},
  kirici:{f:()=>Math.round(C.olcu()*.35),ok:()=>grev(),yap(){const r=rec();r.grv=0;r.ofk=56;r.krc=(r.krc||0)+1;C.yaz('Limandan grev kırıcı getirttin. Kafes dönüyor, kimse yüzüne bakmıyor.','You brought strikebreakers from the harbour. The cage turns. No one will look at you.','grev',1);if(typeof KON1078!=='undefined')KON1078.huy('torvek',-3);return T('Kafes dönüyor. Kolu çevirenlerin hiçbirini tanımıyorsun.','The cage turns. You know none of the men at the crank.');}}};
 function yap(k){const e=E[k];if(!e||!C.dy()||!e.ok())return false;const c=e.f();if(P.gold<c){sfx('ui_err');msg(`${T('Yetersiz','Not enough')}: ${PARA728.yaz(c)}`);return false;}P.gold-=c;const s=e.yap();sfx('gold');msg(s);save();return true;}
 /* ---------- sokaktaki kül ---------- */
 /* [x0,z0,x1,z1, bu mahallede yığın hangi külde başlar] */
 const MAH=[[4,44,20,58,8],[60,52,98,80,30],[60,13,98,33,48],[14,14,46,40,66]],YIG=[14,20,22,18];
 function kur(){const z=TOWN;if(!z||!z.group||!z.grid)return;if(S.im&&S.z===z&&S.im.parent)return;S.z=z;const rn=KSF950.RNG(1078),L=[];
  MAH.forEach((m,q)=>{for(let i=0,d=0;i<YIG[q]&&d<200;d++){const x=m[0]+rn()*(m[2]-m[0]),y=m[1]+rn()*(m[3]-m[1]);if(cellAt(z,x|0,y|0)!==0)continue;/* duvar dibi: komşusu dolu hücre */let dv=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(cellAt(z,(x|0)+a,(y|0)+b)!==0)dv++;if(!dv&&rn()<.8)continue;if(Math.hypot(x-K21.cx,y-K21.cz)<7.5||z.inter.some(n=>Math.hypot(n.x-x,n.z-y)<1.6))continue;L.push([x,y,m[4]+i/YIG[q]*20,.7+rn()*1.1,rn()*6]);i++;}});
  /* 1091: savruntu; eteği yere sıfırda oturur (yarım küre siyah etekli kaya gibi duruyordu) */const g=new THREE.RingGeometry(.001,1,14,5);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.min(1,Math.hypot(x,z)),a=Math.atan2(z,x),k=1+Math.sin(a*3)*.14+Math.sin(a*5+1)*.09,h=1-r*r;p.setXYZ(i,x*k,h*h*.30*(1+.22*r*Math.sin(a*2+r*5))-.012*r,z*k);}g.computeVertexNormals();{const c=new Float32Array(p.count*3),k=new THREE.Color(0x6e6862);for(let i=0;i<p.count;i++)c.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(c,3));}
  S.im=new THREE.InstancedMesh(g,KIR718.mt(),L.length);S.im.name='kul1078';S.im.userData.keep12=1;S.im.frustumCulled=false;S.im.receiveShadow=true;S.L=L;S.son=-1;z.group.add(S.im);}
 const M4=new THREE.Matrix4(),V=new THREE.Vector3(),Q=new THREE.Quaternion(),SC=new THREE.Vector3(),YY=new THREE.Vector3(0,1,0);
 function yig(){const k=C.dy()?rec().kul:0,q=Math.round(k*2);if(!S.im||S.son===q)return;S.son=q;S.n=0;S.L.forEach((o,i)=>{const b=kl((k-o[2])/22,0,1);if(b>0)S.n++;Q.setFromAxisAngle(YY,o[4]);const s=o[3]*b;M4.compose(V.set(o[0],b>0?.01:-9,o[1]),Q,SC.set(s+.001,Math.max(.001,s*(.6+k*.012)),s*.8+.001));S.im.setMatrixAt(i,M4);});S.im.instanceMatrix.needsUpdate=true;S.im.visible=S.n>0;}
 if(C.AK){
  PARA728.CR.kafes=kafesCarp;PARA728.CR.pay=pay;
  XTICK.push(dt=>{if((S.t-=dt||.016)>0)return;S.t=1.4;if(!P||Z!==TOWN)return;try{if(!S.im&&!(C.dy()&&P.k1078&&rec().kul>8))return;kur();yig();}catch(e){S.t=1e9;console.warn('1078 kül',e);}});
  /* öksürük sana da geçer: kaleden hasta hâlde inersin */
  XSTAT.push(add=>{const r=P&&P.k1078;if(r&&r.oks>0&&C.dy())add('lifeP',-8);});
  ON.add('floor',()=>{if(!C.dy()||!C.gercek(Z))return;const r=rec();if(r.oks>0&&r.okf!==Z.floor){r.okf=Z.floor;if(--r.oks<=0){calcStats();msg(`<i style="color:#b8a890">${T('Öksürüğün geçti.','Your cough has passed.')}</i>`);}}},-100,'kal1078');
  ON.add('bolge',(y,e)=>{if(!C.dy()||e!==TOWN||y===TOWN||!C.gercek(y))return;const r=rec();if(r.has<14||r.oks>0||r.okb===r.g)return;r.okb=r.g;if(Math.random()<r.has/90){r.oks=3;r.okf=y.floor;calcStats();after(3,()=>msg(`<b style="color:#c9b48a">${T('Kül öksürüğü','Ash cough')}</b> · ${T('kaleden kaptın: 3 kat canın %8 az. İlaç dağıtırsan seninki de geçer.','you caught it at the keep: 8% less life for 3 floors. Hand out medicine and yours clears too.')}`));}},0,'kal1078');
 }
 return{MEV,E,S,CAN,rec,grev,kitlik,kafesCarp,pay,adim,yap,kur,yig};
})();
