/* 752 · Cümbüş 21 · patron, ganimet, uyarı ve çevre
   11 patron ganimeti yay çizerek fışkırır · 12 eşsiz eşyada dünya yarım saniye kararır, gökten ışık iner · 13 girişte zemin çatlar
   14 evre geçişinde tavan dökülür, çatlak büyür, patron yeni saldırı kazanır · 15 yer uyarısının içi rünle dolar, son anda parlar
   17 mum, avize ve duvar zincirleri dalgayla sallanır · 18 seviye atlayınca altın şok dalgası.
   Çizim: çatlak 1, rün en çok 10 (yalnız uyarı varken), zincir 1. Yeni ışık yok. Kapatma: ?c752=0 ya da SET.cumbus750=0 */
const PTR752=(()=>{
 const C=CMB750,AK=acik710(752),{rr,rnd,vb,mob}=C,on=()=>AK&&C.lv()>0,VS='varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const S={b:null,ph:0,at:0,n:0,z:null,fis:null,fisN:0,ani:0,aniN:0,cat:0,sv:0,isin:0,rn:0,sal:0,zn:0};
 const PL=new THREE.PlaneGeometry(2,2);PL.dispose=()=>{};

 const SD={value:0};/* 842: patron dövüşünde sade uyarı */
 /* ---------- 13, 14 · zemin çatlağı: tek düzlem, dokusu bir kez çizilir ---------- */
 let ck=null;const CK={t:9e9,hedef:0,isi:0};
 function catlakDoku(){const n=LOW?256:512,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),h=n/2;x.fillStyle='#000';x.fillRect(0,0,n,n);x.lineCap='round';
  const dal=(px,py,a,L,w,d)=>{const k=5+(rnd()*4|0);for(let i=0;i<k;i++){const nx=px+Math.cos(a)*L/k,ny=py+Math.sin(a)*L/k;x.lineWidth=Math.max(.7,w*(1-i/k*.75));x.strokeStyle='#fff';x.beginPath();x.moveTo(px,py);x.lineTo(nx,ny);x.stroke();px=nx;py=ny;a+=rr(-.5,.5);if(d<3&&rnd()<.5)dal(px,py,a+(rnd()<.5?-1:1)*rr(.5,1.1),L*rr(.28,.5),w*.6,d+1);}};
  for(let i=0;i<9;i++)dal(h+rr(-4,4),h+rr(-4,4),i*.698+rr(-.2,.2),h*rr(.72,.96),n/62,0);
  for(let i=0;i<3;i++){const r=h*(.2+i*.22);let a=rnd()*6;for(let k=0;k<7;k++){a+=rr(.6,1.1);x.lineWidth=1.6;x.beginPath();x.arc(h,h,r,a,a+rr(.2,.55));x.stroke();}}
  return new THREE.CanvasTexture(c);}
 function catlakKur(){if(ck)return ck;
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,vertexShader:VS,uniforms:{x:{value:vb(catlakDoku)},a:{value:0},i:{value:0},o:{value:0},c:{value:new THREE.Color(0xff6a1c)}},
   fragmentShader:`uniform sampler2D x;uniform float a,i,o;uniform vec3 c;varying vec2 p;void main(){float r=length(p);if(r>1.)discard;vec2 u=p*.5+.5;
   float k=texture2D(x,u).r,g=texture2D(x,u+vec2(.006,.004)).r+texture2D(x,u-vec2(.006,.004)).r;float ac=smoothstep(a,a-.12,r);
   float isi=i*(1.-r*.55);vec3 col=mix(vec3(.012,.01,.009),c*1.7+vec3(.5,.28,.08)*isi,clamp(isi*1.15,0.,1.));
   float al=max(k*.88,g*.30*isi)*ac*o*smoothstep(1.,.82,r);if(al<.01)discard;gl_FragColor=vec4(col,al);
#include <encodings_fragment>
}`});
  ck=new THREE.Mesh(PL,m);ck.name='catlak752';ck.rotation.x=-Math.PI/2;ck.position.y=.035;ck.renderOrder=2;ck.frustumCulled=false;ck.visible=false;scene.add(ck);return ck;}
 const RENK={fire:0xff6a1c,cold:0x62c8ff,light:0xb09cff,phys:0xff7a2c,chaos:0x9be060};
 function catla(x,z,r,isi,el){if(!on())return;catlakKur();const U=ck.material.uniforms;ck.position.x=x;ck.position.z=z;ck.scale.setScalar(r);U.c.value.setHex(RENK[el]||RENK.phys);
  CK.t=0;CK.isi=isi;CK.a0=S.cat&&ck.visible?U.a.value*.55:0;ck.visible=true;S.cat++;S.cz=Z;}
 function catlakTik(dt){if(!ck||!ck.visible)return;const U=ck.material.uniforms;
  if(S.cz!==Z){if(CK.t>=0)ck.visible=false;return;}CK.t+=dt;const t=CK.t;
  U.a.value=CK.a0+(1.12-CK.a0)*(1-Math.pow(1-Math.min(1,t/.55),3));U.i.value=CK.isi*(SD.value?.45:1)*(t<.35?1:SD.value?Math.max(.05,1-(t-.35)/.55):Math.max(.10,1-(t-.5)/5))*(.92+.08*Math.sin(t*7));/* patron dövüşünde kor hemen söner: zemin deseni saldırı sanılmasın (842) */
  const bit=S.b&&!S.b.dead?0:Math.max(0,t-7)/3;U.o.value=Math.max(0,1-bit)*(SD.value?.55:1);if(bit>=1)ck.visible=false;}

 /* ---------- 13 · giriş, 14 · evre ---------- */
 function dokul(x,z,r,n){/* tavandan taş ve toz: yalnız görüntü */
  if(!C.fxOk())return;n=LOW?Math.ceil(n*.35):mob()?Math.ceil(n*.6):n;
  for(let i=0;i<n;i++){const a=rnd()*6.283,d=Math.sqrt(rnd())*r,X=x+Math.cos(a)*d,Y=z+Math.sin(a)*d;after(rr(0,.9),()=>{C.kirik(X,rr(4.5,6.5),Y,rr(-.6,.6),-2,rr(-.6,.6),rnd()<.5?0x5d564d:0x3f3a34);if(rnd()<.5)smoke(X,.15,Y,2,[.26,.23,.2],.6,1,.5);});}
 }
 function giris(b){S.at=6.5;const sc=b.d?.sc||1;catla(b.x,b.z,Math.min(7.5,3.8+sc*1.6),1,b.d?.el);
  after(.12,()=>{if(b.dead)return;C.sars(.35);C.dalga(b.x,b.z,14,1.2);dokul(b.x,b.z,6,14);if(typeof SES753!=='undefined')SES753.giris();});}
 function evre(b,n){S.n++;S.at=2.6;const A=Z.arena,x=A?A.x:b.x,z=A?A.z:b.z;catla(b.x,b.z,Math.min(11,(A?A.r:7)*(.72+.16*n)),1,b.d?.el);C.agir(.3);C.yakin(.86,.5);C.dalga(b.x,b.z,16,1.4);dokul(x,z,A?A.r*.9:7,18+8*n);
  if(typeof SES753!=='undefined')SES753.evre(n);
  if(C.fxOk())for(let i=0;i<(mob()?16:30);i++){const a=i*.42;PN.emit(b.x+Math.cos(a),.15,b.z+Math.sin(a),Math.cos(a)*rr(4,7),rr(.2,.8),Math.sin(a)*rr(4,7),rr(.6,1),rr(.2,.36),[.3,.27,.24],0,2.4,1.8,.45);}
  if(!guestNet())msg(`<b style="color:#ff9a5a">${T16(YENI[secim(b,n-1)][1],YENI[secim(b,n-1)][2])}</b>`);}
 /* evreyle gelen saldırılar: hepsi rünlü uyarıyla, kaçış yolu hep açık. Patronun adına göre ikisi seçilir. */
 const vurus=(b,o)=>tele(Object.assign({own:'e',src:b,dmg:(b.dmg||18)*.78,el:b.d?.el||'phys',cancelOnDeath:true},o));
 const YENI=[
  ['yarik','Zemini yaran darbeler öğrendi','It has learned to split the ground',b=>{const a=Math.atan2(P.x-b.x,P.z-b.z);for(let i=-1;i<=1;i++)vurus(b,{shape:'line',x:b.x,z:b.z,ang:a+i*.52,len:9.5,w:1.25,delay:1.05+Math.abs(i)*.18});
   after(1.5,()=>{if(b.dead||Z!==S.z)return;const c=Math.atan2(P.x-b.x,P.z-b.z);for(const i of[-.26,.26])vurus(b,{shape:'line',x:b.x,z:b.z,ang:c+i,len:9.5,w:1.1,delay:.95});});}],
  ['kafes','Seni ateşten bir kafese alacak','It will cage you in a ring',b=>{const n=8,g=rnd()*n|0,x=P.x,z=P.z;for(let i=0;i<n;i++){if(i===g||i===(g+1)%n)continue;const a=i/n*6.283;vurus(b,{shape:'circle',x:x+Math.cos(a)*2.9,z:z+Math.sin(a)*2.9,r:1.12,delay:1.05});}vurus(b,{shape:'circle',x,z,r:2,delay:1.75});}],
  ['cig','Tavanı üstüne indirecek','It will bring the ceiling down',b=>{const dx=P.x-b.x,dz=P.z-b.z,l=Math.hypot(dx,dz)||1;for(let i=1;i<=6;i++){const x=b.x+dx/l*i*1.9,z=b.z+dz/l*i*1.9;if(blocked(x,z,.2))break;vurus(b,{shape:'circle',x,z,r:1.4,delay:.75+i*.16,onRes:()=>{dokul(x,z,.6,2);C.sars(.08);}});}
   for(let i=0;i<2;i++){const a=rnd()*6.283;vurus(b,{shape:'circle',x:P.x+Math.cos(a)*3.2,z:P.z+Math.sin(a)*3.2,r:1.3,delay:1.35});}}]];
 const secim=(b,k)=>{let h=0;for(const c of String(b.t||b.name||''))h=h*31+c.charCodeAt(0)>>>0;return(h+k)%3;};
 function saldir(b){const dar=typeof PRD715!=='undefined'&&PRD715.S;const k=S.ph>=2&&rnd()<.5?1:0,i=dar?0:secim(b,k);S.son=YENI[i][0];S.sv++;YENI[i][3](b);}
 XTICK.push(dt=>{
  if(S.z!==Z){S.z=Z;S.b=null;S.ph=0;S.fis=null;}
  catlakTik(dt);if(!on()||!C.zindan())return;
  const b=BOSS11.b;
  if(b!==S.b){S.b=b;S.ph=b?BOSS11.ph:0;if(b)giris(b);}
  if(!b||b.dead)return;
  if(BOSS11.ph>S.ph){S.ph=BOSS11.ph;evre(b,S.ph);}
  if(S.ph<1||guestNet()||!(dt>0)||P.dead||P.lvl<3)return;
  if(b.stun>0||b.inv11>0||b.ail&&(b.ail.frozen>0||b.ail.stunned>0)||b.act)return;
  S.at-=dt;if(S.at<=0&&dist(b.x,b.z,P.x,P.z)<13){S.at=Math.max(5,9-S.ph*1.4);saldir(b);}
 });

 /* ---------- 11 · ganimet fışkırması ---------- */
 ON.add('kill',e=>{if(!on()||!e||!(e.boss||e.lord)||!Z)return;S.fis={x:e.x,z:e.z,t:2.6,i:0,zz:Z};fiskir();if(typeof SES753!=='undefined')SES753.zafer();
  if(C.fxOk()){for(let i=0;i<(mob()?22:46);i++){const a=rnd()*6.283,v=rr(1,4);PA.emit(e.x,.6,e.z,Math.cos(a)*v,rr(5,10),Math.sin(a)*v,rr(.8,1.4),rr(.08,.16),[1,rr(.6,.85),.25],11,.6,0);}}},-50,'ptr752k');
 function fiskir(){const F=S.fis;if(!F||F.zz!==Z)return;
  for(const o of Z.ground){if(o.f752||o.t>.12||!o.g||dist(o.sx!=null?o.sx:o.x,o.sz!=null?o.sz:o.z,F.x,F.z)>3.4)continue;o.f752=1;
   const i=F.i++;for(let k=0;k<7;k++){const a=i*2.4+k*.9,d=1.5+(i%5)*.52-k*.12,x=F.x+Math.cos(a)*d,z=F.z+Math.sin(a)*d;if(blocked(x,z,.3)||blocked((x+F.x)/2,(z+F.z)/2,.3))continue;
    o.x=x;o.z=z;o.sx=F.x;o.sz=F.z;o.t=0;o.y=.9;o.vy=7.4+(i%4)*1.1;o.uc=(o.vy+Math.sqrt(o.vy*o.vy+36*o.y))/18;if(o.it&&o.it.kind==='gear')o.sek=o.it.rar>=3?2:1;S.fisN++;break;}}}
 XTICK.push(dt=>{const F=S.fis;if(!F)return;F.t-=dt;if(F.t<=0||F.zz!==Z){S.fis=null;return;}fiskir();
  if(C.fxOk())for(const o of Z.ground)if(o.f752&&o.vy!=null&&o.it&&o.it.rar>=2&&rnd()<dt*40)PA.emit(o.g.position.x,o.y+.15,o.g.position.z,0,.2,0,.45,.1,hexArr(RCOL[Math.min(5,o.it.rar)]),0,1,0);});
 {const _c=carp08;carp08=function(o){const ilk=o.sek>0;const r=_c.apply(this,arguments);try{if(on()&&ilk&&o.it){if(typeof SES753!=='undefined')SES753.dusus(o.it.rar|0);if(o.it.rar>=2)C.dalga(o.x,o.z,2.5,.4);}}catch(e){}return r;};}

 /* ---------- 12 · eşsiz anı ---------- */
 let kr=null,su=null;const V=new THREE.Vector3();
 function sutunKur(){if(su)return su;const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d'),im=x.createImageData(64,128);
  for(let j=0;j<128;j++)for(let i=0;i<64;i++){const u=Math.abs(i-31.5)/31.5,v=j/127,a=(Math.exp(-u*u*16)+.34*Math.exp(-u*u*3.4))*(1-u*u)*Math.min(1,v*2.2+.12),k=(j*64+i)*4;im.data[k]=im.data[k+1]=im.data[k+2]=255;im.data[k+3]=Math.min(255,a*255);}x.putImageData(im,0,0);
  const t=new THREE.CanvasTexture(c),g=new THREE.PlaneGeometry(1,1).translate(0,.5,0);g.dispose=()=>{};
  su=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false}));su.name='sutun752';su.frustumCulled=false;su.renderOrder=950;su.visible=false;su.userData.t=9;scene.add(su);return su;}
 function essiz(o){if(!on()||!o.it||o.it.rar<4)return;S.aniN++;S.ani=1.9;S.ao=o;S.az=Z;sutunKur();su.material.color.setHex(o.it.rar>=5?0x7dffe0:0xffd48a);
  if(typeof SES753!=='undefined')SES753.essiz(o.it.rar);rumble(.4,.9,260);
  if(C.lv()>=2&&!C.calm()){if(!kr){kr=document.createElement('div');kr.id='kar752';kr.setAttribute('aria-hidden','true');document.body.appendChild(kr);}
   requestAnimationFrame(()=>{V.set(o.x,.4,o.z).project(camera);kr.style.setProperty('--x',((V.x*.5+.5)*100).toFixed(1)+'%');kr.style.setProperty('--y',((-V.y*.5+.5)*100).toFixed(1)+'%');tazele674(kr,'on');});}}
 {const _y=yayla08;yayla08=function(o){const r=_y.apply(this,arguments);try{if(o.it.kind==='gear')essiz(o);}catch(e){}return r;};}
 let son=0;XTICK.push(()=>{const now=performance.now()/1000,dt=Math.min(.05,now-son);son=now;if(!(S.ani>0)||!su)return;S.ani-=dt;const o=S.ao;
  if(S.ani<=0||S.az!==Z||!o.g){su.visible=false;S.ani=0;return;}const t=1.9-S.ani,in_=Math.min(1,t/.16),k=1-Math.pow(1-in_,3),x=o.g.position.x,z=o.g.position.z;
  su.visible=true;su.position.set(x,0,z);su.rotation.y=Math.atan2(camera.position.x-x,camera.position.z-z);const w=(t<.16?2.4-1.2*k:1.2+.12*Math.sin(t*22))*(t>1.2?Math.max(.02,1-(t-1.2)/.7):1);
  su.scale.set(w,9,1);su.position.y=9*(1-k);su.material.opacity=t>1.2?Math.max(0,1-(t-1.2)/.7):1;
  if(t<.2&&!o.v752){o.v752=1;}if(t>=.16&&o.v752===1){o.v752=2;C.sars(.28);C.dalga(x,z,9,1.2);if(C.fxOk()){ringFx(x,z,su.material.color.getHex(),.3,3.6,.6);for(let i=0;i<(mob()?16:34);i++){const a=i*.37;PA.emit(x+Math.cos(a)*.2,.1,z+Math.sin(a)*.2,Math.cos(a)*rr(1,4),rr(.6,4),Math.sin(a)*rr(1,4),rr(.6,1.2),rr(.06,.13),hexArr(su.material.color.getHex()),2,1.4,0);}}}
  if(C.fxOk()&&t<1.3&&rnd()<dt*40)PA.emit(x+rr(-.45,.45),rr(2,5),z+rr(-.45,.45),0,-rr(1,2.4),0,rr(.6,1),.07,hexArr(su.material.color.getHex()),0,0,0);});

 /* ---------- 15 · rünle dolan uyarı ---------- */
 const RN=[];let rdoku=null;
 function runDoku(){if(rdoku)return rdoku;const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),h=n/2;x.strokeStyle='#fff';x.lineCap='square';
  const cem=(r,w)=>{x.lineWidth=w;x.beginPath();x.arc(h,h,r,0,7);x.stroke();};cem(h*.93,3.4);cem(h*.72,3);cem(h*.36,3);cem(h*.31,2);
  vb(()=>{for(const[r,m,b]of[[h*.825,18,10],[h*.54,10,12]])for(let i=0;i<m;i++){const a=i/m*6.283;x.save();x.translate(h+Math.cos(a)*r,h+Math.sin(a)*r);x.rotate(a+1.571);x.lineWidth=3.6;x.beginPath();x.moveTo(0,-b);x.lineTo(0,b);const k=1+(rnd()*3|0);for(let j=0;j<k;j++){const y=rr(-b,b*.5),s=rnd()<.5?-1:1;x.moveTo(0,y);x.lineTo(s*b*.62,y+(rnd()<.5?-1:1)*b*.5);}x.stroke();x.restore();}});
  x.lineWidth=2.4;for(let i=0;i<3;i++){x.beginPath();for(let k=0;k<4;k++){const a=k*2.0944+i*.698;x[k?'lineTo':'moveTo'](h+Math.cos(a)*h*.7,h+Math.sin(a)*h*.7);}x.stroke();}
  return rdoku=new THREE.CanvasTexture(c);}
 const RFS=`uniform sampler2D x;uniform float k,s,r2,ar,tp,sd,tv;uniform vec2 by;uniform vec3 c;varying vec2 p;
  void main(){float r=length(p);vec2 q=p;float d;if(tp>1.5){if(abs(p.x)>1.||abs(p.y)>1.)discard;d=p.y*.5+.5;q=vec2(p.x,fract((p.y*.5+.5)*ar)*2.-1.);}else{if(r>1.||r<r2)discard;if(tp>.5&&abs(atan(p.x,p.y))>ar)discard;d=(r-r2)/max(.05,1.-r2);}
  float g=texture2D(x,q*.5+.5).a;float on=smoothstep(k,k-.05,d),uc=smoothstep(.09,0.,abs(d-k))*step(k,.995);
  if(sd>.5){float e=tp>1.5?min((1.-abs(p.x))*by.x,(1.-abs(p.y))*by.y):tp>.5?min((1.-r)*by.x,(ar-abs(atan(p.x,p.y)))*r*by.x):min((1.-r)*by.x,r2>0.?(r-r2)*by.x:9.);float ke=1.-smoothstep(.06,.13,e);
   vec3 q3=mix(c,vec3(1.,.035,.02),.55);gl_FragColor=vec4(mix(q3,vec3(1.,.62,.36),clamp(.75*s+.3*uc+.25*ke,0.,1.)),min(.95,.15+.26*on+.07*g*on+.24*uc+.8*ke+.3*s)*tv);}
  else{float a=on*(.07+g*(.62+.38*s))+uc*(.34+.4*g)+s*.2;gl_FragColor=vec4(mix(c*1.25,vec3(1.,.86,.6),clamp(.72*s+.35*uc,0.,1.)),min(.94,a));}
#include <encodings_fragment>
}`;
 function runKur(){const m=new THREE.Mesh(PL,new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:VS,fragmentShader:RFS,uniforms:{x:{value:runDoku()},k:{value:0},s:{value:0},r2:{value:0},ar:{value:0},tp:{value:0},sd:SD,tv:{value:1},by:{value:new THREE.Vector2(1,1)},c:{value:new THREE.Color()}}}));
  m.name='run752';m.rotation.order='YXZ';m.renderOrder=902;m.frustumCulled=false;m.visible=false;scene.add(m);RN.push(m);return m;}
 function runTik(){let n=0;const T0=Z&&Z.tele,az=calmRun(),mx=LOW?4:mob()?8:12;
  if(on()&&T0&&C.zindan())for(const o of T0){if(n>=mx)break;if(o.own!=='e'||!(o.delay>0)||(o.shape!=='circle'&&o.shape!=='ring'&&o.shape!=='cone'&&o.shape!=='line'))continue;
   const X=o.x-P.x,Y=o.z-P.z;if(X*X+Y*Y>400)continue;const m=RN[n]||runKur(),U=m.material.uniforms,k=Math.min(1,o.t/o.delay),kalan=o.delay-o.t;n++;
   m.visible=true;U.k.value=az?1:k;U.s.value=kalan<.2?(az?.35:1-kalan/.2*.55):0;U.c.value.setHex(o.col||0xff3020).convertSRGBToLinear();
   /* sade: eski dış çizgi ve dolgu gizlenir, tek şekil gerçek vuruş alanında (+.3 m) çizilir */const sd=SD.value>0,f=sd?.3:0;if(o.g&&sd&&o.g.visible){o.g.visible=false;o.g842=1;}else if(!sd&&o.g842){o.g842=0;o.g.visible=true;}
   if(o.shape==='line'){U.tp.value=2;U.ar.value=Math.max(1,Math.round(o.len/o.w));U.r2.value=0;m.scale.set(o.w/2+f,o.len/2+f,1);m.position.set(o.x+Math.sin(o.ang)*o.len/2,.052,o.z+Math.cos(o.ang)*o.len/2);m.rotation.set(-Math.PI/2,o.ang+Math.PI,0);}
   else{U.tp.value=o.shape==='cone'?1:0;U.ar.value=o.shape==='cone'?o.arc/2:0;U.r2.value=o.shape==='ring'?Math.max(0,o.r2-f)/(o.r+f):0;m.scale.set(o.r+f,o.r+f,1);m.position.set(o.x,.052,o.z);m.rotation.set(-Math.PI/2,o.shape==='cone'?o.ang+Math.PI:az||sd?0:o.t*.35,0);}
   U.by.value.set(m.scale.x,m.scale.y);/* seni tehdit etmeyen alan geri çekilir: göz önce kaçman gerekeni görür */U.tv.value=!sd||teleHits(o,P.x,P.z,1.5)?1:.42;}
  S.rn=n;for(let i=n;i<RN.length;i++)RN[i].visible=false;}
 const calmRun=()=>!!(KOR182.reduce.matches||SET.nf12);
 {const _u=updateTele;updateTele=function(){const r=_u.apply(this,arguments);try{runTik();}catch(e){}return r;};}

 /* ---------- 17 · çevre: mum alevi, avize, duvar zinciri ---------- */
 const AL=[];let zi=null,zg=null;const ZU={t:{value:0},w0:{value:new THREE.Vector4(0,0,0,0)},w1:{value:new THREE.Vector4(0,0,0,0)}},wv=[ZU.w0,ZU.w1];
 function zincirGeo(){if(zg)return zg;const P0=[],N0=[],t=new THREE.TorusGeometry(.07,.022,3,6).toNonIndexed(),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),n=t.attributes.normal,p=t.attributes.position;
  for(let i=0;i<17;i++){e.set(0,i%2?1.571:0,0);q.setFromEuler(e);m.compose(new THREE.Vector3(0,-i*.112,0),q,new THREE.Vector3(.8,1.15,.8));for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k).applyMatrix4(m);P0.push(v.x,v.y,v.z);v.fromBufferAttribute(n,k).applyQuaternion(q);N0.push(v.x,v.y,v.z);}}
  zg=new THREE.BufferGeometry();zg.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));zg.setAttribute('normal',new THREE.Float32BufferAttribute(N0,3));return zg;}
 function zincirMat(){const m=new THREE.MeshLambertMaterial({color:0x6d675f});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{t750:ZU.t,w750:ZU.w0,v750:ZU.w1});
   s.vertexShader='uniform float t750;uniform vec4 w750,v750;\nfloat it750(vec4 w,vec2 b,out vec2 d){vec2 q=b-w.xy;float l=length(q);d=q/max(l,.01);float a=t750-w.z-l*.055;return a<0.||a>4.?0.:w.w*smoothstep(15.,2.,l)*exp(-a*1.25)*sin(a*7.5);}\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   {vec3 b7=vec3(instanceMatrix[3]);vec2 d7;float dn=-position.y;vec2 ef=vec2(sin(t750*.9+b7.x*3.),cos(t750*.7+b7.z*2.))*.03;ef+=it750(w750,b7.xz,d7)*d7;ef+=it750(v750,b7.xz,d7)*d7;
    float bk=dn*(.45+.35*dn);transformed.xz+=ef*bk;transformed.y+=dot(ef,ef)*dn*.35;}`);};
  m.customProgramCacheKey=()=>'zincir752';return m;}
 function zincirDiz(z){if(zi){if(zi.parent)zi.parent.remove(zi);zi=null;}if(LOW||!z.W||!z.grid)return;
  const L=[],mx=mob()?26:48;let a=(z.seed||1)*48271%2147483647||7;const R1=()=>(a=a*48271%2147483647)/2147483647;
  for(let i=0;i<2600&&L.length<mx;i++){const x=1+Math.floor(R1()*(z.W-2)),y=1+Math.floor(R1()*(z.H-2));if(cellAt(z,x,y)!==0||cellAt(z,x,y-1)!==1||cellAt(z,x,y+1)!==0)continue;/* yalnız arka duvar: önü kapatmaz */
   const X=x+.2+R1()*.6,Y=y+.16;if(L.some(q=>(q[0]-X)**2+(q[1]-Y)**2<.35)||z.inter&&z.inter.some(q=>dist(q.x,q.z,X,Y)<1.5))continue;L.push([X,Y,.7+R1()*.55]);if(R1()<.6&&L.length<mx&&cellAt(z,x+1,y)===0&&cellAt(z,x+1,y-1)===1)L.push([X+.32+R1()*.2,Y,.5+R1()*.5]);}
  S.zn=L.length;if(!L.length)return;zi=new THREE.InstancedMesh(zincirGeo(),zincirMat.m||(zincirMat.m=zincirMat()),L.length);zi.name='zincir752';zi.frustumCulled=false;zi.userData.dyn=1;zi.userData.keep12=1;
  const m=new THREE.Matrix4();L.forEach(([x,y,k],i)=>{m.makeScale(1,k,1);m.setPosition(x,2.55,y);zi.setMatrixAt(i,m);});z.group.add(zi);}
 function alevTik(){const D=C.S.dalga,now=performance.now()/1000;ZU.t.value=now%1000;
  for(const w of D){if(!w.yeni)continue;w.yeni=0;S.sal++;const u=wv[S.sal%2].value;u.set(w.x,w.z,now%1000,Math.min(.95,.34*w.g));if(!Z||!Z.anim)continue;
   for(const a of Z.anim){if(a.t!=='flame'&&a.t!=='flick'||!a.o||AL.length>40&&!a.w752)continue;if(!a.p752){a.o.updateWorldMatrix(true,false);const e=a.o.matrixWorld.elements;a.p752=[e[12],e[14]];}
    const dx=a.p752[0]-w.x,dz=a.p752[1]-w.z,d=Math.hypot(dx,dz)||1;if(d>w.r+3)continue;if(!a.w752)AL.push(a);a.w752={t:now+d*.05,x:dx/d,z:dz/d,g:w.g*Math.max(.25,1-d/(w.r+4))};}
   if(Z.brk)for(const b of Z.brk)if(b.kind==='avize718'&&!b.dead&&b.lamp&&dist(b.cx,b.cz,w.x,w.z)<w.r+4){b.s752={t:now,g:Math.min(.32,.13*w.g)};if(!S.av)S.av=[];if(!S.av.includes(b))S.av.push(b);}
  }
  for(let i=AL.length-1;i>=0;i--){const a=AL[i],q=a.w752,u=now-q.t;if(u<0)continue;const k=u<1.5?Math.exp(-u*2.6)*q.g:0;if(!k){a.o.rotation.set(0,0,0);a.w752=null;AL.splice(i,1);continue;}
   const y=k*(1+.45*Math.sin(u*26));a.o.rotation.set(q.z*y*1.15,0,-q.x*y*1.15);a.o.scale.y*=1-.5*Math.min(1,k)*(u<.35?1:.4);}
  if(S.av)for(let i=S.av.length-1;i>=0;i--){const b=S.av[i],u=now-b.s752.t;if(b.dead||u>5||S.avz!==undefined&&S.avz!==Z&&!Z.brk.includes(b)){if(!b.dead)b.lamp.rotation.z=b.lamp.rotation.x=0;S.av.splice(i,1);continue;}const k=b.s752.g*Math.exp(-u*.7);b.lamp.rotation.z=Math.sin(u*3.4)*k;b.lamp.rotation.x=Math.cos(u*2.9)*k*.6-k*.6;}
 }
 {const _z=updateZoneAnim;updateZoneAnim=function(){const r=_z.apply(this,arguments);try{if(on()&&MODE==='play')alevTik();}catch(e){}return r;};}
 ON.add('floor',()=>{AL.length=0;S.av=null;try{if(on()&&Z&&Z.kind==='dungeon'&&!Z.world)zincirDiz(Z);}catch(e){console.warn('752 zincir',e);}
  /* gölgelendiriciler kat yüklenirken derlensin: bir kare görünmez boyda çizilir */
  try{if(on()){catlakKur();sutunKur();if(!RN.length)runKur();for(const m of[ck,su,RN[0]])if(!m.i752){m.i752=1;m.visible=true;m.scale.setScalar(1e-4);setTimeout(()=>{if(m.scale.x<=1e-3)m.visible=false;},1500);}}}catch(e){}},-95,'ptr752f');

 /* ---------- 18 · seviye atlama ---------- */
 let sg=null;function sokKur(){if(sg)return sg;sg=new THREE.Mesh(PL,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:VS,uniforms:{k:{value:0}},
  fragmentShader:`uniform float k;varying vec2 p;void main(){float r=length(p);if(r>1.)discard;float e=1.-pow(1.-k,3.);float h=smoothstep(.10,0.,abs(r-e*.93))+.55*smoothstep(.05,0.,abs(r-e*.70));float iz=smoothstep(0.,e*.93,r)*step(r,e*.93)*.22;
   float is=.75+.25*sin(atan(p.x,p.y)*24.+k*9.);gl_FragColor=vec4(vec3(1.,.78,.34)*(h*is+iz)*(1.-k)*1.25,1.);
#include <encodings_fragment>
}`}));sg.rotation.x=-Math.PI/2;sg.position.y=.07;sg.renderOrder=3;sg.frustumCulled=false;sg.visible=false;sg.name='sok752';scene.add(sg);return sg;}
 function seviye(){const now=performance.now();if(!on()||!C.zindan()||now-(S.svT||0)<1500)return;S.svT=now;S.isin++;sokKur();sg.userData.t=0;sg.position.x=P.x;sg.position.z=P.z;sg.visible=true;
  C.agir(.3);C.yakin(.88,.4);C.sars(.3);C.dalga(P.x,P.z,9,1.1);if(typeof SES753!=='undefined')SES753.gong();
  if(C.fxOk()){flashFx(P.x,1.1,P.z,0xffe0a0,1.9,.3);for(let i=0;i<(mob()?22:44);i++){const a=i*.31;PA.emit(P.x+Math.cos(a)*.55,rr(0,.4),P.z+Math.sin(a)*.55,Math.cos(a)*.5,rr(2.5,6),Math.sin(a)*.5,rr(.6,1.2),rr(.06,.14),[1,rr(.72,.9),.4],-.5,.8,0);}}
  if(!guestNet())for(const e of Z.enemies)if(!e.dead&&!e.boss&&!e.ally&&e.kb){const dx=e.x-P.x,dz=e.z-P.z,l=Math.hypot(dx,dz)||1;if(l<7){e.kb[0]+=dx/l*4;e.kb[1]+=dz/l*4;e.tilt=Math.max(e.tilt||0,.4);e.tdx=dx/l;e.tdz=dz/l;}}}
 {const _l=levelUpFx;levelUpFx=function(){const r=_l.apply(this,arguments);try{seviye();}catch(e){}return r;};}
 XTICK.push(dt=>{if(!sg||!sg.visible)return;const t=sg.userData.t+=Math.max(dt,.004)/.62;if(t>=1){sg.visible=false;return;}sg.scale.setScalar(7.4);sg.material.uniforms.k.value=t;});
 return{S,SD,YENI,secim,saldir,evre,giris,catla,essiz,seviye,runTik,fiskir,RN,AL,zincir:()=>zi,catlak:()=>ck,sutun:()=>su,sok:()=>sg};
})();
