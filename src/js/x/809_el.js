/* 809 · El: dipteki yalnız bakmaz. İkinci kattan sonra, dövüş kızışınca kuyunun içinden kor çatlaklı dev bir kol yükselir, avucu odanın üstünde bir an asılı kalır,
 yere iner ve altındaki yaratıkları yakalayıp külde geniş bir yara bırakarak aşağı çeker. Seni de ayırt etmez: kırmızı daire yerini önceden söyler, çekilirsen el senin yerine onları alır.
 Katta en çok bir kez (derin katlarda iki). Alınan düşmanın ganimeti ve tecrübesi sende kalır. Patron ve bekçi dövüşünde gelmez.
 Kolun hepsi kodla kurulu: iki kemikli kol, avuç, dört parmak ve başparmak. Kapatma: ?c809=0 */
const EL809=(()=>{
 const off=/[?&]c809=0\b/.test(location.search)||KG800.off,S={z:null,t:-1,bek:40,n:0,tut:0,k:null,av:[]},V=new THREE.Vector3(),A=new THREE.Vector3(),B=new THREE.Vector3(),W=new THREE.Vector3(),O=new THREE.Vector3(),Q=new THREE.Quaternion(),M4=new THREE.Matrix4(),Zy=new THREE.Vector3(0,0,1),L1=10.5,L2=8.2;
 const on=()=>!off&&!LOW&&KG800.on()&&!NET.on;
 let K=null,MT=null;const UT={value:0};
 function mat(){if(MT)return MT;MT=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.78,metalness:.08});
  MT.onBeforeCompile=h=>{h.uniforms.t809=UT;h.uniforms.p809=KUYU801.U.pus;
   h.vertexShader='varying vec3 v809;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nv809=position;');
   h.fragmentShader='varying vec3 v809;uniform float t809;uniform vec3 p809;float k809=0.;\n'+h.fragmentShader.replace('float b678=0.;','float b678=.8;').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {vec3 q9=v809*1.7;float a9=n678(q9.xz*1.3+q9.y*1.1),b9=n678(q9.xy*2.1+q9.z*.9+7.),c9=smoothstep(.075,.0,abs(a9-.5)*(1.+.8*b9))*smoothstep(.35,.62,b9+.12*sin(t809*2.6+q9.z*1.4));k809=c9*(.62+.3*sin(t809*3.1+q9.z*2.));}`)
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>').replace(' gl_FragColor.rgb=max(c6,vec3(0.));\n}',' c6=c6*vec3(.30,.31,.33)+vec3(1.25,.34,.05)*k809;c6=mix(c6,p809*1.3,smoothstep(-.6,-8.5,w6.y-d678[7].z));gl_FragColor.rgb=max(c6,vec3(0.));\n}');};
  MT.customProgramCacheKey=()=>'k809';return MT;}
 /* ---- gövde parçaları: gürültüyle bozulmuş, boğumlu ---- */
 const hs=(x,y,z)=>{const s=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return s-Math.floor(s);},gu=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=x-i,g=y-j,h=z-k,s=q=>q*q*(3-2*q),u=s(f),v=s(g),w=s(h);let r=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)r+=hs(i+a,j+b,k+c)*(a?u:1-u)*(b?v:1-v)*(c?w:1-w);return r;};
 function boya(g,gur,ton){const p=g.attributes.position,n=g.attributes.normal,c=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=gu(x*3.1+5,y*3.1,z*2.2)*.6+gu(x*8,y*8+3,z*6)*.4-.5;p.setXYZ(i,x+n.getX(i)*q*gur,y+n.getY(i)*q*gur,z+n.getZ(i)*q*gur);const k=(.055+.10*Math.max(0,q+.35))*ton;c[i*3]=k*1.06;c[i*3+1]=k;c[i*3+2]=k*.96;}
  g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();return g;}
 /* z boyunca r(z) yarıçaplı, basık (yb) tüp */
 function tup(L,r,yb,n,m,gur,ton){const g=new THREE.CylinderGeometry(1,1,1,n||12,m||8,false);g.rotateX(Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i)+.5,R=r(z);p.setXYZ(i,p.getX(i)*R,p.getY(i)*R*yb,z*L);}g.computeVertexNormals();return boya(g,gur,ton||1);}
 const bog=(a,b,s)=>z=>a+(b-a)*z+s*(Math.exp(-z*z*40)+Math.exp(-(1-z)*(1-z)*40))-s*.35*Math.sin(z*Math.PI);
 function kur(){
  const m=mat(),G=new THREE.Group();G.name='el809';G.visible=false;const mk=(g,o)=>{const a=new THREE.Mesh(g,m);a.frustumCulled=false;a.castShadow=false;a.userData.keep12=1;o.add(a);return a;};
  const ust=new THREE.Group(),on2=new THREE.Group(),el=new THREE.Group();mk(tup(L1,z=>1.25-.35*z+.22*Math.sin(z*3.14),.94,14,12,.34),ust);mk(tup(L2,z=>1.02-.42*z+.24*Math.exp(-(z-.22)*(z-.22)*16),.9,14,12,.30),on2);
  /* avuç: bilekten parmak köküne genişler */
  mk(tup(1.75,z=>.62+.52*Math.sin(Math.min(1,z*1.15)*1.5)-.10*Math.max(0,z-.86)*7,.50,16,9,.20),el);
  const P9=[];const par=(x,z,y,L,r,yaw,bas)=>{let o=new THREE.Group();o.position.set(x,y,z);o.rotation.y=yaw;el.add(o);const E=[];for(let i=0;i<3;i++){const g=i<2?tup(L[i],bog(r*(1-.16*i),r*(.88-.16*i),r*.22),.92,9,5,.07):tup(L[i]*1.75,z=>z<.52?r*(.72-.10*z)+r*.16*Math.exp(-z*z*50):r*.60*Math.pow(Math.max(0,1-(z-.52)/.48),.8)+.012,.86,9,10,.05);mk(g,o);E.push(o);if(i<2){const q=new THREE.Group();q.position.z=L[i];o.add(q);o=q;}}P9.push({E,bas});};
  par(-.86,1.52,.06,[.92,.70,.52],.235,-.20);par(-.30,1.70,.10,[1.08,.82,.58],.255,-.05);par(.28,1.68,.09,[1.02,.78,.56],.25,.07);par(.82,1.46,.04,[.82,.62,.48],.21,.22);par(-1.02,.52,-.06,[.86,.68,.50],.27,-1.02,1);
  el.scale.setScalar(1.12);G.add(ust,on2,el);scene.add(G);return K={G,ust,on2,el,P9};}
 /* kapanma 0 açık .. 1 yumruk */
 function parmak(k,ger){for(const p of K.P9){const b=p.bas;p.E[0].rotation.x=b?.15+k*.55:-.28*ger+k*1.15;p.E[1].rotation.x=(b?.2:.22)+k*1.25-ger*.12;p.E[2].rotation.x=(b?.2:.26)+k*.95-ger*.10;if(b)p.E[0].rotation.y=-1.02+k*.55;}}
 const kemik=(g,a,b)=>{V.copy(b).sub(a);g.position.copy(a);const l=V.length();Q.setFromUnitVectors(Zy,V.divideScalar(l||1));g.quaternion.copy(Q);};
 /* omuz O, bilek W: dirsek yukarı ve dışa kırılır */
 function kol(dx,dz){V.copy(W).sub(O);let d=V.length();if(d>L1+L2-.05){V.multiplyScalar((L1+L2-.05)/d);O.copy(W).sub(V);d=L1+L2-.05;}const a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(.01,L1*L1-a*a));A.copy(V).normalize();B.set(-dx*.55,1,-dz*.55);B.addScaledVector(A,-B.dot(A)).normalize();
  B.multiplyScalar(h).addScaledVector(A,a).add(O);kemik(K.ust,O,B);kemik(K.on2,B,W);}
 /* ---- yer seçimi: düşman öbeği ve ona en yakın boşluk ---- */
 function yer(){const z=Z,g=(x,y)=>{x|=0;y|=0;return x<0||y<0||x>=z.W||y>=z.H?1:z.grid[y*z.W+x];},bosM=(x,y)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(g(x+i,y+j)===0)return 0;return 1;};
  const D=z.enemies.filter(e=>!e.dead&&!e.boss&&!e.lord&&!e.guard&&!e.hidden&&!e.ally&&(e.rar||0)<3&&e.rig?.root.visible&&Math.hypot(e.x-P.x,e.z-P.z)<9);if(D.length<3)return null;
  let en=null,ep=0;for(const e of D){let s=0;for(const q of D)if(Math.hypot(q.x-e.x,q.z-e.z)<2.5)s+=(q.rar>=2?1.5:1);const u=Math.hypot(e.x-P.x,e.z-P.z);if(u<1.6)s*=.6;if(s>ep){let v=null,vd=9;for(let a=0;a<20;a++){const n=a/20*6.283,c=Math.cos(n),q=Math.sin(n);if(q>.55)continue;for(let r=2.5;r<9;r+=.5){if(bosM(e.x+c*r,e.z+q*r)){const p=r+(q>0?1.5:0)+(Math.abs(c)<.3?.6:0);if(p<vd){vd=p;v=[e.x+c*r,e.z+q*r,c,q];}break;}}}if(v){ep=s;en={x:e.x,z:e.z,v};}}}
  return en;}
 function basla(y){y=y||yer();if(!y)return false;if(!K)kur();S.t=0;S.n++;S.y=y;S.h=KG800.D[3];S.v=0;S.av.length=0;S.f=0;
  const dm=Math.round(ST.maxHp*.2);tele({own:'e',shape:'circle',x:y.x,z:y.z,r:2.7,delay:1.72,dmg:dm,el:'phys',src:null,onRes:vur});
  if(typeof NEFES804!=='undefined'){NEFES804.bogaz(2.4,36,.46);NEFES804.hava(1.7,140,700,.34,1);}shake(.15);
  if(!P.el809){P.el809=1;msg(T16('Kuyudan bir el uzanıyor. Daireden çık!','A hand is reaching out of the well. Leave the circle!'));}
  return true;}
 function vur(){if(S.t<0||S.z!==Z)return;S.v=1;const y=S.y;shake(.75);rumble(.9,1,240);S.t=Math.max(S.t,1.72);
  try{const c=AU.ctx;if(c&&SET.sound){tone(46,.7,'sine',.6,22);nz(.5,300,.5,.7,60,'lowpass');nz(.12,1800,.28,1.4,500);for(let i=0;i<5;i++)nz(.07,900+i*300,.09,4,null,null,.12+i*.07);}}catch(e){}
  ringFx(y.x,y.z,0xffb070,.4,4.6,.5);CEHRE678.dalga(y.x,y.z,0xff7a30,1.5,9,.9);if(typeof KUL803!=='undefined'){KUL803.iz(y.x,y.z,6.4,6.4,1,2,1,.45);}
  const n=MOBILE?16:34;for(let i=0;i<n;i++){const a=i/n*6.283,v=3+Math.random()*5;PN.emit(y.x+Math.cos(a),.15,y.z+Math.sin(a),Math.cos(a)*v,.6+Math.random()*2.4,Math.sin(a)*v,.7+Math.random()*.6,.16+Math.random()*.2,[.38,.35,.32],2,2,1.4,.5);if(i%2)C1(y.x+Math.cos(a)*.8,y.z+Math.sin(a)*.8,Math.cos(a)*v*.7,Math.sin(a)*v*.7);}
  /* yakalananlar: en çok üç; gövdeleri avuçta kalır */
  const L=Z.enemies.filter(e=>!e.dead&&!e.boss&&!e.lord&&!e.guard&&!e.ally&&Math.hypot(e.x-y.x,e.z-y.z)<2.7+(e.r||.4)).sort((a,b)=>Math.hypot(a.x-y.x,a.z-y.z)-Math.hypot(b.x-y.x,b.z-y.z));let k=0;
  for(const e of L){if((e.rar||0)>=3||k>=3){try{dealHit(e,skillInst(P.load[0]),1.6,{fx:y.x,fz:y.z,kb:6});}catch(x){}continue;}k++;al(e);}
  S.k=k;}
 const C1=(x,z,vx,vz)=>{try{spawnDebris(x,.3,z,vx,3+Math.random()*4,vz,'chunk',0x4a443c);}catch(e){}};
 function al(e){let g=null;try{const T1=KESIK806.topla(e.rig);if(T1.say>30){const n=T1.n*3,p=T1.P0.slice(0,n);let cy=0;for(let i=1;i<n;i+=3)cy+=p[i];cy/=T1.n;for(let i=0;i<n;i+=3){p[i]-=e.x;p[i+1]-=cy;p[i+2]-=e.z;}
    const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.BufferAttribute(p,3));b.setAttribute('normal',new THREE.BufferAttribute(T1.N0.slice(0,n),3));b.setAttribute('color',new THREE.BufferAttribute(T1.C0.slice(0,n),3));b.setIndex(new THREE.BufferAttribute(T1.I0,1));g=new THREE.Mesh(b,KESIK806.mat());g.frustumCulled=false;scene.add(g);}}catch(x){}
  const q={g,ox:(e.x-S.y.x)*.34,oz:(e.z-S.y.z)*.34,a:Math.random()*6,r:Math.random()};S.av.push(q);S.tut=1;try{killEnemy(e,null,{dx:e.x-P.x,dz:e.z-P.z,over:0,el:'phys'});}catch(x){console.warn('809',x);}finally{S.tut=0;}}
 function bitir(){S.t=-1;if(K)K.G.visible=false;for(const q of S.av)if(q.g){scene.remove(q.g);q.g.geometry.dispose();}S.av.length=0;}
 const yum=x=>x<0?0:x>1?1:x*x*(3-2*x),lr=(a,b,k)=>a+(b-a)*k;
 /* kart altındaki ilk karede derlensin; sonra gizlenir */
 function isit(){if(!K)kur();S.isi=.3;K.G.visible=true;O.set(P.x,-24,P.z);W.set(P.x,-14,P.z);kol(0,1);K.el.position.set(P.x,-14,P.z);}
 const boss=()=>Z.enemies.some(e=>(e.boss||e.lord||e.guard)&&!e.dead&&!e.hidden&&(e.aggro||Math.hypot(e.x-P.x,e.z-P.z)<12)&&Math.hypot(e.x-P.x,e.z-P.z)<16);
 KG800.kare('809',dt=>{
  if(S.z!==Z){bitir();S.z=Z;S.bek=(Z.floor|0)<=3?38:55;S.kat=0;if(on()&&KG800.mahzen(Z))isit();}
  if(S.isi>0){S.isi-=dt;if(S.isi<=0&&S.t<0)K.G.visible=false;}
  if(!on()||!KG800.mahzen(Z)){if(S.t>=0)bitir();return;}
  if(S.t<0){if((Z.floor|0)<2||S.kat>=((Z.floor|0)>10?2:1)||P.dead)return;S.bek-=dt;if(S.bek>0)return;if(NEFES804.S.ev||SON807.S.t>=0||boss()){S.bek=5;return;}if(basla()){S.kat++;S.bek=95;}else S.bek=2.5;return;}
  S.t+=dt;UT.value+=dt;const t=S.t,y=S.y,[vx,vz,dx,dz]=y.v,h=S.h;K.G.visible=true;
  O.set(vx+dx*3.4,h-9.5,vz+dz*3.4);
  /* bilek: gizli → yükselir → asılı kalır → iner → tutar → çeker */
  let eg=0,kp=.12,ger=0;const ux=-dx,uz=-dz;/* boşluktan odaya */
  const x1=vx+dx*1.4,z1=vz+dz*1.4,x2=lr(vx,y.x,.42)-ux*.9,z2=lr(vz,y.z,.42)-uz*.9,x3=y.x-ux*2.1,z3=y.z-uz*2.1;
  if(t<1.05){const k=yum(t/1.05);W.set(lr(x1,x2,k*k),lr(h-7.5,h+5.6,1-(1-k)*(1-k)),lr(z1,z2,k*k));eg=lr(-1.35,-.55,k);ger=k;kp=lr(.55,0,k);}
  else if(t<1.52){const k=(t-1.05)/.47;W.set(x2+Math.sin(t*9)*.05,h+5.6+.55*yum(k),z2);eg=-.55-.25*yum(k);ger=1.15;kp=0;}
  else if(t<1.72){const k=(t-1.52)/.2,q=k*k;W.set(lr(x2,x3,q),lr(h+6.15,h+.95,q),lr(z2,z3,q));eg=lr(-.8,.10,q);ger=1.1;kp=0;}
  else if(t<2.25){const k=yum((t-1.80)/.4);W.set(x3,h+.95+.12*Math.sin(Math.min(1,(t-1.72)/.12)*3.14),z3);eg=.10;kp=.05+.62*k;ger=1-k;}
  else{const k=Math.min(1,(t-2.25)/1.25),q=k*k*(1.7-.7*k),c=Math.max(0,1-Math.abs(k-.52)/.34);W.set(lr(x3,vx+dx*2.2,q),k<.62?h+.95+2.1*yum(c)*yum(k/.5):lr(h+2.3,h-9,yum((k-.62)/.38)),lr(z3,vz+dz*2.2,q));eg=lr(.1,-.9,yum((k-.35)/.5));kp=.67+.12*yum(k*3);ger=0;
   if(t>=3.6){bitir();return;}}
  const E=K.el;E.position.copy(W);
  /* elin yönü: ileri = odaya doğru, eg yunuslama (eksi: parmaklar yukarı) */
  const ce=Math.cos(eg),se=Math.sin(eg);V.set(ux*ce,-se,uz*ce).normalize();A.set(uz,0,-ux);B.copy(V).cross(A).normalize();if(B.y<0&&ce>0)B.negate(),A.negate();M4.makeBasis(A,B,V);E.quaternion.setFromRotationMatrix(M4);
  kol(dx,dz);parmak(kp,ger);
  /* avuçtaki gövdeler ve külde kalan yara */
  if(S.av.length){B.set(0,-.42,1.75).applyQuaternion(E.quaternion).multiplyScalar(1.12).add(W);const sk=t>2.0;for(const q of S.av)if(q.g){const k=yum((t-1.86)/.3);q.g.position.set(lr(y.x+q.ox*2.9,B.x+q.ox*.55,k),lr(h+.75,Math.max(t<2.9?h+.35:-99,B.y-.05),k),lr(y.z+q.oz*2.9,B.z+q.oz*.55,k));if(sk){q.g.rotation.x=lr(0,-1.25,k)+Math.sin(t*17+q.a)*.10;q.g.rotation.z=Math.sin(t*13+q.a)*.16+(q.r-.5)*k;q.g.rotation.y=(q.r-.5)*k*2;}}}
  if(t>2.25&&t<3.05&&W.y<h+2.6){S.f+=dt;if(S.f>.045){S.f=0;const an=Math.atan2(uz,ux);if(typeof KUL803!=='undefined')for(let i=0;i<4;i++){const o=(i-1.5)*.62;KUL803.iz(W.x+ux*2.2+uz*o,W.z+uz*2.2-ux*o,1.5,.42,-an,3,.95,i%2?.35:0);}smoke(W.x+ux*1.6,.2,W.z+uz*1.6,1,[.33,.30,.27],.7,1,.4);}}
  if(t<1.2&&Math.random()<dt*(MOBILE?20:44))PN.emit(vx+(Math.random()-.5)*4,h-.5,vz+(Math.random()-.5)*4,-dx*1.2,2+Math.random()*3.4,-dz*1.2,.9,.12+Math.random()*.16,[.36,.33,.30],.6,1.4,1,.5);
 });
 /* 806, 803, 804 ve elin programları bölge kartının altında derlenir: ilk kesikte, ilk nefeste takılma olmaz */
 if(!off){const _s=switchZone;switchZone=function(){const r=_s.apply(this,arguments);try{if(Z&&KG800.mahzen(Z)&&P&&P.rig&&!LOW){isit();KESIK806.isit();KUL803.isit();NEFES804.isit();}}catch(e){console.warn('809 ısıtma',e);}return r;};}
 if(!off){const _k=killFX;killFX=function(e){if(S.tut&&e&&e.rig){e.rig.root.visible=false;e.gone=1;return;}return _k.apply(this,arguments);};PERSIST.push('el809');}
 return {S,on,isit(){if(on())isit();},basla,yer,bitir,K:()=>K};
})();
