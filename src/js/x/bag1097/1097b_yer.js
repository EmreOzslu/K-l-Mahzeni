/* 1097b · İlişkiler kalede: evliler aynı eve taşınır ve akşamı birlikte geçirir, iflas eden çadırlara iner, dul kalan akşam anma yerinde durur.
   Düğün ve kavga oyuncu kaledeyken gözünün önünde olur: çağrılanlar programını bırakıp gelir, bitince döner. Kavgaya girilebilir.
   Program 29'un plan29'undan sonra yamanır; yeni sakin, yeni ışık yok. Düğün askısı tek ağdır. Kapatma: ?c1097=0 */
PERSIST.push('k1097');
const YER1097=(()=>{
 const T2=(a,b)=>T16(a,b),C=CK1078,AK=acik710(1097)&&C.AK,S={yer:null,tp:null,bek:0,im:'',ag:null,it:null,soz:0};
 const olu=()=>new Set((P.halk721&&P.halk721.olu||[]).map(o=>o.n)),kur=u=>Math.max(5,Math.round(u*C.olcu()/40/5)*5);
 const dokunma=n=>{const v=typeof KATIL1094!=='undefined'&&P.k1094&&P.k1094.d;return !!(v&&(v.kt===n||v.w===n||(v.s||[]).some(q=>q.n===n)));};
 const YAZ={dugun:(a,b)=>[`${a} ile ${b} evlendi.`,`${a} and ${b} were married.`,2],ayri:(a,b)=>[`${a} ile ${b} ayrıldı.`,`${a} and ${b} have parted.`,1],iflas:a=>[`${a} borcunu ödeyemedi, evini bırakıp çadırlara indi.`,`${a} could not pay, gave up the house and moved to the tents.`,1],topar:a=>[`${a} çadırlardan çıktı, yeniden kendi evinde.`,`${a} left the tents and has a house again.`,1],kavga:(a,b)=>[`${a} ile ${b} avluda birbirine girdi.`,`${a} and ${b} came to blows in the yard.`,1],
  bicak:(a,b)=>[`${a} bir kavgada öldü. Karşısında ${b} vardı.`,`${a} died in a fight. The other one was ${b}.`,2],kacti:a=>[`${a} o gece kaleden gitti. Kapıdaki nöbetçi kimseyi görmemiş.`,`${a} left the keep that night. The guard at the gate saw no one.`,1],duyul:(a,b)=>[`${a} ile ${b} arasında olanı artık bütün kale biliyor.`,`The whole keep now knows about ${a} and ${b}.`,1],odedi:a=>[`${a} sana olan borcunu ödedi.`,`${a} paid you back.`,1]};
 const B=BAG1097.kur({rec:()=>P.k1097||(P.k1097={}),kadro:HALK29,olu,dokunma,altin:u=>{P.gold+=kur(u);},yaz:(t,a,b)=>{const y=YAZ[t]&&YAZ[t](a,b);if(y)C.yaz(y[0],y[1],'kale',y[2]);},
  oldur(n,k,kac){const r=HALK721.rec();if(r.olu.some(o=>o.n===n))return;r.olu.push({n,f:0,d:HALK721.friends(n),s:1,k97:kac?2:1});HALK721.hide();HALK721.grave();}});
 const on=()=>AK&&C.on(),rec=()=>B.rec();
 /* ---------- program ---------- */
 const MRK=[[24.5,22.5],[37,24.5],[24,30.5],[37.5,29.5],[43,37.5],[19,37.5],[27,38],[34,38]];
 const nokta=i=>{if(!S.yer)S.yer=MRK.map(m=>C.yer(TOWN,m[0],m[1],1.6)).filter(Boolean);return S.yer.length?S.yer[i%S.yer.length]:null;};
 const MESGUL=['asci','garson','sig','kumar','kacak','tellal'];
 /* başka işler (1099) sakinin gününe parça ekler: f(o) → [başla, bit, yer] ya da null */const EK=[],tazele=()=>{S.im='';},/* hücredeki düğüne gelmez */tutuk=o=>EK.some(f=>f(o));
 const ciftler=r=>Object.keys(r.b).filter(k=>r.b[k][1]===2||r.b[k][1]===1).sort();
 function yama(o,L){if(!on()||!P.k1097||o.kind==='kid')return L;const r=rec(),n=o.n;let ek=null;
  if(r.yas[n])ek=[17.6,20.4,{t:'at',x:36.5+((o.k%3)-1)*.9,z:35.1,a:'idle',fx:36.5,fz:33.5,pl:'meydan'}];
  else if(!MESGUL.includes(o.job)&&o.kind!=='guard'){const C0=ciftler(r),i=C0.findIndex(k=>k.split('|').includes(n));if(i>=0){const[a,b]=C0[i].split('|'),q=HK29.by[a===n?b:a],p=q&&!MESGUL.includes(q.job)&&q.kind!=='guard'&&!r.yas[q.n]&&nokta(i);if(p){const e=a===n?-1:1;ek=[18.4+(i%3)*.3,21.2,{t:'at',x:p.x+e*.42,z:p.z,a:'talk',fx:p.x-e*.42,fz:p.z,pl:'meydan'}];}}}
  const gun=r.ifl[n]&&!MESGUL.includes(o.job)?[9,17,{t:'camp'}]:null;
  for(const e of[ek,gun].concat(EK.map(f=>f(o))))if(e){const Y=[];for(const s of L){if(s[1]<=e[0]||s[0]>=e[1]){Y.push(s);continue;}if(s[0]<e[0])Y.push([s[0],e[0],s[2]]);if(s[1]>e[1])Y.push([e[1],s[1],s[2]]);}Y.push(e);Y.sort((a,b)=>a[0]-b[0]);L=Y;}
  return L;}
 /* ev: evliler alfabede önce gelenin evinde, iflas eden çadırda */
 function evler(){const r=on()&&P.k1097?rec():null,im=r?[r.ku,Object.keys(r.ifl).join(),Object.keys(r.yas).join(),ciftler(r).map(k=>k+r.b[k][1]).join()].join('/')+'/'+C.rec().g:'';if(im===S.im)return;S.im=im;for(const h of HALK29){const o=HK29.by[h[0]];if(!o)continue;let e=h[3];if(r){const s=B.es(r,h[0],[2]);if(s&&s<h[0]&&HK29.by[s]){const q=HALK29.find(x=>x[0]===s);e=q?q[3]:e;}if(r.ifl[h[0]])e='cadir';}o.home=e;o.pd=-1;if(!(S.tp&&S.tp.m[o.n]))o.seg=-1;}}
 /* ---------- toplanma ---------- */
 const SOZ={dugun:[['Geç kaldınız ama iyi ettiniz.','You took your time, but you did well.'],['Kuyu bir gün olsun beklesin.','Let the well wait for one day.'],['Bu kalede en son ne zaman güldük?','When did we last laugh in this keep?'],['Ev küçük. Sığarsınız.','The house is small. You will fit.']],
  a:[['Seninle bir gün daha. Fazlasını istemem.','One more day with you. I ask for no more.']],b:[['Bir gün değil. Hepsi.','Not one day. All of them.']],kavga:[['Bir daha adımı ağzına alma.','Keep my name out of your mouth.'],['Herkes duysun ne yaptığını.','Let them all hear what you did.'],['Bunu burada bitirelim.','Let us finish it here.']],seyir:[['Ayırın şunları.','Someone part them.'],['Karışma, eski hesap.','Stay out of it. An old score.']]};
 function aski(p){const b=RG.box,c=RG.cyl,s=RG.sph,A=[[c,-1.25,1.15,0,.09,2.3,.09,0x5a4030],[c,1.25,1.15,0,.09,2.3,.09,0x5a4030],[b,0,.02,1,1.7,.03,1.9,0x7a4a34],[b,0,.035,1,1.35,.03,1.6,0x9a8a6a]];const K=[0xcabc98,0x8a3a2c,0x4f8784,0xb88a4a];for(let i=0;i<=14;i++){const u=i/14,x=-1.25+2.5*u,y=2.25-.34*Math.sin(Math.PI*u);A.push([b,x,y,0,.2,.035,.035,0x8a7048]);if(i%2)A.push([b,x,y-.2,0,.13,.34+.1*(i%3),.02,K[(i>>1)%4],0,(i%3-1)*.08]);}for(const e of[-1,1]){A.push([s,e*1.25,2.36,0,.17,.14,.17,0x9aa06a]);for(let i=0;i<5;i++)A.push([s,e*1.25+Math.cos(i*1.26)*.13,2.42,Math.sin(i*1.26)*.13,.07,.07,.07,i%2?0xd8cdb0:0xc07a52]);}return KIR718.ob(TOWN,KIR718.paint(A),p.x,0,p.z);}
 function kaldir(){if(S.ag){TOWN.group.remove(S.ag);S.ag.geometry.dispose();S.ag=null;}if(S.it){const i=TOWN.inter.indexOf(S.it);if(i>=0)TOWN.inter.splice(i,1);S.it=null;}}
 function topla(tur,a,b,sure){const A=HK29.by[a],Bq=HK29.by[b];if(!A||!Bq||!HK29.list.includes(A)||!HK29.list.includes(Bq)||tutuk(A)||tutuk(Bq))return false;const p=C.yer(TOWN,tur==='dugun'?30:P.x+3,tur==='dugun'?37:P.z+3,2.4)||C.yer(TOWN,30,37,1.6);if(!p)return false;const m={},r=rec();
  m[a]={t:'at',x:p.x-(tur==='dugun'?.62:.6),z:p.z+(tur==='dugun'?.7:0),a:tur==='dugun'?'talk':'spar',fx:p.x+.5,fz:p.z+(tur==='dugun'?.7:0),pl:'meydan'};m[b]={t:'at',x:p.x+.6,z:m[a].z,a:m[a].a,fx:p.x-.5,fz:m[a].z,pl:'meydan'};
  const d=n=>B.bag(r,a,n)[0]+B.bag(r,b,n)[0],H=HK29.list.filter(o=>o.n!==a&&o.n!==b&&o.kind!=='kid'&&!['asci','sig'].includes(o.job)&&!o.talk&&!tutuk(o)),G=H.sort((x,y)=>tur==='dugun'?d(y.n)-d(x.n):Math.hypot(x.x-p.x,x.z-p.z)-Math.hypot(y.x-p.x,y.z-p.z)).slice(0,tur==='dugun'?9:4);
  G.forEach((o,i)=>{const n=G.length,w=tur==='dugun'?-.25+(i/(n-1))*(Math.PI+.5):i*1.57+.8,R=tur==='dugun'?2.7:2.2;let x=p.x+Math.cos(w)*R,z=p.z+.7+Math.sin(w)*R;if(blocked(x,z,.28)){const f=tlFree10(x,z);x=f.x;z=f.z;}m[o.n]={t:'at',x,z,a:'idle',fx:p.x,fz:p.z+.5,pl:'meydan'};});
  dik({tur,a,b,p,m,t:sure});if(tur==='dugun'){S.ag=aski(p);sfx('bell');msg(`<b style="color:#d4ba8a">${esc(a)} · ${esc(b)}</b> ${T2('Avluda düğün var.','There is a wedding in the yard.')}`);}
  else{S.it={kind:'bag97',x:p.x,z:p.z+.9,r:1.9,label:T2('Araya gir','Step between them'),g:null,act(){gir();}};TOWN.inter.push(S.it);sfx('clang');}return true;}
 /* toplanmayı kurar: t.m {ad:yer}, t.soz(i,t) varsa konuşmayı o verir */
 function dik(t){kaldir();S.tp=Object.assign({s:3,g:0},t);const m=t.m,p=t.p;
  /* uzaktakiler görüş dışından, birkaç adım öteden girer */for(const n in m){const o=HK29.by[n];if(!o)continue;const dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz);if(d>12||o.hid){const w=d>1?Math.atan2(dz,dx):o.k,f=tlFree10(p.x+Math.cos(w)*11,p.z+Math.sin(w)*11);o.x=f.x;o.z=f.z;}o.hid=false;o.hidAt=null;o.m='act';o.placed=1;o.seg=-2;}return true;}
 function bitir(){const t=S.tp;if(!t)return;S.tp=null;kaldir();for(const n in t.m){const o=HK29.by[n];if(o){o.pd=-1;o.seg=-2;}}}
 function gir(){const t=S.tp;if(!t||t.tur!=='kavga')return;const ok=B.E.baris(rec(),C.rec().g,t.a,t.b,Math.random),A=HK29.by[t.a],Bq=HK29.by[t.b];if(ok){bark29(A,T2('Tamam. Bitti. Bırak kolumu.','Fine. It is over. Let go of my arm.'),4);sfx('ui_ok');}else{bark29(Bq,T2('Sen kimsin de karışıyorsun?','Who asked you?'),4);P.vx=0;sfx('slam');}rec().kv=null;save();bitir();}
 function sira(){const r=rec(),g=C.rec().g;if(S.tp||S.bek>0)return;if(r.dg&&!r.dg.y){r.dg.y=1;if(topla('dugun',r.dg.a,r.dg.b,80)){r.bil[B.key(S.tp.a,S.tp.b)]=1;save();}}else if(r.kv&&!r.kv.y&&g-r.kv.g<=1){r.kv.y=1;if(topla('kavga',r.kv.a,r.kv.b,38)){r.bil[B.key(S.tp.a,S.tp.b)]=1;save();}}}
 if(AK){
  C.gun('bag1097',60,(r,g,x)=>{B.gun(g,x);});
  {const _p=plan29;plan29=function(o){const L=_p.apply(this,arguments);try{return yama(o,L);}catch(e){if(!S.err){S.err=1;console.warn('1097 plan',e);}return L;}};}
  {const _c=curSeg29;curSeg29=function(o){const i=_c.apply(this,arguments),t=S.tp,s=t&&t.m[o.n];if(!s||!o.plan)return i;let k=o.plan.findIndex(q=>q[2]===s);if(k<0)k=o.plan.push([99,99,s])-1;return k;};}
  ON.add('bolge',y=>{if(y===TOWN)S.bek=5;else if(S.tp)bitir();},0,'bag1097');
  let q=0,son=null;XTICK.push(dt=>{if(Z!==TOWN||!P||!HK29.list.length||!(dt>0)||(q-=dt)>0)return;q=.5;if(son!==P){if(son&&S.tp)bitir();son=P;S.im='';S.bek=Math.max(S.bek,4);}evler();if(!on()||MODE!=='play')return;if(S.bek>0){S.bek-=.5;return;}
   const t=S.tp;if(!t){sira();return;}t.t-=.5;t.s-=.5;if(t.s<=0&&!HK29.talk){t.s=4.5;const A=HK29.by[t.a],Bq=HK29.by[t.b],y=Math.hypot(A.x-t.p.x,A.z-t.p.z)<2;if(t.soz)t.soz(t.g++,t);else if(y){const i=t.g++,D=t.tur==='dugun',M=Object.keys(t.m).filter(n=>n!==t.a&&n!==t.b),z=x=>T2(x[0],x[1]);if(D){if(i%3===0)bark29(i%2?Bq:A,z((i%2?SOZ.b:SOZ.a)[0]),4);else if(M.length)bark29(HK29.by[M[(i*5)%M.length]],z(SOZ.dugun[i%4]),4);}else if(i%3===2&&M.length)bark29(HK29.by[M[i%M.length]],z(SOZ.seyir[(i/3|0)%2]),4);else bark29(i%2?Bq:A,z(SOZ.kavga[i%3]),4);}}
   if(t.t<=0)bitir();});}
 return{AK,B,S,on,rec,topla,dik,bitir,gir,kur,olu,yama,evler,tazele,EK,nokta,sira,dokunma};
})();
