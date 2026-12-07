/* ================= ZIRH36 · Miğfer ve zırh çeşitliliği ×10 (prosedürel) + üstten görünen miğfer dokusu =================
 Önce: miğfer 3 biçim (düz / sorguç / boynuz, yalnız nadirliğe bağlı), zırh 2 (küçük / büyük omuzluk).
 Şimdi her eşya kendi kimliğinden (taban + id) kalıcı bir biçim alır, tabanın savunma türüne göre aile seçilir:
  Miğfer (30): metal 12 (çaydanlık, büyük miğfer, sivri bascinet, barbut, sallet, dilimli, morion, ızgaralı, yanaklı,
    taçlı, kanatlı, boynuzlu büyük) · deri 9 (başlık, kukuleta, kürk kalpak, sarık, geniş şapka, gözlüklü, kulaklıklı,
    maskeli kukuleta, tüylü) · ayin 9 (kukuleta+taş, taç bandı, mitra, boynuzlu kukuleta, peçe, diken taç, sivri şapka,
    hale, maskeli kukuleta).
  Zırh (30): metal 12 omuzluk biçimi × göğüs süsü (arma / çapraz kayış / boyunluk) · deri 9 · cübbe 9.
  Nadirlik üstüne biner: rar≥3 parlayan göz yarığı / taş, rar≥4 altın şerit, rar 5 turkuaz.
 Doku: kamera yukarıdan baktığı için miğfer tepesine tuval dokusu (metalde dilim dikişleri + perçin halkası + oyma,
   deride dikiş + doku, kumaşta nakış). 128 px, aile×4 desen önbellekte; normal haritası korunur.
 Kahraman gövdesi fps17 birleştirmesinden önce kurulur (heroBuild sarmalayıcı). Kapatma: SET.zirh36=false. */
function h36(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
const ZR36={tx:{},on:()=>!(typeof SET!=='undefined'&&SET.zirh36===false)};
function fam36(it){const b=(BASES[it.slot]||[]).find(x=>x.n===it.base);const d=b&&b.d||'arm';return d==='eva'?'eva':d==='es'?'es':'arm';}
{const _eq=eqLook;eqLook=function(){const o=_eq();try{if(ZR36.on()){const E=P.eq;
  if(E.helm){const f=fam36(E.helm),n=f==='arm'?12:9;o.hv={f,v:(h36(E.helm.base+'|'+(E.helm.name||''))+E.helm.id*7)%n,r:E.helm.rar||0};}
  if(E.armor){const f=fam36(E.armor),n=f==='arm'?12:9;o.av={f,v:(h36(E.armor.base+'|'+(E.armor.name||''))+E.armor.id*7)%n,r:E.armor.rar||0,d:E.armor.id%3};}}}catch(e){}return o;};}
/* ---------- tepe dokusu ---------- */
function tex36(f,k){const key=f+k;if(ZR36.tx[key])return ZR36.tx[key];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');let s=h36(key)||1;const rn=()=>{s=Math.imul(s,1103515245)+12345>>>0;return s/4294967296;};
 x.fillStyle='#d8d8d8';x.fillRect(0,0,128,128);for(let i=0;i<500;i++){const v=180+rn()*70|0;x.fillStyle=`rgba(${v},${v},${v},.35)`;x.fillRect(rn()*128,rn()*128,2,2);}
 if(f==='arm'){const seg=[4,6,8,5][k];x.strokeStyle='rgba(40,40,40,.85)';x.lineWidth=2.2;for(let i=0;i<seg;i++){const u=i/seg*128;x.beginPath();x.moveTo(u,0);x.lineTo(u,110);x.stroke();
    x.fillStyle='rgba(250,250,250,.5)';x.fillRect(u+1.5,0,1.2,110);for(let j=12;j<110;j+=14){x.fillStyle='#3a3a3a';x.beginPath();x.arc(u+5,j,2,0,6.3);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.fillRect(u+4,j-1.5,1.2,1.2);}}
  x.fillStyle='rgba(30,30,30,.6)';x.fillRect(0,100,128,5);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(0,99,128,1.5);
  if(k&1){x.strokeStyle='rgba(60,50,30,.55)';x.lineWidth=1.3;for(let i=0;i<10;i++){x.beginPath();let px=rn()*128,py=rn()*60;x.moveTo(px,py);for(let q=0;q<5;q++){px+=(rn()-.5)*14;py+=rn()*8;x.quadraticCurveTo(px+6,py-6,px,py);}x.stroke();}}
  if(k===2){for(let i=0;i<40;i++){x.fillStyle=`rgba(120,70,30,${.15+rn()*.25})`;x.beginPath();x.arc(rn()*128,rn()*128,2+rn()*6,0,6.3);x.fill();}}}
 else if(f==='eva'){x.fillStyle='#c8b8a4';x.fillRect(0,0,128,128);for(let i=0;i<900;i++){const v=150+rn()*60|0;x.fillStyle=`rgba(${v},${v-20|0},${v-40|0},.3)`;x.fillRect(rn()*128,rn()*128,1+rn()*2,1);}
  const seg=[3,4,6,2][k];x.strokeStyle='rgba(50,35,20,.8)';x.setLineDash([3,3]);x.lineWidth=1.4;for(let i=0;i<seg;i++){const u=i/seg*128+4;x.beginPath();x.moveTo(u,0);x.lineTo(u,120);x.stroke();}x.beginPath();x.moveTo(0,96);x.lineTo(128,96);x.stroke();x.setLineDash([]);}
 else{x.fillStyle='#d0ccd8';x.fillRect(0,0,128,128);x.strokeStyle='rgba(60,40,80,.6)';x.lineWidth=1.5;const n=[6,8,4,10][k];
  for(let i=0;i<n;i++){const u=i/n*128;x.beginPath();x.moveTo(u,10);x.lineTo(u+64/n,30);x.lineTo(u,50);x.lineTo(u-64/n,30);x.closePath();x.stroke();}
  x.fillStyle='rgba(200,170,90,.7)';x.fillRect(0,92,128,6);for(let i=0;i<16;i++){x.beginPath();x.arc(i*8+4,95,1.6,0,6.3);x.fillStyle='rgba(90,60,20,.8)';x.fill();}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=2;return ZR36.tx[key]=t;}
function mat36(f,col,k,o){const m=hMat(f==='arm'?(k===2?'rust':'plate'):f==='eva'?'leather':'velvet',col,o);if(!LOW){m.map=tex36(f,k);m.needsUpdate=true;}return m;}
/* ---------- miğfer kurucuları: (H,P,A=ana,D=koyu,G=parlak|null,T=trim|null) ---------- */
const HV36={
 arm:[
  (H,A,D)=>{A.push(PT(H.dome,0,.03,0,0,0,0,.205,.21,.205),PT(H.cyl,0,.0,0,0,0,0,.34,.018,.34),PT(H.torT,0,0,0,Math.PI/2,0,0,.34,.34,.7));return 1;},
  (H,A,D)=>{A.push(PT(H.cyl,0,.03,0,0,0,0,.205,.42,.205),PT(H.dome,0,.24,0,0,0,0,.205,.06,.205));D.push(PT(H.box,0,.04,.2,0,0,0,.28,.025,.02),PT(H.box,.06,-.08,.2,0,0,0,.012,.05,.02),PT(H.box,-.06,-.08,.2,0,0,0,.012,.05,.02));return 0;},
  (H,A,D)=>{A.push(PT(H.dome,0,.02,0,0,0,0,.2,.21,.205),PT(H.cone,0,.3,-.02,-.12,0,0,.15,.22,.15),PT(H.cone,0,-.02,.2,Math.PI/2,0,0,.1,.18,.12));D.push(PT(H.box,0,.04,.24,0,0,0,.16,.02,.02));return 0;},
  (H,A,D)=>{A.push(PT(H.helm,0,0,0,0,0,0,1,.88,1));D.push(PT(H.box,0,.02,.205,0,0,0,.2,.03,.03),PT(H.box,0,-.08,.205,0,0,0,.05,.18,.03));return 0;},
  (H,A,D)=>{A.push(PT(H.dome,0,.03,0,0,0,0,.205,.2,.205),PT(H.cap,0,-.05,-.12,-.9,0,0,.2,.12,.22));D.push(PT(H.box,0,.03,.2,0,0,0,.26,.02,.02));return 0;},
  (H,A,D)=>{A.push(PT(H.cone,0,.16,0,0,0,0,.215,.32,.215),PT(H.cyl,0,-.02,0,0,0,0,.215,.06,.215),PT(H.box,0,-.04,.21,0,0,0,.035,.16,.025));for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;D.push(PT(H.box,Math.sin(a)*.12,.14,Math.cos(a)*.12,0,a,Math.cos(a)*.6,.02,.3,.02));}return 1;},
  (H,A,D)=>{A.push(PT(H.dome,0,.03,0,0,0,0,.2,.2,.2),PT(H.box,0,.22,0,0,0,0,.02,.14,.34),PT(H.tor,0,.0,0,Math.PI/2+.25,0,0,.3,.26,.06));return 1;},
  (H,A,D)=>{A.push(PT(H.helm,0,0,0,0,0,0,1,.88,1));for(let i=-2;i<=2;i++)A.push(PT(H.box,i*.04,-.04,.212,0,0,0,.012,.16,.02));D.push(PT(H.box,0,-.04,.2,0,0,0,.2,.17,.01));return 0;},
  (H,A,D)=>{A.push(PT(H.helm,0,0,0,0,0,0,1,.88,1),PT(H.box,.14,-.1,.1,0,.5,0,.03,.16,.12),PT(H.box,-.14,-.1,.1,0,-.5,0,.03,.16,.12),PT(H.box,0,.08,.2,-.2,0,0,.24,.04,.05));return 1;},
  (H,A,D)=>{A.push(PT(H.helm,0,0,0,0,0,0,1,.88,1),PT(H.torT,0,.1,0,Math.PI/2,0,0,.22,.22,1.4));for(let i=0;i<6;i++){const a=i/6*6.283;A.push(PT(H.cone,Math.sin(a)*.21,.2,Math.cos(a)*.21,0,0,0,.025,.12,.025));}D.push(PT(H.box,0,.02,.205,0,0,0,.24,.025,.03));return 0;},
  (H,A,D)=>{A.push(PT(H.helm,0,0,0,0,0,0,1,.88,1));[-1,1].forEach(sd=>{for(let i=0;i<3;i++)A.push(PT(H.box,sd*(.21+i*.02),.12+i*.05,-.02-i*.02,0,0,-sd*(.5+i*.25),.02,.2-i*.04,.09));});D.push(PT(H.box,0,.02,.205,0,0,0,.24,.025,.03));return 0;},
  (H,A,D)=>{A.push(PT(H.cyl,0,.03,0,0,0,0,.205,.42,.205),PT(H.dome,0,.24,0,0,0,0,.205,.06,.205));[-1,1].forEach(sd=>A.push(PT(H.horn,sd*.19,.12,0,0,sd>0?0:Math.PI,0,1.3,1.3,1.3)));D.push(PT(H.box,0,.04,.2,0,0,0,.28,.025,.02));return 0;}],
 eva:[
  (H,A,D)=>{A.push(PT(H.dome,0,.03,0,0,0,0,.19,.2,.195),PT(H.torT,0,.0,0,Math.PI/2,0,0,.195,.195,1.2));return 1;},
  (H,A,D)=>{A.push(PT(H.hood,0,.025,-.015,0,0,0,.22,.23,.23),PT(H.cone,0,.12,-.18,-.9,0,0,.08,.24,.07));return 1;},
  (H,A,D,F)=>{A.push(PT(H.dome,0,.05,0,0,0,0,.18,.2,.185));F.push(PT(H.tor,0,.02,0,Math.PI/2,0,0,.2,.2,.22));return 1;},
  (H,A,D)=>{A.push(PT(H.tor,0,.08,0,Math.PI/2,0,0,.17,.17,.3),PT(H.dome,0,.06,0,0,0,0,.165,.15,.17),PT(H.cone,.05,-.02,-.2,-.6,0,.3,.04,.2,.02),PT(H.cone,-.03,-.03,-.2,-.5,0,-.2,.04,.18,.02));return 1;},
  (H,A,D)=>{A.push(PT(H.cyl,0,.12,0,0,0,0,.36,.016,.36),PT(H.cylT,0,.2,0,0,0,0,.15,.14,.15),PT(H.torT,0,.13,0,Math.PI/2,0,0,.16,.16,.6));return 1;},
  (H,A,D,F,G)=>{A.push(PT(H.dome,0,.03,0,0,0,0,.19,.2,.195));D.push(PT(H.torT,0,.06,.02,Math.PI/2-.2,0,0,.2,.2,.8));[-1,1].forEach(sd=>(G||D).push(PT(H.cyl,sd*.055,.11,.17,Math.PI/2-.3,0,0,.045,.04,.045)));return 1;},
  (H,A,D)=>{A.push(PT(H.dome,0,.03,0,0,0,0,.19,.2,.195),PT(H.box,.17,-.08,0,0,0,.1,.04,.16,.12),PT(H.box,-.17,-.08,0,0,0,-.1,.04,.16,.12));return 1;},
  (H,A,D)=>{A.push(PT(H.hood,0,.025,-.015,0,0,0,.22,.23,.23));D.push(PT(H.box,0,-.07,.15,0,0,0,.2,.11,.04));return 2;},
  (H,A,D,F)=>{A.push(PT(H.dome,0,.03,0,0,0,0,.19,.2,.195),PT(H.torT,0,.0,0,Math.PI/2,0,0,.195,.195,1));F.push(PT(H.cone,.12,.2,-.06,-.4,0,-.7,.035,.32,.02));return 1;}],
 es:[
  (H,A,D,F,G)=>{A.push(PT(H.hood,0,.025,-.015,0,0,0,.22,.23,.23));(G||D).push(PT(H.sph,0,.14,.19,0,0,0,.025,.03,.015));return 1;},
  (H,A,D,F,G)=>{A.push(PT(H.torT,0,.08,0,Math.PI/2,0,0,.18,.18,.9));(G||D).push(PT(H.sph,0,.09,.18,0,0,0,.022,.028,.014));return 3;},
  (H,A,D,F,G)=>{A.push(PT(H.dome,0,.04,0,0,0,0,.18,.15,.18),PT(H.box,0,.26,0,0,0,0,.2,.3,.1),PT(H.cone,0,.43,0,0,0,0,.1,.06,.05));(G||D).push(PT(H.box,0,.24,.052,0,0,0,.03,.18,.01),PT(H.box,0,.27,.052,0,0,0,.12,.03,.01));return 1;},
  (H,A,D)=>{A.push(PT(H.hood,0,.025,-.015,0,0,0,.22,.23,.23));[-1,1].forEach(sd=>A.push(PT(H.cone,sd*.12,.24,-.04,0,0,-sd*.5,.05,.2,.05)));return 1;},
  (H,A,D)=>{A.push(PT(H.hood,0,.025,-.015,0,0,0,.22,.23,.23));D.push(PT(H.box,0,-.04,.17,0,0,0,.2,.16,.01));return 2;},
  (H,A,D)=>{A.push(PT(H.torT,0,.1,0,Math.PI/2,0,0,.18,.18,1.1));for(let i=0;i<10;i++){const a=i/10*6.283;D.push(PT(H.cone,Math.sin(a)*.18,.16,Math.cos(a)*.18,Math.cos(a)*.4,0,-Math.sin(a)*.4,.012,.12,.012));}return 3;},
  (H,A,D)=>{A.push(PT(H.cyl,0,.12,0,0,0,0,.34,.014,.34),PT(H.cone,0,.33,-.04,-.2,0,0,.16,.45,.16),PT(H.torT,0,.13,0,Math.PI/2,0,0,.17,.17,.6));return 1;},
  (H,A,D,F,G)=>{A.push(PT(H.dome,0,.04,0,0,0,0,.175,.17,.18));(G||A).push(PT(H.torT,0,.34,-.02,Math.PI/2-.2,0,0,.17,.17,.5));return 1;},
  (H,A,D)=>{A.push(PT(H.hood,0,.025,-.015,0,0,0,.22,.23,.23));D.push(PT(H.dome,0,-.02,.05,Math.PI/2,0,0,.15,.12,.16));return 2;}]};
/* ---------- zırh kurucuları: omuzluk (kol grubunda, sd=±1) + göğüs süsü ---------- */
const AV36={
 arm:[(H,A,sd)=>{for(let i=0;i<3;i++)A.push(PT(H.cap,sd*(.02+i*.03),.08-i*.07,0,0,0,sd*(.3+i*.2),.18-i*.02,.16,.16));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.07,0,0,0,sd*.35,.19,.17,.17));for(let i=0;i<3;i++)A.push(PT(H.cone,sd*(.05+i*.04),.2-i*.03,(i-1)*.06,0,0,-sd*(.4+i*.2),.025,.14,.025));},
  (H,A,sd)=>{A.push(PT(H.box,sd*.04,.06,0,0,0,sd*.35,.22,.08,.24),PT(H.box,sd*.07,-.02,0,0,0,sd*.5,.2,.06,.22));},
  (H,A,sd,G)=>{A.push(PT(H.cap,sd*.02,.07,0,0,0,sd*.35,.19,.17,.17),PT(H.sph,sd*.1,.13,0,0,0,0,.06,.06,.06));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.07,0,0,0,sd*.35,.18,.16,.16),PT(H.box,sd*.04,.2,0,0,0,sd*.35,.02,.12,.24));},
  (H,A,sd,G,F)=>{A.push(PT(H.cap,sd*.02,.06,0,0,0,sd*.35,.18,.15,.16));F.push(PT(H.tor,sd*.02,.035,0,Math.PI/2,0,sd*.35,.145,.135,.075));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.07,0,0,0,sd*.35,.18,.16,.16),PT(H.box,-sd*.06,.2,0,0,0,0,.02,.2,.2));},
  (H,A,sd)=>{for(let i=0;i<6;i++)A.push(PT(H.cap,sd*(.02+(i%3)*.04),.09-Math.floor(i/3)*.08,(i%2?.05:-.05),0,0,sd*.4,.09,.08,.09));},
  (H,A,sd,G,F)=>{A.push(PT(H.cap,sd*.02,.06,0,0,0,sd*.35,.17,.15,.16));F.push(PT(H.cone,sd*.12,.18,0,0,0,-sd*.9,.035,.22,.035),PT(H.cone,sd*.08,.18,.07,0,0,-sd*.6,.025,.16,.025));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.07,0,0,0,sd*.35,.18,.16,.16));for(let i=0;i<3;i++)A.push(PT(H.box,sd*(.12+i*.03),.15+i*.05,-.04,0,0,-sd*(.6+i*.2),.015,.18-i*.03,.1));},
  (H,A,sd,G,F)=>{A.push(PT(H.cap,sd*.02,.06,0,0,0,sd*.35,.17,.15,.16));F.push(PT(H.torT,sd*.02,.01,0,Math.PI/2,0,sd*.3,.165,.16,.4));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.07,0,0,0,sd*.35,.19,.17,.17));for(let i=-1;i<=1;i++)A.push(PT(H.box,sd*.06,.13,i*.07,0,0,sd*.35,.2,.02,.012));}],
 eva:[(H,A,sd)=>{A.push(PT(H.cap,sd*.02,.05,0,0,0,sd*.35,.15,.12,.15));},
  (H,A,sd,G,F)=>{F.push(PT(H.tor,sd*.02,.03,0,Math.PI/2,0,sd*.3,.13,.12,.075));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.05,0,0,0,sd*.35,.15,.12,.15));for(let i=0;i<5;i++)A.push(PT(H.sphL,sd*(.02+Math.cos(i)*.08),.1,Math.sin(i*1.3)*.08,0,0,0,.012));},
  (H,A,sd)=>{for(let i=0;i<3;i++)A.push(PT(H.cap,sd*(.02+i*.025),.06-i*.06,0,0,0,sd*(.35+i*.2),.14,.1,.14));},
  (H,A,sd)=>{A.push(PT(H.box,sd*.03,.04,0,0,0,sd*.35,.18,.05,.2));},
  (H,A,sd,G,F)=>{A.push(PT(H.cap,sd*.02,.05,0,0,0,sd*.35,.15,.12,.15));F.push(PT(H.cone,sd*.1,.1,-.05,.4,0,-sd*1,.06,.16,.04));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.05,0,0,0,sd*.35,.15,.12,.15),PT(H.ring,0,-.2,0,0,0,0,.08,.04,.076),PT(H.ring,0,-.1,0,0,0,0,.082,.03,.078));},
  (H,A,sd)=>{for(let i=0;i<5;i++)A.push(PT(H.cap,sd*(.02+(i%2)*.04),.07-i*.03,(i%3-1)*.05,0,0,sd*.4,.08,.06,.08));},
  (H,A,sd,G,F)=>{F.push(PT(H.tor,sd*.02,.02,0,Math.PI/2,0,sd*.3,.135,.125,.08));A.push(PT(H.cap,sd*.02,.03,0,0,0,sd*.35,.13,.1,.13));}],
 es:[(H,A,sd,G)=>{(G||A).push(PT(H.sph,sd*.08,.14,0,0,0,0,.045,.045,.045));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.05,0,0,0,sd*.35,.16,.1,.15));},
  (H,A,sd)=>{A.push(PT(H.box,sd*.03,.05,0,0,0,sd*.3,.2,.03,.2));for(let i=-1;i<=1;i++)A.push(PT(H.box,sd*.12,-.04,i*.06,0,0,sd*.3,.015,.14,.015));},
  (H,A,sd,G)=>{(G||A).push(PT(H.torT,sd*.04,.12,0,0,0,0,.08,.08,.6));},
  (H,A,sd)=>{A.push(PT(H.cap,sd*.02,.05,0,0,0,sd*.35,.15,.1,.15),PT(H.cone,sd*.1,.14,0,0,0,-sd*.5,.03,.12,.03));},
  (H,A,sd,G,F)=>{F.push(PT(H.tor,sd*.02,.03,0,Math.PI/2,0,sd*.3,.125,.115,.07));},
  (H,A,sd)=>{for(let i=0;i<2;i++)A.push(PT(H.cap,sd*(.02+i*.03),.06-i*.06,0,0,0,sd*(.35+i*.2),.15,.08,.15));},
  (H,A,sd,G)=>{A.push(PT(H.cap,sd*.02,.05,0,0,0,sd*.35,.14,.09,.14));(G||A).push(PT(H.sph,sd*.03,.12,.12,0,0,0,.025,.025,.025));},
  (H,A,sd)=>{A.push(PT(H.box,sd*.05,.02,0,0,0,sd*.6,.04,.22,.22));}]};
/* göğüs süsü (0 arma diski, 1 çapraz kayış, 2 boyunluk / ayinde: 0 stola, 1 yüksek yaka, 2 rün halkası) */
function chest36(H,A,F,G,f,d){if(f==='es'){if(d===0)F.push(PT(H.box,.08,.25,.215,0,0,0,.05,.6,.01),PT(H.box,-.08,.25,.215,0,0,0,.05,.6,.01));else if(d===1)F.push(PT(H.cylT,0,.64,-.02,0,0,0,.2,.14,.17));else(G||F).push(PT(H.torT,0,.36,.24,0,0,0,.07,.07,.7));return;}
 if(d===0)A.push(PT(H.cyl,0,.38,.255,Math.PI/2,0,0,.07,.02,.07));else if(d===1)F.push(PT(H.box,0,.33,.24,0,0,.65,.05,.62,.015),PT(H.box,0,.33,.24,0,0,-.65,.05,.62,.015));else A.push(PT(H.cylT,0,.62,0,0,0,0,.17,.1,.15));}
function zirh36(r,o){const H=hg(),mats=[];const add=(par,list,m)=>{if(!par||!list.length||!m)return;const me=new THREE.Mesh(mergeParts(list),m);me.userData.ol=1;me.userData.hero=1;par.add(me);mats.push(m);};
 const glowC=rr=>rr>=5?0x3dffd0:rr>=4?0xffc860:0xff7a20;const DK=hMat('rust',0x2a2624),FUR=hMat('wool',0x6a5a48);
 const hv=o.hv;if(hv&&r.head){const A=[],D=[],F=[],GL=[],G=hv.r>=3?GL:null,col=hv.f==='arm'?RMET[hv.r]:hv.f==='eva'?mixCol(RMET[hv.r],0x6a4a30,.6):mixCol(RMET[hv.r],0x3a2a4a,.55);
  const open=HV36[hv.f][hv.v](H,A,D,F,G);if(hv.r>=4)GL.push(PT(H.torT,0,.0,0,Math.PI/2,0,0,.215,.215,.5));
  /* açık yüz (1) ya da yalnız bant (3) değilse göz yarığı parlar / gözler gizlenir */
  if(open===0&&hv.r>=3)GL.push(PT(H.box,0,.035,.215,0,0,0,.2,.012,.012));
  add(r.head,A,mat36(hv.f,col,hv.v%4,hv.r>=3?{e:glowC(hv.r),ei:.06}:null));add(r.head,D,hv.f==='arm'?new THREE.MeshBasicMaterial({color:0x060505}):DK);add(r.head,F,FUR);
  if(GL.length)add(r.head,GL,new THREE.MeshBasicMaterial({color:glowC(hv.r)}));
  if(open!==3&&r.hairM)r.hairM.visible=false;if(open===0||open===2)r.head.traverse(m=>{if(m.isMesh&&m.material&&m.material.isMeshBasicMaterial&&m.material.color.getHex()===0x141010)m.visible=false;});}
 const av=o.av;if(av){const col=av.f==='arm'?RMET[av.r]:av.f==='eva'?mixCol(RMET[av.r],0x5a3a22,.55):mixCol(RMET[av.r],0x3a2a4a,.5);const M=mat36(av.f,col,av.v%4,av.r>=3?{e:glowC(av.r),ei:.05}:null);
  [[r.armL,-1],[r.armR,1]].forEach(([a,sd])=>{if(!a)return;const A=[],F=[],GL=[];AV36[av.f][av.v](H,A,sd,av.r>=3?GL:null,F);if(av.r>=4&&av.f==='arm')GL.push(PT(H.torT,sd*.02,.0,0,Math.PI/2,0,sd*.35,.18,.17,.5));add(a,A,M);add(a,F,FUR);if(GL.length)add(a,GL,new THREE.MeshBasicMaterial({color:glowC(av.r)}));});
  if(r.chest){const A=[],F=[],GL=[];chest36(H,A,F,av.r>=3?GL:null,av.f,av.d);add(r.chest,A,M);add(r.chest,F,av.f==='es'?hMat('velvet',mixCol(col,0xc8a050,.3)):DK);if(GL.length)add(r.chest,GL,new THREE.MeshBasicMaterial({color:glowC(av.r)}));}}
 r.mats.push(...mats.filter(m=>m&&m.emissive));}
{const _hb=heroBuild;heroBuild=function(r,o){if(!o||!ZR36.on()||!(o.hv||o.av))return _hb.apply(this,arguments);
  const o2=o.hv?Object.assign({},o,{helm:null,hood:null}):o;const x=_hb.call(this,r,o2);try{zirh36(r,o);}catch(e){console.warn('zirh36',e);}return x;};}
/* aynı nadirlikte başka miğfer/zırh kuşanınca da görünüm yenilensin (eqSig yalnız nadirliğe bakıyordu) */
{const _es=eqSig;eqSig=function(){const s=_es.apply(this,arguments);try{const E=P.eq;return s+'|z'+(E.helm?E.helm.id:'')+'.'+(E.armor?E.armor.id:'');}catch(e){return s;}};}
