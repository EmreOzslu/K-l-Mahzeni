/* 931 · Silahını çağır: silahını yere saplar, yumrukla dövüşürsün. Çağırınca silah sana döner ve yolundaki herkesi keser.
   Saplama küçük bir şok atar. Yumruk hızlıdır, az vurur ama sersemletir; her dördüncüsü aparkattır. Silahla arandaki kor çizgi kesilecek yolu gösterir:
   sürünün öbür yanına geç, sonra çağır. Beceri düğmesi de silahı çağırır. 24 m uzaklaşırsan ya da bölge değişirse kendiliğinden gelir.
   Dönüş hasarı 2.4 kat, art arda kesilen her düşman %12 artırır. Bekleme 5 sn (dönüşten sonra). Kapatma: ?c931=0 */
const SILAH931=(()=>{
 const H=HAMLE930,S={d:0,n:0,m:null,x:0,z:0,t:0,yt:9,yk:0,yn:0,kes:0,hit:null},T3=THREE,v=new T3.Vector3(),q=new T3.Quaternion(),Y=new T3.Vector3(0,1,0);/* d: 0 elde · 1 iniyor · 2 yerde · 3 dönüyor · 4 çıkarken */
 let SR=null,cz=null;
 const el=()=>P&&P.rig&&P.rig.weapon;
 const gizle=()=>{const r=P.rig;for(const k of ['weapon','weaponL10','book2'])if(r[k])r[k].visible=false;};
 const goster=()=>{const r=P.rig;for(const k of ['weapon','weaponL10'])if(r&&r[k])r[k].visible=true;};
 /* silahın kopyası: en uzun eksenin kabzadan uzak ucu aşağı bakar */
 /* userData döngüsel başvuru taşır: three'nin clone'u yerine yalnız görünen örgüler kopyalanır (geometri ve malzeme ortak) */
 const suret=o=>{const n=o.isMesh&&!o.isSkinnedMesh&&o.geometry&&o.visible?new T3.Mesh(o.geometry,o.material):new T3.Object3D();n.position.copy(o.position);n.quaternion.copy(o.quaternion);n.scale.copy(o.scale);n.frustumCulled=false;n.castShadow=!!o.castShadow;for(const c of o.children)if(c.visible)n.add(suret(c));return n;};
 function kopya(){const w=el(),g=new T3.Group(),c=suret(w);c.position.set(0,0,0);c.quaternion.identity();
  w.updateWorldMatrix(true,false);w.matrixWorld.decompose(v,q,g.scale);const k=(g.scale.x+g.scale.y+g.scale.z)/3||1;c.scale.set(k,k,k);
  const h=new T3.Group();h.add(c);h.updateMatrixWorld(true);const B=new T3.Box3();c.traverse(x=>{if(x.isMesh&&x.geometry&&x.geometry.attributes.position){const b=x.geometry.boundingBox||(x.geometry.computeBoundingBox(),x.geometry.boundingBox);B.union(b.clone().applyMatrix4(x.matrixWorld));}});
  const s=B.getSize(new T3.Vector3()),a=s.y>=s.x&&s.y>=s.z?'y':s.x>=s.z?'x':'z',uc=Math.abs(B.max[a])>=Math.abs(B.min[a])?B.max[a]:B.min[a],d=new T3.Vector3();d[a]=Math.sign(uc)||1;
  /* uç yönü -Y olsun, uç noktası grubun kökünde dursun */c.quaternion.setFromUnitVectors(d,new T3.Vector3(0,-1,0));c.position.set(0,Math.abs(uc),0);g.scale.set(1,1,1);S.boy=Math.min(2.6,Math.max(.7,s[a]));g.add(h);g.traverse(x=>{x.userData.keep12=1;});g.name='silah931';return g;}
 /* yol çizgisi: tek düzlem, silahtan ele */
 function cizgi(){if(cz)return cz;const g=new T3.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);g.translate(0,0,.5);cz=new T3.Mesh(g,new T3.ShaderMaterial({transparent:true,depthWrite:false,blending:T3.AdditiveBlending,fog:false,uniforms:{t:{value:0},c:{value:new T3.Color()},l:{value:1},k:{value:0}},
  vertexShader:'varying vec2 u;void main(){u=vec2(position.x+.5,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float t,l,k;uniform vec3 c;varying vec2 u;void main(){float y=u.y*l,e=abs(u.x-.5)*2.;float ok=smoothstep(.16,.0,abs(fract((y-e*.45)*.8-t*1.1)-.5)-.08);float a=(smoothstep(1.,.82,e)*smoothstep(.62,.95,e)*.55+ok*(1.-e)*.38)*smoothstep(0.,.6,y)*smoothstep(0.,.8,l-y);gl_FragColor=vec4(c*a*k,1.);}'}));cz.frustumCulled=false;cz.renderOrder=3;cz.userData.keep12=1;cz.name='yol931';return cz;}
 const yerY=(x,z)=>gY10(x,z)||0;
 function sapla(){if(!el()||P.eq&&!P.eq.weapon){return false;}
  if(!SR)SR=new H.Serit(22,'serit931');SR.renk(H.renk());SR.gen=.42;SR.om=.24;
  let x=P.x+Math.sin(P.face)*.95,z=P.z+Math.cos(P.face)*.95;if(blocked(x,z,.15)){x=P.x+Math.sin(P.face)*.35;z=P.z+Math.cos(P.face)*.35;}
  S.m=kopya();scene.add(S.m);S.x=x;S.z=z;S.zn=Z;S.d=1;S.t=0;S.n=0;S.yk=0;gizle();P.act='slam';P.actT=0;P.actDur=.42;P.busy=.34;P.pend=null;P.actStamp=(P.actStamp||0)+1;S.f=P.face;sfx('swing');H.rozet('');return true;}
 function carpti(){const y=yerY(S.x,S.z);S.d=2;S.t=0;sfx('slam');sfx('clang');shake(.35);hitstop(.05);impactDecal(TEX.crack,S.x,S.z,3,0xffffff,.9,9);ringFx(S.x,S.z,H.renk(),.3,2.9,.4);sparks(S.x,.25+y,S.z,[[1,.8,.45]],LOW?8:18,5,.45,.08,8);smoke(S.x,.1,S.z,LOW?3:7,[.28,.25,.22],.6,.9);if(typeof KG800!=='undefined')KG800.iz(S.x,S.z,2.4,2.4,0,3,1,.4);
  hitArea(S.x,S.z,2.4,H.vs(),.8,{kb:6,noLuck:1});H.bir('silah','Silahın yerde. Sürünün öbür yanına geç ve yine bas: dönerken yolundaki herkesi keser.','Your weapon is planted. Get past the pack and press again: it cuts everyone on its way back.');
  const c=cizgi();c.material.uniforms.c.value.setHex(H.renk());scene.add(c);}
 function cagir(){if(S.d!==2)return false;S.d=4;S.t=0;S.hit=new Set();S.kes=0;S.vz=0;sfx('phase');rumble(.4,.5,120);try{if(AU.ctx&&SET.sound){tone(220,.5,'sine',.10,660);nz(.45,900,.16,1.2,2600);}}catch(e){}ringFx(S.x,S.z,H.renk(),.2,1.6,.3);return true;}
 function tut(ses){if(S.m){scene.remove(S.m);S.m=null;}if(cz&&cz.parent)scene.remove(cz);const eski=S.d;S.d=0;if(P&&P.rig)goster();H.S.k='?';
  if(ses&&eski){P.act='combo2';P.actT=0;P.actDur=.36;P.actStamp=(P.actStamp||0)+1;hitstop(.05);shake(.3);sfx('clang');sfx('eq_w');ringFx(P.x,P.z,H.renk(),.3,2.2,.35);flashFx(P.x+Math.sin(P.face)*.5,1.2,P.z+Math.cos(P.face)*.5,H.renk(),1.1,.18);
   hitArea(P.x,P.z,1.9,H.vs(),.7,{kb:5,noLuck:1});if(S.kes>=3){slowmo(.35);inv5Toast(T16('BİÇTİ','REAPED'),T16(`${S.kes} düşman, tek dönüş`,`${S.kes} enemies, one return`),'#ffb060','tst5k');}H.bitti(M);}}
 /* yumruk */
 function yumruk(){if(P.busy>0||P.dead||P.roll>0||P.ail.frozen>0)return false;const t=aimTarget(3.4);if(t)P.face=Math.atan2(t.x-P.x,t.z-P.z);const s=H.vs();S.yn=P.comboT>0?(S.yn+1)%4:0;P.comboT=1;const ap=S.yn===3;S.yt=0;S.yd=ap?.40:.27;S.ap=ap;P.busy=S.yd/Math.max(.7,Math.min(1.7,s.rate||1));P.act=null;P.actStamp=(P.actStamp||0)+1;
  if(t&&t.e){const d=dist(t.x,t.z,P.x,P.z)-t.e.r-.75;if(d>.05)moveEnt(P,Math.sin(P.face)*Math.min(d,.9),Math.cos(P.face)*Math.min(d,.9),.3);}sfx('swing');
  after(ap?.15:.09,()=>{if(P.dead||!S.d)return;const fx=Math.sin(P.face),fz=Math.cos(P.face);let n=0;for(const e of Z.enemies.slice()){if(!H.uygun(e))continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d>1.75+e.r||d>.5&&(dx*fx+dz*fz)/d<.45)continue;n++;dealHit(e,s,ap?1.35:.62,{fx:P.x,fz:P.z,kb:ap?8:2.4,noLuck:n>1});if(!e.dead&&!e.boss)e.ail.stunB=(e.ail.stunB||0)+(ap?.7:.22);}
   if(n){const x=P.x+fx*1.1,z=P.z+fz*1.1;sfx(ap?'slam':'flesh');hitstop(ap?.07:.035);shake(ap?.3:.1);ringFx(x,z,0xf0d8b0,.1,ap?1.7:.8,.18,ap?1.3:1.1,.7);sparks(x,1.15,z,[[1,.85,.6]],ap?12:5,ap?5:3,.25,.07);}breakAt(P.x+fx,P.z+fz,.9);});
  if(P.mp<ST.maxMp)P.mp=Math.min(ST.maxMp,P.mp+(s.sk.gen||0));return true;}
 {const _us=useSkill;useSkill=function(i){if(S.d&&P&&!P.dead&&Z===S.zn){if(S.d!==2)return false;if(i===0)return yumruk();if(P.busy<=0)cagir();return false;}return _us.apply(this,arguments);};}
 const M=H.ekle({k:'silah',no:931,cd:5,ad:['Silahını çağır','Recall your weapon'],ad2:['Silahı çağır','Call it back'],d:['Silahını yere sapla, yumrukla dövüş. Çağırınca yolundaki herkesi keser.','Plant your weapon and fight with your fists. Called back, it cuts everyone in its path.'],
  ikon:'<path d="M22 3h4v7h5v4h-5v18l-2 5-2-5V14h-5v-4h5z"/><path d="M8 39c5-4 10-3 16 0 6-3 11-4 16 0l-3 4c-5-3-8-2-13 1-5-3-8-4-13-1z"/>',ikon2:'<path d="M41 6 25 26l-4-3L36 4zM20 24l5 5-5 6-7-6z"/><path d="M5 26c1 10 8 17 18 17l-2-5 11 6-11 4 1-3C10 45 2 38 5 26z"/>',
  hazir:()=>!!(P.eq&&P.eq.weapon&&el()),neden:()=>T16('Önce bir silah kuşan','Equip a weapon first'),aktif:()=>S.d===2,kullan(){return S.d===2?cagir():S.d?false:sapla();},
  sifirla(){if(S.d)tut(0);S.d=0;if(SR)SR.sil();}});
 H.tik('931',(dt,y)=>{if(SR)SR.tik(dt);if(!S.d)return;if(!P.rig||P.dead||!y&&(NET.on||Z!==S.zn)){tut(0);return;}
  gizle();S.t+=dt;S.yt+=dt;const Yv=yerY(S.x,S.z);
  if(S.d===1){/* elden yere: .16 sn kaldır, sapla */const k=Math.min(1,S.t/.20),e=k*k;S.m.position.set(P.x+(S.x-P.x)*k,Yv+1.5*(1-e)-.32*e,P.z+(S.z-P.z)*k);S.m.rotation.set(.16*Math.cos(S.f)*e,S.f,-.16*Math.sin(S.f)*e);H.kol('R',[.2,.9-1.6*e,.6],[0,.5-1.5*e,.8],1);H.kol('L',[-.2,.9-1.6*e,.6],[.1,.5-1.5*e,.8],1);H.bel(0,.35*e);if(k>=1)carpti();return;}
  if(S.d===2){const d=dist(P.x,P.z,S.x,S.z),u=cz.material.uniforms;u.t.value+=dt;u.l.value=Math.max(.1,d);u.k.value=Math.min(1,S.t*2)*(d>1.2?1:0);cz.position.set(S.x,Yv+.07,S.z);cz.rotation.y=Math.atan2(P.x-S.x,P.z-S.z);cz.scale.set(1.9,1,d);
   S.m.position.y=Yv-.32+Math.sin(S.t*38)*.02*Math.max(0,1-S.t*3);if(chance(dt*(LOW?3:8)))PA.emit(S.x+R(-.3,.3),Yv+R(.1,1),S.z+R(-.3,.3),0,R(.4,1),0,.7,.06,hexArr(H.renk()),-.2,1,0);if(d>24){cagir();return;}}
  if(S.d===4){/* silkinip topraktan çıkar */const k=Math.min(1,S.t/.13);S.m.position.y=Yv-.32+k*1.5;S.m.rotation.x+=dt*9;if(k>=1){S.d=3;S.t=0;S.sx=S.x;S.sz=S.z;if(cz&&cz.parent)scene.remove(cz);}SR.ekle(S.m.position.x,S.m.position.y,S.m.position.z);}
  else if(S.d===3){const dx=P.x-S.x,dz=P.z-S.z,d=Math.hypot(dx,dz),sp=Math.min(30,15+S.t*46)*dt,x0=S.x,z0=S.z;const a=Math.atan2(dx,dz);if(d<=sp+.35){tut(1);return;}S.x+=dx/d*sp;S.z+=dz/d*sp;S.m.position.set(S.x,yerY(S.x,S.z)+1.12,S.z);S.m.rotation.order='YXZ';S.m.rotation.set(Math.PI/2,a+S.t*30,0);
   for(let i=1;i<=3;i++)SR.ekle(x0+(S.x-x0)*i/3,1.12+Yv,z0+(S.z-z0)*i/3);H.kol('R',[.25,.35,1],[.1,.35,1],Math.min(1,S.t*8));P.face+=angDiff(Math.atan2(S.x-P.x,S.z-P.z),P.face)*Math.min(1,dt*14);
   for(const e of Z.enemies.slice()){if(!H.uygun(e)||S.hit.has(e)||dist(e.x,e.z,S.x,S.z)>1.15+e.r)continue;S.hit.add(e);const s=H.vs();dealHit(e,s,2.4*(1+.12*Math.min(6,S.kes)),{fx:S.x-dx/d,fz:S.z-dz/d,kb:4,noLuck:S.kes>2});S.kes++;slashFx(e.x,e.z,a+R(-.5,.5),H.renk(),2.6,S.kes%2>0);sfx('flesh');shake(.12);hitstop(.025);if(!e.dead&&!e.boss)e.ail.stunB=(e.ail.stunB||0)+.35;}
   breakAt(S.x,S.z,.7);if(S.t>3){tut(1);return;}return;}
  /* yumruk duruşu: eller çenede, sırayla uzanır */
  if(S.d===2||S.d===4){if(P.roll>0||P.leap)return;const ac=S.yt<(S.yd||0)+.12,k=ac?Math.min(1,S.yt/(S.yd||.3)):1,sol=S.yn%2===1,w=ac?1:Math.max(0,.75-(P.moving>2?.35:0)),o=ac?(k<.3?k/.3:k<.5?1:Math.max(0,1-(k-.5)/.5)):0;/* 0 gard, 1 tam uzanmış */
   const g=(s)=>[[s*.28,-.62,.55],[-s*.22,.85,.62]],uz=(s,m)=>{const[a,b]=g(s),A=S.ap?[s*.12,.55,1]:[s*.04,.02,1],B=S.ap?[0,1,.35]:[-s*.08,.05,1];return[a.map((c,i)=>c+(A[i]-c)*m),b.map((c,i)=>c+(B[i]-c)*m)];};
   const Rr=uz(1,sol?0:o),Ll=uz(-1,sol?o:0);H.kol('R',Rr[0],Rr[1],w);H.kol('L',Ll[0],Ll[1],w);H.bel((sol?-1:1)*o*(S.ap?.35:.55),S.ap?-.12*o:.10);}
 });
 return {S,sapla,cagir,yumruk,tut,M};
})();
