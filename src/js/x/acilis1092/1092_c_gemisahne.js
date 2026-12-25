/* 1092 · Gemi sahnesinin kurgusu. Süreler SURE1092'de; seslendirme gelince her satırın `ses` kimliği kayda bağlanır. */
const REP1092=[
 /* d: süre · kim · tr/en · ses */
 {id:'uyan',d:7},
 {id:'ingrid',d:6.2,kim:'Ingrid',tr:'Uyandın. Üç gecedir uykunda biriyle konuşuyorsun.',en:'You’re awake. Three nights now, you’ve been talking to someone in your sleep.'},
 {id:'hroald',d:5.6,kim:'Hroald',tr:'Bırak. Bu denizde herkes uykusunda bir şey söyler.',en:'Leave it. Everyone says something in their sleep on this sea.'},
 {id:'kapi',d:8.2},
 {id:'kalkin',d:5.4,kim:'Thyra',tr:'Kalkın bakalım. Kara göründü.',en:'On your feet. We’ve sighted land.'},
 {id:'cikin',d:7.4,kim:'Thyra',tr:'Tahta ıslak, düz basın. Dün biri kaydı. Hâlâ kıyafetleri kuruyor, kendisi yok.',en:'The planks are wet, so step flat. Someone slipped yesterday. The clothes are still drying. The owner isn’t here.'},
 {id:'cikis',d:8.5},
 {id:'genis',d:9,baslik:1},
 {id:'sunniva',d:6.6,kim:'Sunniva',tr:'Kıyı rüzgârı döndü! Serenden kumaş alın, limana hızlı girmeyeceğim!',en:'The shore wind’s turned! Take in sail. I won’t come into harbour fast!'},
 {id:'skarde',d:6.4,kim:'Skarde',tr:'Duydunuz! Toke, Tyge, asılın! Birlikte… ve birlikte!',en:'You heard her! Toke, Tyge, haul! Together… and together!'},
 {id:'halat',d:6.5},
 {id:'su',d:9.6,kim:'Thyra',tr:'Suya bakın. Dün maviydi. Rüzgâr karadan esince yağmura kül karışır. Yaklaştığımızı oradan anlarız.',en:'Look at the water. It was blue yesterday. When the wind comes off the land, ash gets into the rain. That’s how we know we’re close.'},
 {id:'kuyu',d:9.8,kim:'Thyra',tr:'Kalenin ortasında bir kuyu var. Dibini gören olmadı. İnen ya zengin döndü ya hiç dönmedi.',en:'There’s a well in the middle of the keep. No one has seen the bottom. Those who went down came back rich, or not at all.'},
 {id:'vidar',d:4.6,kim:'Vidar',tr:'Peki ya altın? Altın kısmı doğru mu?',en:'And the gold? Is that part true?'},
 {id:'altin',d:9.4,kim:'Thyra',tr:'Doğru. İmza atana beş altın verirler, bir de silah. Hayatına biçilen fiyatı ilk kez bu kadar açık duyarsın.',en:'It’s true. Five gold for your signature, and a weapon. You’ll never hear your life priced so plainly.'},
 {id:'kardes',d:10.6,kim:'Thyra',tr:'Ağabeyim de imzaladı. Bana bir tek kalkanını getirdiler. Getirenler, onu kimin elinden aldıklarını hatırlamıyordu.',en:'My brother signed too. All they brought me was his shield. The men who carried it couldn’t remember whose hands they took it from.'},
 {id:'sus',d:6.5},
 {id:'mico',d:6.8,kim:'Skarde',tr:'Kettil! Fenerler yandı, gemi yanaşıyor, sen hâlâ aynı kovayı mı taşıyorsun?',en:'Kettil! The lamps are lit, we’re coming in, and you’re still carrying that same bucket?'},
 {id:'einar',d:5.6,kim:'Einar',tr:'Işık! Sancak başta! İki çakar!',en:'Light! Off the starboard bow! Two flashes!'},
 {id:'rota',d:7.2,kim:'Sunniva',tr:'Gördüm. Aslak, iki kerte sancak. Onu ürkütme.',en:'I see it. Aslak, two points to starboard. Gently with her.'},
 {id:'sehir',d:10.5,kim:'Thyra',tr:'Fenerci bizi saydı. Şehir orada. Tepedeki ışıklar da Konsey. Orada hiç sönmezler.',en:'The keeper has counted us. That’s the city. The lights on the hill are the Council. They never go out.'},
 {id:'son',d:10,kim:'Thyra',tr:'Sana tek sözüm var. Çantan dolunca dön. “Bir sandık daha” diyenlerin hiçbirini geri götürmedim.',en:'One piece of advice. When your pack is full, turn back. I’ve never taken home anyone who said “one more chest”.'}
];
{let t=0;for(const r of REP1092){r.t=t;t+=r.d;r.ses='1092-'+r.id;}REP1092.sure=t;}
async function gemiKur1092(renderer,o={}){
 const T=THREE,O=OY1092,{ss,yak,sik}=O,GM=GEMI1092,S=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.06,1400),LOWG=!!o.dusuk,V=(x,y,z)=>new T.Vector3(x,y,z),tmp=V(0,0,0),tm2=V(0,0,0),tm3=V(0,0,0);
 const gok=gokyuzu1092(renderer);S.background=null;S.add(gok.kure);S.environment=gok.env;
 const gun=new T.DirectionalLight(YAPIMAT1092.lin(0xffb988),1.75);gun.castShadow=true;gun.shadow.mapSize.set(LOWG?1024:2048,LOWG?1024:2048);const sc=gun.shadow.camera;sc.left=-15;sc.right=15;sc.top=11;sc.bottom=-9;sc.near=2;sc.far=60;gun.shadow.bias=-.0007;gun.shadow.normalBias=.035;S.add(gun,gun.target);
 const ay=new T.DirectionalLight(YAPIMAT1092.lin(0x86a9b8),.95);ay.position.set(-10,16,-12);S.add(ay);
 const fen=new T.PointLight(YAPIMAT1092.lin(0xffb878),0,9,2),kfn=new T.PointLight(YAPIMAT1092.lin(0xffbe84),4,8.5,2);S.add(fen,kfn);
 /* ---- gemi ---- */
 const PI=Math.PI,FL=YAPIMAT1092.lin(0xd8d6cc),M=a=>YAPIMAT1092.mat(a),MT={ahsap:M({tex:'em_wood',renk:0x7d8a8c,k:.9,nor:.8,don:PI/2}),govde:M({tex:'em_wood',renk:0x545f63,k:.8,nor:1,don:PI/2}),guverte:M({tex:'em_wood',renk:0x7c8a8e,k:.7,nor:.7,islak:1,don:PI/2}),demir:M({tex:'rusty_metal_02',renk:0x6f7276,metal:.65}),pirinc:M({renk:0xb58e4c,puruz:.42,metal:.85}),ip:M({tex:'hessian_230',renk:0xb39b73,k:2,islak:.4}),bez:M({tex:'hessian_230',renk:0xa8977c,k:1.5,islak:.2}),cam:M({renk:0x2a1608,isi:0xff9a40,guc:2.3,puruz:.3,islak:0})};
 const g=await OY1092.yukle('gemi'),gemi=g.scene.clone(true);gemi.name='gemi1092';S.add(gemi);const N={};
 gemi.traverse(n=>{N[n.name]=n;if(n.isMesh){n.material=MT[n.material.name]||MT.ahsap;n.castShadow=n.material!==MT.cam;n.receiveShadow=true;}});for(const n of ['kapi','mandal','dumen','seren','borda','tahta','fener','govde'])N[n]=gemi.getObjectByName(n);
 N.tahta.visible=false;N.borda.scale.set(1.07,1.09,1);N.borda.position.y-=.08;{const c=new T.Mesh(new T.BoxGeometry(1.62,1.5,.045),MT.govde);c.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(c.geometry.attributes.position.count*4).fill(.8),4));c.position.set(0,.42,.05);c.castShadow=c.receiveShadow=true;N.borda.add(c);}const kapi=N.kapi,mandal=N.mandal;gemi.remove(mandal);gemi.updateMatrixWorld(true);kapi.add(mandal);mandal.position.sub(kapi.position);
 /* sallanan kamara feneri */
 const fener=N.fener;fener.position.set(-8.25,3.27,-.10);fener.traverse(n=>{if(n.isMesh)n.castShadow=false;});const isikM=[];
 const hale=(p,k,op)=>{const s=new T.Sprite(new T.SpriteMaterial({map:hale1092(),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:op,fog:false}));s.scale.setScalar(k);s.position.copy(p);gemi.add(s);isikM.push([s,op]);return s;};
 const hKam=hale(V(0,-.24,0),.95,.55);fener.add(hKam);const hal={};for(const [k,b] of [['kic',2.3],['bas',1.8],['kapi',1.5],['direk',1.5]])hal[k]=hale(N['fener_'+k].position,b,.6);
 const camM={};/* direk feneri sönük başlar: kandilci yakar */{const c=new T.Mesh(new T.CylinderGeometry(.066,.066,.225,8),YAPIMAT1092.mat({renk:0x1a1410,puruz:.25,islak:0}));c.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(c.geometry.attributes.position.count*4).fill(1),4));c.position.copy(N.fener_direk.position);c.position.y-=.02;gemi.add(c);camM.direk=c;hal.direk.visible=false;}
 /* yelken: serene bağlı bez; f 0 açık → 1 toplanmış */
 const yG=new T.PlaneGeometry(8.6,6.6,34,24),yP=yG.attributes.position,y0=yP.array.slice(),yel=new T.Mesh(yG,new T.MeshStandardMaterial({map:YAPIMAT1092.doku('rough_linen','diff',{k:3}),normalMap:YAPIMAT1092.doku('rough_linen','nor',{k:3}),color:YAPIMAT1092.lin(0xb7a386),roughness:.95,side:T.DoubleSide}));yel.castShadow=yel.receiveShadow=true;yel.frustumCulled=false;yel.position.copy(N.seren.position);gemi.add(yel);let yf=.12,yfH=.12;
 function yelken(t){for(let i=0;i<yP.count;i++){const u=y0[i*3]/4.3,v=.5-y0[i*3+1]/6.6,al=1-yf*.86,k=v*al,sis=Math.sin(u*9+v*2)*.5+Math.sin(u*17.3+1+v*5)*.3,kat=yf*Math.sin(v*24+u*3)*.16*Math.min(1,v*6);const sark=(1-Math.pow(Math.abs(Math.cos(u*Math.PI*2)),.6))*.55*yf*v;
   const sis2=(1.35+.12*Math.sin(t*1.3+u*2))*Math.sin(Math.PI*Math.min(1,v*.92+.04))*(1-u*u*.65)*(1-yf*.72)+.05*Math.sin(t*5.1+u*7+v*9)*v*(1-yf)+sis*.05*yf+kat;yP.setXYZ(i,.16+sis2,-.10-k*6.4-sark,u*4.3*(1-.05*v));}yP.needsUpdate=true;yG.computeVertexNormals();}
 {const ip=(a,b,r=.014)=>{const d=V(0,0,0).subVectors(b,a),c=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),6,1),MT.ip);c.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(c.geometry.attributes.position.count*4).fill(.8),4));c.position.copy(a).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());c.castShadow=true;gemi.add(c);return c;};
  /* çekilen halat: direk tepesinden iki tayfaya; doku kayınca halat akar */
  S.userData.hA=V(1.02,9.6,-.34);S.userData.hB=V(-1.05,2.52,-1.62);S.userData.hC=V(-2.02,2.42,-1.93);const h=MT.ip.clone();h.onBeforeCompile=MT.ip.onBeforeCompile;h.customProgramCacheKey=MT.ip.customProgramCacheKey;h.map=MT.ip.map.clone();h.map.needsUpdate=true;S.userData.hM=h;
  const a=ip(S.userData.hA,S.userData.hB,.013),b=ip(S.userData.hB,S.userData.hC,.013),c=ip(S.userData.hC,V(-2.62,1.54,-2.02),.013);a.material=b.material=c.material=h;}
 /* ---- deniz, uzak şehir, yağmur ---- */
 const deniz=deniz1092(gok,{gemi:1,n:LOWG?110:170});S.add(deniz);const sehir=siluet1092();sehir.position.set(330,-6,150);S.add(sehir);const yag=yagmur1092(LOWG?600:1500,{r:new T.Vector2(-3.2,1.1),cati:new T.Vector4(-11.9,-5.75,-3.3,3.3)});yag.material.uniforms.catY.value=3.7;S.add(yag);
 /* ---- oyuncular ---- */
 const AD=['thyra','sunniva','aslak','skarde','toke','tyge','einar','kandilci','mico','ingrid','hroald','vidar','jorunn'],A={};const L=await Promise.all(AD.map(a=>O.kur(a,{yas:a==='kandilci'?1:a==='hroald'?.3:0})));AD.forEach((a,i)=>A[a]=L[i]);
 if(o.kahraman){try{const h=await o.kahraman();if(h){A.kahraman=h;L.push(h);}}catch(e){console.warn('1092 kahraman',e);}}
 for(const a of L){gemi.add(a.kok);a.yer=GM.yer;const m=a.mesh.material;if(m&&'envMapIntensity' in m){if(a!==A.kahraman){m.roughness=Math.min(1,m.roughness);}}}
 const envi=(a,k)=>a.kok.traverse(n=>{if(n.isMesh)for(const m of [].concat(n.material))if(m.isMeshStandardMaterial)m.envMapIntensity=k;});
 const yr=(x,y,z)=>(oy,v)=>gemi.localToWorld(v.set(x,y,z)),oyr=(x,y,z)=>(oy,v)=>oy.kok.localToWorld(v.set(x,y,z)),gd=(x,y,z)=>(oy,v)=>v.set(x,y,z).transformDirection(gemi.matrixWorld);
 const B=A;
 const korB=GM.en(-5.7)-.1;
 /* ambar düzeni */
 const otr=(a,x,z,yon)=>{a.koy(x,z,yon,1.5);a.otur=a.oturH=1;a.oturY=.47;};
 function diz(a,ac=.13){for(const y of ['l','r']){const s=y==='l'?1:-1;a.elle(y,oyr(s*ac,.735,.40),{f:[-.25*s,-.12,1],n:[0,-1,0],sik:.18,k:[.9*s,-.4,-.4]});}return a;}
 /* dizlere örtülen battaniye: oturan üç yolcunun ikisinde */
 const ortu=(a,renk)=>{const g=new T.PlaneGeometry(1,1,22,26),p=g.attributes.position,pr=[[.655,.02],[.70,.16],[.725,.34],[.715,.50],[.62,.585],[.42,.60],[.20,.585]];for(let i=0;i<p.count;i++){const u=p.getX(i)*2,v=(.5-p.getY(i))*6,k=Math.min(5,Math.floor(v)),f=v-k,Y0=pr[k][0]+(pr[k+1][0]-pr[k][0])*f,Z0=pr[k][1]+(pr[k+1][1]-pr[k][1])*f,iki=Math.cos(u*PI*1.05)*-.022,ya=Math.pow(Math.abs(u),3.2);p.setXYZ(i,u*(.31+.03*ss(4,6,v)),Y0+iki*(v<4.3?1:0)-ya*.20*(1-ss(4,5.4,v)*.8)+.006*Math.sin(u*9+v*3),Z0+(v>4?.022*Math.sin(u*11+v)*(v-4):0));}g.computeVertexNormals();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({map:YAPIMAT1092.doku('hessian_230','diff',{k:2}),normalMap:YAPIMAT1092.doku('hessian_230','nor',{k:2}),color:YAPIMAT1092.lin(renk),roughness:1,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;a.kok.add(m);return m;};
 const ortuler=[];
 function ambar(){ortuler.push(ortu(B.hroald,0x7d8a86),ortu(B.vidar,0x5e4a44));otr(B.ingrid,-7.15,2.02,PI);otr(B.hroald,-9.35,1.98,PI);otr(B.vidar,-8.0,2.02,PI);otr(B.jorunn,-9.5,-2.0,0);if(B.kahraman)B.kahraman.kok.visible=false;
  diz(B.hroald,.16);diz(B.jorunn);B.ingrid.elle('l',oyr(.055,.90,.34),{f:[-1,.1,.3],n:[0,.3,-1],sik:.5}).elle('r',oyr(-.055,.89,.35),{f:[1,.1,.3],n:[0,.3,-1],sik:.5});diz(B.vidar,.10);B.vidar.egilH=.45;B.vidar.elle('l',oyr(.09,.79,.46),{f:[-.7,-.3,.8],n:[-.6,-.2,-.5],sik:.55}).elle('r',oyr(-.09,.79,.46),{f:[.7,-.3,.8],n:[.6,-.2,-.5],sik:.55});
  B.hroald.egilH=.12;B.hroald.uyku=.92;B.hroald.baksin((q,v=tm3)=>gemi.localToWorld(v.set(-9.6,1.6,.6)));B.vidar.baksin((q,v=tm3)=>gemi.localToWorld(v.set(-8.0,1.5,.9)));B.jorunn.baksin((q)=>gemi.localToWorld(tm3.set(-8.25,3.0,0)));B.ingrid.baksin(()=>gemi.localToWorld(tm3.set(-7.2,1.9,1.2)));
  for(const a of [B.ingrid,B.hroald,B.vidar,B.jorunn])envi(a,.14);B.thyra.koy(-3.4,-.70,-PI/2,1.5);}
 /* güverte düzeni */
 const IS={};
 function tayfa(){
  B.sunniva.yer=GM.yerUst;B.sunniva.koy(-6.02,-.55,PI/2,3.62);B.sunniva.elle('l',yr(-5.66,4.60,-.92),{f:gd(1,-.05,-.1),n:gd(0,-1,0),sik:.55,k:[.8,-.5,-.5]});
  B.aslak.yer=GM.yerUst;B.aslak.koy(-7.99,0,PI/2,3.62);B.aslak.egilH=.07;
  B.skarde.koy(-3.5,.62,1.9,1.5);B.skarde.dur='dur1';B.skarde.elle('l',oyr(.21,1.00,.10),{f:[-.7,-.5,.5],n:[-1,0,-.1],sik:.25,k:[1,-.1,-.5]});
  const D=(a,x,z,by)=>{a.koy(x,z,by,1.5);};D(B.toke,-1.42,-1.72,Math.atan2(2.1,1.3));D(B.tyge,-2.16,-1.98,Math.atan2(2.1,1.0));
  B.einar.yer=()=>9.92;B.einar.koy(1.10,2.05,PI/2,9.92);B.einar.egilH=1.15;B.einar.comelH=.25;
  B.kandilci.koy(-.95,1.95,PI/2,1.5);B.mico.koy(8.2,.6,-PI/2,1.5);
  for(const a of [B.ingrid,B.hroald,B.vidar,B.jorunn])envi(a,1);}
 const kova=(()=>{const G=new T.Group(),m=MT.ahsap,c=new T.Mesh(new T.CylinderGeometry(.15,.12,.27,14,1,true),m),d=new T.Mesh(new T.CircleGeometry(.14,14),new T.MeshStandardMaterial({color:0x0b1a1c,roughness:.08})),h=new T.Mesh(new T.TorusGeometry(.15,.008,5,14,PI),MT.demir),b=new T.Mesh(new T.CylinderGeometry(.152,.147,.03,14,1,true),MT.demir);for(const q of [c,h,b])q.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(q.geometry.attributes.position.count*4).fill(.85),4));m.side=T.DoubleSide;d.rotation.x=-PI/2;d.position.y=.09;b.position.y=.06;h.position.y=.13;G.add(c,d,h,b);G.traverse(n=>{n.castShadow=true;});return G;})();
 const fitil=(()=>{const G=new T.Group(),c=new T.Mesh(new T.CylinderGeometry(.009,.011,.80,6),MT.ip);c.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(c.geometry.attributes.position.count*4).fill(.7),4));c.position.y=.34;const s=new T.Sprite(new T.SpriteMaterial({map:hale1092(),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.9}));s.scale.setScalar(.30);s.position.y=.75;G.add(c,s);return G;})();
 const ispar=(()=>{const G=new T.Group(),m=new T.MeshStandardMaterial({color:YAPIMAT1092.lin(0xc9a45a),metalness:.9,roughness:.3}),a=new T.Mesh(new T.CylinderGeometry(.006,.008,.09,6),m);a.rotation.x=PI/2;const b=new T.Mesh(new T.SphereGeometry(.013,8,6),m);b.position.z=.045;G.add(a,b);return G;})();
 /* mektup */const mektup=new T.Mesh(new T.PlaneGeometry(.17,.12,4,3),new T.MeshStandardMaterial({color:YAPIMAT1092.lin(0xcdbb95),roughness:.95,side:T.DoubleSide}));
 let hazir=0,kapA=0,kapV=0,kapH=0,man=0,manH=0,lamH=1,dumA=0,dumH=0,yalpa=1,t=0,i=-1,ex=1.5,fr=[0,0],fV=[0,0],cekis=0,dH=0,sahil=0;const ev={};
 const bas={
  uyan(){ambar();},
  ingrid(){B.ingrid.baksin(()=>cam.position);B.ingrid.konusH=1;},
  hroald(){B.hroald.uyku=0;B.hroald.baksin(()=>gemi.localToWorld(tm3.set(-7.2,2.7,1.4)));B.ingrid.baksin(()=>B.hroald.basYeri(tm3));},
  kapi(){B.thyra.git([[-5.12,-.70]],{hiz:1.0,son:-PI/2});},
  kalkin(){for(const a of [B.ingrid,B.vidar,B.jorunn])a.baksin(B.thyra);B.hroald.baksin(B.thyra);},
  cikin(){B.thyra.baksin(()=>B.jorunn.basYeri(tm3));B.vidar.egilH=.1;B.thyra.elle('r',oyr(-.30,1.22,.34),{f:[-.3,.55,.8],n:[.2,.8,-.2],sik:.12});},
  cikis(){for(const m of ortuler)m.visible=false;B.thyra.birak();B.thyra.baksin(null);B.thyra.git([[-5.4,-.72],[-3.6,-.55],[-.6,.9],[2.2,1.7]],{hiz:1.25});B.ingrid.oturH=0;B.ingrid.birak();B.vidar.oturH=0;B.vidar.egilH=0;B.vidar.birak();tayfa();},
  genis(){for(const [a,x,z,y] of [[B.ingrid,5.55,2.50,.1],[B.hroald,6.5,2.22,-.15],[B.vidar,7.35,1.70,-.5],[B.jorunn,1.75,1.05,.7]]){a.oturH=a.otur=0;a.egilH=0;a.birak();a.koy(x,z,y,1.5);a.baksin(null);envi(a,1);}
   if(B.kahraman){B.kahraman.kok.visible=true;B.kahraman.koy(2.75,1.95,.25,1.5);}
   const kup=x=>{const y=GM.ust(x)+.115,z=GM.en(x)-.02;return[x,y,z];};for(const a of [B.ingrid,B.hroald]){const s=kup(a.x+.18),q=kup(a.x-.2);a.elle('l',yr(...s),{f:gd(.2,-.1,1),n:gd(0,-1,0),sik:.35}).elle('r',yr(...q),{f:gd(-.2,-.1,1),n:gd(0,-1,0),sik:.35});}
   B.vidar.elle('r',oyr(-.13,1.02,.17),{f:[.8,-.3,.4],n:[.2,0,-1],sik:.4});B.vidar.elle('l',oyr(.12,.98,.18),{f:[-.8,-.3,.4],n:[-.2,0,-1],sik:.4});
   B.thyra.koy(3.72,1.35,.2,1.5);B.thyra.baksin(()=>tm3.set(200,8,90));},
  sunniva(){B.sunniva.baksin(()=>gemi.localToWorld(tm3.set(1,8,0)));B.sunniva.elle('r',oyr(-.42,1.42,.50),{f:[-.25,.35,.9],n:[.4,-.3,-.1],sik:.05,hizi:5});B.skarde.baksin(B.sunniva);B.mico.baksin(B.sunniva);},
  skarde(){B.sunniva.elle('r',null);B.skarde.baksin(()=>gemi.localToWorld(tm3.set(-1.4,2.9,-1.7)));B.skarde.don_(2.35);B.skarde.elle('r',oyr(-.36,1.34,.42),{f:[-.1,.2,1],n:[.7,-.6,0],sik:.08});cekis=1;yfH=.35;},
  halat(){B.skarde.elle('r',oyr(-.045,1.575,.185),{f:[.8,.45,.2],n:[.35,-.2,-.9],sik:.75});if(!ispar.parent)B.skarde.tut('r',ispar,[0,.0,.02]);yfH=.62;ev.duduk&&ev.duduk();},
  su(){B.skarde.birak();yfH=.8;B.thyra.don_(-.25);B.thyra.baksin(()=>gemi.localToWorld(tm3.set(4.4,.1,6)));B.thyra.elle('r',oyr(-.30,1.06,.56),{f:[-.15,-.35,.9],n:[.5,-.7,0],sik:.10});for(const a of [B.ingrid,B.hroald,B.vidar])a.baksin(()=>gemi.localToWorld(tm3.set(a.x-.5,.0,6)));if(B.kahraman)B.kahraman.baksin(()=>gemi.localToWorld(tm3.set(4,.2,6)));B.jorunn.baksin(B.thyra);},
  kuyu(){cekis=0;B.thyra.elle('r',null);B.thyra.don_(1.15);B.thyra.baksin(()=>B.ingrid.basYeri(tm3));for(const a of [B.ingrid,B.hroald,B.vidar])a.baksin(B.thyra);if(B.kahraman){B.kahraman.baksin(B.thyra);B.kahraman.don_(.8);}B.ingrid.elle('l',null);B.hroald.elle('r',null);B.ingrid.elle('r',null);B.ingrid.don_(-.6);B.hroald.don_(-.7);B.kandilci.git([[.18,.45]],{hiz:.55,son:PI/2-.42});},
  vidar(){B.thyra.baksin(()=>B.vidar.basYeri(tm3));B.vidar.don_(-1.0);B.vidar.elle('r',oyr(-.26,1.16,.36),{f:[-.2,.5,.8],n:[.1,.9,-.2],sik:.15});},
  altin(){B.vidar.elle('r',oyr(-.13,1.02,.17),{f:[.8,-.3,.4],n:[.2,0,-1],sik:.4});B.thyra.elle('r',oyr(-.24,1.20,.36),{f:[-.05,.75,.65],n:[.1,.6,-.8],sik:.02});ev.el=t+5.2;},
  kardes(){B.thyra.birak();B.thyra.don_(.1);const s=[4.62,GM.ust(4.62)+.085,GM.en(4.62)-.02],q=[4.12,GM.ust(4.12)+.085,GM.en(4.12)-.02];B.thyra.git([[4.36,2.66]],{hiz:.7,son:.12});B.thyra.elle('l',yr(...s),{f:gd(.1,-.1,1),n:gd(0,-1,0),sik:.45}).elle('r',yr(...q),{f:gd(-.1,-.1,1),n:gd(0,-1,0),sik:.45});B.thyra.egilH=.12;B.thyra.baksin(()=>tm3.set(150,-10,120));B.thyra.yuz.kasH=.55;B.ingrid.baksin(B.thyra);
   if(!fitil.parent)B.kandilci.tut('r',fitil,[0,0,0],[-.35,0,0]);B.kandilci.elle('r',yr(.47,3.20,.36),{f:gd(.35,.9,-.25),n:gd(.7,-.4,-.4),sik:.8,hizi:2.4});B.kandilci.baksin(()=>gemi.localToWorld(tm3.set(.73,4.05,0)));},
  sus(){ev.yak=t+2.4;},
  mico(){B.kandilci.elle('r',null);B.thyra.yuz.kasH=0;if(!kova.parent)B.mico.tut('r',kova,[0,.0,0],[0,0,0]);B.mico.elle('r',oyr(-.30,.80,.10),{f:[0,-1,.1],n:[1,0,0],sik:.9});B.mico.yer=(x,z)=>1.5;B.mico.koy(8.4,-.6,-PI/2,1.5);B.mico.git([[6.8,-1.5],[4.2,-1.65],[1.4,-1.4],[-1.2,-.6]],{hiz:1.75});B.mico.baksin(B.skarde);B.skarde.koy(-2.6,-.15,1.5,1.5);B.skarde.baksin(B.mico);B.skarde.elle('l',oyr(.22,1.02,.06),{f:[-.6,-.6,.5],n:[-1,0,-.1],sik:.3,k:[1,-.1,-.5]}).elle('r',oyr(-.22,1.02,.06),{f:[.6,-.6,.5],n:[1,0,-.1],sik:.3,k:[-1,-.1,-.5]});sahil=1;},
  einar(){B.einar.elle('r',oyr(-.10,1.42,.88),{f:[-.05,.25,1],n:[1,-.2,0],sik:.12});B.einar.baksin(()=>tm3.set(260,14,120));for(const a of L)if(a!==B.einar&&a!==B.aslak&&a!==B.kandilci)a.baksin(B.einar,2.2);},
  rota(){B.einar.elle('r',null);B.sunniva.baksin(()=>tm3.set(260,14,120));ev.dum=t+3.2;B.mico.baksin(()=>tm3.set(260,14,120));},
  sehir(){dumH=-1.9;B.sunniva.baksin(()=>tm3.set(260,20,120));for(const a of [B.ingrid,B.hroald,B.vidar,B.jorunn,B.kahraman])if(a){a.don_(.75);a.baksin(()=>tm3.set(260,16,125),1.8);}B.thyra.egilH=0;B.thyra.birak();B.thyra.don_(.6);B.thyra.elle('r',oyr(-.10,1.44,.62),{f:[-.05,.06,1],n:[.9,-.4,0],sik:.12,hizi:3});B.thyra.baksin(()=>tm3.set(260,20,120));},
  son(){B.thyra.birak();B.thyra.don_(-1.25);B.thyra.baksin(()=>B.kahraman?B.kahraman.basYeri(tm3):cam.position,2.4);if(B.kahraman){B.kahraman.don_(1.5);B.kahraman.baksin(B.thyra,2.2);}yfH=.9;}
 };
 /* ---- kamera: gemi yerelinde konum + bakış; ufuk kısmen dik kalır ---- */
 const kp=V(0,0,0),kb=V(0,0,0),K=(a,b)=>{kp.set(...a);kb.set(...b);},ar=(a,b,k)=>a.map((x,j)=>x+(b[j]-x)*k),e=k=>k*k*(3-2*k),el=(n,s,k=1)=>{kp.x+=Math.sin(t*.9+s)*.012*k;kp.y+=Math.sin(t*1.23+s*2)*.010*k;kb.x+=Math.sin(t*.71+s*3)*.02*k;kb.y+=Math.sin(t*1.07+s)*.018*k;return n;};
 let dis=0;const POV=[-7.12,2.66,-1.74];
 const CEK={
  uyan(k){dis=0;const q=e(sik((k-.42)/.5));K(ar([-7.12,2.60,-1.86],POV,q),ar([-8.2,3.45,-.35],[-7.6,2.30,1.8],q));return el(52,1,1.6);},
  ingrid(k){K(POV,ar([-7.6,2.30,1.8],[-7.28,2.42,2.0],e(sik(k*3))));return el(46-3*e(k),2,1.4);},
  hroald(k){K(POV,ar([-7.28,2.42,2.0],[-9.0,2.40,1.8],e(sik(k*2.6))));return el(44,3,1.4);},
  kapi(k){K(POV,ar([-9.0,2.40,1.8],[-5.95,2.58,-.62],e(sik(k*3.4))));return el(50-4*k,4,1.4);},
  kalkin(k){K(POV,ar([-5.95,2.58,-.62],[-6.0,2.80,-.66],e(k)));return el(44-2*k,5,1.3);},
  cikin(k){K(POV,[-6.0,2.82,-.66]);return el(42-3*e(k),5,1.3);},
  cikis(k,u){const q=sik((u-1.2)/7.2),y=2.66+.46*e(sik(u/1.8)),x=-7.12+(4.3)*Math.pow(q,1.35),z=-1.74+1.05*e(sik((u-.6)/2.6))+.45*e(sik((q-.45)/.55)),ad=Math.sin(u*5.2)*.022*sik(u-1.2);K([x,y+ad,z],[x+2.2,y-.18+.6*e(sik((q-.55)/.45)),z*.35-.2+1.2*q]);return el(50+8*e(q),6,1);},
  genis(k){dis=1;const q=e(k);K(ar([21,3.6,17.5],[16.5,6.8,19.5],q),ar([1.5,3.6,0],[-.5,5.0,0],q));return 36;},
  sunniva(k){dis=0;K(ar([-3.72,4.62,-2.05],[-3.95,4.72,-1.70],e(k)),[-6.05,5.06,-.50]);return el(37,8);},
  skarde(k){K(ar([-1.20,2.72,1.95],[-1.6,2.78,1.55],e(k)),ar([-3.0,2.78,-.1],[-3.2,2.92,.35],e(k)));return el(43,9);},
  halat(k){K(ar([1.35,2.35,-2.62],[1.15,2.25,-2.35],e(k)),ar([-1.5,2.65,-1.75],[-1.8,2.75,-1.8],e(k)));return el(46,10);},
  su(k){if(k<.46){dis=2;K(ar([5.5,3.22,4.35],[5.25,3.18,4.1],k*2),[3.72,2.98,1.42]);return el(34,11,.7);}const q=e((k-.46)/.54);dis=2;K(ar([2.2,3.75,2.35],[2.5,3.62,2.75],q),ar([5.6,.6,4.6],[6.6,.0,4.9],q));return el(50,11,.7);},
  kuyu(k){dis=0;K(ar([5.75,3.16,.85],[5.45,3.13,1.0],e(k)),ar([3.75,2.98,1.42],[3.75,3.02,1.42],k));return el(34,12);},
  vidar(k){K([4.6,3.14,.75],[7.32,3.0,1.70]);return el(33,13);},
  altin(k){K(ar([5.4,3.12,1.02],[5.08,3.10,1.12],e(k)),[3.75,3.02,1.42]);return el(32-3*e(k),14);},
  kardes(k){dis=2;K(ar([5.25,3.30,4.85],[4.98,3.24,4.42],e(k)),ar([4.36,3.0,2.7],[4.37,3.03,2.7],k));return el(33-4*e(k),15,.6);},
  sus(k){dis=0;K(ar([-1.35,2.95,1.55],[-1.05,3.05,1.35],e(k)),ar([.35,3.35,.3],[.45,3.45,.22],e(k)));return el(37,16);},
  mico(k){const m=B.mico;K(ar([-4.6,3.05,-1.15],[-4.5,3.0,-1.05],e(k)),ar([.8,2.6,-.9],[-1.6,2.55,-.35],e(k)));return el(41,17);},
  einar(k){K(ar([-.9,12.05,4.7],[-.6,12.35,4.2],e(k)),ar([1.5,11.15,1.9],[1.9,11.2,2.1],k));return el(43,18,1.6);},
  rota(k){K(ar([-10.35,5.55,1.95],[-10.1,5.45,1.55],e(k)),ar([-6.8,4.95,-.35],[-6.4,4.95,-.2],e(k)));return el(43,19);},
  sehir(k){K(ar([1.4,3.55,.2],[1.95,4.25,.35],e(k)),ar([8,3.35,3.2],[9,4.0,3.8],e(k)));return el(47-9*e(k),20);},
  son(k){K(ar([2.05,3.25,.42],[2.25,3.2,.62],e(k)),ar([3.72,3.04,2.0],[3.72,3.06,2.05],k));return el(33-3*e(k),21);}
 };
 function kamera(r,u,dt){const k=sik(u/r.d);let fov=CEK[r.id](k,u);const a=cam.aspect;if(a<1.2)fov=Math.min(72,fov*1.35);
  gemi.localToWorld(kp);gemi.localToWorld(kb);if(dis===1){kp.y=Math.max(kp.y,dalgaY1092(kp.x+yol,kp.z,t)+1.4);}cam.position.copy(kp);
  tm2.set(0,1,0).transformDirection(gemi.matrixWorld);cam.up.set(0,1,0).lerp(tm2,dis===1?0:.45).normalize();cam.lookAt(kb);if(Math.abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix();}cam.updateMatrixWorld();}
 let yol=0;
 function kare(dt){dt=Math.min(dt,.1);t+=dt;let r=REP1092[Math.max(0,i)];while(i<0||t>=r.t+r.d&&i<REP1092.length-1){i++;r=REP1092[i];for(const a of L)a.konusH=0;bas[r.id]&&bas[r.id]();o.satir&&o.satir(r,i);}
  const u=t-r.t;
  /* gemi hareketi: dalganın kendisinden */
  const hizG=3.1*(1-.35*sahil*ss(0,20,t-REP1092[17].t));yol+=hizG*dt;const Yb=dalgaY1092(yol+9,0,t),Ys=dalgaY1092(yol-9,0,t),Yl=dalgaY1092(yol,3,t),Yr=dalgaY1092(yol,-3,t);gemi.position.y=yak(gemi.position.y,(Yb+Ys+Yl+Yr)*.18-.02,2.2,dt);gemi.rotation.z=yak(gemi.rotation.z,Math.atan2(Yb-Ys,18)*.95+.006*Math.sin(t*.5),1.7,dt);gemi.rotation.x=yak(gemi.rotation.x,-Math.atan2(Yl-Yr,6)*.62+.022*Math.sin(t*.63)+.012,1.7,dt);gemi.updateMatrixWorld(true);
  deniz.material.uniforms.t.value=t;deniz.material.uniforms.yol.value=yol;deniz.material.uniforms.inv.value.copy(gemi.matrixWorld).invert();const yu=yag.material.uniforms;yu.t.value=t;yu.k.value.copy(cam.position);yu.inv.value.copy(deniz.material.uniforms.inv.value);
  /* kapı: Thyra omzuyla iter, rüzgâr çarpar, yalpayla oynar */
  if(r.id==='kapi'){if(u>4.6)manH=1;if(u>5.4&&u<5.9){kapH=1.62;B.thyra.elle('r',(oy,v)=>kapi.localToWorld(v.set(.07,1.16,-.80+.58*ss(.2,1.2,kapA))),{f:(q,v)=>v.set(-.25,.75,-.2).transformDirection(kapi.matrixWorld),n:(q,v)=>v.set(-1,0,0).transformDirection(kapi.matrixWorld),yerel:false,sik:.15,hizi:12});}if(u>5.7&&!ev.gir){ev.gir=1;B.thyra.git([[-5.78,-.70]],{hiz:.75,son:-PI/2});B.thyra.egilH=.35;ev.kapi&&ev.kapi();}}
  if(r.id==='kapi'&&u<5.4&&u>4){B.thyra.elle('r',(oy,v)=>kapi.localToWorld(v.set(.07,1.16,-.80+.58*ss(.2,1.2,kapA))),{f:(q,v)=>v.set(-.25,.75,-.2).transformDirection(kapi.matrixWorld),n:(q,v)=>v.set(-1,0,0).transformDirection(kapi.matrixWorld),yerel:false,sik:.15,hizi:7});}
  if(r.id==='kalkin'&&u>.4&&!ev.dik){ev.dik=1;B.thyra.egilH=0;B.thyra.elle('r',null);B.thyra.elle('l',yr(-5.86,2.72,-.13),{f:gd(-.1,1,.2),n:gd(0,0,1),sik:.3});B.thyra.baksin(()=>cam.position);}
  kapV+=((kapH-kapA)*(kapH?7:0)-kapV*2.6+(kapA>.5?-gemi.rotation.x*4-gemi.rotation.z*6:0))*dt;kapA=sik(kapA+kapV*dt,0,1.95);if(kapA>=1.95&&kapV>0)kapV*=-.32;kapi.rotation.y=kapA;man=yak(man,manH,14,dt);mandal.rotation.x=-man*.55;
  /* fener sarkacı */
  const g0=9.8/.34;fV[0]+=(-(fr[0]+gemi.rotation.z)*g0-fV[0]*.35+(kapV>1?6*Math.random():0))*dt;fV[1]+=(-(fr[1]+gemi.rotation.x)*g0-fV[1]*.35+(kapV>1?-5:0)*dt)*dt;fr[0]=sik(fr[0]+fV[0]*dt,-.6,.6);fr[1]=sik(fr[1]+fV[1]*dt,-.6,.6);fener.rotation.set(fr[1],0,fr[0]);fener.updateMatrixWorld(true);
  const ti=1+Math.sin(t*11.3)*.05+Math.sin(t*7.1)*.06+Math.sin(t*23)*.03;kfn.position.set(0,-.25,0).applyMatrix4(fener.matrixWorld);{const ic=t<REP1092[6].t+4;kfn.intensity=yak(kfn.intensity,ic?3.4*ti:dis===1?0:2.6,ic?20:2,dt);if(!ic){kfn.position.copy(cam.position);kfn.position.y+=.7;kfn.color.lerp(FL,.05);}}for(const [s,op] of isikM)s.material.opacity=op*ti;
  if(ev.yak&&t>ev.yak){ev.yak=0;camM.direk.visible=false;hal.direk.visible=true;ev.fdir=1;o.ses&&o.ses('cakmak');}
  {const p=ev.fdir?N.fener_direk:N.fener_kapi;fen.position.copy(p.position).applyMatrix4(gemi.matrixWorld);fen.position.y-=.05;fen.intensity=(t<REP1092[6].t?0:ev.fdir?6.5:5)*ti;const F=deniz.material.uniforms.fener.value;F.set(0,0,0,0);}
  /* dümen */dumA=yak(dumA,(ev.dum&&t>ev.dum?-1.6:0)+dumH*.2+Math.sin(t*.55)*.16+gemi.rotation.x*1.6,1.6,dt);if(ev.dum&&t>ev.dum&&!ev.dumb){ev.dumb=1;}N.dumen.rotation.x=dumA;N.dumen.updateMatrixWorld(true);
  {const a=B.aslak;if(t>REP1092[6].t){for(const [y,f0] of [['l',Math.PI+.55],['r',-.55]]){if(!IS['d'+y]){IS['d'+y]={a:f0,tut:f0};a.elle(y,(oy,v)=>{const q=IS['d'+y],c=q.a+N.dumen.rotation.x;return gemi.localToWorld(v.set(-7.58,4.64+Math.sin(-c)*.54,Math.cos(c)*.54*1));},{f:(q,v)=>v.set(.9,.35,0).transformDirection(gemi.matrixWorld),n:(q,v)=>v.set(.3,-.35,y==='l'?.9:-.9).transformDirection(gemi.matrixWorld),yerel:false,sik:.85});}
     const q=IS['d'+y],c=q.a+N.dumen.rotation.x,sa=((c-f0+Math.PI*3)%(Math.PI*2))-Math.PI;if(Math.abs(sa)>.62&&!q.g){q.g=1;q.b0=q.a;q.hed=f0+Math.round((c-f0-sa)/(Math.PI*2))*Math.PI*2-N.dumen.rotation.x-Math.sign(sa)*.35;}if(q.g){q.a=yak(q.a,q.hed,6,dt);if(Math.abs(q.a-q.hed)<.03)q.g=0;}}
    if(!a.bak.fn)a.baksin(()=>gemi.localToWorld(tm3.set(12,4.4,2+Math.sin(t*.3)*3)));}}
  /* halat ritmi: 2,3 sn'lik ortak çekiş; eller sırayla uzanır, gövde geriye yatar */
  if(t>REP1092[6].t){const P=2.3,on_=cekis?1:0;dH=yak(dH,on_,1.6,dt);const f=(t/P)%1,ce=Math.pow(Math.sin(Math.min(1,f/.55)*PI),1),H=S.userData;if(f<.55)H.hM.map.offset.x-=dH*dt*1.1;
   for(const [a,h0,h1,ek] of [[B.toke,H.hA,H.hB,0],[B.tyge,H.hB,H.hC,.03]]){a.egilH=-.30*ce*dH+.10*(1-ce)+.02;a.comelH=.30*ce*dH+.06;for(const [y,fa] of [['l',0],['r',.5]]){const I_=a.ad+y;if(!IS[I_]){IS[I_]=1;a.elle(y,(oy,v)=>{const q=((t/P*1+fa+ek)%1),kay=(q<.55?q/.55:1-ss(0,1,(q-.55)/.45))*dH,uz=ss(.55,.75,q)*(1-ss(.8,1,q))*.05*dH;
       if(a===B.toke){v.copy(h1).sub(h0).normalize().multiplyScalar(-(.62-(y==='l'?.0:.30)-kay*.34)).add(h1);}else v.copy(h0).lerp(h1,.66+(y==='l'?.0:.18)+kay*.14);v.y+=uz;v.x+=uz;return gemi.localToWorld(v);},{f:(q,v)=>v.set(.25,y==='l'?-.25:.3,y==='l'?-.9:.9).transformDirection(gemi.matrixWorld),n:(q,v)=>v.set(a===B.toke?-.2:.1,-.8,0).transformDirection(gemi.matrixWorld),yerel:false,sik:.92,k:[(y==='l'?.8:-.8),-.8,.1]});}}
    if(!a.bak.fn)a.baksin(()=>gemi.localToWorld(tm3.copy(H.hA)));}
   /* serendeki: bezi kucak kucak toplar */
   {const a=B.einar;for(const [y,fa] of [['l',0],['r',.5]]){const I_='e'+y;if(!IS[I_]){IS[I_]=1;a.elle(y,(oy,v)=>{const q=(t/1.9+fa)%1,c=q<.5?ss(0,1,q*2):1-ss(0,1,q*2-1),ak=yf<yfH-.04?1:.12;return gemi.localToWorld(v.set(1.62+.04*c,11.02-(.10+.42*c*ak),2.05+(y==='l'?-.26:.26)));},{f:(q,v)=>v.set(.75,-.65,0).transformDirection(gemi.matrixWorld),n:(q,v)=>v.set(-.7,-.6,0).transformDirection(gemi.matrixWorld),yerel:false,sik:.65});}}}}
  if(ev.el&&t>ev.el){ev.el=0;B.thyra.elle('r',oyr(-.26,1.02,.30),{f:[-.1,.2,1],n:[.2,1,0],sik:.55});}
  yf=yak(yf,yfH,.28,dt);if((o.cift=(o.cift||0)^1)||dt>.03||!LOWG)yelken(t);
  /* konuşan ağız */
  for(const a of L){let k=0;if(r.kim&&a.ad===r.kim.toLowerCase()){const s=u*5.1,d=r.d-1.1;k=u>.35&&u<d?Math.max(0,.34+.38*Math.sin(s*2.3+Math.sin(s*.9)*2)+.2*Math.sin(s*5.1))*(Math.sin(u*1.7+1)>-.82?1:.1):0;}a.konus=k*.5;}
  if(i<=6&&B.ingrid.konusH){}
  for(const a of L)if(a.kok.visible)a.guncelle(dt,true);
  if(mektup&&!mektup.parent){gemi.add(mektup);}if(mektup.visible){B.ingrid.elYeri('l',tmp);B.ingrid.elYeri('r',tm2);tmp.add(tm2).multiplyScalar(.5);gemi.worldToLocal(tmp);mektup.position.copy(tmp);mektup.position.y+=.035;mektup.rotation.set(-.9,0,0);if(i>=6)mektup.visible=false;}
  kamera(r,u,dt);gun.target.position.set(0,2.5,0);gun.position.copy(gok.gun).multiplyScalar(30);gun.position.y+=6;
  sehir.position.x=330-t*1.0-ss(REP1092[16].t,REP1092.sure,t)*44;sehir.position.z=150-ss(REP1092[19].t,REP1092.sure,t)*54;const go=ss(REP1092[16].t,REP1092[20].t+3,t);sehir.children.forEach((c,k)=>{c.material.opacity=go*(1-c.userData.sis*.45);});
  ex=yak(ex,t<REP1092[6].t+3?1.55:1.28,1.0,dt);return t<REP1092.sure;}
 function ciz(rn=renderer){const w=rn.domElement.width||1,h=rn.domElement.height||1,a=w/h;if(Math.abs(cam.aspect-a)>.001){cam.aspect=a;cam.updateProjectionMatrix();}const e0=rn.toneMappingExposure,t0=rn.toneMapping,en=rn.outputEncoding,au=rn.autoClear;rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=ex;rn.outputEncoding=T.sRGBEncoding;rn.autoClear=true;rn.setRenderTarget(null);rn.render(S,cam);rn.toneMappingExposure=e0;rn.toneMapping=t0;rn.outputEncoding=en;rn.autoClear=au;}
 function at(){for(const a of L)a.at();S.traverse(n=>{if(n.isMesh||n.isSprite||n.isLineSegments){if(n.geometry&&!n.isSkinnedMesh&&!n.isSprite)n.geometry.dispose();if(!n.isSkinnedMesh)for(const m of [].concat(n.material))m.dispose&&m.dispose();}});gun.shadow.map&&gun.shadow.map.dispose();gok.at();S.clear();}
 tayfa();ambar();gemi.updateMatrixWorld(true);yelken(0);await YAPIMAT1092.hazir();
 return{S,cam,A,L,gemi,kare,ciz,at,ev,get t(){return t;},get satir(){return REP1092[i];}};}
