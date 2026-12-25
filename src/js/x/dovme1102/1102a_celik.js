/* 1102a · Gerçek dövme (öneri 51), çelik ve biçim hesabı. Zar yoktur: aynı maden, aynı ısı, aynı çizim hep aynı namluyu verir; oyuncu öğrenir.
   Namlu d = { L boy (m), a:[9] sırt yarı genişliği, b:[9] ağız yarı genişliği (m), T kalınlık (m), o oluk 0/1,
               k kömür 0..6, kor 0..3, ruh 0..3, f katlama 0..10, q su verme ısısı, x ocakta görülen en yüksek ısı (°C), s ortam 0 yağ 1 su 2 tuzlu kar, m menevişleme 0..1 }
   Çelik: karbon sertleşebilme verir, katlama onu yakar. Dönüşüm ısısının altında su verirsen sertleşmez, çok üstünde tane büyür. Hızlı ortam ince kesiti çatlatır.
   Biçim: kütle, denge, eylemsizlik, vuruş noktası, eğilme ve uç açısı çizimden toplanır; oyundaki hasar, hız, kritik ve sersem buradan çıkar. Saf hesap. */
const CELIK1102=(()=>{
 const N=8,RO=7800,kl=(v,a,b)=>v<a?a:v>b?b:v,ss=(x,a,b)=>{x=kl((x-a)/(b-a),0,1);return x*x*(3-2*x);};
 const kalin=(d,i)=>{const w=d.a[i]+d.b[i];return d.T*(1-.5*i/N)*Math.min(1,w/.03);};
 /* ---------- çelik ---------- */
 const karbon=d=>kl(.12+d.k*.2-d.f*.035,.03,1.4),donus=c=>c<.77?912-185*c/.77:727+(c-.77)*60;
 function celik(d){const c=karbon(d),A=donus(c),h=1-.5*Math.exp(-d.f/2.4),mar=ss(d.q,A-25,A+30),tane=kl((Math.max(d.q,d.x||0)-A-95)/190,0,1);let tm=1,tx=0;for(let i=1;i<N;i++){const t=kalin(d,i);tm=Math.min(tm,t);tx=Math.max(tx,t);}
  const hiz=[.72,1,1.3][d.s],derin=kl(hiz*(1+d.kor*.06)*Math.pow(.0085/tx,.4)/.82,.35,1),Hm=1-Math.exp(-c*2.7);
  /* gerilme: hızlı ortam, çok karbon, kalınla incenin farkı, iri tane; katlanmış çelik daha çok taşır */
  const ger=mar*hiz*(.32+c*.72)*(1+.16*(tx/Math.max(tm,.0012)-1))*(1+tane*.7)/(.75+.45*h),cat=ger>1.12;
  const H0=Hm*(.12+.88*mar*derin)*(.72+.28*h)*(1-.2*tane),H=H0*(1-.36*Math.pow(d.m,1.4)),tok=kl(1.02-H0*.95+d.m*.72+(h-.6)*.35-tane*.45+d.ruh*.02,.02,1);
  return{c,A,h,mar,tane,ger,cat,H:kl(H,0,1),tok};}
 /* ---------- biçim ---------- */
 function bicim(d){let m=0,mx=0,I=0,es=0,wt=0,mw=0,mi=0;const dz=d.L/N,kay=1-.03*d.f,sp=[];for(let i=0;i<=N;i++){const w=d.a[i]+d.b[i],t=kalin(d,i),z=.12+i*dz,al=.5*w*t*(d.o&&i<6&&w>.026?.8:1),u=al*dz*RO*kay*(i===0||i===N?.5:1);m+=u;mx+=u*z;I+=u*z*z;sp.push((d.b[i]-d.a[i])/2);wt+=w;if(w>mw){mw=w;mi=i;}}
  const mb=m;/* balçak, kabza, topuz: topuz namluyu dengeler */const tp=.16+m*.16;m+=.3+tp;mx+=.3*.03-tp*.13;I+=.3*.004+tp*.017;
  const den=mx/m,vur=I/Math.max(.02,mx)-0,w=wt/(N+1);let sm=9;for(let i=1;i<N;i++){const q=d.a[i]+d.b[i],t=kalin(d,i);sm=Math.min(sm,q*t*t*t*(d.o&&i<6?.94:1)/Math.pow((N-i+1)/N*d.L,2.2));}
  const esn=sm*1e9,uc=Math.atan2((d.a[N-1]+d.b[N-1])/2,dz)*2,om=Math.pow(.23/I,.3),aci=[2,3,4,5,6].reduce((s,i)=>s+Math.atan(kalin(d,i)/Math.max(.008,d.a[i]+d.b[i]))*2,0)/5,eg=Math.abs(sp[6]-sp[1]);
  return{m,mb,den,vur,I,esn,uc,om,aci,eg,w,mw,mi,son:mi/N};}
 function tur(d,b,cls){if(cls==='cadi')return 'athame';if(b.aci>.72&&b.mb>1.35)return 'mace';if(b.son>=.62&&b.mw>.095&&b.mw>b.w*1.35)return 'axe';if(d.L>=1.1||b.m>3.1)return 'great';return 'sword';}
 /* ---------- oyundaki karşılığı; hepsi 1 çevresinde oran ---------- */
 function sonuc(d,cls){const c=celik(d),b=bicim(d),t=tur(d,b,cls),En=.5*b.I*b.om*b.om,E0=cls==='cadi'?.047:.115,doy=x=>2.05*(1-Math.exp(-x/1.62)),kes=kl(1.32-Math.abs(b.aci-(t==='mace'?.95:.2+.12*(1-c.tok)))*1.1,.45,1.32)*(1+Math.min(.1,b.eg*2.2)),dur=.55+.45*Math.sqrt(kl(b.esn/22,0,1)),kir=.6+.4*kl(c.tok/.55,0,1);
  const D=doy(Math.pow(En/E0,.62))*1.02*kes*dur*kir*(.5+.62*c.H)*(c.cat?.45:1),A=kl((b.om/(cls==='cadi'?1.9:1)-1)*(b.om>(cls==='cadi'?1.9:1)?48:74),-50,18),K=kl((1.15-b.uc)*4.2,0,4.6)*(.5+.5*c.H)*(t==='mace'?0:1),St=kl((b.den-.3)*95+(t==='mace'?16:0),0,34);
  const is=kl(.42*c.H+.22*Math.min(1,c.tok*1.6)+.2*c.h+.16*dur-(c.cat?.5:0)-.2*c.tane,0,1);return{c,b,t,D,A,K,St,is,rar:c.cat?0:is>.8?3:is>.64?2:is>.44?1:0};}
 /* yaptığı işten eşya: P seviyesi il. Rastgele ek yok; ekler madenden ve işten gelir */
 const ORTA=[5.5,8,10.5,14,18];
 function esya(d,cls,il){const r=sonuc(d,cls),t=Math.min(4,Math.floor(il/10)),M=1+(il-1)*.15,Y=Math.sqrt(1+(il-1)*.12),imp={physFlat:Math.max(2,Math.round(ORTA[t]*(cls==='cadi'?.62:1)*M*(1+t*.1)*r.D))},mods=[],ek=(k,v)=>{v=Math.round(v*10)/10;if(v>=.5)mods.push({k,v:v>=6?Math.round(v):v});};
  if(Math.abs(r.A)>=1)imp.aspd=Math.round(r.A);if(r.K>=.5)imp.crit=Math.round(r.K*10)/10;if(r.St>=2)imp.stunP=Math.round(r.St);if(cls==='cadi')imp.spellP=Math.round(18+26*r.is+d.ruh*4);
  if(!r.c.cat){ek(cls==='cadi'?'spellP':'physP',(2+7*r.c.H)*Y*(.6+.4*r.c.h));ek('fireFlat',d.kor*.9*M*(.6+.4*r.is));ek('lightFlat',d.ruh*.95*M*(.6+.4*r.is));ek('critM',Math.max(0,r.c.h-.7)*70*r.c.H);if(r.c.tok>.5)ek('life',(r.c.tok-.4)*22*M);}
  return{r,imp,mods};}
 /* iş boyunca demir kaç külçe ister */
 const demir=d=>Math.max(3,Math.ceil(bicim(Object.assign({},d,{f:0})).mb*5));
 return{N,kl,ss,kalin,karbon,donus,celik,bicim,tur,sonuc,esya,demir};
})();
if(typeof module!=='undefined')module.exports=CELIK1102;
