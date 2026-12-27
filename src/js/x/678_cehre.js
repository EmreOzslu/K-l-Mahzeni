/* 678 · Çehre: oyunun görüntüsü tek elden, on büyük parça
  1 Işık dağılımı   en yakın 8 fener + meşale pikselde hesaplanır: uzaklığın karesiyle söner, yüzeyin yönüne bakar; ışığın değmediği yer nötr kömür grisine iner
                    Alev rengi: dibinde şeftali, sönerken kor kırmızısı; altın/sepya süzgeç yok, fener dibi yumuşak tavanla göz almaz (Emre, 22 Ara)
                    Kontrast dili: zemin sessiz, bedenler bir basamak açık. Kenar: kahraman fildişi, düşman kor kırmızısı, seçkin kendi rengi, sandık/sunak soluk kemik
  2 Islak taş       zemindeki su birikintileri fenerleri uzayan ışık şeridi olarak yansıtır
  3 Yer sisi        alçakta sürüklenen sis, kahramanın çevresi açık; uzak köşeler soğuyup geri çekilir
  4 Işık huzmesi    odalara yukarıdan süzülen ışık + yerdeki lekesi, fenerlerde hale
  5 Kahraman ışığı  sırttan vuran kenar ışığı: kalabalıkta gözden kaybolmaz
  6 Tehdit silueti  seçkin/patron/hasım kendi renginde kenar ışığı taşır
  7 Vuruş ışığı     kritik ve ölüm, elementinin renginde yerde yayılan ışık halkası bırakır
  8 Parlama         düz beyaz küre yerine yumuşak ışık (03_engine flashFx)
  9 Diyar havası    yağmur, kül, spor, kar, köz: tek çizim, konumu tamamen GPU'da; yağmur birikintiyi halkalandırır
 10 İniş            kata girince kamera yakından açılır, diyarın renginde bir dalga katı aydınlatır
 11 Kabartma         yüzeyin eğimi kendi dokusunun açığından koyusundan çıkar: taşın derzi, derinin kırışığı fener ışığında derinleşir (doku okuması yok)
 Yöntem: standart/phong/lambert parça gölgelendiricisine tek blok, tek vec4 dizisi. Yeni gerçek ışık, geçiş, doku okuması yok.
 Tuval üzerindeki CSS süzgeci (17) bu açıkken boşaltılır, kapanınca geri gelir. LOW'da kapalı. Kapatma: SET.c678=false ya da ?c678=0. */
const CEHRE678=(()=>{
 const off=/[?&]c678=0\b/.test(location.search),D=new Float32Array(40*4),N=40;
 const S={z:null,t:0,scan:0,ent:0,lv:-1,g:null,hava:null,pr:null,imp:[0,1,2,3].map(()=>({x:0,z:0,a:9,l:1,p:0,r:4,c:new THREE.Color()})),lit:Array.from({length:8},()=>({l:null,w:0,h:0})),el:[],err:null,n:0};
 const on=()=>!off&&!LOW&&!(typeof SET!=='undefined'&&SET.c678===false);
 /* gölge rengi, ışık rengi, doygunluk, sis rengi, sis yoğunluğu, ıslaklık, uzak karartma, hava, huzme rengi, karanlık taban, ortamı ısıtma payı */
 const PR={
  kasaba:{s:[.985,1.0,1.02],h:[1.06,.985,.9],d:.86,m:[.052,.055,.058],mk:.27,w:.9,u:.5,hv:'yagmur',b:0xc3c7c8,k:.15,e:.9,T:[.975,1.0,1.045]},
  mahzen:{sg:.45,s:[1.01,1.0,.97],h:[1.05,.99,.91],d:.92,m:[.046,.042,.038],mk:.36,w:.75,u:.6,hv:'kul',b:0xcdbca8,k:.4,e:.9},
  bahce:{s:[1.0,1.01,.92],h:[1.05,1.0,.9],d:.8,m:[.044,.047,.038],mk:.4,w:.5,u:.55,hv:'spor',b:0xc6c4a8,k:.44,e:.8},
  buz:{s:[.99,1.0,1.0],h:[1.06,1.0,.92],d:.82,m:[.086,.086,.086],mk:.42,w:.65,u:.5,hv:'kar',b:0xd4d0c8,k:.48,e:.7},
  kor:{s:[1.14,.94,.84],h:[1.1,.97,.86],d:.94,m:[.074,.04,.028],mk:.36,w:.3,u:.6,hv:'koz',b:0xe09a70,k:.42,e:.85},
  bosluk:{s:[1.03,.97,.99],h:[1.06,.98,.92],d:.84,m:[.05,.044,.052],mk:.44,w:.6,u:.62,hv:'kul',b:0xc8b8b8,k:.42,e:.75}};
 /* 1086 renk anayasası: derinlik arttıkça taş turkuaza döner, sıcak azalır; yukarı katlar aynı kalır */
 function profil(z){if(z.pr678)return z.pr678;const p=profil0(z),k=derin1086(z);if(!k)return p;const q=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u*k);
  return Object.assign({},p,{kok:p,s:q(p.s,[.88,1.03,1.03],.8),h:q(p.h,[1.0,1.0,.95],.6),m:q(p.m,[.03,.062,.06],.75),T:q(p.T||TON,[.86,1.02,1.0],.8)});}
 const TON=[1.07,.985,.9];
 function profil0(z){
  if(z.pr678)return z.pr678;/* girişten sonra sis ısıtılır: tür bir kez belirlenir */
  if(z.kind==='town')return PR.kasaba;
  const B=((z.biome5&&(z.biome5.n||z.biome5.k))||'')+' '+((z.mood&&z.mood.n)||'')+' '+(z.act!=null&&ACTS[z.act]?ACTS[z.act].n:'');
  const b=B.toLocaleLowerCase('tr');
  if(/buz|kar |ayaz|don|kış/.test(b))return PR.buz;if(/kor|lav|ateş|fırın|cehennem|alev|köz/.test(b))return PR.kor;
  if(/bahçe|orman|sarmaşık|mantar|kök|çürü|bataklık|zehir/.test(b))return PR.bahce;if(/boşluk|hiçlik|rüya|yıldız|lanet|gölge/.test(b))return PR.bosluk;
  const f=scene.fog&&scene.fog.color;if(f){if(f.b>f.g*1.5&&f.r>f.g)return PR.bosluk;if(f.r>f.b*1.7&&f.r>f.g*1.6)return PR.kor;}
  return PR.mahzen;
 }
 /* ---- gölgelendirici ---- */
 const UST=`#define B678
float b678=0.;/* 1: düşman bedeni (671 'dusman' parçası yazar) */
float oz678=0.;/* 1: kendi rengini korur (1074 kutsal kuşam: zümrüt toprağa dönmez) */
uniform vec4 d678[${N}];
float h678(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n678(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h678(i),h678(i+vec2(1.,0.)),f.x),mix(h678(i+vec2(0.,1.)),h678(i+vec2(1.,1.)),f.x),f.y);}
vec3 l678(vec4 L,vec3 c,vec3 w,vec3 n){if(L.w<=0.)return vec3(0.);vec3 q=L.xyz-w;float d=dot(q,q),b=1.-d/144.;if(b<=0.)return vec3(0.);
 vec3 v=q.x*d678[0].xyz+q.y*d678[1].xyz+q.z*d678[2].xyz;return c*(L.w*b*b*(.22+.78*max(0.,dot(n,v)/sqrt(d+.01)))/(.55+d*.26));}
#if __VERSION__ >= 300
vec3 k678(vec3 p,vec3 n,float a){vec3 x=dFdx(p),y=dFdy(p),r=cross(y,n),q=cross(n,x);float e=dot(x,r);vec3 g=sign(e)*(clamp(dFdx(a),-.25,.25)*r+clamp(dFdy(a),-.25,.25)*q);return normalize(abs(e)*n-g*.06+n*1e-9);}
#endif
`;
 const GOV=`
if(d678[3].x>0.){
 vec3 v6=-vViewPosition,w6=vec3(dot(d678[0].xyz,v6)+d678[0].w,dot(d678[1].xyz,v6)+d678[1].w,dot(d678[2].xyz,v6)+d678[2].w),c6=gl_FragColor.rgb,N6=geometryNormal,K6=N6;
 float tm=d678[3].y,hd=distance(w6.xz,d678[3].zw),hy=w6.y-d678[7].z;
 /* zemin: alçak ve yukarı bakan yüzey. Su lekesi dışındaki pikseller yansıma hesabına girmez */
 if(d678[7].x>0.&&hy<.3&&hd<13.&&dot(d678[1].xyz,N6)>.8){
  float su=smoothstep(.5,.66,n678(w6.xz*.42+3.7))*d678[7].x;
  if(su>.02){
   float r6=n678(w6.xz*2.4+tm*.22)-.5;vec2 rp=vec2(r6,-r6);
   if(d678[7].w>0.){vec2 g=w6.xz*1.35,gi=floor(g),gf=fract(g)-.5;float h=h678(gi),ph=fract(tm*.8+h),q=length(gf-(h-.5)*.4)-ph*.34;rp+=gf*(1.-smoothstep(0.,.05,abs(q)))*(1.-ph)*6.;}
   vec3 V6=normalize(w6-vec3(d678[0].w,d678[1].w,d678[2].w)),R6=normalize(vec3(V6.x+rp.x*.12,-V6.y,V6.z+rp.y*.12)),y6=d678[4].xyz*.012;
   for(int i=0;i<4;i++){vec4 L=d678[16+i];if(L.w>0.){vec3 q=L.xyz-w6;q-=R6*max(0.,dot(q,R6));q.yz*=.42;y6+=d678[20+i].xyz*L.w*exp(-dot(q,q)*8.);}L=d678[30+i];if(L.w>0.){vec3 q=L.xyz-w6;q-=R6*max(0.,dot(q,R6));q.yz*=.42;y6+=d678[34+i].xyz*L.w*exp(-dot(q,q)*8.);}}
   c6=c6*(1.-.22*su)+y6*su;
  }
 }
 /* ışık alanı: ters kare sönüm, yüzey yönü, 12 birimde yumuşak bitiş. mL: ışığın rengi, kL: 0 karanlık .. 1 fenerin dibi */
 vec3 mL=vec3(0.);
#if __VERSION__ >= 300
 if(d678[22].w>.5&&hd<15.)K6=normalize(mix(N6,k678(v6,N6,sqrt(max(0.,dot(diffuseColor.rgb,vec3(.3,.59,.11))))),1.-smoothstep(9.,15.,hd)));
#endif
 for(int i=0;i<4;i++){mL+=l678(d678[16+i],d678[20+i].xyz,w6,K6);mL+=l678(d678[30+i],d678[34+i].xyz,w6,K6);}
 mL+=l678(vec4(d678[3].z-.38,d678[7].z+2.5,d678[3].w+.68,.72),vec3(1.,.56,.3),w6,K6);
 float eL=max(mL.x,max(mL.y,mL.z)),kL=1.-exp(-eL*2.1),kT=mix(kL,smoothstep(.26,.96,kL),d678[23].w);/* kT: ateş renginin erimi; 1083 soğuk gecede daralır */
 float Y=dot(c6,vec3(.2126,.7152,.0722));
 /* seçici doygunluk: sönük soğuk renk toprağa döner, parlak büyü ve sıcak renk kalır */
 float pr6=smoothstep(.22,.6,max(c6.x,max(c6.y,c6.z))),so=max(0.,c6.z-c6.x*.82)*(1.-pr6)*(1.-oz678);
 c6=vec3(c6.x+so*.16,c6.y+so*.05,c6.z-so*.6);
 float ye=max(0.,c6.y-max(c6.x,c6.z)*1.04)*(1.-smoothstep(.5,.95,max(c6.x,max(c6.y,c6.z))))*(1.-oz678);c6*=1.-min(.45,ye*3.5);c6.xy+=vec2(.18,-.62)*ye;
 c6=mix(vec3(Y),c6,mix(d678[5].w,1.,oz678));
 c6=mix(c6,Y*d678[4].xyz,(1.-smoothstep(.02,.34,Y))*d678[4].w*(1.-mix(.55,1.,d678[23].w)*kT)*(1.-.7*oz678));
 /* alev rengi: gerçek ateş gibi sönerken kızarır. Dibinde yumuşak şeftali, kenarında kor kırmızısı; parlaklık eklemez */
 vec3 at=mix(vec3(1.3,.8,.5),d678[5].xyz*vec3(1.13,.95,.76),smoothstep(.15,.9,kL))*mix(vec3(1.),mL/max(eL,.001)+.35,.14);
 /* figür/zemin: kahraman 1, düşman b678, sandık ve sunak vb. e6 */
 float bh=(1.-smoothstep(.45,.8,hd))*smoothstep(.1,.35,hy)*(1.-smoothstep(2.1,2.6,hy)),e6=0.;
 if(hy>.12&&hy<2.4)for(int i=0;i<2;i++){vec4 E=d678[38+i];if(E.w>0.)e6=max(e6,(1.-smoothstep(E.z*.7,E.z,distance(w6.xz,E.xy)))*E.w);}
#ifdef ISK36
 if(d678[34].w>0.)b678=max(b678,smoothstep(.45,.8,hd));/* 1036: iskeletli her gövde (760 modelleri 671 işaretini almıyordu, düşman dekor gibi soluyordu) */
#endif
 float fg=max(max(bh,b678),e6*.7);
 float sg=d678[20].w;/* 1086: 1 = soğuk yukarı dünya; ateş yalnız dibini boyar */
 c6*=mix(vec3(1.),at,smoothstep(.34*sg,.3+.6*sg,kT)*(1.-.35*pr6)*(1.-.45*fg));
 /* ateş ışığı değdiği yüzeyi kendi rengine boyar: yosun ve mavi taş fener dibinde sarı-yeşil kalmaz */
 {float q=dot(c6,vec3(.2126,.7152,.0722));c6=mix(c6,q*mix(vec3(2.05,.73,.27),vec3(1.7,.85,.4),kL),smoothstep(.04+.44*sg,.55+.42*sg,kT)*.74*(1.-.6*fg)*(1.-.35*pr6)*(1.-.6*oz678));}
 if(sg>0.){float q=dot(c6,vec3(.2126,.7152,.0722));c6=mix(c6,q*vec3(.94,1.005,1.075),sg*.72*(1.-smoothstep(.4,.96,kL))*(1.-.75*fg)*(1.-.6*pr6)*(1.-oz678));}
 /* loşluk: ışıkta ölçülü kontrast, gölgede ayrıntı; bedenler karanlıkta zeminden bir basamak açık kalır */
 c6*=mix(mix(d678[21].w,.8,fg*.75),1.,kL)*pow(clamp(Y,.004,.9)*5.2,mix(.16,.3,kL));
 c6*=mix(vec3(1.),vec3(.5,.47,.44),smoothstep(5.,15.,hd)*d678[7].y*(1.-.75*kL)*(1.-.6*fg));
 /* zemin sessizleşir, beden rengini korur */
 {float q=dot(c6,vec3(.2126,.7152,.0722));c6=mix(mix(vec3(q),c6,.88)*.9,c6*(1.+.4*b678+.12*bh+.25*e6),fg);
  /* yumuşak tavan: fener dibi göz almaz; büyü parıltısı geçer */
  float mx=max(c6.x,max(c6.y,c6.z)),tv=mix(.22,.1+.46*sqrt(min(1.,dot(diffuseColor.rgb,vec3(.3,.59,.11)))),fg);/* beden fener dibinde tebeşire dönmez: tavanı kendi dokusunun açığı koyusu belirler */if(mx>tv)c6*=(tv+(mx-tv)*mix(.36,.22,fg))/mx;}
 /* 1036 · mahzende okunurluk: ortam soğuk griye çekilir, zeminin parlak çizimi ve fener dibi basılır (dövüşte daha çok), beden zeminden bir basamak açılır */
 if(d678[34].w>0.){float q=dot(c6,vec3(.2126,.7152,.0722)),z1=(1.-fg)*(1.-oz678),g1=max(b678,bh);
  c6=mix(c6,q*vec3(.88,1.,1.14),z1*.6*(1.-pr6)*(1.-.45*kL));
  if(hy<.3&&dot(d678[1].xyz,N6)>.8){float m1=max(c6.x,max(c6.y,c6.z)),t1=mix(.042,.022,d678[35].w);if(m1>t1)c6*=mix(1.,(t1+(m1-t1)*.22)/m1,z1);c6*=1.-.2*z1;}
  if(hy<.3)c6*=1.-.38*(1.-smoothstep(.35,1.5,hd))*z1;/* ayak çevresi */
  if(g1>.01){float dz=b678*(1.-bh),y1=dot(c6,vec3(.2126,.7152,.0722)),h1=dz*(d678[34].w-1.)*(1.-smoothstep(.7,1.05,distance(w6.xz,vec2(d678[36].w,d678[37].w))));/* h1: seçili düşman */
   /* eklenen açıklık yok: siyah siyah kalır, yalnız ışık alan yer açılır; renk doyar */
   vec3 b1=c6*mix(1.3,2.05+.05*dz+.3*h1,smoothstep(.0,.06,y1))*mix(1.,.7,smoothstep(.07,.28,y1));b1=max(mix(vec3(dot(b1,vec3(.2126,.7152,.0722))),b1,1.06+.1*h1),vec3(0.));
   /* kumaş mat, maden parlak: boyasız ve açık doku maden sayılır */
   float mx1=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mt=(1.-smoothstep(.16,.42,(mx1-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))/max(mx1,.001)))*smoothstep(.05,.2,mx1);
   vec3 V1=normalize(vViewPosition);float sp=pow(max(0.,dot(K6,normalize(V1+vec3(-.5,.75,.35)))),26.);
   b1=b1*mix(.93,1.05,mt)+(diffuseColor.rgb+.04)*sp*mt*(.35+.65*kL)*.9;
   /* arkadan, soldan gelen ışık: omuz, baş ve silah kenarı */
   float ke=smoothstep(.42,.92,1.-clamp(dot(N6,V1),0.,1.))*smoothstep(-.1,.7,dot(N6,vec3(-.5,.78,-.38)));
   b1+=mix(vec3(.24,.29,.38),vec3(.42,.15,.07)*(1.+.9*h1),dz)*ke;
   float tb=max(b1.x,max(b1.y,b1.z));if(tb>.34)b1*=(.34+(tb-.34)*.35)/tb;/* açık gövde tebeşire dönmez */
   c6=mix(c6,b1,g1);}}
 /* kenar ışığı: kahraman fildişi, düşman kor kırmızısı, seçkin/patron kendi renginde, etkileşimli eşya soluk kemik */
 if(fg>.02||(hy>.1&&hy<4.&&d678[24].w>0.)){
  vec3 k6=vec3(.4,.41,.42)*bh+vec3(.34,.085,.04)*b678*(1.-bh)+vec3(.2,.17,.13)*e6*(1.-max(bh,b678));
  if(hy>.1&&hy<4.&&d678[24].w>0.)for(int i=0;i<3;i++){vec4 E=d678[24+i];if(E.w>0.)k6+=d678[27+i].xyz*((1.-smoothstep(E.z*.6,E.z,distance(w6.xz,E.xy)))*smoothstep(.12,.4,hy)*E.w);}
  float fr=smoothstep(.35,1.,1.-clamp(dot(N6,normalize(vViewPosition)),0.,1.));c6+=k6*fr*fr;
 }
 if(d678[3].x>1.5)for(int i=0;i<4;i++){vec4 I=d678[8+i];if(I.w>0.){float q=distance(w6.xz,I.xy),g=(q-I.z)*1.5;if(g<3.)c6+=d678[12+i].xyz*(exp(-g*g)+.35*(1.-smoothstep(0.,I.z+.01,q)))*I.w*(Y*2.6+.035);}}
 if(d678[6].w>0.&&hy<1.15&&hd>1.6){
  float si=smoothstep(.34,.8,n678(w6.xz*.3+vec2(tm*.05,-tm*.035)))*(1.-smoothstep(-.1,1.15,hy))*smoothstep(1.6,6.,hd)*d678[6].w;
  c6=mix(c6,d678[6].xyz+c6*.25,min(si,.72));
 }
 gl_FragColor.rgb=max(c6,vec3(0.));
}
`;
 const CAP='#include <encodings_fragment>';
 const ac=t=>t.replace(/#include <(\w+)>/g,(m,k)=>THREE.ShaderChunk[k]||'');
 for(const k of ['lambert','phong','standard','physical','toon']){
  const L=THREE.ShaderLib[k];if(!L||!L.fragmentShader.includes(CAP)||!ac(L.fragmentShader).includes('vViewPosition'))continue;
  L.uniforms.d678={value:D};L.fragmentShader=UST+L.fragmentShader.replace(CAP,GOV+CAP);S.n++;
 }
 const v4=(i,x,y,z,w)=>{i*=4;D[i]=x;D[i+1]=y;D[i+2]=z;D[i+3]=w;};
 const C=new THREE.Color();
 /* ---- 7 · vuruş ışığı ---- */
 const EC={phys:0xffd0a0,fire:0xff6a20,cold:0x5ac8ff,light:0xa8a0ff};
 function dalga(x,z,c,p,r,l){
  if(!on()||!Z)return;let b=S.imp[0];for(const q of S.imp){if(q.a>=q.l){b=q;break;}if(q.a/q.l>b.a/b.l)b=q;}
  b.x=x;b.z=z;b.a=0;b.l=l||.55;b.r=r||4;b.p=p*(SET.nf12?.35:1);b.c.set(c);
 }
 const elm=s=>(s&&s.sk&&s.sk.el)||'phys';let hz=0;
 ON.add('hit',(e,s,d,cr)=>{if(!cr||T-hz<.12)return;hz=T;dalga(e.x,e.z,EC[elm(s)]||EC.phys,.8,2.6,.4);},0,'cehre678h');
 ON.add('kill',e=>{if(!e||e.summon)return;const b=e.boss||e.lord;dalga(e.x,e.z,b?0xffc070:e.rar>=2?0xffa050:0xff9468,b?2.4:e.rar>=2?1.3:.5,b?16:e.rar>=2?6.5:3.2,b?1.6:.6);},0,'cehre678k');
 /* ---- 9 · hava: konum GPU'da, kare başına yalnız iki uniform ---- */
 const HV={ /* renk, alfa, hız(x,y,z), en, boy, salınım, adet, toplamalı */
  yagmur:[0xc8c8c4,.46,[-2.1,-17,.9],.016,1.5,0,460,0],kul:[0xa8a098,.42,[.35,-.55,.2],.1,.1,.6,130,0],spor:[0xc8f08a,.62,[.12,.22,.08],.1,.1,.9,90,1],
  kar:[0xf4ecde,.62,[.5,-1.3,.3],.095,.095,.5,190,0],koz:[0xff7a2a,.9,[.3,1.15,.1],.07,.13,.7,120,1],kulkis:[0xb0a79c,.56,[.7,-1.05,.35],.1,.1,.8,320,0]/* 1091: kül kışı */};
 function havaKur(){
  const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1),n=460,a=new Float32Array(n*4);g.index=q.index;g.attributes.position=q.attributes.position;g.attributes.uv=q.attributes.uv;
  for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('se',new THREE.InstancedBufferAttribute(a,4));
  const U={t:{value:0},me:{value:new THREE.Vector3()},vl:{value:new THREE.Vector3()},bo:{value:new THREE.Vector3()},col:{value:new THREE.Color()},al:{value:0},ya:{value:0},px:{value:.002}};
  const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,
   vertexShader:`attribute vec4 se;uniform float t;uniform vec3 me,vl,bo;uniform float ya,px;varying vec2 vU;varying float vA,vS;
void main(){vec3 B=vec3(26.,8.5,20.);vS=0.;vU=uv;
 /* yağmurun yarısı yere düşen damla: her turda yeni yerde açılıp sönen küçük halka */
 if(ya>0.&&fract(se.y*37.7)<.36){float c=t*(1.5+se.w)+se.x*9.,k=floor(c),f=fract(c);vec2 h=fract(sin(vec2(k*12.99+se.x*78.2,k*39.35+se.z*47.1))*43758.5);
  vec2 q=mod(h*B.xz-me.xz,B.xz)-B.xz*.5;float s=(.08+.26*sqrt(f))*(.6+.8*se.z);vS=1.+f*.99;vA=(1.-f)*(1.-f)*(1.-smoothstep(8.5,12.,abs(q.x)))*(.5+.5*se.w);
  gl_Position=projectionMatrix*viewMatrix*vec4(me.x+q.x+position.x*s,.07,me.z+q.y-position.y*s,1.);return;}
 vec3 p=se.xyz*B+vl*t*(.75+se.w*.5);p.xz+=sin(t*(.6+se.w)+se.zx*40.)*bo.z;p=mod(p-me,B)-B*.5;p.y+=B.y*.5;
 float a=smoothstep(0.,.8,p.y)*(1.-smoothstep(6.6,8.4,p.y))*(1.-smoothstep(9.,12.5,abs(p.x)));vec3 w=p+vec3(me.x,0.,me.z);
 vec4 v=viewMatrix*vec4(w,1.);vec3 d=(viewMatrix*vec4(normalize(vl),0.)).xyz;vec2 y=normalize(d.xy+.0001),x=vec2(y.y,-y.x);
 /* çizgi: en az ~1.7 piksel, boyu ve parlaklığı damladan damlaya değişir */
 float W=bo.x,L=bo.y,g=1.;if(ya>0.){float m=1.7*px*-v.z;W=max(bo.x,m);g=.4+.6*se.w*se.w;L*=(.45+.75*se.z)*max(.35,length(d.xy));}
 v.xy+=x*position.x*W+y*position.y*L;vA=a*(ya>0.?g:.55+.45*se.w);gl_Position=projectionMatrix*v;}`,
   fragmentShader:`uniform vec3 col;uniform float al,ya;varying vec2 vU;varying float vA,vS;void main(){vec2 q=abs(vU-.5)*2.;float a=(1.-q.x)*(1.-q.y*q.y);
 if(ya>0.){if(vS>.5){float r=length(vU-.5)*2.,f=vS-1.;a=(1.-smoothstep(0.,.34,abs(r-.62)))*(.55+.45*sin(vU.x*5.+vU.y*3.))+(1.-smoothstep(0.,.42,r))*max(0.,1.-f*3.)*2.2;}else a=(1.-q.x*q.x)*vU.y*vU.y*(1.-smoothstep(.93,1.,vU.y));}
 gl_FragColor=vec4(col,a*al*vA);
#include <encodings_fragment>
}`});
  const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=6;o.name='hava678';o.userData.keep12=1;o.castShadow=false;return o;
 }
 function hava(ad){
  const h=HV[ad];if(!S.hava)S.hava=havaKur();const o=S.hava,u=o.material.uniforms;if(o.parent!==scene)scene.add(o);
  u.col.value.set(h[0]).convertSRGBToLinear();u.al.value=h[1];u.vl.value.fromArray(h[2]);u.bo.value.set(h[3],h[4],h[5]);u.ya.value=ad==='yagmur'?1:0;u.px.value=2*Math.tan(camera.fov*Math.PI/360)/Math.max(200,innerHeight);o.geometry.instanceCount=MOBILE?Math.ceil(h[6]*.6):h[6];
  o.material.blending=h[7]?THREE.AdditiveBlending:THREE.NormalBlending;
 }
 /* ---- 4 · huzme, leke, hale: bölge başına üç örnekli çizim ---- */
 /* turuncu fenerler ton eşlemede pembeye kaçmasın: yalnız sıcak renkler ambere çekilir */
 const amb=c=>{if(c.r>c.b*1.6&&c.g>c.b){c.g=Math.min(Math.max(c.g,c.r*.26),c.r*.36);c.b=Math.max(c.b*.6,c.r*.07);}return c;};
 let HT=null;
 function huzTex(){if(HT)return HT;const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d'),I=x.createImageData(64,128);
  for(let y=0;y<128;y++)for(let X=0;X<64;X++){const u=Math.abs(X/63-.5)*2,v=y/127,k=Math.pow(Math.max(0,1-u/(.35+.65*v)),1.4)*Math.min(1,v*2.2)*Math.min(1,(1-v)*5)*(.8+.2*Math.sin(X*.9)*Math.sin(X*.37));const i=(y*64+X)*4;I.data[i]=I.data[i+1]=I.data[i+2]=255;I.data[i+3]=k*255;}
  x.putImageData(I,0,0);return HT=new THREE.CanvasTexture(c);}
 function isik(z,pr){
  const G=new THREE.Group();G.name='isik678';const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3(),C=new THREE.Color();
  const mk=(geo,tex,op,L,f)=>{if(!L.length)return;const o=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}),L.length);
   L.forEach((v,i)=>{f(v);m4.compose(p,q,s);o.setMatrixAt(i,m4);o.setColorAt(i,C);});o.frustumCulled=false;o.renderOrder=5;o.userData.keep12=1;o.castShadow=o.receiveShadow=false;G.add(o);};
  const B=new THREE.PlaneGeometry(1,1),cq=camera.quaternion.clone(),L=(z.lights||[]).filter(l=>isFinite(l.x)&&isFinite(l.z)).slice(0,160);
  mk(B,parTex678(),z.kind==='town'?.17:.15,L,l=>{q.copy(cq);p.set(l.x,l.y||1.6,l.z);const k=Math.min(3.4,1.5+(l.i||1)*.55);s.set(k,k,k);amb(C.set(l.c||0xffb060).convertSRGBToLinear());});
  const H=[];if(z.kind==='dungeon'&&z.rooms)z.rooms.forEach((r,i)=>{for(let k=0;k<2;k++){const a=randIn(z,r);if(a&&(!H.length||H.every(b=>Math.hypot(a.x-b.x,a.z-b.z)>5)))H.push({x:a.x,z:a.z,k:.7+Math.random()*.6});}});
  const eg=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),-.2);
  mk(B,huzTex(),.1,H,h=>{q.setFromEuler(new THREE.Euler(-.35,0,0)).multiply(eg);p.set(h.x-.62,3.05,h.z-1.05);s.set(3*h.k,6.4,1);C.set(pr.b).convertSRGBToLinear();});
  mk(B,parTex678(),.09,H,h=>{q.setFromAxisAngle(new THREE.Vector3(1,0,0),-Math.PI/2);p.set(h.x,.07,h.z);s.set(4.6*h.k,3.6*h.k,1);C.set(pr.b).convertSRGBToLinear();});
  return G;
 }
 /* ---- 8 · savuruş: düz beyaz dilim yerine ağzı keskin, kuyruğu sönen iz ---- */
 let ST8=null;
 function savTex(){if(ST8)return ST8;const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),I=x.createImageData(n,n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const X=i/(n-1)*2-1,Y=1-j/(n-1)*2,q=Math.hypot(X,Y),a=Math.min(1,Math.max(0,(Math.atan2(Y,X)+1.2)/2.4)),u=Math.min(1,Math.max(0,(q-.4)/.58));
   const k=(Math.pow(u,3.4)*.85+Math.pow(u,14)*.4)*Math.sin(Math.min(1,a*1.02)*Math.PI*.5)*Math.min(1,(1-a)*9+.05)*(.78+.22*Math.sin(q*70)),o=(j*n+i)*4;I.data[o]=I.data[o+1]=I.data[o+2]=255;I.data[o+3]=Math.min(1,Math.max(0,k))*255;}
  x.putImageData(I,0,0);return ST8=new THREE.CanvasTexture(c);}
 if(typeof arcFx==='function'){const _a=arcFx;arcFx=function(){const n=fxl.length,r=_a.apply(this,arguments),g=fxl.length>n&&fxl[fxl.length-1].mesh;if(on()&&g)g.traverse(o=>{if(o.isMesh&&o.geometry===FXG.arc&&!o.material.map){o.material.map=savTex();o.material.needsUpdate=true;}});return r;};}
 /* ortam: sis, fon, gök ve ay ışığı bölge verisinde lacivert; kaynağı değiştikçe bir kez toprak rengine çekilir, kapanınca geri verilir */
 const OR=[['s',scene.fog.color],['f',scene.background],['h',hemi.color],['d',dirL.color]].map(([k,c])=>({c,r:-1,g:-1,b:-1,o:new THREE.Color()}));
 function ton(c,e){const y=c.r*.3+c.g*.55+c.b*.15,t=S.pr&&S.pr.T||TON;c.r+=(y*t[0]-c.r)*e;c.g+=(y*t[1]-c.g)*e;c.b+=(y*t[2]-c.b)*e;}
 function ortam(ac){const pr=S.pr;for(const q of OR){const c=q.c;
  if(!ac){if(q.r>=0&&c.r===q.r&&c.g===q.g&&c.b===q.b)c.copy(q.o);q.r=-1;continue;}
  if(c.r===q.r&&c.g===q.g&&c.b===q.b)continue;q.o.copy(c);ton(c,pr.e);q.r=c.r;q.g=c.g;q.b=c.b;}}
 /* soğuk renkli fenerler (turkuaz, mor alev) çoğunlukla sarıya döner, tınısı kalır */
 const SICAK=new THREE.Color(0xff9450);
 function isit(z){const g=(S.pr.kok||S.pr)===PR.kor?.44:.52,dr=derin1086(z);for(const l of z.lights||[]){if(l.c678||l.c==null)continue;l.c678=1;C.set(l.c);if(C.b>C.r*.8){if(dr>.15&&C.g>C.r){C.lerp(TQ1086,.5);l.c=C.getHex();continue;}C.lerp(SICAK,.72);}else if(dr)C.lerp(KEMIK1086,dr*.4);
  /* turuncu ve mor karışımı ton eşlemede pembeye kaçıyordu: yeşil tabanı, mavi tavanı */
  C.g=Math.max(C.g,C.r*g);C.b=Math.min(C.b,C.g*.58);l.c=C.getHex();}}
 const boy=new THREE.Vector3();
 function buyuk(){const e=S.pr.e;scene.traverseVisible(o=>{const m=o.material;if(!o.isMesh||o.isSkinnedMesh||!m||!m.isMeshBasicMaterial||m.userData.c678||o.isInstancedMesh&&(o.userData.keep12||m.blending===THREE.AdditiveBlending))return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
  if(!o.isInstancedMesh&&o.geometry.boundingSphere.radius*boy.setFromMatrixScale(o.matrixWorld).x<11)return;const c=m.color,b=m.vertexColors||c.b>c.r*1.02||o.userData.vd34;if(!b)return;m.userData.c678=1;ton(c,e);if(o.userData.vd34)c.multiplyScalar(.62);});}
 /* PC birleştiricisi 8 bit doğrusal tampona çiziyordu: loşlukta birkaç basamak kalıyor, karanlık lekelenip yeşile kayıyordu. 16 bit yarım kayan tampon */
 let derinT=null;
 function derin(){if(!composer||derinT===composer||!renderer.capabilities.isWebGL2)return;derinT=composer;const x=renderer.extensions;if(!x.has('EXT_color_buffer_float')&&!x.has('EXT_color_buffer_half_float'))return;
  for(const t of [composer.renderTarget1,composer.renderTarget2])if(t&&t.texture.type===THREE.UnsignedByteType){t.texture.type=THREE.HalfFloatType;t.dispose();}}
 /* ---- bölge girişi ---- */
 function gir(z){
  const pr=S.pr=typeof GORUNUM1035==='undefined'?z.pr678=profil(z):GORUNUM1035.uygula(z,z.pr678=profil(z),D);/* 1035 */derin();S.ent=1;S.lv=-1;
  v4(4,...pr.s,pr.pay||.5);v4(5,...pr.h,pr.d);D[87]=pr.k;D[83]=KAPALI1086?0:z.kind==='town'?1:pr.sg||0;for(const q of S.lit){q.l=null;q.w=q.h=0;}isit(z);
  ortam(true);if(typeof ton671==='function')ton671(z);
  /* harita dışı boşluk ve uçurum tabanı kurulurken eski sis rengini almıştı */
S.son=2.5;buyuk();
  if(S.g&&S.g.parent)S.g.parent.remove(S.g);S.g=isik(z,pr);z.group.add(S.g);hava(pr.hv);
 }
 const yuk=()=>{const e=document.getElementById('kmWellLoad297');return e&&e.getClientRects().length>0;};
 const near=(a,b)=>a.q-b.q,EL=[],LI=[];
 function tara(z){ /* saniyede 4 kez: en yakın 4 fener, 3 seçkin */
  LI.length=0;for(const l of z.lights||[]){const q=(l.x-P.x)**2+(l.z-P.z)**2;if(q<260){l.q=q;LI.push(l);}}LI.sort(near);
  /* yuvalar kalıcı: liste değişince ışık zıplamaz, biri sönerken öbürü açılır */
  if(LI.length>8)LI.length=8;for(const q of S.lit)q.h=q.l&&LI.includes(q.l)?1:0;
  for(const l of LI){let v=0;for(const q of S.lit)if(q.l===l)v=1;if(v)continue;for(const q of S.lit)if(!q.l||(q.w<.02&&!q.h)){q.l=l;q.w=0;q.h=1;break;}}
  EL.length=0;for(const e of z.enemies||[])if(!e.dead&&!e.ally&&(e.boss||e.lord||e.rar>=1||e.nem||e.kul676)){const q=(e.x-P.x)**2+(e.z-P.z)**2;if(q<200)EL.push({e,q:q-(e.boss?500:e.nem?300:e.rar>=2?80:0)});}
  EL.sort(near);S.el=EL.slice(0,3);
  /* en yakın iki etkileşimli (sandık, sunak, geçit): 9 birim içinde, işi bitmemiş */
  let a=null,b=null,qa=81,qb=81;for(const o of z.inter||[]){if(o.used||o.done||o.dead||!isFinite(o.x)||!isFinite(o.z))continue;const q=(o.x-P.x)**2+(o.z-P.z)**2;if(q<qa){b=a;qb=qa;a=o;qa=q;}else if(q<qb){b=o;qb=q;}}
  if(a)v4(38,a.x,a.z,1.15,1);else D[155]=0;if(b)v4(39,b.x,b.z,1.15,1);else D[159]=0;
 }
 const dal=b=>b.a<b.l;
 XTICK.push(dt=>{
  /* 17 yalnız değişince yazar; kendi süzgecini burada boşalt, kapanınca geri ver */
  if(on()){if(renderer.domElement.style.filter)renderer.domElement.style.filter='';S.flt=1;}else if(S.flt){S.flt=0;renderer.domElement.style.filter=GRD;}
  if(!on()||!Z||!P||!P.rig||!Z.group||MODE!=='play'){D[12]=0;if(!on())ortam(false);if(S.hava)S.hava.visible=false;if(S.g)S.g.visible=false;return;}
  try{
   if(S.z!==Z){S.z=Z;S.scan=.12;S.pr=null;D[12]=0;}
   if(!S.pr){S.scan-=dt;if(S.scan>0)return;gir(Z);S.scan=0;}
   S.g.visible=true;S.hava.visible=!(Z.kind==='town'&&typeof INTER!=='undefined'&&INTER&&INTER.on);
   if(S.ent&&!yuk()){S.ent=0;if(!SET.nf12&&!KOR182.reduce.matches)cam.zoom=.62;dalga(P.x,P.z,S.pr.b,.6,18,1.6);}
   if(S.son>0&&(S.son-=dt)<=0){if(nobet1084())buyuk();else S.son=.001;}/* geç eklenen sis katmanları */
   S.t+=dt;S.scan-=dt;if(S.scan<=0){S.scan=.25;tara(Z);}
   const y=typeof gY10==='function'?gY10(P.x,P.z):0;
   v4(3,S.imp.some(dal)?2:1,S.t,P.x,P.z);D[30]=y;
   /* kare bütçesi aşılırsa (FGOV) önce yansıma ve sis, sonra hava seyrelir; renk dili kalır */
   const lv=typeof FGOV!=='undefined'?FGOV.lv|0:0;D[28]=lv>=2?0:S.pr.w;D[27]=lv>=3?0:S.pr.mk;if(lv!==S.lv){S.lv=lv;const n=HV[S.pr.hv][6]*(MOBILE?.6:1);S.hava.geometry.instanceCount=Math.ceil(lv>=3?n*.35:lv>=2?n*.6:n);}
   for(let i=0;i<8;i++){const q=S.lit[i],l=q.l,a=i<4?16+i:26+i,b=i<4?20+i:30+i;q.w+=(q.h-q.w)*Math.min(1,dt*4);if(!q.h&&q.w<.02)q.l=null;
    if(l&&q.w>.01){v4(a,l.x,l.y||1.6,l.z,Math.min(1.5,.5+(l.i||1)*.35)*q.w*(SET.nf12?1:1+.045*Math.sin(S.t*8.3+l.x*3)+.03*Math.sin(S.t*13.7+l.z*5)));amb(C.set(l.c||0xffb060).convertSRGBToLinear());D[b*4]=C.r;D[b*4+1]=C.g;D[b*4+2]=C.b;}else D[a*4+3]=0;}
   D[91]=lv<2?1:0;/* kabartma */
   for(let i=0;i<3;i++){const o=S.el[i],e=o&&o.e;if(e&&!e.dead){v4(24+i,e.x,e.z,Math.max(.8,(e.r||.4)*2.3),e.boss||e.nem?.75:e.rar>=2?.6:.34);C.set(e.nem?0xff4030:e.kul676?0x4fe0c8:e.boss||e.lord?0xffa040:e.rar>=2?0xffb050:0x6aa0ff).convertSRGBToLinear();v4(27+i,C.r,C.g,C.b,0);}else D[(24+i)*4+3]=0;}
   for(let i=0;i<4;i++){const b=S.imp[i];if(b.a<b.l){b.a+=dt;const k=Math.min(1,b.a/b.l);v4(8+i,b.x,b.z,b.r*(1-(1-k)*(1-k)),b.p*(1-k));v4(12+i,b.c.r,b.c.g,b.c.b,0);}else D[(8+i)*4+3]=0;}
   const u=S.hava.material.uniforms;u.t.value=S.t;u.me.value.set(P.x,0,P.z-1);
  }catch(e){if(!S.err){S.err=String(e&&e.stack||e);console.warn('c678',e);}}
 });
 /* kamera çizim anında kesinleşir */
 const obr=scene.onBeforeRender;scene.onBeforeRender=function(r,s,c){obr.apply(this,arguments);if(D[12]>0&&S.pr)ortam(true);const e=c.matrixWorld.elements;for(let i=0;i<3;i++)v4(i,e[i],e[4+i],e[8+i],e[12+i]);};
 return {on,S,D,PR,ortam,profil,dalga,gir};
})();
