/* ================= V6-12 · Dört ayaklı beden ve yürüyüş (N06 · Anayasa adım 5) =================
   Sorun: 'beast' iskeleti kutu gövde + tek eklemli dört kutu bacaktı; ön iki bacak aynı fazda, arka ikisi karşı fazda sallanıyordu
   (gerçek hiçbir yürüyüş değil: tavşan sıçraması ile at arasında). Kasaba köpekleri, atlar, binekler ve 8 düşman türü bunu kullanıyor.
   Beden: iki plan.
     pati (köpekgil: kurt, tazı, köpek, sürüngen…): göğüs kafesi derin, karın içe çekik, kalça kaslı; ön bacak kürek-dirsek-bilek-pati,
       arka bacak uyluk-diz-topuk(hock)-pati (parmak üstünde basar); sivri kulak, uzun burun, ayrı alt çene, üç boğumlu kuyruk.
     toynak (geyik, yaban domuzu, at/binek): uzun ince bacak, toynak, uzun kalın boyun, uzun baş; boynuz (geyik), azı dişi (domuz), yele (at).
   Omurga iki parça (göğüs + kalça yarısı, ortada üst üste biner): yürürken yana dalga, dörtnalda bel bükülür.
   Yürüyüş (prosedürel; N06 "klip" yerine — Emre onayı bekler, alternatif V1-03 dış klip):
     adım (yavaş): yanal sıra sol arka → sol ön → sağ arka → sağ ön (çeyrek faz arayla), basma payı %62;
     tırıs (orta): çapraz çiftler birlikte (sol ön + sağ arka), basma %50;  dörtnal (hızlı, ≥3,6 m/sn): arka çift sonra ön çift, basma %40, bel bükülür.
     Basma evresinde ayak yerde kalır (kalça doğrusal geriye süpürür), salınımda eklemler katlanır (ön bilek ve arka topuk), geçişler yumuşak.
     Gövde iki kez iner-kalkar (dörtnalda bir kez ve öne-arkaya yalpalar), baş dengelenir (atta adımda baş sallanır), kuyruk gecikmeli dalgalanır,
     kulak seğirir, boşta koklar/etrafa bakar, ısırıkta çene açılır (hazırlık: çömel → atıl: gövde öne, baş uzanır → çene kapanır → toparlan).
   Bütçe: düşman ≤ 8 çç / ≤ 3000 üçgen; parçalar iskeletin kendi malzemeleri (fps17 malzeme başına birleştirir), 6 dilim (düşükte 5, binekte 8). */
const DR12={err:0,n:0};
function plan12(f){return f.antlers||f.tusks||f.t==='stag'||f.t==='charger'||(f.long&&f.mane!=null)?'toynak':'pati';}
/* z boyunca loft (önü +z): loft99 satırları [z, yarı genişlik, yarı yükseklik, aşağı kayma, karın şişkinliği, sırt şişkinliği] */
function zl12(key,R,s,o){return geo99('q12-'+key+'|'+s,()=>{const g=loft99(R,s,o);g.rotateX(Math.PI/2);g.computeBoundingSphere();return g;});}
/* -y boyunca uzuv (eklemden aşağı) */
function yl12(key,R,s){return geo99('q12-'+key+'|'+s,()=>loft99(R,s));}
/* plan ölçüleri (metre, gövde ölçeği öncesi) */
const Q12={
 pati:{y:.6,hd:[0,.8,.53],hx:-.08,
  rear:[[-.52,.03,.03,-.03],[-.48,.1,.11,-.01],[-.4,.145,.15,0,1.05,1],[-.3,.16,.165,.01,1.1,1],[-.18,.14,.15,-.015,.75,1],[-.04,.135,.155,-.005,.85,1],[.02,.137,.158,-.003,.88,1]],
  front:[[-.06,.135,.155,-.005,.85,1],[.06,.145,.18,.015,1.05,1],[.18,.16,.205,.035,1.15,1],[.3,.165,.2,.03,1.1,1],[.4,.15,.175,0,1.02,1.04],[.47,.12,.14,-.03],[.52,.08,.09,-.06],[.54,.03,.03,-.07]],
  head:[[-.13,.03,.03],[-.11,.085,.085],[-.05,.1,.095,0,1,1.05],[.02,.09,.085,.01],[.08,.06,.055,.03],[.15,.045,.04,.04],[.21,.038,.032,.045],[.24,.02,.018,.045]],
  jaw:[[-.02,.045,.018],[.06,.04,.016],[.15,.028,.012],[.2,.012,.008]],jy:-.055,nose:[0,-.035,.235,.022],eye:[.056,.03,.07,.017],
  neck:{a:.5,L:.26,R:[[.04,.05,.06],[0,.06,.07],[-.1,.075,.085],[-.2,.09,.1],[-.3,.05,.05]]},
  ear:{p:[.06,.075,-.05],R:[[.11,.003,.002],[.05,.022,.008],[0,.03,.01]],rz:.35,rx:-.15},
  F:{x:.1,z:.32,L:[.2,.2,.07],r:[.25,-.25,-.12],R:[[[.03,.045,.06],[-.02,.055,.07],[-.1,.048,.058],[-.2,.035,.04]],[[0,.035,.04],[-.05,.032,.036],[-.2,.022,.024]],[[0,.022,.024],[-.07,.02,.023]]]},
  H:{x:.1,z:-.34,L:[.22,.22,.15],r:[-.45,.9,-.45],R:[[[.03,.055,.075],[-.02,.065,.09,0,1,1.1],[-.1,.058,.078],[-.22,.035,.04]],[[0,.035,.04],[-.06,.04,.05,0,1,1.2],[-.22,.02,.025]],[[0,.022,.026],[-.15,.018,.02]]]},
  foot:[[-.025,.018,.018,-.004],[0,.028,.022],[.035,.03,.02,.004],[.055,.012,.012,.006]],fh:.022,
  tail:{p:[0,.07,-.5],n:3,L:.13,a:Math.PI/2+.35,R:[[.04,.032],[.03,.024],[.02,.014]]}},
 toynak:{y:.68,hd:[0,.98,.6],hx:.25,
  rear:[[-.52,.04,.04,-.02],[-.48,.12,.12,-.01],[-.4,.15,.16,0,1,1.04],[-.28,.155,.17,.01,1.02,1],[-.14,.15,.17,.01,1,1],[.02,.15,.175,.01,1.02,1]],
  front:[[-.06,.15,.175,.01,1.02,1],[.08,.155,.185,.02,1.08,1],[.2,.16,.19,.025,1.1,1.02],[.32,.155,.18,.015,1.06,1.06],[.42,.13,.16,0,1,1.08],[.49,.1,.12,-.02],[.53,.04,.04,-.03]],
  head:[[-.14,.03,.03],[-.12,.075,.085],[-.05,.09,.095,0,1,1.05],[.04,.075,.08,.02],[.14,.058,.062,.05],[.24,.052,.054,.068],[.3,.048,.048,.074],[.32,.024,.024,.075]],
  jaw:[[-.02,.04,.016],[.1,.035,.014],[.24,.028,.012],[.28,.012,.008]],jy:-.085,nose:[0,-.06,.315,.028],eye:[.07,.02,.02,.019],
  neck:{a:.62,L:.42,R:[[.04,.06,.07],[0,.065,.08],[-.18,.08,.1],[-.34,.1,.125],[-.44,.1,.12],[-.54,.05,.05]]},
  ear:{p:[.065,.07,-.08],R:[[.09,.003,.002],[.04,.02,.01],[0,.022,.012]],rz:.9,rx:-.2},
  F:{x:.1,z:.34,L:[.24,.24,.12],r:[.2,-.2,-.05],R:[[[.03,.05,.065],[-.02,.06,.075],[-.12,.048,.058],[-.24,.032,.036]],[[0,.032,.036],[-.06,.03,.034],[-.24,.02,.022]],[[0,.02,.022],[-.12,.018,.02]]]},
  H:{x:.1,z:-.36,L:[.26,.26,.18],r:[-.4,.8,-.4],R:[[[.03,.06,.08],[-.02,.075,.1,0,1,1.1],[-.12,.062,.082],[-.26,.034,.04]],[[0,.034,.04],[-.07,.035,.045,0,1,1.15],[-.26,.02,.024]],[[0,.02,.024],[-.18,.018,.02]]]},
  foot:[[.0,.026,.026],[-.02,.03,.03],[-.04,.032,.034,-.004],[-.042,.002,.002]],fh:.04,hoof:1,
  tail:{p:[0,.09,-.5],n:3,L:.12,a:.55,R:[[.035,.03],[.04,.026],[.03,.012]]}}};
function seg12(f){return typeof LOW!=='undefined'&&LOW?5:6;}/* at (f.hi) dahil 6: hayvan bütçesi 1500 üçgen; baş/boyun s+2 ile yakından yumuşak kalır */
/* bacağın dinlenme pozundaki dikey boyu: kalça/omuz yüksekliği (ayak zemine değsin) */
function reach12(B,fh){let y=0,a=0;for(let i=0;i<3;i++){a+=B.r[i];y+=B.L[i]*Math.cos(a);}return y+fh;}
function dort12(r,f){
 const tr=r.hips,hd=r.head;if(!tr||!hd||!r.legs4||r.q12)return 0;
 const pl=plan12(f),D0=Q12[pl],s=seg12(f),LG=f.long&&pl==='pati'?1.3:1;
 /* tür oranı: yaban domuzu (charger) kısa bacaklı, geniş, kısa boyunlu, başı aşağıda; LS bacak boyu, WS gövde eni, NS boyun boyu */
 const PR=f.t==='charger'?{LS:.7,WS:1.28,NS:.55,HS:1.15}:{LS:1,WS:1,NS:1,HS:1},sL=B=>Object.assign({},B,{L:B.L.map(x=>x*PR.LS),R:B.R.map(R=>R.map(([y,...q])=>[y*PR.LS,...q]))});
 const D=Object.assign({},D0,{F:sL(D0.F),H:sL(D0.H)});const drop=(reach12(D0.F,D0.fh)+reach12(D0.H,D0.fh))/2*(1-PR.LS);D.y=D0.y-drop;D.hd=[D0.hd[0],D0.hd[1]-drop-(PR.NS<1?.12:0),D0.hd[2]+(PR.NS<1?-.06:0)];
 D.neck=Object.assign({},D0.neck,{R:D0.neck.R.map(([y,...q])=>[y*PR.NS,...q])});
 /* malzemeler eski parçalardan (04_rig sırası): gövde M, burun S, göz E, ayak koyu, yele, azı */
 const m0=(g,i)=>{const c=g&&g.children.filter(x=>x.isMesh)[i];return c&&c.material;};
 const M=m0(tr,0)||r.mats[0],S=m0(hd,1)||M,E=m0(hd,2)||M,Dk=m0(r.legs4[0],1)||M;
 let mane=null,tusk=null;hd.traverse(x=>{if(!x.isMesh||!x.material||!x.material.color)return;const h=x.material.color.getHex();if(f.mane!=null&&x.material.isMeshBasicMaterial&&h===f.mane)mane=x.material;else if(h===0xe8e0c8)tusk=x.material;});
 if(f.mane!=null&&!mane)mane=pmat99('q12','mane'+f.mane,f.mane);
 if(f.tusks&&!tusk)tusk=pmat99('q12','tusk',0xe8e0c8);
 /* sök: kutu gövde, kutu bacaklar, kutu kuyruk ve sonradan eklenen (dus35) parçalar; baş grubu korunur (r.head = r.chest başvuruları) */
 for(const c of [...hd.children])hd.remove(c);for(const c of [...tr.children])tr.remove(c);tr.scale.set(1,1,1);
 r.tl35=null;r.str35=null;
 const P=(g,m,par,x,y,z)=>{const o=part99(g,m,par,x,y,z);o.userData.q12=1;return o;};
 /* omurga: iki yarı ortak eksende (sırt ortası); yarılar ortada üst üste biner, bükülünce ek yeri görünmez */
 const pz=-.08*LG,piv=y=>{const g=new THREE.Group();g.position.set(0,D.y,pz);tr.add(g);return g;};
 const pel=piv(),che=piv();r.pel12=pel;r.che12=che;
 const sc=x=>x.map(([z,...q])=>[z*LG,...q]);
 const tR=P(zl12(pl+'r'+LG,sc(D.rear),s+4,{open:1}),M,pel,0,0,-pz),tF=P(zl12(pl+'f'+LG,sc(D.front),s+4,{open:1}),M,che,0,0,-pz);/* kapaksız: ortadaki ek yerinde disk görünmez */
 if(PR.WS!==1){tR.scale.x=PR.WS;tF.scale.x=PR.WS;}
 if(PR.HS!==1)hd.scale.setScalar(PR.HS);
 /* baş: boyun + kafa + alt çene + burun + göz + kulak */
 che.add(hd);hd.position.set(D.hd[0],D.hd[1]-D.y,D.hd[2]*LG-pz+(LG-1)*.06);hd.rotation.set(0,0,0);
 const nk=new THREE.Group();nk.rotation.x=D.neck.a;hd.add(nk);nk.position.set(0,-.02,-.06);P(yl12(pl+'nk'+PR.NS,D.neck.R,s+2),M,nk);
 if(mane&&pl==='toynak'){const mn=new THREE.Group();mn.rotation.x=D.neck.a;mn.position.set(0,.02,-.1);hd.add(mn);P(yl12('mane',D.neck.R.map(([y,rx,rz])=>[y,.016,rz*.75,-rz*.55]),4),mane,mn);}
 P(zl12(pl+'hd',D.head,s+2),M,hd,0,0,0);
 const jw=new THREE.Group();jw.position.set(0,D.jy,-.01);hd.add(jw);r.jaw12=jw;P(zl12(pl+'jw',D.jaw,s),M,jw);/* tek parçalık malzeme birleşmez (+1 çizim): çene post rengi */
 P(PG99.ball('q12n'+pl,D.nose[3],4),Dk,hd,D.nose[0],D.nose[1],D.nose[2]);
 const eg=PG99.ball('q12e',D.eye[3],4);P(eg,E,hd,-D.eye[0],D.eye[1],D.eye[2]);P(eg,E,hd,D.eye[0],D.eye[1],D.eye[2]);
 r.ears12=[-1,1].map(sd=>{const g=new THREE.Group();g.position.set(sd*D.ear.p[0],D.ear.p[1],D.ear.p[2]);g.rotation.set(D.ear.rx,0,-sd*D.ear.rz);hd.add(g);g.userData.rz=-sd*D.ear.rz;
  P(yl12(pl+'ear',D.ear.R,4),M,g);return g;});
 if(f.antlers||f.t==='stag'){const am=pmat99('q12','ant',0xc9b796);for(const sd of[-1,1]){const g=PG99.tube('q12ant'+sd,[[0,0,0],[sd*.06,.12,-.02],[sd*.14,.22,-.06],[sd*.2,.34,-.04]],.016,8,4);P(g,am,hd,sd*.045,.07,-.05);
  const b=PG99.tube('q12anb'+sd,[[0,0,0],[sd*.03,.08,.05],[sd*.03,.15,.06]],.012,5,4);P(b,am,hd,sd*.13,.25,-.08);P(b,am,hd,sd*.09,.15,-.07);}}
 if(tusk&&f.tusks){for(const sd of[-1,1]){const k=P(PG99.cone('q12tk',.016,.11,4),tusk,jw,sd*.035,.02,.16);k.rotation.set(-.6,0,sd*.5);}}
 /* bacaklar: omuz/kalça → dirsek/diz → bilek/topuk → pati/toynak; ön bacaklar göğüs yarısında, arkalar kalça yarısında */
 const mk=(B,front,sd)=>{const par=front?che:pel,hy=reach12(B,D.fh);const L0=new THREE.Group();L0.position.set(sd*B.x*(PR.WS>1?1+(PR.WS-1)*.7:1),hy-D.y,B.z*LG-pz);par.add(L0);
  const J=[L0];let cur=L0;for(let i=0;i<3;i++){if(i>0){const g=new THREE.Group();g.position.y=-B.L[i-1];cur.add(g);cur=g;J.push(g);}cur.rotation.x=B.r[i];P(yl12(pl+(front?'F':'H')+i+'|'+PR.LS,B.R[i],s),M,cur);}
  const ft=new THREE.Group();ft.position.y=-B.L[2];cur.add(ft);ft.rotation.x=-(B.r[0]+B.r[1]+B.r[2]);
  P(D.hoof?yl12(pl+'hf',D.foot,s):zl12(pl+'pw',D.foot,s),Dk,ft,0,D.hoof?0:-D.fh*.2,D.hoof?0:.01);
  L0.userData.j12=J;L0.userData.ft12=ft;return L0;};
 r.legs4=[mk(D.F,1,-1),mk(D.F,1,1),mk(D.H,0,-1),mk(D.H,0,1)];r.q12rest=[D.F.r,D.F.r,D.H.r,D.H.r];
 /* kuyruk: gecikmeli zincir */
 const T=D.tail;let tp=pel;const tl=[];for(let i=0;i<T.n;i++){const g=new THREE.Group();if(i===0){g.position.set(T.p[0],T.p[1],T.p[2]*LG-pz);g.rotation.x=T.a;}else g.position.y=-T.L;tp.add(g);
  P(yl12(pl+'tl'+i,[[.01,T.R[i][0],T.R[i][0]],[-T.L-.01,T.R[i][1],T.R[i][1]]],Math.max(4,s-2)),i===T.n-1&&pl==='toynak'&&mane?mane:M,g);tl.push(g);tp=g;}
 r.tail=new THREE.Group();r.tail12=tl;{const q=r.tail.rotation,cb=q._onChangeCallback;q._onChange(()=>{cb&&cb();const Q=r.q12;if(Q&&Q.post)Q.tw=q.y;});}/* anim12 SONRASI yazılan sapma (kasaba köpeği sevinç sallaması, at) gerçek zincire *//* r.tail: eski animRig/35_anim yazsın diye sahnesiz kukla; gerçek zincir 'tail' adıyla anılmaz (fps17 EXC birleştirmeden düşürürdü: +3 çizim) */
 r.q12={pl,g:0,off:[.25,.75,0,.5],du:.62,lk:{t:2+Math.random()*3,y:0,x:0,ty:0,tx:0},ear:{t:1+Math.random()*3,k:0,i:0},ta:T.a,
  wolf:/wolf|hound|grave|shadowolf|lavahound/.test(f.t||''),hy:hd.position.y,hz:hd.position.z};
 r.q12.ly=D.y-Math.max(...D.rear.concat(D.front).map(q=>q[2]+(q[3]||0)))*(PR.WS>1?1.05:1)-.005;/* yatınca karın zemine */r.base.hipY=0;DR12.n++;return 1;}
/* --- yürüyüş --- */
const GT12={off:[[.25,.75,0,.5],[0,.5,.5,0],[.55,.65,0,.1]],du:[.62,.5,.4],A:[.3,.42,.6]};
const ss12=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function anim12(r,dt,s){const Q=r.q12,sp=Math.max(0,s.spd||0),a=Math.min(1,sp/2.4),TW=Math.PI*2,T=s.T||0;
 /* yürüyüş türü (gecikmeli: titremesin) */const want=a<.45?0:(sp>3.6?2:1);if(want!==Q.g){Q.gw=(Q.gw||0)+dt;if(Q.gw>.25||!dt){Q.g=want;Q.gw=0;}}else Q.gw=0;
 const k=Math.min(1,dt*5),O=GT12.off[Q.g];for(let i=0;i<4;i++){let d=O[i]-Q.off[i];d-=Math.round(d);Q.off[i]+=d*k;}Q.du+=(GT12.du[Q.g]-Q.du)*k;
 const A=GT12.A[Q.g]*(.15+.85*a),fl=Math.min(1,a*1.6),p=(r.ph||0)/TW,R=r.q12rest;
 for(let i=0;i<4;i++){const J=r.legs4[i].userData.j12;if(!J)continue;const fr=i<2,u=((p+Q.off[i])%1+1)%1,D=Q.du;let h,lift,st=0;
  if(u<D){const t=u/D;h=-A+2*A*t;lift=0;st=Math.sin(Math.PI*t);}else{const t=(u-D)/(1-D);h=A-2*A*ss12(t);lift=Math.sin(Math.PI*t);}
  const rr=R[i];J[0].rotation.x=rr[0]+h;
  if(fr){J[1].rotation.x=rr[1]+(.55*lift-.06*st)*fl;J[2].rotation.x=rr[2]+1.15*lift*fl;}
  else{J[1].rotation.x=rr[1]+(.5*lift+.08*st)*fl;J[2].rotation.x=rr[2]-.75*lift*fl;}
  /* pati/toynak yere paralel kalsın (salınımda kıvrılır) */const ft=r.legs4[i].userData.ft12;if(ft)ft.rotation.x=-(J[0].rotation.x+J[1].rotation.x+J[2].rotation.x)*(1-.6*lift)+(fr?.5:-.35)*lift*fl;}
 /* gövde: iner-kalkar, yalpalar, omurga dalgası */
 const ph=p*TW,gal=Q.g===2?1:0,bob=gal?.045*a*Math.cos(ph):.018*a*Math.cos(2*ph);
 r.hips.position.y=bob-.015*a;r.hips.rotation.z=(1-gal)*.03*a*Math.sin(ph);
 const wv=(Q.g===0?.07:Q.g===1?.03:.015)*a*Math.sin(ph);r.che12.rotation.set(gal*.1*a*Math.sin(ph+.6),wv,0);r.pel12.rotation.set(-gal*.1*a*Math.sin(ph+.6),-wv,0);
 /* nefes: göğüs yarısı hafifçe şişer */const br=Math.sin(T*(1.6+a*3)+(r.ph0||0));r.che12.scale.set(1+br*.012,1+br*.016,1);
 /* baş: boşta etrafa bakar/koklar; yürürken dengelenir (atta adım başı sallanır) */
 const L=Q.lk;if(a<.1&&!s.act){L.t-=dt;if(L.t<=0){L.t=1.5+Math.random()*3.5;const sn=Math.random()<.35;L.ty=sn?0:(Math.random()-.5)*1.1;L.tx=sn?.55:(Math.random()-.5)*.3;}}else{L.ty=0;L.tx=0;}
 L.y+=(L.ty-L.y)*Math.min(1,dt*2.5);L.x+=(L.tx-L.x)*Math.min(1,dt*2.5);
 const hd=r.head,nod=Q.pl==='toynak'?.09*a*Math.sin(2*ph+.8):.03*a*Math.sin(2*ph);
 hd.position.set(0,Q.hy,Q.hz);hd.rotation.set(-r.che12.rotation.x*.8+nod+L.x-(s.hurt||0)*.35,L.y-wv*1.5,0);
 if(r.jaw12)r.jaw12.rotation.x=.04+(a>.7&&Q.pl==='pati'?.18+.06*Math.sin(T*9):0);/* koşan köpekgil ağzı açık soluk */
 /* kulak: seğirme; koşarken geriye yatar */const E=Q.ear;E.t-=dt;if(E.t<=0){E.t=1.2+Math.random()*4;E.k=1;E.i=Math.random()<.5?0:1;}E.k=Math.max(0,E.k-dt*6);
 if(r.ears12)r.ears12.forEach((g,i)=>{const tw=i===E.i?Math.sin(E.k*Math.PI)*.35:0;g.rotation.z=g.userData.rz+tw*(i?-1:1);g.rotation.x=(Q.pl==='pati'?-.15:-.2)-.5*a;});
 /* kuyruk: taban açısı (kurt aşağı, köpek yukarı, at sarkık), gecikmeli dalga */
 const tl=r.tail12;if(tl){const base=Q.ta+(Q.wolf?-.6:0)+(Q.pl==='pati'?-.25*a:.25*a),w=Q.pl==='pati'&&!Q.wolf&&a<.1?7:3+a*5,am=Q.pl==='pati'?(a<.1?(Q.wolf?.12:.4):.22):.12+.15*a;
  tl[0].rotation.x=base;tl[0].rotation.y=Q.twA||0;/* 04_rig taban sapması yok sayılır; anim12 sonrası yazılan (98_town10) uygulanır */for(let i=0;i<tl.length;i++){tl[i].rotation.z=am*Math.sin(T*w-i*.9)*(i?1.2:.7);if(i)tl[i].rotation.x=(Q.pl==='pati'?-.18:.12)+.05*Math.sin(T*w*.5-i);}}
 /* saldırı: hazırlık (çömel, baş geri) → atılma (gövde öne, ön bacaklar uzanır, çene açık) → kapanış (vuruş anı) → toparlanma */
 if(s.act){const t=Math.min(1,Math.max(0,s.actT/(s.actDur||1))),h=r.e12&&r.e12.hitAt>0&&r.e12.hitAt<1?r.e12.hitAt:.55,w0=Math.max(.05,h-.16),w1=Math.min(.98,h+.06);
  let cr=0,lu=0,jo=0,hx=0;if(t<w0){const e=ss12(t/w0);cr=e;hx=-.25*e;jo=.1*e;}else if(t<h){const e=ss12((t-w0)/(h-w0));cr=1-e;lu=e;hx=-.25+.45*e;jo=.1+.5*e;}
  else if(t<w1){const e=(t-h)/(w1-h);lu=1;hx=.2;jo=.6*(1-e);}else{const e=ss12((t-w1)/(1-w1));lu=1-e;hx=.2*(1-e);}
  const horn=Q.pl==='toynak';if(horn){hx=t<h?.45*ss12(t/h):.45-.85*ss12((t-h)/(1-h))+.4*ss12((t-h)/(1-h));jo=0;}
  r.pel12.rotation.x+=.12*cr;r.che12.rotation.x+=(horn?.18:-.06)*cr+(horn?-.1:.05)*lu;r.hips.position.y-=.05*cr;r.hips.position.z=.22*lu;
  hd.rotation.x+=hx;hd.position.z=Q.hz+.06*lu;if(r.jaw12)r.jaw12.rotation.x=.04+jo;
  for(let i=0;i<2;i++){const J=r.legs4[i].userData.j12;if(J){J[0].rotation.x-=.55*lu-.15*cr;J[1].rotation.x+=.2*cr;}}
  for(let i=2;i<4;i++){const J=r.legs4[i].userData.j12;if(J){J[0].rotation.x-=.25*cr;J[1].rotation.x+=.35*cr;J[2].rotation.x-=.3*cr;}}}
 else r.hips.position.z=0;
 lie12(r,Q,dt,T);}
/* yatış (kasabada uyuyan köpek; Q.lie=1): sfenks pozu — karın yerde, ön bacaklar öne uzanmış, arka bacaklar gövdenin altına katlı,
   çene ön patilerin üstünde, kuyruk yana kıvrık, yavaş derin nefes. Ağırlık (lw) 0,5 sn'de yumuşak geçer: kalkınca yürüyüşe karışarak döner. */
function lie12(r,Q,dt,T){Q.lw=(Q.lw||0)+((Q.lie?1:0)-(Q.lw||0))*(dt?Math.min(1,dt*2):1);const w=Q.lw;if(w<.002)return;
 const m=(o,k,v)=>{o[k]+=(v-o[k])*w;};
 m(r.hips.position,'y',-Q.ly);m(r.hips.rotation,'z',0);m(r.hips.position,'z',-.04);
 r.che12.rotation.set(r.che12.rotation.x*(1-w),r.che12.rotation.y*(1-w),0);r.pel12.rotation.set(r.pel12.rotation.x*(1-w),r.pel12.rotation.y*(1-w)+.12*w,0);/* kalça hafif yana devrik */
 const br=Math.sin(T*1.1+(r.ph0||0));r.che12.scale.set(1+br*.02*w,1+br*.028*w,1);/* uykuda yavaş, derin nefes */
 const P=[[-1.5,-.12,.05],[-1.46,-.14,.03],[-1.25,2.62,.18],[-1.18,2.55,.2]];
 for(let i=0;i<4;i++){const J=r.legs4[i].userData.j12;if(!J)continue;for(let j=0;j<3;j++)m(J[j].rotation,'x',P[i][j]);
  const ft=r.legs4[i].userData.ft12;if(ft)m(ft.rotation,'x',-(P[i][0]+P[i][1]+P[i][2])+(i<2?.1:-.1));}
 const hd=r.head;m(hd.position,'y',Q.hy-.12);m(hd.position,'z',Q.hz+.03);m(hd.rotation,'x',.5+.02*br);m(hd.rotation,'y',.18);
 if(r.jaw12)m(r.jaw12.rotation,'x',0);if(r.ears12)r.ears12.forEach(g=>m(g.rotation,'x',.25));
 const tl=r.tail12;if(tl){m(tl[0].rotation,'x',1.22);for(let i=0;i<tl.length;i++){if(i)m(tl[i].rotation,'x',.08);m(tl[i].rotation,'z',(i?.5:.3)+.03*Math.sin(T*.7+i));}/* kuyruk yere iner, yana kıvrılır */}}
{const _a=animRig;animRig=function(r,dt,s){const Q=r&&r.q12;if(Q){Q.post=0;Q.twA=Q.tw||0;Q.tw=0;}const res=_a.apply(this,arguments);if(!r||!Q||!s)return res;try{anim12(r,dt,s);Q.post=1;}catch(e){if(!DR12.err++)console.warn('dort12 anim',e);}return res;};}
/* --- kurulum: doğuş, binek, kasaba köpeği; açılışta kurulmuş iskeletler geriye dönük --- */
function flags12(o,t){return {t:t||null,antlers:!!(o&&o.antlers),tusks:!!(o&&o.tusks),long:!!(o&&o.long),mane:o&&o.mane!=null?o.mane:null,hi:!!(o&&o.mane!=null)};}
function apply12(r,f){if(!r||r.q12||r.gm||(typeof SET!=='undefined'&&SET.dort12===false))return 0;const sk=!!r.sk17;if(sk&&typeof unsk17==='function')unsk17(r);
 let ok=0;try{ok=dort12(r,f);}catch(e){if(!DR12.err++)console.warn('dort12',e);}
 r.root.updateMatrixWorld(true);if((ok||sk)&&typeof sk17==='function'&&!r.sk17){sk17(r);if(typeof warmRig17==='function'&&MODE==='play')warmRig17(r);}return ok;}
{const _b=buildRig;buildRig=function(o){if(!(o&&o.rig==='beast')||(typeof SET!=='undefined'&&SET.dort12===false))return _b.apply(this,arguments);
 const t=typeof AR10!=='undefined'?AR10.t:null;const H=typeof AR10!=='undefined';if(H)AR10.hold=1;let r;try{r=_b.apply(this,arguments);}finally{if(H)AR10.hold=0;}
 apply12(r,flags12(o,t));if(r&&!r.sk17&&!r.gm&&typeof sk17==='function'){sk17(r);if(typeof warmRig17==='function'&&MODE==='play')warmRig17(r);}return r;};}
{const _s=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_s.apply(this,arguments);if(e&&e.rig&&e.rig.q12)e.rig.e12=e;return e;};}
/* açılışta (bu modülden önce) kurulmuş kasaba köpekleri ve sergi atları */
try{const seen=new Set();const L=(typeof FPS17!=='undefined'&&FPS17.rigs)||[];for(const r of L.slice())if(r&&r.kind==='beast'&&!r.q12&&!seen.has(r)){seen.add(r);
  let mane=null,tusk=0;r.head&&r.head.traverse(x=>{const em=r.head.children[2]&&r.head.children[2].material;if(x.isMesh&&x.material&&x.material.isMeshBasicMaterial&&x.material!==em)mane=x.material.color.getHex();if(x.isMesh&&x.material&&x.material.color&&x.material.color.getHex()===0xe8e0c8)tusk=1;});
  apply12(r,{t:null,antlers:false,tusks:!!tusk,long:r.hips&&r.hips.scale.z>1.1,mane,hi:mane!=null});}}catch(e){console.warn('dort12 retro',e);}
