/* 1134c · Ustaların bedeni: 1090 terzisi diker (yüz, el, meslek giysisi). Her ustanın kendi aleti vardır; vuruşu 1090'ın talim pozudur ama dövüşün saatine bağlıdır. */
const BEDEN1134=(()=>{
 const A=USTA1134,S={err:null,n:0},K=typeof KADRO1090!=='undefined'?KADRO1090:null,AD={satir:'kilicsatir',balta:'kilicbalta',balyoz:'kilicbalyoz',sopa:'kilicsopa',kilic:'kilic',cekic:'cekic'};
 if(K&&A.AK){const sap=(Y,z0,z1,r)=>Y.m('deri',0x4a321c,0x9a7446).boru([[0,-.075,z0],[0,-.080,z1]],r,{n:6,s:3,tk:.4}),dem=Y=>Y.m('demir',0x4a4642,0xb8b0a0,-.9);
  /* yumruğun içinde, ileri uzanan aletler */
  K.ARAC.kilicsatir=Y=>{sap(Y,-.07,.06,.015);dem(Y);Y.kutu(.012,-.082,.185,.055,.006,.118,{n:1});};
  K.ARAC.kilicbalta=Y=>{sap(Y,-.16,.50,.0135);dem(Y);Y.kutu(.045,-.080,.455,.052,.010,.050,{n:1});Y.kutu(.105,-.080,.455,.016,.006,.082,{n:1});Y.kutu(-.022,-.080,.455,.020,.016,.026,{n:1});};
  K.ARAC.kilicbalyoz=Y=>{sap(Y,-.22,.52,.016);dem(Y);Y.kutu(0,-.080,.535,.105,.050,.052,{n:1});Y.kutu(.108,-.080,.535,.012,.056,.058,{n:1});Y.kutu(-.108,-.080,.535,.012,.056,.058,{n:1});};
  K.ARAC.kilicsopa=Y=>{sap(Y,-.62,.74,.0155);Y.m('demir',0x4a4232,0xb09860,-.9);Y.halka(0,-.080,.70,.022,.006,{n:8,k:4});Y.halka(0,-.075,-.56,.022,.006,{n:8,k:4});};
  for(const u of A.UK){const[is,al,,ki]=A.U[u].r,j='u_'+u;K.IS[j]=(Y,p)=>K.IS[is](Y,p);K.KISI[A.U[u].ad]=ki;K.ELDE[j]=[AD[al],'spar hammer idle yuru talk'];K.DUR[j]=al==='sopa'?'baston':al==='balyoz'?'kemer':'rahat';K.EG[j]=ki.yas>.9?.18:.01;}}
 function kur(u){const q=A.U[u],i=A.UK.indexOf(u),r=buildRig({rig:'hum',eye:0x222222,skin:0xc89a78,col:{el:0x6a4634,ayak:0x3e4a4a,nefes:0x4a4258}[q.g]});if(!K||typeof HALK1090==='undefined'||!HALK1090.AK)return r;
  try{const o={n:q.ad,job:'u_'+u,kind:'work',g:q.r[2],trait:'',k:i+3,rig:r,m:'act',a:'idle',ph:i*1.7%6,tp:0,vis:true,sabit:1};HALK1090.giy(o);if(r.h1090){S.n++;r.h1090.T.anim=(rr,N,z)=>{const h=rr.h1090;if(h&&h.o)adim(h.o,rr,z.dt,z.s);};}else S.err=S.err||HALK1090.S.err;}catch(e){S.err=String(e&&e.stack||e);console.warn('1134 beden',e);}return r;}
 function adim(o,r,dt,s){if(!dt)return;const sp=s&&s.spd||0,v=s&&s.act;o.m=sp>.12?'walk':'act';if(v==='swing'||v==='slam'||v==='claw'){const k=Math.min(.999,(s.actT||0)/(s.actDur||.6));o.m='act';o.a='spar';o.tp=k/.8-o.ph;o.vur=1;}else{if(o.vur){o.vur=0;}o.tp+=dt;o.a='idle';}o.talk=v==='cast'?1:null;HALK1090.poz(o,r,dt);}
 return{S,kur,adim};
})();
