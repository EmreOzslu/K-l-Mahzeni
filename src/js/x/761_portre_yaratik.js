/* 761 · Bestiyar portrelerinden insansı düşman tarifleri (760 yontusu). Ölçüler dinlenme pozunda: kollar sarkık, metre. */
{const{tarif,LIB:L,sm,mix,hs,PI}=YONTU760;
 /* Çürümüş: paramparça kefen, göğe açılmış ağız, uzanan iri el */
 tarif('zombie',{sk:{hy:.88,ox:.2,chX:.3},durus:{chest:[.34,.12,.05],head:[-.5,-.15,.1],armL:[-.35,0,-.12],elbL:[-.35],armR:[-.95,0,-.1],elbR:[-.5]},yap(Y){
  Y.k('chest').m('et',0x8a7f6b,0xb5a78c).govde([[.62,.05,.05,.02],[.57,.13,.09,0],[.46,.19,.125,0],[.30,.165,.12,.0],[.12,.14,.11,.0],[-.04,.15,.115,0]],{w:y=>['chest',sm(-.05,.25,y)+.001,'hips',1-sm(-.05,.25,y)]});
  for(const k of['L','R']){Y.m('et',0x8d816c,0xb9ab92);L.kol(Y,k,[.07,.06,.045,.05,.034],{puruz:.06});Y.k('hand'+k).el(k==='L'?-1:1,{r:.05,uz:.17,ka:.0145,kiv:.45,tirnak:1});Y.m('et',0x776c5a,0x9a8d76);L.bacak(Y,k,[.085,.075,.05,.05,.036]);}
  Y.k('head').m('et',0x9c8f7b,0xc9bba0).bas({tip:'insan',ag:1,zayif:1,goz:0xcfc8b0,gg:.25});Y.m('sac',0x8d8672,0xb9b29c).sac(34,.36,{w:.017,bos:.45});
  Y.k('chest');Y.boru([[0,.52,.0],[0,.66,.01],[0,.74,.02]],[.055,.045,.05],{n:7,tk:.3,bk:[['chest',1],['chest',.5,'head',.5],['head',1]]});
  Y.m('bez',0x7b745e,0xb4ab8d);Y.kumas({y:.60,len:1.28,r0:[.12,.10],r1:[.33,.30],us:.55,kiv:10,der:.05,yir:.42,n:48,s:8,arka:.10,W:L.wCubbe()});
  Y.m('cul',0x8a8069,0xc0b696);L.manto(Y,{y:.63,len:.36,gen:.31,der:.23,kat:2,yir:.75});
  for(const k of['L','R']){Y.m('bez',0x837a63,0xb8ae90);L.yen(Y,k,{len:.5,yir:.65,r0:[.075,.075],r1:[.12,.13],arka:.13});}
 }});
 /* Kemik Rahip: mor kukuletalı iskelet, açık göğüs kafesi, rünlü hilal asa */
 tarif(['caster','v_caster'],{sk:{hy:.92,ox:.2,oy:.55},durus:{chest:[-.05,0,0],head:[-.22,0,0],armR:[-.62,0,-.32],elbR:[-.75],armL:[-.55,0,.5],elbL:[-.95,0,0]},yap(Y){
  Y.k('chest').m('kemik',0xa08f70,0xd6c8a4);L.kaburga(Y,{n:7,w:.12,d:.10,z:.045,r:.0125,y0:.50});L.omurga(Y,{z:-.02,n:9});
  Y.m('kat',0x1b131c,0x2a1d2a).govde([[.60,.09,.07,-.02],[.5,.15,.08,-.04],[.2,.12,.07,-.04],[-.1,.14,.09,-.02]],{w:y=>['chest',sm(-.1,.2,y)+.001,'etek',1-sm(-.1,.2,y)]});
  Y.k('head').m('kemik',0xb3a27f,0xe2d5b2).bas({tip:'kurukafa',ag:.55,goz:0x59f0d8,gg:2.2,gb:.009});Y.m('kat',0x4b3750,0x8c6f8c).kukuleta({ac:.74,one:.035,siv:.05});
  Y.k('chest').m('kemik',0xa08f70,0xcdbf9a);Y.boru([[0,.55,.02],[0,.66,.02],[0,.72,.02]],[.028,.026,.03],{n:6,dilim:.2,dn:3});
  for(const k of['L','R']){Y.m('kemik',0xa39272,0xdccfaa);L.kol(Y,k,[.036,.028,.034,.026,.026],{n:6});Y.k('hand'+k).el(k==='L'?-1:1,{r:.042,uz:.16,ka:.0105,tut:k==='R',kiv:.25});}
  Y.m('kat',0x48334d,0x8a6d86);Y.k('chest').kumas({y:.60,len:1.50,r0:[.12,.10],r1:[.44,.40],a0:.62,a1:PI*2-.62,us:.7,kiv:9,der:.05,yir:.24,n:54,s:9,arka:.08,W:L.wCubbe()});
  Y.m('cul',0x6a5a4c,0xa8987c).kumas({y:.02,len:.9,r0:[.13,.10],r1:[.26,.24],a0:-.75,a1:.75,kiv:9,der:.035,yir:.5,n:21,s:6,W:(t,a)=>['etek',1]});
  Y.m('kat',0x54405a,0x987b94);L.manto(Y,{y:.64,len:.36,gen:.33,der:.24,kat:2,yir:.5});
  for(const k of['L','R']){Y.m('kat',0x4b3750,0x8c6f8c);L.yen(Y,k,{len:.62,y:.2,yir:.4,r0:[.06,.06],r1:[.13,.17],arka:.2,n:21});}
  Y.k('handR').m('kemik',0x7c6b52,0xb7a582);const A=[[.0,-.95,.05],[.0,-.4,.05],[0,.2,.05],[0,.62,.05],[-.05,.76,.05],[-.02,.90,.05],[.1,.96,.05],[.21,.90,.05],[.23,.78,.05],[.16,.71,.05]];Y.boru(A,t=>.021*(t>.55?1.25-.9*(t-.55):1),{n:6,s:26,dilim:.24,dn:13,tk:.3});
  Y.m('kemik',0x2f9f8f,0x8dfff0,1.6);for(let i=0;i<9;i++){const y=-.5+i*.13;Y.top(.012*(i%2?1:-1),y,.071,.006,.03,.006,{n:4,m:3});}for(const p of[[-.045,.78],[-.01,.9],[.09,.955],[.19,.9]])Y.top(p[0],p[1],.078,.012,.018,.007,{n:4,m:3});
 }});
}
