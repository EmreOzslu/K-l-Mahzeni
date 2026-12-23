/* 811 · Kül Hatırası: kuyu unutmaz. Katta tenha bir anda yerdeki kül ayağa kalkar, eski inişlerden bir an kendini yeniden oynar, sonra tepeden aşağı dökülür.
 Figürler oyunun kendi insan iskeletidir; yüzeyleri kül, kenarları kor. Söz ekrana değil yere yazılır: taşların üstünde kor harflerle belirir ve sahneyle birlikte söner.
 Her sahne katta bir kez, savaş yokken ve yer varken oynar; dövüş başlarsa kendini bırakır. Yürüyüşü durdurmaz, düğme ve pencere açmaz.
 Çizim: figür başına 1, yazı 1. Yeni ışık yok. LOW'da ve ortak oyunda kapalı. Kapatma: ?c811=0 */
const HATIRA811=(()=>{
 const off=/[?&]c811=0\b/.test(location.search)||KG800.off,S={z:null,t:-1,bek:9,n:0,F:[],y:null,s:null},V=new THREE.Vector3();
 const on=()=>!off&&!LOW&&KG800.on()&&!NET.on;
 /* ---- kül yüzey: k0 yükseliş, k1 dökülüş; gürültüyle yenen kenar korlanır ---- */
 function mat(){const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:0}),U={k:{value:0},c:{value:0},y:{value:0},b:{value:1.9},t:{value:0},g:{value:0}};m.userData.u811=U;
  m.onBeforeCompile=h=>{for(const q in U)h.uniforms[q+'811']=U[q];
   h.vertexShader='varying vec3 v811;\n'+h.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nv811=(modelMatrix*vec4(transformed,1.)).xyz;');
   h.fragmentShader=`varying vec3 v811;uniform float k811,c811,y811,b811,t811,g811;float e811=0.,s811=0.;
float r811(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 n=vec4(0.,57.,113.,170.)+dot(i,vec3(1.,57.,113.));vec4 a=fract(sin(n)*43758.5453),b=fract(sin(n+1.)*43758.5453);vec4 x=mix(a,b,f.x);vec2 y=mix(x.xz,x.yw,f.y);return mix(y.x,y.y,f.z);}
`+h.fragmentShader.replace('float b678=0.;','float b678=.35;').replace('#include <color_fragment>',`#include <color_fragment>
 {float h8=clamp((v811.y-y811)/b811,0.,1.15),n8=r811(v811*7.+vec3(0.,-t811*.35,0.)),m8=r811(v811*19.);float a8=k811*1.75-h8*1.05-n8*.55,d8=1.32-c811*1.95-h8*.62+n8*.42;float q8=min(a8,d8);if(q8<0.)discard;
 e811=1.-smoothstep(0.,.13,q8);/* kor damarlar: iki gürültünün kesiştiği ince çizgiler */s811=(1.-smoothstep(0.,.038,abs(r811(v811*3.6+3.)-.5)*(1.+.6*m8)))*smoothstep(.30,.62,n8+.14*sin(t811*2.3+v811.y*3.))*(.45+.55*g811);diffuseColor.rgb=vec3(.088,.083,.080)*(.40+.85*m8)*(.6+.7*n8);}`)
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n ');
   /* 678'in son satırında: gövde kömür, damarlar ve kenar kor kalır, kalabalık zeminde okunur */h.fragmentShader=h.fragmentShader.replace(' gl_FragColor.rgb=max(c6,vec3(0.));\n}',' {float f8=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));c6=c6*vec3(.17,.17,.19)+vec3(1.35,.40,.06)*(e811*1.5+s811*.95)+vec3(.95,.40,.12)*pow(f8,3.4)*(.55+.25*g811);}gl_FragColor.rgb=max(c6,vec3(0.));\n}');};
  m.customProgramCacheKey=()=>'k811';return m;}
 /* ---- figür ---- */
 /* bedenler havuzda bekler: aynı maceracı sonraki katta yeniden kurulmaz */
 const HV=new Map(),an9=g=>[g.cls,g.wpn,g.crown||0,g.kul||0].join('|');
 function geri(f){scene.remove(f.r.root);const k=an9(f.o.g),L=HV.get(k)||[];if(L.length<5)L.push(f);HV.set(k,L);}
 function figur(o){const hv=HV.get(an9(o.g));if(hv&&hv.length){const f=hv.pop();f.o=o;f.r.root.scale.setScalar((o.g.sc||1)*1.14);f.r.root.visible=true;return f;}
  const g=o.g,C=CLASSES[g.cls]||CLASSES.sovalye,L=C.look;/* oyunun kendi maceracı bedenleri: sekiz sınıf, kendi silahıyla */
  const r=buildRig({rig:'hum',hero:1,cls:g.cls,col:L.col,skin:L.skin,eye:0x202020,cloak:L.cloak,hood:L.hood,pads:L.pads,helm:L.helm,crown:g.crown}),m=mat();if(g.wpn!==0)try{setWeapon(r,g.wpn||C.wpn[0],0xffd090);}catch(e){}r.root.scale.setScalar((g.sc||1)*1.14);let n=0;const at=[];
  r.root.traverse(x=>{if(!x.isMesh){if(x.isSprite||x.isLine)at.push(x);return;}if(x.material===blobMat||x.geometry===RG.blob||x.userData.ol17||x.material&&(x.material.side===THREE.BackSide||x.material.transparent&&!x.userData.sk17)){at.push(x);return;}x.material=m;x.castShadow=false;n++;});
  for(const x of at)x.visible=false;try{if(typeof sk17==='function')sk17(r);}catch(e){}
  r.root.traverse(x=>{if(x.isMesh)x.frustumCulled=false;});r.root.userData.keep12=1;
  return {r,m,u:m.userData.u811,o,x:0,z:0,f:0,s:0,act:null,at:0,ad:1,diz:0,hd:0};}
 const at=(f,ac,d)=>{f.act=ac;f.at=0;f.ad=d;};
 const yum=x=>x<0?0:x>1?1:x*x*(3-2*x),lr=(a,b,k)=>a+(b-a)*k;
 /* ---- sahneler: u,v sahne düzlemi (u sağ, v oyuncuya doğru); T saniye; g kur, k kare ---- */
 const FN=(n,g)=>Array.from({length:n},(_,i)=>g(i));
 const yuru=(f,t,a,b,c,d,s0,s1)=>{const k=Math.max(0,Math.min(1,(t-s0)/(s1-s0))),x=lr(a,c,k),z=lr(b,d,k);f.s=k>0&&k<1?Math.hypot(c-a,d-b)/(s1-s0):0;f.u=x;f.v=z;if(f.s)f.f=Math.atan2(c-a,d-b);};
 const SAH=[
  {kat:1,T:9.4,w:7,y:['Üç kişi indi.','Kafes yukarı dört gölge çıkardı.'],e:['Three went down.','The cage brought four shadows back up.'],
   g:()=>[{g:{cls:'avci'}},{g:{cls:'arbalet'}},{g:{cls:'sovalye'}},{g:{cls:'cadi',sc:1.18,wpn:0},ge:3.1}],
   k:(F,t)=>{for(let i=0;i<3;i++)yuru(F[i],t,-3.1+i*1.35,0,-1.0+i*1.35,-.1,.9,4.6);F[3].u=-2.35;F[3].v=-.12;F[3].f=Math.PI/2;if(t>5.4){const k=yum((t-5.4)/.9);F[3].f=lr(Math.PI/2,F[3].yon,k);}if(t>4.7&&t<8)F[0].hd=.35;F[0].f=t>5.2?lr(Math.PI/2,-Math.PI/2+.4,yum((t-5.2)/.8)):F[0].f;}},
  {kat:2,T:8.6,w:7.6,y:['Kapağı yukarıdan çivilediler.','Vuruşlara aşağıdan cevap geldi.'],e:['They nailed the lid down from above.','The blows were answered from below.'],
   g:()=>[{g:{cls:'bekci',wpn:'hammer',sc:1.06}},{g:{cls:'sovalye',wpn:'hammer'}},{g:{cls:'rahip',wpn:0}}],
   k:(F,t)=>{F[0].u=-1.15;F[0].f=Math.PI/2;F[1].u=1.15;F[1].f=-Math.PI/2;F[2].u=.1;F[2].v=-1.3;F[2].f=0;F[2].diz=1;F[2].hd=.7;for(let i=0;i<2;i++){const q=t-1.3-i*.85;if(q>0&&t<5.4){const p=q%1.7;if(p<F[i].p0)vurus(F[i]);if(F[i].p0===undefined||p<F[i].p0)at(F[i],'slam',1.0);F[i].p0=p;}}if(t>5.6&&!S.v){S.v=1;ses(2);shake(.22);after(.42,()=>{if(S.t>=0){shake(.3);ses(2);}});}if(t>6)for(let i=0;i<2;i++)F[i].geri=yum((t-6)/.5);}},
  {kat:3,T:9,w:7.6,y:['Adını kuyuya fısıldadı.','Kuyu, yarınki sesiyle karşılık verdi.'],e:['He whispered his name into the well.','It answered in the voice he would have tomorrow.'],
   g:()=>[{g:{cls:'rahip',wpn:0}},{g:{cls:'rahip',wpn:0},ge:2.6}],
   k:(F,t)=>{F[0].u=-1;F[1].u=1;F[0].f=Math.PI/2;F[1].f=-Math.PI/2;const q=t<4.6?yum((t-1.4)/.7):1-yum((t-5.6)/.6);F[0].diz=q;F[1].diz=t<4.2?0:yum((t-3.9)/.5)*(1-yum((t-5.1)/.5));F[0].hd=.5*q;F[1].hd=.5*F[1].diz;if(t>5.9&&!F[1].ok){F[1].ok=1;at(F[1],'cast',2);}if(t>6.5&&!F[0].ok){F[0].ok=1;at(F[0],'cast',2);}}},
  {kat:4,T:8.8,w:7.6,y:['Nöbeti devralan,','devredeni hiç görmedi.'],e:['The one who took the watch','never saw the one who left it.'],
   g:()=>[{g:{cls:'bekci',wpn:'mace'}},{g:{cls:'bekci',wpn:'mace'}}],
   k:(F,t)=>{yuru(F[0],t,-3.2,.05,2.6,.05,.8,6.4);yuru(F[1],t,3.2,-.05,-2.6,-.05,.8,6.4);if(t>2.8&&t<4.4)F[0].hd=F[1].hd=-.2;}},
  {kat:5,T:8.6,w:7.6,y:['Kılıcını gömen eve döndü.','Kılıcını almaya dönen hâlâ burada.'],e:['The one who buried his sword went home.','The one who came back for it is still here.'],
   g:()=>[{g:{cls:'sovalye',wpn:'great',sc:1.05}},{g:{cls:'avci',wpn:0},ge:.6}],
   k:(F,t)=>{F[0].u=-.6;F[0].f=Math.PI/2-.4;F[0].diz=yum((t-1)/.8);F[0].hd=.55;if(t>1&&!F[0].ok){F[0].ok=1;}yuru(F[1],t,.7,-.3,3.5,-1.1,1.4,5.6);}},
  {kat:6,T:9,w:8,y:['Zincir kimseyi tutmuyordu.','Zinciri onlar tutuyordu.'],e:['The chain held no one.','They were holding the chain.'],
   g:()=>['bekci','avci','arbalet','sovalye'].map(c=>({g:{cls:c,wpn:0}})),
   k:(F,t)=>{const c=(t-.8)%1.8,q=t>.8&&t<7?Math.sin(Math.min(1,c/1.2)*Math.PI):0;for(let i=0;i<4;i++){F[i].u=-1.9+i*1.25+q*.16;F[i].v=(i%2?.12:-.12);F[i].f=-Math.PI/2;F[i].cek=.35+q;}}},
  {kat:7,T:9,w:7.6,y:['Sigvald burada diz çöktü, söz verdi.','Kime verdiğini kimse sormadı.'],e:['Sigvald knelt here and gave his word.','No one ever asked to whom.'],
   g:()=>[{g:{cls:'sovalye',wpn:'great',sc:1.24}},{g:{cls:'avci'}},{g:{cls:'bekci'}}],
   k:(F,t)=>{F[0].u=0;F[0].f=Math.PI;yuru(F[0],t,0,.9,0,-.4,.7,2.2);F[0].f=Math.PI;F[0].diz=yum((t-2.4)/.9)*(1-yum((t-6.4)/.7));F[0].hd=.45*F[0].diz;F[1].u=-1.7;F[1].v=1.2;F[2].u=1.7;F[2].v=1.3;F[1].f=F[2].f=Math.PI;const k=yum((t-4.2)/.8);F[1].f=lr(Math.PI,Math.PI-.8,k);F[2].f=lr(Math.PI,Math.PI+.8,k);}},
  {kat:8,T:9.2,w:7.6,y:['Dua bittiğinde bir kişi eksikti.','Duayı kısalttılar.'],e:['When the prayer ended, one was missing.','They shortened the prayer.'],
   g:()=>FN(5,()=>({g:{cls:'rahibe',wpn:0}})),
   k:(F,t)=>{for(let i=0;i<5;i++){const a=i/5*6.283+.3;F[i].u=Math.cos(a)*1.55;F[i].v=Math.sin(a)*1.2;F[i].f=Math.atan2(-Math.cos(a),-Math.sin(a));F[i].hd=.5;}if(t>3.6)F[2].u1=yum((t-3.6)/1.5);if(t>1.2&&!S.v){S.v=1;for(const f of F)at(f,'cast',2.6);}if(t>6)for(let i=0;i<5;i++)F[i].hd=lr(.5,-.05,yum((t-6)/.6));}},
  {kat:9,T:9,w:7.6,y:['Kapıya sırtını dönme.','Kral bin yıldır yüzünü çevirmedi.'],e:['Do not turn your back on the gate.','In a thousand years the king has not looked away.'],
   g:()=>[{g:{cls:'sovalye',crown:1,wpn:'great',sc:1.36}},{g:{cls:'bekci'}},{g:{cls:'bekci'}}],
   k:(F,t)=>{F[0].f=Math.PI;F[0].v=-.3;F[1].u=-1.8;F[2].u=1.8;F[1].v=F[2].v=.6;F[1].f=F[2].f=Math.PI;if(t>3.4)F[1].u1=yum((t-3.4)/1.6);if(t>4.6)F[2].u1=yum((t-4.6)/1.6);}},
  {kat:10,T:9.4,w:8,y:['Külde kendi izini gördün.','Henüz basmadığın yerde.'],e:['You saw your own footprint in the ash,','where you had not yet stepped.'],
   g:()=>[{g:{cls:P&&P.cls||'sovalye'}}],
   k:(F,t)=>{yuru(F[0],t,-2.6,.2,.4,0,.8,4.2);if(t>4.4){F[0].f=lr(Math.PI/2,F[0].yon,yum((t-4.4)/.8));}if(t>5.6)F[0].diz=yum((t-5.6)/.9);if(t>6)F[0].hd=.7*yum((t-6)/.8);}}];
 function vurus(f){ses(1);const x=f.x+Math.sin(f.f)*.9,z=f.z+Math.cos(f.f)*.9;after(.5,()=>{if(S.t>=0){PA.emit(x,.15,z,0,1.6,0,.5,.07,[1,.6,.2],5,1,0);}});}
 /* ---- yere yazılan söz ---- */
 let YZ=null;
 /* L satırlar, w genişlik; ey varsa aynı örgü yeniden yazılır. 815 patron adını da bununla yazar */
 function yaziYap(ey,L,w,x,z,fp){let YZ=ey;const tr=typeof LANG12==='undefined'||LANG12!=='en';L=L.map(q=>q.toLocaleUpperCase(tr?'tr':'en'));if(!YZ){const c=document.createElement('canvas');c.width=1024;c.height=256;const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;
   YZ=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6,uniforms:{m:{value:t},k:{value:0},c:{value:0},t:{value:0},s:{value:-1}},
    vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D m;uniform float k,c,t,s;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 q=u*vec2(1.,.25);float a=n(q*26.),b=n(q*90.+t*.4);vec2 d=(vec2(a,n(q*31.+9.))-.5)*.05*c*c;vec4 q9=texture2D(m,u+d*vec2(1.,4.));float g=k*1.9-u.x*.75-a*.45;float al=smoothstep(0.,.10,g)*(1.-smoothstep(0.,.45,c*1.5-a*.5));float ko=1.-smoothstep(.05,.75,g);
 vec3 r=mix(vec3(.92,.80,.62),vec3(1.8,.62,.13),clamp(ko*.9+.22+.22*b+c*.8,0.,1.));float go=q9.g*.80*al;float f=q9.r*al;if(s>=0.){float w=smoothstep(.35,.75,b*.5+a*.6);r=mix(vec3(.010,.008,.007),mix(vec3(1.5,.34,.05),vec3(2.4,1.25,.45),s*s)*(.55+.6*w),clamp(s*1.25-.18*(1.-w),0.,1.));go*=.55+.45*s;}gl_FragColor=vec4(mix(vec3(.02,.015,.012),r,f),max(f*(s>=0.?.72+.28*s:1.),go));
#include <encodings_fragment>
}`}));YZ.rotation.x=-Math.PI/2;YZ.renderOrder=6;YZ.name='yazi811';YZ.userData.keep12=1;YZ.frustumCulled=false;}
  const t=YZ.material.uniforms.m.value,c=t.image,x9=c.getContext('2d');x9.setTransform(1,0,0,1,0,0);x9.globalCompositeOperation='source-over';x9.fillStyle='#000';x9.fillRect(0,0,1024,256);let f=fp||112;const FN9=q=>`600 ${q}px Cinzel,Georgia,serif`;x9.textAlign='center';x9.textBaseline='middle';
  for(;f>34;f-=2){x9.font=FN9(f);if(Math.max(...L.map(s=>x9.measureText(s).width))<960)break;}
  x9.filter='none';L.forEach((s,i)=>{const y=128+(i-(L.length-1)/2)*f*1.12;x9.lineWidth=22;x9.lineJoin='round';x9.strokeStyle='rgba(0,150,0,.35)';x9.strokeText(s,512,y);x9.lineWidth=11;x9.strokeStyle='rgb(0,215,0)';x9.strokeText(s,512,y);});
  L.forEach((s,i)=>{const y=128+(i-(L.length-1)/2)*f*1.12;x9.fillStyle='rgb(255,255,0)';x9.fillText(s,512,y);});t.needsUpdate=true;
  YZ.scale.set(w,w*.25*1.42,1);YZ.position.set(x,(gY10(x,z)||0)+.05,z);scene.add(YZ);return YZ;}
 /* söz üç dört kısa satıra bölünür: telefonda da okunur */
 const bol=L=>{const O=[];for(const s of L){let c='';for(const w of s.split(' ')){if(c&&(c+' '+w).length>19){O.push(c);c=w;}else c=c?c+' '+w:w;}if(c)O.push(c);}return O;};
 const yazi=(L,w,x,z)=>{const B=bol(L);YZ=yaziYap(YZ,B,w,x,z,B.length>3?88:B.length>2?108:120);};
 /* ---- ses: kül yükselir (fısıltı), taşın altından vuruş ---- */
 function ses(k){try{const c=AU.ctx;if(!c||!SET.sound)return;if(k===1){nz(.10,900,.10,2.2,null,null,.5);tone(170,.12,'triangle',.05,120);}else if(k===2){tone(52,.5,'sine',.34,34);nz(.25,190,.28,.8,60,'lowpass');}
   else if(typeof NEFES804!=='undefined'){NEFES804.hava(k===3?3.2:2.6,k===3?300:900,k===3?1500:180,.22,k===3);if(k===3){tone(110,4,'sine',.030,108);tone(164.8,4.4,'sine',.022,163);}}}catch(e){}}
 /* ---- yer: oyuncunun kuzeyinde 6×3'lük açık zemin, görüşte ---- */
 function yer(){const z=Z,g=(x,y)=>x>=0&&y>=0&&x<z.W&&y<z.H&&z.grid[y*z.W+x]===0;let en=null,ep=99;
  for(let v=-3;v>=-7;v--)for(let u=-3;u<=3;u++){const cx=(P.x|0)+u,cy=(P.z|0)+v;let ok=1;for(let j=-1;j<=2&&ok;j++)for(let i=-3;i<=3;i++)if(!g(cx+i,cy+j)){ok=0;break;}if(!ok)continue;
   if((z.brk||[]).some(b=>!b.dead&&!b.br&&Math.abs(b.x-cx-.5)<3&&Math.abs(b.z-cy-.5)<1.6))ok=0;if(!ok)continue;let q=1;for(let t=.2;t<1;t+=.12)if(!g(P.x+(cx+.5-P.x)*t|0,P.z+(cy-P.z)*t|0))q=0;if(!q)continue;const p=Math.abs(u)*1.1+Math.abs(v+5);if(z.start&&Math.hypot(z.start.x-cx,z.start.z-cy)<6.5)continue;if(p<ep){ep=p;en={x:cx+.5,z:cy+.2};}}
  return en;}
 const sakin=()=>!Z.enemies.some(e=>!e.dead&&!e.hidden&&!e.ally&&(e.aggro&&Math.hypot(e.x-P.x,e.z-P.z)<11||Math.hypot(e.x-P.x,e.z-P.z)<6));
 const bosYer=y=>!Z.enemies.some(e=>!e.dead&&!e.hidden&&Math.hypot(e.x-y.x,e.z-y.z)<4);
 function sec(){const f=Z.floor|0;return SAH.find(s=>s.kat===f)||SAH[(f-1)%SAH.length];}
 /* bedenler bölge kartının altında kurulur ve derlenir; sahne başlarken takılma olmaz */
 function hazirla(s){sok();s=s||sec();S.s=s;for(const o of s.g()){const f=figur(o);f.r.root.position.set(P.x,(gY10(P.x,P.z)||0)-26,P.z);scene.add(f.r.root);f.uu=f.m.userData.u811;f.uu.k.value=1;S.F.push(f);}S.isi=.4;S.haz=Z;}
 function sok(){for(const f of S.F)geri(f);S.F.length=0;S.haz=null;}
 function basla(s,y){s=s||sec();y=y||yer();if(!s||!y)return false;if(S.haz!==Z||S.s!==s)hazirla(s);S.y=y;S.t=0;S.v=0;S.n++;S.b=0;S.bi=s.T;S.isi=0;const h=gY10(y.x,y.z)||0;S.h=h;
  for(const f of S.F){f.u=f.v=0;f.u1=0;f.p0=9;f.geri=0;f.cek=0;f.yon=0;f.diz=0;f.ok=0;f.act=null;f.bi=0;f.r.root.visible=true;f.uu.y.value=h;f.uu.b.value=2*(f.o.g.sc||1);f.uu.k.value=0;f.uu.c.value=0;f.uu.g.value=1;}
  yazi(EN12()?s.e:s.y,MOBILE?7.4:8.4,y.x,y.z+2.05);ses(3);return true;}
 const EN12=()=>typeof LANG12!=='undefined'&&LANG12==='en';
 function bitir(){S.t=-1;sok();if(YZ)scene.remove(YZ);}
 KG800.kare('811',dt=>{
  if(S.z!==Z){if(S.t>=0)bitir();S.z=Z;S.bek=(Z.floor|0)<=1?7:12;S.ok=0;}
  if(!on()||!KG800.mahzen(Z)||Z.boss&&Z.bossOn){if(S.t>=0)bitir();return;}
  if(S.isi>0&&(S.isi-=dt)<=0)for(const f of S.F)f.r.root.visible=false;
  if(S.t<0){if(S.ok||P.dead)return;S.bek-=dt;if(S.bek>0)return;S.bek=1.2;if(NEFES804.S.ev||!sakin())return;const L=document.getElementById('kmWellLoad297');if(L&&L.getClientRects().length)return;const y=yer();if(y&&bosYer(y)&&basla(null,y))S.ok=1;return;}
  S.t+=dt;const t=S.t,s=S.s,y=S.y;if(!S.b&&!sakin()&&t<S.bi-1.2){S.bi=t+1.2;}
  const son=S.bi;if(!S.b&&t>son-.1){S.b=1;ses(4);}
  S.kr=(S.kr||0)+1;for(let i=0;i<S.F.length;i++)S.F[i].sira=i;
  for(const f of S.F){f.hd=0;f.s=0;f.diz=f.diz||0;}
  s.k(S.F,t);
  for(const f of S.F){const r=f.r;f.x=y.x+f.u;f.z=y.z+f.v;const ge=f.o.ge||0;f.uu.t.value=t;f.uu.k.value=yum((t-ge)/1.5);f.uu.c.value=Math.max(f.u1||0,yum((t-son+.2)/1.7));f.uu.g.value=.5+.5*Math.sin(t*2.3+f.u);
   if(f.act){f.at+=dt;if(f.at>=f.ad)f.act=null;}
   f.yon=Math.atan2(P.x-f.x,P.z-f.z);r.root.position.set(f.x,S.h,f.z);r.yaw.rotation.y=f.f;f.bi+=dt;/* sırayla: karede tek beden, pelerin üçte bir; külün ağır, kesik adımı */if((S.kr%Math.max(2,S.F.length))===f.sira){const cp=r.cape;f.kp=(f.kp||0)+1;if(f.kp%3)r.cape=null;try{animRig(r,Math.min(.12,f.bi),{spd:f.s*1.15,act:f.act,actT:f.at,actDur:f.ad,hurt:0,T});}finally{r.cape=cp;}f.bi=0;
   if(f.diz>0&&r.legL){const d=f.diz;r.hips.position.y-=.30*d;r.legL.rotation.x=lr(r.legL.rotation.x,-1.45,d);r.legR.rotation.x=lr(r.legR.rotation.x,.10,d);if(r.kneeL){r.kneeL.rotation.x=lr(r.kneeL.rotation.x,1.45,d);r.kneeR.rotation.x=lr(r.kneeR.rotation.x,1.62,d);}r.chest.rotation.x+=.22*d;}
   if(f.cek){r.armL.rotation.x=r.armR.rotation.x=-1.25+.25*f.cek;r.chest.rotation.x=.28-.52*f.cek;}
   if(f.geri)r.chest.rotation.x-=.22*f.geri;if(f.hd)r.head.rotation.x+=f.hd;
   }/* yükselirken ve dökülürken kül taneleri */
   const c=f.uu.c.value,a=t-ge;if((a>0&&a<1.5||c>.02&&c<.98)&&Math.random()<dt*(MOBILE?16:34)){const u=c>.02,hy=S.h+(u?(1.75*(1-c)+.1)*(f.o.g.sc||1):Math.min(1.7,a*1.3));PN.emit(f.x+(Math.random()-.5)*.6,hy,f.z+(Math.random()-.5)*.5,(Math.random()-.5)*.5+.25,u?-.2:.7,(Math.random()-.5)*.4,.9+Math.random()*.6,.10+Math.random()*.10,[.34,.32,.30],u?.8:-.2,1,.8,.6);if(Math.random()<.5)PA.emit(f.x+(Math.random()-.5)*.5,hy,f.z+(Math.random()-.5)*.4,.2,.5+Math.random(),0,.8,.05,[1,.5,.15],-.2,1,0);}}
  if(YZ){const u=YZ.material.uniforms;u.s.value=-1;u.k.value=Math.min(1.4,Math.max(0,(t-1.5)/1.9));u.c.value=Math.max(0,Math.min(1,(t-son)/1.5));u.t.value=t;}
  if(t>son+1.8)bitir();
 });
 return {S,on,yaziYap,figur,geri,isit(){if(on()&&KG800.mahzen(Z)&&!Z.boss)hazirla();},basla,bitir,yer,SAH};
})();
