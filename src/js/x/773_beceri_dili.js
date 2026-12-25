/* 773 · Beceri dili (Emre, 23 Ara 2026: "skillerin anlamı ve etkisi tarzı daha büyük olmalı buna iyi çalış")
   Teşhis: hangi beceri basılırsa basılsın ayakta aynı krem çift halka açılıyordu; asıl beceri görünmüyordu. Renkler toplamalı karışım + ACES ile beyaza doyuyordu.
   Her beceri artık kendi BİÇİMİYLE okunur, biçim hasarın gerçek alanıdır (yarıçap, açı, uzunluk oyunun kendi değerinden):
     yay (savuruş) · hat (yarık, hamle) · halka (çevre patlaması) · koni (nefes) · kuyruklu mermi · kalın şimşek · hedef mührü (gecikmeli/yağmur) · girdap (dönüş) · çember (süren etki)
   Her element kendi DESENİYLE: fiziksel kırık taş, ateş dil dil alev, buz kristal diş, şimşek dallı damar. Renk körü de ayırır.
   Üç an: silah ucunda toplanma → alanı dolduran biçim → düşmanda iz (patlama + 772'nin ayak deseni).
   Büyürken okunurluk düşmesin: alan işaretleri yerde, düşmanın ALTINDA kalır; düz renk + koyu kenar (toplamalı değil), düşman üstünde silüet olur.
   Tek gölgelendirici, ortak geometri, en çok 26 canlı işaret; ışık ve doku yok. Hasar, menzil, süre, bekleme değişmez. Kapatma: SET.beceri773=false ya da ?d770=0 */
const DIL773=(()=>{
 const on=()=>DVS770.on('beceri773'),S={n:0,canli:0,zirve:0,tur:{}},EN=26;
 const EL={phys:0,fire:1,cold:2,light:3},PAL=[[[.12,.085,.065],[.70,.50,.32],[1,.91,.74]]/*fiziksel*/,[[.24,.025,.0],[.98,.30,.02],[1,.86,.38]],[[.02,.10,.30],[.12,.58,1],[.86,.98,1]],[[.12,.03,.32],[.55,.24,1],[.95,.89,1]],/* 4: Kül Şövalyesi'nin çeliği: taş kırığı, içinde kor */[[.13,.06,.035],[.80,.33,.09],[1,.90,.66]]].map(a=>a.map(c=>new THREE.Vector3(...c)));
 const TIP={halka:0,yay:1,koni:2,hat:3,hedef:4,patla:5,perde:6,serit:7,mermi:8,girdap:9,cember:10};
 const VS='varying vec2 u;varying float yk;void main(){u=uv;yk=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const FS=`uniform int tip,el;uniform float k,t,s,h,g,en;uniform vec3 c0,c1,c2;varying vec2 u;varying float yk;
 float H(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
 float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
 float F(vec2 p){return .6*N(p)+.3*N(p*2.1+7.)+.1*N(p*4.3+3.);}
 float D(float x){return abs(fract(x)-.5)*2.;}
 /* element deseni: r yarıçap (0..1), a açı, e kenardan uzaklık payı */
 float doku(float r,float a,float w){
  if(el==1){float n=F(vec2(a*3.2+s,r*5.-t*3.2));return smoothstep(.30,.72,n+.35*w);}
  if(el==2){float z=D(a*2.2282+s*.1)*.5+D(a*3.5014+s)*.5;return smoothstep(.38,.60,z*.75+w*.45);}
  if(el==3){float y=a+.22*(N(vec2(r*9.+s,floor(t*14.)))-.5)*(1.+r),q=D(y*1.4324+s*.3);return max(smoothstep(.80,.95,q),.35*smoothstep(.5,.9,q)*w);}
  float y=a+.30*(N(vec2(r*5.,s))-.5),q=D(y*1.7507+s);return max(smoothstep(.86,.97,q),smoothstep(.50,.75,F(vec2(a*4.,r*7.+s)))*w);}
 void main(){
  vec2 p=u*2.-1.;float r=length(p),a=atan(p.x,p.y),m=0.,o=0.,son=1.;
  if(tip==0){/* halka: cephe dışa koşar, arkasında desen kalır */
   if(r>1.)discard;float f=1.-pow(1.-min(1.,k*3.4),2.4);float dis=el==2?.10*D(a*2.2282+s*.1):el==1?.13*F(vec2(a*4.+s,t*3.)):.04*N(vec2(a*6.,s));
   float c=f*.96-dis*f,w=smoothstep(c-.24,c-.02,r)*(1.-smoothstep(c,c+.025,r));float ic=(1.-smoothstep(c-.05,c,r))*doku(r,a,w)*(.55+.45*r);
   m=max(w*(.72+.28*doku(r,a,w)),ic*.8);o=(1.-smoothstep(c,c+.05,r))*.42*smoothstep(.05,.3,r);son=1.-smoothstep(.45,1.,k);}
  else if(tip==1){/* yay: parlak ağız h açısını süpürür, dış kenar kesin */
   if(r>1.)discard;float uc=mix(-h,h,1.-pow(1.-min(1.,k*2.7),2.));float ig=g>0.?a:-a,ar=uc-ig;
   float ac=smoothstep(-.03,.03,ar)*(1.-smoothstep(h-.02,h+.05,abs(a))),iz=exp(-ar*(1.1+2.2*k));
   float b=smoothstep(.34,.80,r)*(1.-smoothstep(.95,.985,r));float lif=.42+.58*smoothstep(.30,.72,F(vec2(r*19.+s,a*1.4)));m=ac*(b*(.22+.78*iz)*lif+smoothstep(.90,.945,r)*(1.-smoothstep(.965,.985,r)));
   m=max(m,ac*iz*step(ar,.14)*smoothstep(.16,.4,r)*(1.-smoothstep(.95,.985,r)));o=ac*smoothstep(.2,.7,r)*.34;son=1.-smoothstep(.42,1.,k);}
  else if(tip==2){/* koni: cephe ileri akar */
   if(r>1.)discard;float f=min(1.,k*2.4),ac=1.-smoothstep(h-.10,h+.02,abs(a)+.10*N(vec2(r*6.,t*4.+s)));float w=smoothstep(f-.35,f,r)*(1.-smoothstep(f,f+.03,r));
   float n=el==1?smoothstep(.36,.78,F(vec2(a*9.+s,r*3.2-t*4.2))*.8+.34*F(vec2(a*21.,r*7.-t*7.))+.22*w):doku(r,a,w+.3);m=ac*(1.-smoothstep(f,f+.03,r))*smoothstep(.02,.13,r)*max(n,w*n*1.2)*(1.-.30*r);
   o=ac*(1.-smoothstep(f,f+.05,r))*.4;son=1.-smoothstep(.55,1.,k);}
  else if(tip==3){/* hat: u.y boyunca açılır; ortada yarık, kenarda alan sınırı */
   float y=u.y,x=p.x,f=1.-pow(1.-min(1.,k*g),2.);if(y>f)discard;float jag=.34*(N(vec2(y*en*1.6,s))-.5)+.12*(N(vec2(y*en*5.,s+3.))-.5);
   float d=abs(x-jag),kal=(el==3?.11:.27)*(1.-.55*y)*(1.-.4*smoothstep(.5,1.,k));float yr=1.-smoothstep(kal*.6,kal,d);
   float dal=doku(d*1.2,y*en*1.9,1.-d)*(1.-smoothstep(.25,.85,d));float ucb=smoothstep(f-.16,f,y)*(1.-smoothstep(.55,.95,abs(x)));
   m=max(max(yr,dal*.72),ucb*(1.-step(.999,f)));if(el==1)m=max(m,(1.-smoothstep(.1,.75,d))*smoothstep(.35,.8,F(vec2(x*3.+s,y*en*1.5-t*2.2))));
   o=(1.-smoothstep(.55,.95,abs(x)))*.38;float ke=smoothstep(.0,.05,y);m*=ke;o*=ke;son=1.-smoothstep(h,1.,k);}
  else if(tip==4){/* hedef mührü: kazınmış sınır; süre dıştan içe kapanan cephe. g>0: yağmur boyunca durur */
   if(r>1.)discard;float n=F(vec2(a*5.+s,r*6.)),w=.028+.030*n,c=smoothstep(.945-w,.955-w*.5,r)*(1.-smoothstep(.965,.99,r))*smoothstep(.20,.36,F(vec2(a*9.,s))+.16);
   float ai=a*3.6606,hh=H(vec2(floor(ai+11.5),floor(s*7.))),tik=step(.35,hh)*(1.-smoothstep(.10,.24,abs(fract(ai+.5)-.5)/max(.05,(r-(.90-.20*hh))*4.5)))*step(.90-.20*hh,r)*(1.-smoothstep(.93,.95,r));
   float isr=el==2?(1.-smoothstep(.015,.055,abs(sin(a*3.))*r-.008))*(.5+.5*n):el==3?doku(r,a,.2):el==1?smoothstep(.52,.74,F(vec2(a*3.+s,r*4.-t*1.8))):doku(r,a,.05);
   float cp=1.-k,cep=g>0.?0.:smoothstep(cp-.03,cp,r)*exp(-(r-cp)*5.5)*(.45+.55*doku(r,a,.8))*step(cp,r);
   m=max(max(c,tik*.7),isr*.46*(1.-smoothstep(.5,.86,r)));m=max(m,cep*(.55+.45*k));o=.34*(1.-smoothstep(.94,1.,r))*(.55+.45*r);son=smoothstep(0.,.05,k)*(1.-smoothstep(.94,1.,k));}
  else if(tip==5){/* temas patlaması */
   if(r>1.)discard;float f=1.-pow(1.-k,3.),q=D(a*(el==2?.955:1.4324)+s),si=el==1?.35+.55*F(vec2(a*2.+s,t*4.)):.30+.68*pow(q,2.4);float w=1.-smoothstep(f*si*.96,f*si,r);
   m=w*(1.-smoothstep(.0,.9,k)*smoothstep(.0,.8,1.-r/max(.05,f)));o=w*.6;son=1.-smoothstep(.45,1.,k);}
  else if(tip==6){/* perde: dikey alev, buz dişi, yıldırım örtüsü */
   float x=u.x*en,y=u.y;float dl=el==1?.25+.75*F(vec2(x*1.4,t*2.6+s)):el==2?.18+.82*pow(D(x*.9+s),1.7)*(.6+.4*H(vec2(floor(x*.9+s+.5),s))):el==3?.3+.7*N(vec2(x*2.,floor(t*16.))):.2+.5*F(vec2(x*1.1,s));
   dl*=(1.-smoothstep(.35,1.,k))*min(1.,k*7.);float w=1.-smoothstep(dl*.7,dl,y);m=w*(el==3?smoothstep(.62,.9,D(x*.8+.5*N(vec2(y*6.,floor(t*16.)))))+.12:(1.-.55*y/max(.05,dl)));o=w*.3;son=.88;}
  else if(tip==7){/* şerit: kalın şimşek gövdesi */
   float x=abs(p.x);m=(1.-smoothstep(.16,.42,x))+.0;o=(1.-smoothstep(.55,1.,x))*.62;m=max(m,.30*(1.-smoothstep(.3,.8,x)));son=(1.-k*k)*(k>.35?.6+.4*step(.5,fract(t*22.)):1.);}
  else if(tip==8){/* mermi: yuvarlak baş, akan kuyruk (u.y=1 ön) */
   float y=u.y,b=length(vec2(p.x*1.02,(y-.80)*(el==2?2.4:4.6)));float bas=1.-smoothstep(.45,.92,b);float ky=smoothstep(0.,.78,y)*(1.-smoothstep(.78,.86,y));
   float en2=.12+.62*y,x=p.x+.22*(1.-y)*(N(vec2(y*5.-t*9.,s))-.5)*2.;float n=el==1?F(vec2(p.x*3.+s,y*4.+t*9.)):el==3?smoothstep(.35,.8,N(vec2(p.x*5.,y*8.+t*22.))):.75;
   float kr=(1.-smoothstep(en2*.45,en2,abs(x)))*ky*n;m=max(bas,kr*.85);if(el==2)m=max(m,(1.-smoothstep(.0,.30*(1.02-y),abs(p.x)))*step(.55,y));o=max((1.-smoothstep(.7,1.,b)),(1.-smoothstep(en2*.7,en2*1.15,abs(x)))*ky*.6)*.7;}
  else if(tip==9){/* girdap: dönen iki bıçak */
   if(r>1.)discard;float q=fract((a+t*17.)/3.14159+r*.22);float b=smoothstep(.25,.62,r)*(1.-smoothstep(.95,.985,r));float cz=smoothstep(.42,.78,F(vec2(r*17.+s,(a+t*17.)*.9)));m=b*pow(q,2.4)*(.18+.82*cz);m=max(m,.42*smoothstep(.93,.95,r)*(1.-smoothstep(.97,.985,r)));o=b*.30;son=smoothstep(0.,.05,k)*(1.-smoothstep(.9,1.,k));}
  else{/* çember: süren etki, oyuncunun ya da kulenin çevresinde */
   if(r>1.)discard;float z=D(a*1.9099+t*.5);m=smoothstep(.90,.92,r)*(1.-smoothstep(.96,.98,r))*step(.30,z)+.6*smoothstep(.80,.93,r)*(1.-smoothstep(.93,.95,r))*doku(r,a+t*.4,.3);o=smoothstep(.72,.92,r)*(1.-smoothstep(.97,1.,r))*.35;son=smoothstep(0.,.05,k)*(1.-smoothstep(.9,1.,k));}
  if(tip!=7&&tip!=8){vec2 fp=tip==3?vec2(p.x*2.2,u.y*en*1.1):tip==6?vec2(u.x*en,u.y*3.):p*3.4;float fr=F(fp*2.3+s*3.);m*=.55+.75*smoothstep(.22,.66,fr);o*=.6+.7*fr;}
  float al=clamp(max(o,smoothstep(.03,.40,m)),0.,1.)*son*h2;if(al<.012)discard;
  vec3 c=mix(c0,c1,smoothstep(.05,.45,m));c=mix(c,c2,smoothstep(.62,1.,m));gl_FragColor=vec4(c,al*.94);}`.replace('uniform vec3 c0','uniform float h2;uniform vec3 c0');
 let G=null;const HAVUZ=[],CANLI=[];
 function geo(){if(G)return G;const yer=new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2);/* uv.y=1 → ileri (+z) */
  const uv=yer.attributes.uv,ps=yer.attributes.position;for(let i=0;i<4;i++)uv.setXY(i,ps.getX(i)*.5+.5,ps.getZ(i)*.5+.5);
  const hat=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);{const q=hat.attributes.position,w=hat.attributes.uv;for(let i=0;i<4;i++){w.setXY(i,q.getX(i)+.5,q.getZ(i)+.5);q.setZ(i,q.getZ(i)+.5);}}
  return G={yer,hat,perde:new THREE.CylinderGeometry(1,.94,1,LOW?20:36,1,true).translate(0,.5,0)};}
 function yeni(){const m=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,uniforms:{tip:{value:0},el:{value:0},k:{value:0},t:{value:0},s:{value:0},h:{value:1},g:{value:0},en:{value:1},h2:{value:1},c0:{value:PAL[0][0]},c1:{value:PAL[0][1]},c2:{value:PAL[0][2]}}});
  const o=new THREE.Mesh(geo().yer,m);o.frustumCulled=false;o.name='dil773';return o;}
 const yer=(x,z)=>(typeof gY10==='function'?gY10(x,z)||0:0);
 /* işaret koy: {tip,el,x,z,y,r,sx,sz,yon,omur,h,g,guc,izle} */
 function koy(o){if(CANLI.length>=EN){const e=CANLI.find(q=>!q.o.kal)||CANLI[0];birak(e);}
  const m=HAVUZ.pop()||yeni(),U=m.material.uniforms,e=EL[o.el]??0,pl=PAL[!e&&P?.cls==='sovalye'?4:e],q={m,o,t:0};U.tip.value=TIP[o.tip];U.el.value=e;U.c0.value=pl[0];U.c1.value=pl[1];U.c2.value=pl[2];U.k.value=0;U.t.value=T;U.s.value=(S.n*1.37)%9;U.h.value=o.h??1;U.g.value=o.g??0;U.en.value=o.en??1;U.h2.value=(o.guc??1)*(DVS770.sakin()?.7:1)*(o.tip==='mermi'||o.tip==='serit'?1:ALAN03);/* 1075: alan biçimleri %30 saydam; mermi ve şimşek aynı */
  const d=o.tip==='perde';m.geometry=o.geo||(d?geo().perde:o.tip==='hat'?geo().hat:geo().yer);m.rotation.set(0,o.yon||0,0);const sx=o.sx??o.r,sz=o.sz??o.r;m.scale.set(sx,d?o.boy||1:1,sz);if(o.geo){m.scale.set(1,1,1);m.rotation.set(0,0,0);}if(o.geo2)m.geometry=geo().hat;
  m.position.set(o.x||0,o.geo?0:(o.y??(yer(o.x,o.z)+.062+.003*(S.n%6))),o.z||0);m.renderOrder=d||o.tip==='mermi'||o.tip==='serit'?6:2;m.visible=true;(o.ana||scene).add(m);if(o.guncel)o.guncel(q);S.n++;S.tur[o.tip]=(S.tur[o.tip]||0)+1;CANLI.push(q);S.zirve=Math.max(S.zirve,CANLI.length);return q;}
 function birak(q){const i=CANLI.indexOf(q);if(i>=0)CANLI.splice(i,1);q.bitti=1;q.m.removeFromParent();if(q.o.geo)q.o.geo.dispose();if(HAVUZ.length<EN)HAVUZ.push(q.m);}
 function kare(dt){for(let i=CANLI.length-1;i>=0;i--){const q=CANLI[i],o=q.o;q.t+=dt;const U=q.m.material.uniforms;U.k.value=Math.min(1,q.t/o.omur);U.t.value=T;
  if(o.izle){const p=o.izle();if(!p){birak(q);continue;}q.m.position.x=p.x;q.m.position.z=p.z;if(!o.ana)q.m.position.y=yer(p.x,p.z)+.065;}
  if(o.guncel&&q.t<o.omur)o.guncel(q);
  if(q.t>=o.omur||o.zon&&o.zon!==Z)birak(q);}S.canli=CANLI.length;}
 /* kameraya dönük şerit: noktalar arası kırıklı kalın gövde */
 function serit(pts,el,en,omur,kir){const c=camera.position,V=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(1,Math.min(7,Math.round(L/.55)));for(let j=i?1:0;j<=n;j++){const k=j/n,g=(j===n||j===0)?0:kir;V.push([lerp(a[0],b[0],k)+R(-g,g),lerp(a[1],b[1],k)+R(-g,g)*.6,lerp(a[2],b[2],k)+R(-g,g)]);}}
  const P0=[],UV=[],I=[];for(let i=0;i<V.length;i++){const a=V[Math.max(0,i-1)],b=V[Math.min(V.length-1,i+1)],p=V[i];let tx=b[0]-a[0],ty=b[1]-a[1],tz=b[2]-a[2],vx=c.x-p[0],vy=c.y-p[1],vz=c.z-p[2];let x=ty*vz-tz*vy,y=tz*vx-tx*vz,z=tx*vy-ty*vx;const l=Math.hypot(x,y,z)||1,w=en*(.72+.28*Math.sin(i*2.1));x*=w/l;y*=w/l;z*=w/l;P0.push(p[0]-x,p[1]-y,p[2]-z,p[0]+x,p[1]+y,p[2]+z);const k=i/(V.length-1||1);UV.push(0,k,1,k);if(i)I.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);return koy({tip:'serit',el,geo:g,omur});}

 /* ---------- arketip → biçim ---------- */
 const uc=()=>UC771.al()||{x:P.x+Math.sin(P.face)*.7,y:1.2,z:P.z+Math.cos(P.face)*.7};
 const toplan=(el,b)=>{const u=uc();koy({tip:'patla',el,x:u.x,y:u.y,z:u.z,r:b,omur:.2,guc:.95});};
 const halka=(x,z,r,el,o)=>{o=o||{};koy({tip:'halka',el,x,z,r:r*1.04,omur:o.omur||.62,guc:o.guc});if(!LOW&&o.boy)koy({tip:'perde',el,x,z,r:r*.93,boy:o.boy,en:Math.round(r*9),omur:(o.omur||.62)*.85,guc:.9});};
 const alan=s=>Math.sqrt(s.area||1);
 let SON=-9,VUR=null,vi=0;const VL=[0,1,2,3,4,5].map(()=>({x:0,z:0,t:-9}));let KIM=null;/* şu an çalışan beceri: iç çağrıların (boltFx, tele) rengi buradan */
 const IMZA={
  arc(s){const p=s.p,big=s.combo===2,r=p.r*alan(s)*(big?1.2:1),h=Math.min(3.05,p.arc/2+.12),bas=!(s.sk.cost>0);for(let i=0;i<(p.hits||1);i++)after(firstSkillImpact07(s)+i*.13,()=>{const y=(s.combo===1||i%2)?-1:1;koy({tip:'yay',el:s.sk.el,x:P.x,z:P.z,r:r*1.03,yon:P.face,h,g:y,omur:big?.44:bas?.28:.42,guc:bas&&!big?.8:1});if(big||!bas)koy({tip:'halka',el:s.sk.el,x:P.x+Math.sin(P.face)*r*.55,z:P.z+Math.cos(P.face)*r*.55,r:r*.5,omur:.42,guc:.85});});},
  line(s){const l=s.p.len*alan(s),w=s.p.w*alan(s);after(firstSkillImpact07(s),()=>{const f=P.face;koy({tip:'hat',el:s.sk.el,x:P.x,z:P.z,sx:w*1.7,sz:l+.3,yon:f,en:l,g:4.2,h:.55,omur:1.05});koy({tip:'patla',el:s.sk.el,x:P.x+Math.sin(f)*1.5,z:P.z+Math.cos(f)*1.5,r:w*.85,omur:.3});});},
  circle(s){const r=s.p.r*alan(s);after(firstSkillImpact07(s),()=>halka(P.x,P.z,r,s.sk.el,{boy:Math.min(1.9,.45+r*.2),omur:r>5?.95:.7}));},
  cone(s){const p=s.p,r=p.r*alan(s);toplan(s.sk.el,.55);koy({tip:'koni',el:s.sk.el,x:P.x,z:P.z,r:r*1.03,yon:P.face,h:p.arc/2+.12,omur:.62});},
  proj(s){toplan(s.sk.el,s.sk.cost>0?.62:s.big?.6:.38);},
  chain(s){toplan(s.sk.el,.55);},
  ground(s,t,X){const p=s.p,r=p.r*alan(s),[x,z]=X,el=s.sk.el,b=p.meteor?1.35:1;koy({tip:'hedef',el,x,z,r:r*1.02,omur:p.delay,kal:1});toplan(el,.6);
   if(p.meteor)gok(x,z,el,p.delay,.7+.42*r,[x-4,14,z-2],4.2+r*.6);
   after(p.delay,()=>{halka(x,z,r*b,el,{boy:p.meteor?Math.min(3.2,1+r*.55):.7,omur:p.meteor?1.05:.85});koy({tip:'halka',el:'phys',x,z,r:r*.8,omur:1.5,guc:.8});});
   if(p.after)after(p.delay+.7,()=>halka(x,z,r*1.8,el,{boy:.5,omur:.75,guc:.9}));},
  wall(s,t,X){const p=s.p,n=Math.round(p.n*alan(s)),L=n*.9,om=(p.t||3)*s.dur;toplan(s.sk.el,.55);if(p.ring)return koy({tip:'cember',el:s.sk.el,x:X[0],z:X[1],r:p.ring+.5,omur:om,kal:1});
   if(p.line)koy({tip:'hat',el:s.sk.el,x:P.x,z:P.z,sx:1.9,sz:L+.5,yon:P.face,en:L,g:9,h:.86,omur:om,kal:1});
   else{const[x,z]=X,a=Math.atan2(x-P.x,z-P.z),px=Math.cos(a),pz=-Math.sin(a);koy({tip:'hat',el:s.sk.el,x:x-px*L/2,z:z-pz*L/2,sx:1.9,sz:L,yon:Math.atan2(px,pz),en:L,g:12,h:.86,omur:om,kal:1});}},
  leap(s){const q=P.leap;if(!q)return;const r=s.p.r*alan(s);koy({tip:'hedef',el:s.sk.el,x:q.x1,z:q.z1,r,omur:q.dur,kal:1});after(q.dur,()=>{halka(q.x1,q.z1,r,s.sk.el,{boy:.95,omur:.75});koy({tip:'halka',el:'phys',x:q.x1,z:q.z1,r:r*.75,omur:1.1,guc:.85});});},
  dash(s,t,X,x0,z0){const p=s.p,f=P.face;if(p.blink){const l=Math.hypot(P.x-x0,P.z-z0);if(l<.5)return;const a=Math.atan2(P.x-x0,P.z-z0);koy({tip:'hat',el:s.sk.el,x:x0,z:z0,sx:1.1,sz:l,yon:a,en:l,g:6,h:.4,omur:.6});koy({tip:'patla',el:s.sk.el,x:x0,z:z0,r:1,omur:.35});halka(P.x,P.z,p.nova*alan(s),s.sk.el,{boy:.8,omur:.65});return;}
   koy({tip:'hat',el:s.sk.el,x:x0,z:z0,sx:(p.w||1.4)*1.2,sz:p.dist,yon:p.back?f+Math.PI:f,en:p.dist,g:3.2,h:.45,omur:.62});},
  whirl(s){const r=s.p.r*alan(s),w=P.whirl;koy({tip:'girdap',el:s.sk.el,x:P.x,z:P.z,r:r*1.04,omur:s.p.dur*s.dur,kal:1,izle:()=>P.whirl===w&&w?P:null});},
  rain(s,t,X){const p=s.p,r=p.r*alan(s);toplan(s.sk.el,.6);koy({tip:'hedef',el:s.sk.el,x:X[0],z:X[1],r:r*1.03,omur:p.dur*s.dur+.35,g:1,kal:1});},
  orbit(s){const q=P.orbits[P.orbits.length-1];toplan(s.sk.el,.55);koy({tip:'cember',el:s.sk.el,x:P.x,z:P.z,r:(s.p.r||1.8)+.35,omur:s.p.dur*s.dur,kal:1,izle:()=>P.orbits.includes(q)?P:null});},
  totem(s,t){const a=Z.allies[Z.allies.length-1];if(!a||a.kind!=='totem'||a.s!==s)return;toplan(s.sk.el,.5);halka(a.x,a.z,1.6,s.sk.el,{boy:1.5,omur:.6});koy({tip:'cember',el:s.sk.el,x:a.x,z:a.z,r:s.p.r||(s.p.kind==='chain'?3:2.2),omur:s.p.dur*s.dur,kal:1,guc:.8,izle:()=>Z.allies.includes(a)?a:null});},
  buff(s){const p=s.p,r=(p.r||2.2)*alan(s);halka(P.x,P.z,r,s.sk.el==='phys'&&p.key==='nara'?'fire':s.sk.el,{boy:p.key==='nara'?1.9:1.4,omur:.8});
   if(p.key==='buzk'||p.key==='demir'){const c=P;koy({tip:'cember',el:s.sk.el,x:P.x,z:P.z,r:1.05,omur:(p.dur||6)*s.dur,kal:1,guc:.85,izle:()=>P===c&&(p.key==='buzk'?P.shield>0:P.buff.demir>0)?P:null});}},
  curse(s,t,X){koy({tip:'hedef',el:'light',x:X[0],z:X[1],r:s.p.r*alan(s),omur:.9,g:1});}
 };
 /* gökten düşen kütle: tek parça, kameraya dönük, kuyruklu. yol: başlangıç → (x,z), süre d; k² ile hızlanır */
 const _d=new THREE.Vector3(),_e=new THREE.Vector3(),_x=new THREE.Vector3(),_y=new THREE.Vector3(),_m=new THREE.Matrix4();
 function gok(x,z,el,d,en,bas,boy){const[ax,ay,az]=bas,y1=.25;return koy({tip:'mermi',el,x:ax,y:ay,z:az,sx:en,sz:boy,omur:d,geo2:1,guncel(q){const k=Math.min(1,q.t/d),kk=k*k,b=q.m;_d.set(x-ax,(y1-ay)*Math.max(.35,2*k),z-az).normalize();
   const px=lerp(ax,x,k),py=lerp(ay,y1,kk),pz=lerp(az,z,k),L=boy*(.55+.45*k);_e.set(camera.position.x-px,camera.position.y-py,camera.position.z-pz);_x.crossVectors(_d,_e).normalize();_y.crossVectors(_d,_x);_m.makeBasis(_x,_y,_d);b.quaternion.setFromRotationMatrix(_m);b.position.set(px-_d.x*L*.8,py-_d.y*L*.8,pz-_d.z*L*.8);b.scale.set(en,1,L);}});}
 /* oyunun kendi düşen beyaz küresi (ton eşleme rengini yutuyor) gizlenir; kıvılcımı kalır */
 const kureGizle=n=>{for(let i=n;i<fxl.length;i++){const m=fxl[i].mesh;if(m&&m.isMesh&&(m.geometry===FXG.sph||m.geometry===RG.box))m.visible=false;}};
 const benim=s=>s&&s.sk&&s.key&&!s.cosm&&!s.call&&!NET.cosm&&P&&!P.dead&&MODE==='play'&&P.load.includes(s.key)&&Z&&Z.kind!=='town'&&on();
 if(DVS770.acik){
  for(const a in IMZA)if(ARCH[a]){const o=ARCH[a];ARCH[a]=function(s,t){const b=benim(s),x0=P.x,z0=P.z,once=KIM,n0=fxl.length;if(b){KIM=s;SON=T;}let r,X=null;
    try{if(b)X=s.p?.self?[P.x,P.z]:tpos(t,a==='wall'||a==='curse'?5:6);r=o.apply(this,arguments);if(b){if(s.p?.meteor)kureGizle(n0);IMZA[a](s,t,X,x0,z0);}}catch(e){if(!b)throw e;console.warn('beceri773',a,e);}finally{KIM=once;}return r;};}
  /* mermi: kuyruklu gövde, hızına ve gücüne göre boy; çarpınca element patlaması */
  {const _s=SPELL282.track;SPELL282.track=function(p){const y=_s.apply(this,arguments);if(p&&p.d773===undefined){p.d773=null;try{if(p.m&&p.own==='p'&&p.s&&p.s.sk&&!p.s.cosm&&on()&&CANLI.length<EN-3&&!/^arrow|spear/.test(p.kind)){const el=p.s.sk.el,b=(p.s.sk.cost>0?1.15:.72)*(p.s.big?1.45:1)*(el==='fire'?1.15:1);
    p.d773=koy({tip:'mermi',el,ana:p.m,x:0,y:.02,z:-b*.95,sx:b*.5,sz:b*(el==='cold'?1.5:1.35),omur:9,kal:1});}}catch(e){}}return y;};}
  {const _k=killProj;killProj=function(i){const p=PROJ[i],q=p&&p.d773;if(q){p.d773=null;if(!q.bitti)birak(q);const g=p.expl||p.s.p?.expl;if(on())g?halka(p.x,p.z,g*alan(p.s)*1.12,p.s.sk.el,{boy:1.15,omur:.62}):koy({tip:'patla',el:p.s.sk.el,x:p.x,z:p.z,y:.7,r:p.s.big?1.25:.8,omur:.3});}return _k.apply(this,arguments);};}
  /* şimşek: ince çizgi kalın gövdeye döner; renk becerinin elementi */
  {const _b=boltFx;boltFx=function(pts,col){const r=_b.apply(this,arguments);try{if(on()&&Array.isArray(pts)&&pts.length>1&&Z?.kind!=='town'&&CANLI.length<EN-2){const c=col==null?0xffffff:col,R0=c>>16&255,B0=c&255,el=KIM?KIM.sk.el:R0>B0+40?'fire':'light',dik=pts[0][1]>5;serit(pts,el==='phys'?'light':el,KIM&&KIM.sk.a==='chain'?.23:dik?.30:.11,KIM&&KIM.sk.a==='chain'?.36:dik?.26:.18,dik?.30:.20);
     if(KIM&&KIM.sk.a==='chain')for(let i=1;i<Math.min(pts.length,6);i++)koy({tip:'patla',el,x:pts[i][0],z:pts[i][2],y:.9,r:.95,omur:.34});}}catch(e){}return r;};}
  {const _d=dropStrike;dropStrike=function(x,z,s,sr,vis){const once=KIM,b=on()&&s&&s.sk;const n0=fxl.length;if(b)KIM=s;try{return _d.apply(this,arguments);}finally{KIM=once;if(b)try{const el=vis==='bolt'?'light':vis==='ice'?'cold':vis==='fire'?'fire':'phys';if(vis!=='bolt'){kureGizle(n0);gok(x,z,el,.28,vis==='arrow'?.22:.55,[x+.8,9,z+.4],vis==='arrow'?1.6:2.6);}after(vis==='bolt'?0:.28,()=>koy({tip:'halka',el,x,z,r:sr*1.05,omur:.42,guc:.95}));}catch(e){}}};}
  /* kendi alan işaretimiz varken eski krem halka çizilmez; düşman uyarıları aynen kalır */
  {const _t=tele;tele=function(o){const r=_t.apply(this,arguments);if(r&&r.own==='p'&&r.s&&benim(r.s)&&r.g)r.g.visible=false;return r;};}
  /* 435: her becerinin ayağında açılan aynı krem çift halka gitti; ses, gövde ve el parlaması kalır */
  {const _r=ringFx;ringFx=function(x,z){if(P&&Z?.kind!=='town'&&on()){/* zindanda bütün yer halkaları aynı beyaz: kendi biçimimizin üstüne ikinci bir halka söz söylemesin */
    const d=Math.hypot(x-P.x,z-P.z);if(VUR&&Math.abs(x-VUR.x)<.3&&Math.abs(z-VUR.z)<.3||KIM&&d<9||(P.whirl||T-SON<.9)&&d<1.6)return new THREE.Object3D();
    for(const h of VL)if(T-h.t<.45&&Math.abs(x-h.x)<.6&&Math.abs(z-h.z)<.6)return new THREE.Object3D();
    for(const q of CANLI)if(!q.o.ana&&q.o.tip!=='serit'&&q.o.tip!=='patla'&&q.t<1&&Math.hypot(x-q.m.position.x,z-q.m.position.z)<.5)return new THREE.Object3D();}return _r.apply(this,arguments);};}
  if(typeof BECERI435!=='undefined'){let sus=0;const _c=BECERI435.cast;BECERI435.cast=function(){sus=on()?1:0;const L=this.later;if(sus)this.later=()=>{};try{return _c.apply(this,arguments);}finally{sus=0;this.later=L;}};const _r=ringFx;ringFx=function(){if(sus)return new THREE.Object3D();return _r.apply(this,arguments);};}
  /* isabet: beceri değdiği düşmanda kendi elementiyle patlar (kare başına en çok 5) */
  let kn=0,kt=-1;ON.add('hit',(e,s)=>{VUR=benim(s)?e:null;if(VUR){const h=VL[vi++%6];h.x=e.x;h.z=e.z;h.t=T;}},9e3,'dil773a');ON.add('hit',(e,s,d,crit)=>{VUR=null;if(!benim(s)||s.sk.a==='chain'||s.sk.a==='proj'&&!s.pierce)return;if(kt!==T){kt=T;kn=0;}if(kn++>=5||CANLI.length>EN-5)return;koy({tip:'patla',el:s.sk.el,x:e.x,z:e.z,y:.75,r:(crit?1.15:.8)*(e.boss?1.5:1),omur:crit?.32:.24,guc:.9});},-960,'dil773');
  XTICK.push(dt=>{if(CANLI.length)kare(dt);});
  /* beceri olayı atıştan önce gelir (yüklenen büyülerde .1–.3 sn): halkalar o andan susar */
  ON.add('skill',()=>{if(on()&&Z?.kind!=='town')SON=T;},9e3,'dil773b');
  {const _a=addFx;addFx=function(m){if(P?.whirl&&m?.geometry===FXG.ring&&on()&&Math.hypot(m.position.x-P.x,m.position.z-P.z)<.1)m.visible=false;return _a.apply(this,arguments);};}
  /* gölgelendirici ilk vuruşta değil kat girişinde derlensin */
  ON.add('floor',()=>{if(!on()||S.isit)return;S.isit=1;try{koy({tip:'patla',el:'phys',x:P.x,z:P.z,r:.01,omur:.1,guc:.02});}catch(e){}},0,'dil773');
 }
 return{on,S,koy,serit,halka,IMZA,CANLI,TIP};
})();
