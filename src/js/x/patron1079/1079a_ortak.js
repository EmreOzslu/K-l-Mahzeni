/* 1079 · Patron bedenleri baştan (öneri 84). 763'ün beş patronu kartındaki kişiye benzemiyordu: hepsi aynı kahverengi kumaş şeritleriydi.
   Kural: beden, dövüşten önce açılan karttaki kişidir (assets/ui12/boss_*); oyun kamerasından (tepeden) silüetiyle tanınır; canı azaldıkça bedeni değişir.
   Evre: can %50 altı → ikinci beden, %22 altı → üçüncü beden (1023'ün gölge evreleriyle aynı eşik). Değişen parça aynı derinin kemiğidir: büyür, açılır, kopar gibi durur; ek çizim yok.
   Kırılan parça (704) ve kopan kol (860) yeni bedenlerde de çalışır: seçiciler aşağıdaki dosyalarda güncellenir. Kapatma: ?c1079=0 (763 gövdeleri geri gelir). */
const BEDEN1079=(()=>{
 const AK=acik710(1079),{LIB:L,sm,mix,cl,hs,ga,PI}=YONTU760,S={n:0,err:null};
 const don=(x,y,z)=>{const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);return(X,Y,Z)=>{let t=X*e-Y*f;Y=X*f+Y*e;X=t;t=Y*a-Z*b;Z=Y*b+Z*a;Y=t;t=X*c+Z*d;Z=-X*d+Z*c;return[t,Y,Z];};};
 /* pahlı levha: p dış çizgi (önden bakınca saat yönünün tersi), d kalınlık. Mezar taşı, namlu, taç dilimi, kule penceresi */
 function levha(Y,p,d,o={}){const E=don(o.rx||0,o.ry||0,o.rz||0),n=p.length,w=(x,y,z,t,s)=>{const q=E(x,y,z);return Y.v(q[0]+(o.x||0),q[1]+(o.y||0),q[2]+(o.z||0),x*(o.uk||2.4)+.5,y*(o.uk||2.4)+.5,t,s,o.W);};let cx=0,cy=0;for(const q of p){cx+=q[0]/n;cy+=q[1]/n;}if(o.m){cx=o.m[0];cy=o.m[1];}
  const pah=o.pah??.8,yuz=(z,e)=>{const c=w(cx,cy,z,.08,o.ic||.72),A=p.map(q=>w(cx+(q[0]-cx)*pah,cy+(q[1]-cy)*pah,z,.18,.8)),B=p.map(q=>w(q[0],q[1],z*.35,.95,1.15));for(let i=0;i<n;i++){const j=(i+1)%n;if(e>0){Y.f(c,A[i],A[j]);Y.f(A[i],B[i],A[j]);Y.f(A[j],B[i],B[j]);}else{Y.f(c,A[j],A[i]);Y.f(A[j],B[i],A[i]);Y.f(B[j],B[i],A[j]);}}return B;};
  const f=yuz(d/2,1),b=yuz(-d/2,-1);for(let i=0;i<n;i++){const j=(i+1)%n;Y.f(f[i],b[i],f[j]);Y.f(f[j],b[i],b[j]);}return Y;}
 /* mezar taşı çizgisi: kemerli tepe, kırık köşe */
 const tas=(w,h,k)=>{const p=[[-w,0],[w,0],[w,h*.66]];for(let i=1;i<6;i++){const a=i/6*PI;p.push([Math.cos(a)*w*(i===2&&k?.7:1),h*.66+Math.sin(a)*h*.34*(i===2&&k?.55:1)]);}p.push([-w,h*.66]);return p;};
 /* kurukafa: üst yarı baş kemiğinde, çene ayrı kemikte (güler, bağırır) */
 function kafa(Y,b,ce,o={}){const s=o.ol||1,u=o.uzun||1;Y.k(b);
  Y.yuz(26,17,(q,t)=>{const a=(q-.5)*PI*2-.6*Math.sin((q-.5)*PI*2),v=(t-.5)*PI,c=Math.cos(v),h=-Math.sin(v);let x=Math.sin(a)*c*.112,y=h*.135+.045,z=Math.cos(a)*c*.135;const on=Math.pow(Math.max(0,Math.cos(a)),1.3)*Math.min(1,c*1.7),al=sm(.03,-.07,y);x*=1-.30*al;y=Math.max(y,-.072);z+=al*on*.012;
   const ax=Math.abs(x),g=ga((ax-.043)/.023)*ga((y-.022)/.026),bu=ga(ax/.013)*ga((y+.022)/.024),ka=ga((ax-.045)/.035)*ga((y-.060)/.013),el=ga((ax-.068)/.02)*ga((y+.012)/.016),sk=ga((y-.045)/.03)*Math.abs(Math.sin(a));x*=1-.10*sk;
   z+=on*(ka*.022+el*.020-g*.050-bu*.030);const D=1-cl(on*(g*1.05+bu*.95)+sk*.18,0,.95);return[x*s,y*s*u,z*s,cl(.25*Math.max(0,h)+ka*.6+el*.7,0,1),D*(.9+.2*h)];},{sar:1,uk:.5,vk:.5});
  const a=Y.a,B=Y.b;for(let i=0;i<8;i++){const x=(i-3.5)*.0135;Y.kutu(x*s,-.080*s*u,(.121-ax2(x))*s,.0056*s,.020*s,.007*s,{n:1,rz:(hs(i,4)-.5)*.2});}
  if(ce){Y.k(ce);Y.boru([[-.076,.045,-.045],[-.080,-.010,-.020],[-.058,-.045,.045],[0,-.052,.088],[.058,-.045,.045],[.080,-.010,-.020],[.076,.045,-.045]].map(p=>p.map(v=>v*s)),[[.012*s,.020*s],[.015*s,.022*s],[.016*s,.024*s],[.018*s,.026*s],[.016*s,.024*s],[.015*s,.022*s],[.012*s,.020*s]],{n:6,s:18,on:[0,0,1],tk:0,koyu:()=>.95});for(let i=0;i<8;i++){const x=(i-3.5)*.0135;Y.kutu(x*s,-.022*s,(.090-ax2(x))*s,.0050*s,.013*s,.006*s,{n:1});}}
  /* göz ve burun çukuru siyah, içinde köz: uzaktan okunan şey bu karşıtlıktır */Y.k(b);const g0=Y.gl;Y.m('kat',0x050303,0x050303);for(const e of[-1,1])Y.top(e*.044*s,.018*s*u,.098*s,.029*s,.025*s,.020*s,{n:9,m:6,rz:e*.32});for(const e of[-1,1])Y.top(e*.009*s,-.028*s*u,.118*s,.009*s,.018*s,.012*s,{n:5,m:4,rz:e*.3});
  if(o.goz!=null){Y.m('lav',o.goz,o.goz2||0xffffff,o.gg||2.6);for(const e of[-1,1])Y.top(e*.043*s,.018*s*u,.112*s,.013*s,.011*s,.010*s,{n:7,m:5,ton:.5});}Y.a=a;Y.b=B;Y.gl=g0;return Y;}
 const ax2=x=>x*x*6.5;
 /* alev dili / su / duman şeridi: yukarı süzülen, uca incelen boru */
 const dil=(Y,x,y,z,h,w,o={})=>Y.boru([0,1,2,3,4].map(i=>{const t=i/4,q=o.sd||x*31+z*17;const G=o.dalga||w*.9;return[x+Math.sin(t*4.2+q)*G*t+(o.dx||0)*t,y+h*t,z+Math.cos(t*3.6+q)*G*.8*t+(o.dz||0)*t*t];}),t=>[w*Math.pow(1-t,.8)*(1+.25*Math.sin(t*9))+.001,w*.6*Math.pow(1-t,.8)+.001],{n:4,s:o.s||6,uc:0,ton:t=>o.ters?1-t:t,W:o.W});
 /* çatlak: yüzeye oturan ince kor damarı, dallanır */
 const yarik=(Y,P,r)=>{Y.boru(P,t=>[r*(.25+Math.sin(t*PI))*(1+.4*Math.sin(t*27)),r*.4],{n:4,s:P.length*3,ton:(t,a)=>Math.max(0,Math.cos(a))*(.5+.5*Math.sin(t*19)),bas:0,uc:0});return Y;};
 /* perçin sırası */
 const percin=(Y,P,r)=>{for(const p of P)Y.top(p[0],p[1],p[2],r,r,r,{n:5,m:3,ton:1,koyu:1.2});return Y;};
 /* Öfke (32_more, can <%30): malzemeyi klonlayıp bütün bedene 0x601000 basıyordu, 671 de klona kendi kirini sarınca patron çamura dönüyordu.
    Klon atılır, patron kendi malzemesine döner; öfke kızıl kenar ışığı olur. */
 function ofke(r){const o=r.y760,m=o&&o.material;if(!m||!m.emissive)return;if(m.emissive.getHex()!==0x601000){r.m79=m;return;}if(!r.m79||!r.m79.k79)return;o.material=r.m79;m.dispose();r.o79=1;r.m79.k79.value.set(1,.10,.02,1.15);}
 /* evre: {iki, uc} 0..1; ilk karede gerçek değerine oturur */
 function evre(r,dt){ofke(r);let q=r.v79;if(!q)q=r.v79={e:null,n:0,iki:0,uc:0,ilk:1,p:1};if(!q.e&&q.n++<240&&typeof Z!=='undefined'&&Z&&Z.enemies)q.e=Z.enemies.find(e=>e.rig===r)||null;
  const e=q.e,k=e?Math.max(0,e.hp)/(e.max||1):1,a=k<.5?1:0,b=k<.22?1:0,h=q.ilk?1:Math.min(1,(dt||0)*2.2);q.iki+=(a-q.iki)*h;q.uc+=(b-q.uc)*h;if(q.e){const p=1+a+b;if(!q.ilk&&p>q.p&&!e.dead)patla(e,r,p);if(p>q.p||q.ilk)q.p=p;q.ilk=0;}return q;}
 /* evre değişiminde kopan parçaların tozu: tek seferlik, mevcut kıvılcım havuzu */
 function patla(e,r,p){S.n++;try{const c=r.T760.toz||[[1,.7,.3]],y=(e.d&&e.d.sc||2)*(p>2?1.7:1.2);sparks(e.x,y,e.z,c,LOW?8:MOBILE?16:28,5,.8,.10);if(!LOW)smoke(e.x,y,e.z,3);}catch(x){S.err=String(x);}}
 const ol=(o,v)=>{const q=v<.004?.0001:v;if(o&&o.scale.x!==q)o.scale.setScalar(q);};
 /* 763 tarifinin yerine geçer */
 /* üçgen bütçesi (beden kapısı, patron tavanı 12K): boru, kumaş, top ve gövdenin dilimi toptan k ile seyrelir. Düşük kademe zaten kendi seyreltmesini yapar */
 const seyrelt=(Y,k)=>{if(Y.q<1||!(k<1))return Y;const w=(ad,say)=>{const f=Y[ad];Y[ad]=function(...a){const i=a.length-1,son=a[i]&&typeof a[i]==='object'&&!Array.isArray(a[i]);return son?f.apply(this,[...a.slice(0,i),say(a[i],a)]):f.apply(this,[...a,say({},a)]);};},c=(v,m)=>Math.max(m,Math.round(v*k));
  w('boru',(o,a)=>({...o,n:Y.gl>0||((o.n||6)<5&&!o.on)?3:c(o.n||6,4),s:o.dilim?Math.max(8,Math.round((o.s||12)*.8)):c(o.s||(a[0].length-1)*2,a[0].length-1)}));w('halka',o=>({...o,n:c(o.n||12,6),k:3}));w('kumas',o=>({...o,n:Math.max(9,Math.round((o.n||36)*Math.max(k,.84))),s:c(o.s||6,4)}));w('top',o=>({...o,n:c(o.n||8,5),m:c(o.m||5,3)}));w('govde',o=>({...o,n:c(o.n||12,7)}));return Y;};
 /* Zincirin sonu. 678 her gövdeyi alev toprağına, 1020 malzeme rengine çeker, 1022 kumaşı karartır: patronun moru, yeşili ve camgöbeği siyaha dönüyordu.
    Hepsinden sonra kendi rengini geri alır (uO79: kendi rengi, ışık çarpanı, köz çarpanı) ve kenar ışığını (uK79) ekler. Program ortak, sıradan düşmanda uniform sıfırdır. */
 if(AK){const M=THREE.Material.prototype,_b=M.onBuild,E='#include <encodings_fragment>',C='#include <color_fragment>';M.onBuild=function(o,p){_b.apply(this,arguments);if(!p||!p.skinning||!this.isMeshStandardMaterial||String(this.customProgramCacheKey()).indexOf('yontu760')<0)return;const f=p.fragmentShader;if(!f.includes(E)||!f.includes(C))return;
  p.fragmentShader=f.replace(C,'vec3 o79=diffuseColor.rgb*vColor.rgb;\n'+C).replace(E,`if(uK79.w>0.&&dot(emissive,vec3(1.))<.05){const vec3 L79=vec3(.2126,.7152,.0722);if(vG760>.05)gl_FragColor.rgb=max(gl_FragColor.rgb,o79*uO79.z*min(1.3,.5+.3*vG760));
else{float l=dot(gl_FragColor.rgb,L79),k=max(dot(o79,L79),.004);gl_FragColor.rgb=mix(gl_FragColor.rgb,min(o79/k,vec3(4.))*l,.62)*uO79.y+o79*uO79.x;float r=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);gl_FragColor.rgb+=uK79.rgb*uK79.w*.15*r*r*r*r;}}
`+E);S.sh=(S.sh||0)+1;};}
 /* öz: uO79 değeri */
 const oz=(f,k,g)=>({value:new THREE.Vector3(f,k,g)});
 const tarif=(id,o)=>{if(!AK)return;o.oz=o.oz||oz(.34,1.45,2.8);if(o.sey){const f=o.yap;o.yap=Y=>f(seyrelt(Y,o.sey));}YONTU760.tarif(id,o);},kenar=(h,g)=>{const c=new THREE.Color(h).convertSRGBToLinear();return{value:new THREE.Vector4(c.r,c.g,c.b,g)};};
 const secici=(t,i,s)=>{if(AK&&typeof PARCA704!=='undefined'&&PARCA704.P7[t]&&PARCA704.P7[t][i])PARCA704.P7[t][i].s=s;};
 const buyuk=s=>Math.max(-s.a[0],-s.a[1],-s.a[2],s.b[0],s.b[1],s.b[2]);
 return{AK,S,L,sm,mix,cl,hs,ga,PI,don,levha,tas,kafa,dil,yarik,percin,evre,ol,tarif,kenar,oz,secici,buyuk};
})();
