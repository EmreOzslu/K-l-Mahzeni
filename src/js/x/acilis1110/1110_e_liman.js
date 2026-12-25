/* 1110 · Liman, senet ve şehre yürüyüş. Kasaba sahnesinin içinde oynar: kesme ve yükleme olmadan oyuna bağlanır.
   Kayıt: P.s1110.st = 'gemi' → 'yol' → 'bitti'. Seslendirme sonra: her satırın kimliği SES1110'e bağlanır. */
PERSIST.push('s1110');
const SES1110={};/* id → ses dosyası; boşken yalnız altyazı */
const REP2_1110=[
 /* yanaşma */
 {id:'yanas',d:8.5,baslik:['KÜL LİMANI','ASH HARBOUR','Kül Kalesi','Ash Keep']},
 {id:'usturma',d:6.2,kim:'Skarde',tr:'Yavaş… yavaş! Usturmaçaları sarkıtın, taş tekneyi yemesin!',en:'Easy… easy! Fenders down, or the stone will eat the hull!'},
 {id:'halatat',d:5.8,kim:'Tyge',tr:'Hey, mızraklı! Elin boşsa halatı kap!',en:'Hey, you with the spear! If your hands are free, take this line!'},
 {id:'halattut',d:7.4,kim:'Birger',tr:'Nöbetçiyim ben, hamal değil… Ver şunu.',en:'I’m a sentry, not a docker… Give it here.'},
 {id:'iskele',d:5.4},
 {id:'inis',d:13.4,kim:'Thyra',tr:'Tek tek inin. Tahta tekneyle birlikte oynar.',en:'One at a time. The plank moves with the ship.'},
 {id:'toprak',d:7,kim:'Hroald',tr:'Yirmi yıldır ilk kez ayağımın altı kımıldamıyor. Sevmedim.',en:'First time in twenty years nothing moves under my feet. I don’t like it.'},
 /* nöbetçiler ve izin */
 {id:'mizrak',d:6.4,kim:'Stig',tr:'Dur! Konsey’in izni olmayan bu taştan öteye geçemez.',en:'Halt! No one goes past this stone without the Council’s leave.'},
 {id:'ayni',d:6,kim:'Thyra',tr:'Her ay aynı cümle, Stig. Her ay aynı kâğıt.',en:'Same words every month, Stig. Same paper every month.'},
 {id:'izin',d:9.2},
 {id:'sayim',d:9,kim:'Oddvar',tr:'Mühür sağlam. Beş kişi yazılmış, beş kişi görüyorum. Güzel. Geçen ay dört çıkmıştı.',en:'The seal is good. Five written, five standing here. Good. Last month I counted four.'},
 {id:'gec',d:5,kim:'Oddvar',tr:'Bırakın geçsinler. İsimler masada.',en:'Let them through. Names at the table.'},
 /* masada dört yolcu */
 {id:'ingrid',d:5.6,kim:'Ingrid',tr:'Ingrid. Kırık sararım, yara dikerim.',en:'Ingrid. I set bones and stitch wounds.'},
 {id:'ingrid2',d:5.4,kim:'Oddvar',tr:'Kuyudan kırıkla dönen az olur. Şuraya imza.',en:'Few come back from the well with something as small as a broken bone. Sign there.'},
 {id:'hroald',d:4.2,kim:'Hroald',tr:'Hroald. Yazım yok.',en:'Hroald. I can’t write.'},
 {id:'hroald2',d:4.6,kim:'Oddvar',tr:'Parmağını bas. Kuyu da okuma bilmez.',en:'Press your thumb. The well can’t read either.'},
 {id:'vidar',d:4.6,kim:'Vidar',tr:'Vidar. Altını peşin mi sayıyorsunuz?',en:'Vidar. Do you count out the gold up front?'},
 {id:'vidar2',d:4.6,kim:'Oddvar',tr:'İmzadan sonra. Burada her şey imzadan sonra.',en:'After the signature. Everything here comes after the signature.'},
 {id:'jorunn',d:3.8,kim:'Jorunn',tr:'Jorunn.',en:'Jorunn.'},
 {id:'jorunn2',d:5.4,kim:'Oddvar',tr:'Bu ismi bir kere daha yazmıştım.',en:'I’ve written that name once before.'},
 {id:'jorunn3',d:5.8,kim:'Jorunn',tr:'Annemindi. Üstü çizili olan.',en:'It was my mother’s. The one that’s crossed out.'},
 {id:'siradaki',d:6.4,kim:'Oddvar',tr:'Sıradaki. Adın?',en:'Next. Your name?'},
 {id:'senet',d:9999},
 {id:'altin',d:9.6,kim:'Oddvar',tr:'Bir… iki… üç… dört… beş. Ben saydım, sen de say.',en:'One… two… three… four… five. I’ve counted. Now you count.'},
 {id:'silah',d:8.4,kim:'Oddvar',tr:'Yenisi değil. Ama önceki sahibi hiç şikâyet etmedi.',en:'It isn’t new. But the last owner never complained.'},
 {id:'defter',d:7.6,kim:'Oddvar',tr:'İniş hanen dolu. Dönüş hanesini sen doldurursun.',en:'Your line for going down is filled. The line for coming back is yours to fill.'},
 {id:'kapi',d:9,kim:'Oddvar',tr:'Şehir size açık. Gerisini Thyra anlatır. Stig, Birger, yanlarında yürüyün.',en:'The city is open to you. Thyra will tell you the rest. Stig, Birger, walk with them.'},
 /* yürüyüş: yukarıdan */
 {id:'yuru',d:7.5,var:1,kim:'Thyra',tr:'Gelin. Arkada kalan olmasın, bu sokaklar karanlıkta birbirine benzer.',en:'Come. No one falls behind. These streets all look alike in the dark.'},
 {id:'rihtim',d:9,kim:'Thyra',tr:'Rıhtım Mahallesi. Gemiden inen ilk burada kalır. Kuyuya inen de ilk burada borçlanır.',en:'The Quayside. It’s the first place you sleep off the boat, and the first place you owe money.'},
 {id:'ev',d:9,var:1,kim:'Thyra',tr:'Işığı yanan evlerde birini bekleyen var. Sönük olanları sormayın.',en:'A lit window means someone is waiting. Don’t ask about the dark ones.'},
 {id:'surkapi',d:7.6,kim:'Thyra',tr:'Şehir Kapısı. Kuyu açıldıktan sonra ördüler. Dışarıdan gelene karşı değil.',en:'The City Gate. They built it after the well opened. Not against anyone from outside.'},
 {id:'neyekarsi',d:3.8,kim:'Vidar',tr:'Kime karşı öyleyse?',en:'Against whom, then?'},
 {id:'cikana',d:4.6,kim:'Thyra',tr:'İçeriden çıkana.',en:'Against what comes out.'},
 {id:'iceri',d:6,var:1},
 {id:'carsi',d:8.6,kim:'Thyra',tr:'Solda Çarşı, sağda Talimhane. Altın birinde biter, ter ötekinde.',en:'The Bazaar on the left, the Barracks on the right. One takes your gold, the other your sweat.'},
 {id:'ustalar',d:10.5,var:1,kim:'Thyra',tr:'İleride Demirhane, karşısında Simyahane. Ortadaki büyük çatı da Han. İş, yatak, haber, hepsi orada.',en:'The Smithy ahead, the Alchemist across from it. The big roof in the middle is the Inn. Work, a bed, news, it’s all there.'},
 {id:'saray',d:11.5,kim:'Thyra',tr:'Tepedeki de Konsey sarayı. Kuyudan çıkan her eser oraya gider, altını oradan iner.',en:'And on the hill, the Council’s palace. Every artifact goes up there. The gold comes down.'},
 {id:'kuyu',d:9.5,kim:'Thyra',tr:'Bu da Kül Kuyusu.',en:'And this is the Ash Well.',baslik:['KÜL KUYUSU','THE ASH WELL','Dibini gören olmadı','No one has seen the bottom']},
 {id:'agabey',d:8.6,kim:'Thyra',tr:'Ağabeyim tam senin durduğun yerde durdu. Dönüp bana güldü.',en:'My brother stood right where you’re standing. He turned and smiled at me.'},
 {id:'hazir',d:8.6,kim:'Thyra',tr:'Hazır olunca kafese binersin. Acele etme. Kuyu bir yere gitmiyor.',en:'When you’re ready, step into the cage. Don’t hurry. The well isn’t going anywhere.'}
];
for(const r of REP2_1110)r.ses='1110-'+r.id;
const LIMAN1110=(()=>{
 const T=THREE,O=OY1110,{ss,yak,sik,aci}=O,PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const S={on:false,i:-1,t:0,u:0,dt:.016,yol:false,bekle:false,A:{},L:[],G:null,gemi:null,py:0,pyol:null,isik:null,fov:40,boy:.785,veda:[],sonra:null,ad:''};
 const cp=V(),cb=V(),t1=V(),t2=V(),t3=V(),yk=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),Y=V(0,1,0);
 const ix=id=>REP2_1110.findIndex(r=>r.id===id),el=(n,k=1)=>{const t=S.t;cp.x+=Math.sin(t*.9+n)*.013*k;cp.y+=Math.sin(t*1.23+n*2)*.011*k;cb.x+=Math.sin(t*.71+n*3)*.018*k;cb.y+=Math.sin(t*1.07+n)*.016*k;},e=k=>{k=sik(k);return k*k*(3-2*k);};
 /* ---------- gemi: kasaba malzemesiyle iki parça ---------- */
 const ZG=86.75,YG=-1.15,XG=87,TX=84,TZ0=ZG-3.12,TZ1=80.92,TY0=YG+1.55;
 function gemiKur(g){g.scene.traverse(o=>{if(o.isMesh&&/^(govde|guverte)/.test(o.material.name))o.material.name='ahsap';});const P_=parcalar1110(g),G=new T.Group();G.name='gemi1110_liman';
  const N={};g.scene.children.forEach(n=>N[n.name]=n);g.scene.traverse(n=>{N[n.name]=N[n.name]||n;});const L=[],p=(ad,o={})=>{const n=N[ad];if(P_[ad]&&n)L.push({s:P_[ad],ton:1.7,x:n.position.x,y:n.position.y,z:n.position.z,yon:0,...o});};
  for(const a of['govde','dumen','dumenlik','kapi','mandal','seren'])p(a);
  /* sarılmış yelken */
  {const m=40,k=9,pp=[],nn=[],uu=[],ii=[];for(let i=0;i<=m;i++)for(let j=0;j<=k;j++){const u=i/m*2-1,a=j/k*PI*2,bog=1-.34*Math.pow(Math.abs(Math.cos(u*PI*3.5)),8),r=(.21+.05*Math.sin(i*1.9)+.03*Math.sin(j*2+i*.7))*bog*(1-.45*u*u);pp.push(1.66+Math.cos(a)*r,10.76+Math.sin(a)*r-.05*Math.sin(i*.9),u*4.3);nn.push(Math.cos(a),Math.sin(a),0);uu.push(a*.4,u*4);}
   for(let i=0;i<m;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;ii.push(a,a+1,b,b,a+1,b+1);}
   const at=(a,n)=>new T.BufferAttribute(new Float32Array(a),n),nv=pp.length/3;L.push({s:[{p:at(pp,3),n:at(nn,3),u:at(uu,2),c:null,i:ii,k:8,nv,ni:ii.length}],x:0,y:0,z:0,yon:0});}
  const fen=[[-5.48,3.3,.23,3.2],[.73,4.05,0,3.4],[-11.85,5.4,0,2.6],[11.55,5.2,0,2.2],[3,2.6,4.6,1.1]];
  const gv=obek1110(L,fen,'gemi');gv.geometry.boundingSphere.radius+=1;G.add(gv);
  const th=obek1110([{s:P_.tahta,x:0,y:0,z:0,yon:0}],[[0,2,3,2]],'tahta');th.matrixAutoUpdate=true;th.scale.z=.65;const bo=obek1110([{s:P_.borda,x:0,y:0,z:0,yon:0}],[],'borda');bo.matrixAutoUpdate=true;bo.position.copy(N.borda.position);G.add(th,bo);
  G.position.set(XG,YG,ZG);G.rotation.y=PI;S.tahta=th;S.borda=bo;const h=new T.SpriteMaterial({map:hale1110(),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.62,fog:false});for(const f of fen.slice(0,4)){const s=new T.Sprite(h);s.position.set(f[0],f[1]-.05,f[2]);s.scale.setScalar(1.5);G.add(s);}
  return G;}
 /* ---------- eşya ---------- */
 const mt=(renk,puruz=.8,metal=0,o={})=>{const m=new T.MeshStandardMaterial({color:YAPIMAT1110.lin(renk),roughness:puruz,metalness:metal,side:o.cift?T.DoubleSide:T.FrontSide});m.envMap=KENT1110.gok?.env||null;m.envMapIntensity=.55;if(o.map)m.map=o.map;return m;};
 function kagitDoku(tur){const c=document.createElement('canvas'),K=2;c.width=256*K;c.height=360*K;const x=c.getContext('2d');x.scale(K,K);x.fillStyle='#cbb68a';x.fillRect(0,0,256,360);for(let i=0;i<900;i++){x.fillStyle=`rgba(${70+Math.random()*60|0},${50+Math.random()*30|0},20,${Math.random()*.05})`;x.beginPath();x.arc(Math.random()*256,Math.random()*360,Math.random()*9,0,7);x.fill();}
  const EL="'KM El',cursive",G='Georgia,serif',M='#24170d';x.fillStyle=M;x.textBaseline='alphabetic';
  if(tur==='defter'){x.font='600 11px KMCinzel,Cinzel,'+G;x.fillText(T16('İsim','Name'),22,30);x.fillText(T16('İniş','Down'),134,30);x.fillText(T16('Dönüş','Back'),186,30);x.fillRect(16,36,224,1);x.globalAlpha=.35;x.fillRect(126,16,1,330);x.fillRect(178,16,1,330);x.globalAlpha=1;
   [['Torgils',T16('9. gün','day 9')],['Halvdan',0],['Jorunn',0],['Asmund',0],['Yrsa',T16('3. gün','day 3')],['Bergthora',0],['Sten',0],['Gudrid',0]].forEach(([n,d],k)=>{const y=56+k*23;x.font='21px '+EL;x.fillText(n,24,y);const w=x.measureText(n).width;x.fillText('+',142,y);if(d){x.font='16px '+EL;x.fillText(d,184,y);}if(d===0){x.save();x.translate(19,y-5);x.rotate(-.03);x.fillRect(0,0,w+13,1.7);x.restore();}});}
  else{x.textAlign='center';x.font='600 9px KMCinzel,Cinzel,'+G;x.fillText(T16('KÜL KALESİ KONSEYİ','COUNCIL OF ASH KEEP'),128,30);x.font='700 21px KMCinzel,Cinzel,'+G;x.fillText(tur==='izin'?T16('GİRİŞ İZNİ','LETTER OF ENTRY'):T16('İNİŞ SENEDİ','DEED OF DESCENT'),128,55);x.fillRect(52,64,152,1);x.textAlign='left';x.font='10.5px '+G;
   const met=tur==='izin'?T16('Bu izni taşıyan Thyra ile yanındaki beş yolcu Kül Limanı’na inebilir. İsimleri inişte yazılır. Mühür kırılmışsa izin yoktur.','The bearer, Thyra, and the five travellers with her may land at Ash Harbour. Their names are written on landing. If the seal is broken there is no leave.'):T16('Bu kuyu, dışarıdan gelen maceracılara gebedir. Kimin ineceğini Konsey seçmez, yalnız yazar. I. Bu senedi imzalayana beş altın ve bir temel silah tahsis edilir. II. Mahzenden çıkan her eser Konsey’in malıdır. Bulan onu taşıyabilir ve kullanabilir. III. Teslim edilen eserin karşılığı, değerine ve sayısına göre altınla ödenir. IV. Dönmeyenin üzerindeki eserler Konsey’e kalır.','This well is with child by those who come from outside. The Council does not choose who goes down. It only writes the names. I. Whoever signs this deed is granted five gold and one basic weapon. II. Every artifact brought out of the crypt belongs to the Council. The finder may carry it and use it. III. Artifacts handed over are paid for in gold, by worth and number. IV. Artifacts on those who do not return remain with the Council.');
   let y=84,l='';for(const w of met.split(' ')){if(/^(I|II|III|IV)\.$/.test(w)&&l){x.fillText(l,26,y);y+=19;l=w;continue;}const n=l?l+' '+w:w;if(x.measureText(n).width>206){x.fillText(l,26,y);y+=14;l=w;}else l=n;}x.fillText(l,26,y);if(tur!=='izin'){x.fillText(T16('Ben,','I,'),26,326);x.fillRect(50,328,96,1);x.fillText(T16('kendi ayağımla geldim.','came on my own feet.'),150,326);}}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;t.x1110=x;return t;}
 /* deftere sıradaki satır; senede imza ve mühür */
 const yazi=o=>o.userData.p.material.map;
 function deftere(n){for(let i=S.sat||0;i<=n;i++){const ad=['Ingrid','Hroald','Vidar','Jorunn',S.ad][i];if(!ad)break;const t=yazi(S.E.defter),x=t.x1110,y=56+(8+i)*23;x.fillStyle='#1d120a';x.font="21px 'KM El',cursive";x.fillText(ad,24,y);x.fillText('+',142,y);t.needsUpdate=true;S.sat=i+1;}}
 function senede(){const t=yazi(S.E.senet),x=t.x1110;x.fillStyle='#120d09';x.font="25px 'KM El',cursive";x.textAlign='center';x.fillText(S.ad,98,324,94);x.textAlign='left';x.fillStyle='#7d1c17';x.beginPath();x.arc(208,296,20,0,7);x.fill();x.strokeStyle='#b0483c';x.lineWidth=1.5;x.beginPath();x.arc(208,296,14,0,7);x.stroke();x.fillStyle='#b0483c';for(const q of [-8,-2.5,3])x.fillRect(208+q,288,4,14);t.needsUpdate=true;}
 function esya(){const E=S.E={},m=(g,mm,x=0,y=0,z=0)=>{const o=new T.Mesh(g,mm);o.position.set(x,y,z);S.G.add(o);return o;},cy=(a,b,h,n=12)=>new T.CylinderGeometry(a,b,h,n);
  const ku=mt(0x2a1d14,.7),al=mt(0xd9932a,.34,.4),mu=mt(0x8c1f1a,.35),de=mt(0x8f979c,.35,.85),ag=mt(0x6e563f,.8);al.envMapIntensity=1.6;al.emissive=YAPIMAT1110.lin(0x3a2608);E.al=al;
  const kagit=(tur,w,h)=>{const G=new T.Group(),p=new T.Mesh(new T.PlaneGeometry(w,h,6,8),mt(0xffffff,.95,0,{cift:1,map:kagitDoku(tur)}));const a=p.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,.010*Math.sin(a.getX(i)/w*5)+.012*Math.cos(a.getY(i)/h*4));p.geometry.computeVertexNormals();G.add(p);G.userData.p=p;return G;};
  const TY=.818;E.senet=kagit('senet',.30,.42);E.senet.position.set(77.02,TY+.014,78.98);E.senet.rotation.x=-PI/2;S.G.add(E.senet);
  E.defter=kagit('defter',.34,.44);E.defter.position.set(76.60,TY+.062,78.80);E.defter.rotation.set(-PI/2,0,PI+.10);S.G.add(E.defter);{const b=m(new T.BoxGeometry(.38,.035,.48),ku,76.60,TY+.018,78.80);b.rotation.y=.10;}
  m(cy(.028,.036,.055),ku,77.24,TY+.028,78.62);m(cy(.024,.024,.02),mt(0x0a0a0c,.1),77.24,TY+.050,78.62);
  E.kese=m(new T.SphereGeometry(.07,14,10),mt(0x4a3220,.9),77.50,TY+.055,78.58);E.kese.scale.set(1,.85,1);m(cy(.022,.034,.05),mt(0x4a3220,.9),77.50,TY+.125,78.58);
  E.damga=m(cy(.022,.026,.10),mt(0x7a5a34,.5),77.60,TY+.05,79.02);
  E.altin=[];for(let i=0;i<5;i++){const c=m(cy(.0165,.0165,.0042,18),al,0,-9,0);E.altin.push(c);}
  E.kalem=(()=>{const G=new T.Group(),s=new T.Mesh(cy(.0028,.0016,.20,6),mt(0xd8cdb0,.6)),t=new T.Mesh(new T.PlaneGeometry(.034,.15,2,6),mt(0xb9ae98,.95,0,{cift:1}));s.position.y=.075;t.position.y=.125;const a=t.geometry.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i)/.075;a.setX(i,a.getX(i)*(1-.55*y*y)+.010*y*y);}G.add(s,t);S.G.add(G);G.position.set(77.26,TY+.035,78.62);G.rotation.z=.35;return G;})();
  E.izin=kagit('izin',.23,.31);{const b=new T.Mesh(cy(.021,.021,.006,16),mu);b.rotation.x=PI/2;b.position.set(.05,-.09,.008);E.izin.add(b);}S.G.add(E.izin);E.izin.visible=false;
  E.miz=['stig','birger'].map((a,i)=>{const G=new T.Group(),s=new T.Mesh(cy(.017,.019,2.05,8),ag),b=new T.Mesh(new T.ConeGeometry(.036,.27,4),de),h=new T.Mesh(cy(.022,.022,.10,8),de),f=new T.Mesh(new T.PlaneGeometry(.085,.20,2,4),mt(0x7a2a24,.95,0,{cift:1}));s.position.y=1.02;h.position.y=2.02;b.position.y=2.18;b.scale.z=.35;f.position.set(.055,1.86,0);G.add(s,b,h,f);S.G.add(G);return{g:G,ad:a,p:V(),d:V(0,1,0),ph:V(),dh:V(0,1,0),k:0};});
  /* halat: 22 parçalı tüp, yalnız yanaşırken güncellenir */
  const ip=(n)=>{const N=22,K=6,g=new T.BufferGeometry(),p=new Float32Array((N+1)*K*3),nr=new Float32Array((N+1)*K*3),I=[];for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*K+j,b=i*K+(j+1)%K;I.push(a,b,a+K,b,b+K,a+K);}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nr,3));g.setIndex(I);const o=new T.Mesh(g,E.ipm=E.ipm||mt(0x9a8560,1));o.frustumCulled=false;o.visible=false;S.G.add(o);return{o,N,K,p,nr,a:V(),b:V(),sag:.5,kur(f){for(let i=0;i<=N;i++){f(i/N,t1);f(Math.min(1,i/N+.02),t2);f(Math.max(0,i/N-.02),t3);t2.sub(t3).normalize();t3.set(0,1,0).cross(t2);if(t3.lengthSq()<1e-6)t3.set(1,0,0);t3.normalize();yk.crossVectors(t2,t3);for(let j=0;j<K;j++){const c=Math.cos(j/K*PI*2),s=Math.sin(j/K*PI*2),q=(i*K+j)*3;for(const [z,ax] of [['x',0],['y',1],['z',2]]){const w=t3[z]*c+yk[z]*s;p[q+ax]=t1[z]+w*.021;nr[q+ax]=w;}}}g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;o.visible=true;}};};
  E.halat=ip();E.halat2=ip();E.halka=m(new T.TorusGeometry(.17,.024,6,18),E.ipm,71,.52,82.1);E.halka.rotation.x=PI/2;E.halka.visible=false;}
 const zin=(h,a,b,sag)=>h.kur((u,v)=>{v.copy(a).lerp(b,u);v.y-=sag*4*u*(1-u);});
 /* ayak altı gölgesi: bütün oyuncular için tek örnekli çağrı */
 function golge(n){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.78)');g.addColorStop(.45,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(c),q=new T.PlaneGeometry(1,1);q.rotateX(-PI/2);const m=new T.InstancedMesh(q,new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,color:0,fog:false,polygonOffset:true,polygonOffsetFactor:-2}),n);m.frustumCulled=false;m.renderOrder=3;m.name='golge1110';S.G.add(m);return m;}
 const gM=new T.Matrix4(),gS=V(),gP=V();
 function golgeYaz(){const m=S.gol;if(!m)return;let n=0;const L=S.L;for(const a of L){if(!a.kok.visible||a.kok.parent!==S.G)continue;for(const y of ['l','r']){const f=a.K['foot_'+y];gP.setFromMatrixPosition(f.matrixWorld);const gy=(a.yer?a.yer(gP.x,gP.z):0),h=sik(1-(gP.y-gy-.09)*3,.25,1);gP.y=gy+.022;gM.compose(gP,q1.identity(),gS.set(.46*h+.12,1,.52*h+.12));m.setMatrixAt(n++,gM);}}m.count=n;m.instanceMatrix.needsUpdate=true;}
 /* ---------- zemin: iskele tahtası ve güverte ---------- */
 const yer=(x,z)=>z>TZ0?YG+1.5:Math.abs(x-TX)<.75&&z>TZ1?.03+(TY0+.03-.03)*(z-TZ1)/(TZ0-TZ1):0;
 /* ---------- kurulum ---------- */
 const KIM=['thyra','ingrid','hroald','vidar','jorunn','stig','birger','oddvar'],TAYFA=['skarde','tyge','toke','sunniva','aslak','mico'];
 async function kur(tam){try{await Promise.race([Promise.all([document.fonts.load("21px 'KM El'",'Jorunn'),document.fonts.load('700 21px KMCinzel','İNİŞ')]),new Promise(r=>setTimeout(r,1500))]);}catch(_){}const z=TOWN;S.G=new T.Group();S.G.name='liman1110';S.G.userData.dyn=1;S.G.userData.dyn17=1;S.G.userData.keep12=1;S.G.userData.k21=1;
  const ad=tam?[...KIM,...TAYFA]:KIM,L=await Promise.all(ad.map(a=>O.kur(a,{golge:false,yas:a==='hroald'?.3:0})));ad.forEach((a,i)=>{S.A[a]=L[i];L[i].yer=yer;S.G.add(L[i].kok);L[i].kok.traverse(n=>{if(n.isMesh)for(const m of [].concat(n.material)){if(!m.isMeshStandardMaterial)continue;m.envMap=KENT1110.gok?.env||null;m.envMapIntensity=1.05;}});});S.L=L;
  esya();S.gol=golge(L.length*2);if(!S.gemi){try{S.gemi=gemiKur(await O.yukle('gemi'));}catch(e){console.warn('1110 gemi',e);S.gemi=new T.Group();}}S.G.add(S.gemi);if(KENT1110.gok&&KENT1110.gok.kure){S.gok=KENT1110.gok.kure;S.gok.frustumCulled=false;S.gok.renderOrder=-100;S.G.add(S.gok);}z.group.add(S.G);}
 /* ---------- yürüyüş: takip eden küme ---------- */
 const SERIT={thyra:[0,0],stig:[-.95,.5],hero:[.35,1.35],ingrid:[-.75,2.1],vidar:[1.0,2.4],hroald:[-.45,3.6],jorunn:[.6,4.0],birger:[-.1,5.3]},SIRA=Object.keys(SERIT);
 function kaydir(p,k){const n=p.length;return p.map((a,i)=>{const b=p[Math.max(0,i-1)],c=p[Math.min(n-1,i+1)],d=Math.hypot(c[0]-b[0],c[1]-b[1])||1;return[a[0]-(c[1]-b[1])/d*k,a[1]+(c[0]-b[0])/d*k];});}
 const uz=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l;};
 function git(yol,yerler,hiz=1.5){S.yt=[];const T0=S.A.thyra,son=yol[yol.length-1],LT=uz([[T0.x,T0.z],...yol]),sure=LT/hiz;
  for(const ad of SIRA){const [k,ge]=SERIT[ad],a=ad==='hero'?null:S.A[ad],x=a?a.x:P.x,z=a?a.z:P.z,sp=yerler&&yerler[ad]||[son[0]+k,son[1]+ge*.6],q=kaydir(yol,k).slice(0,-1),pts=[...q,sp.slice(0,2)];while(pts.length>1&&Math.hypot(pts[0][0]-x,pts[0][1]-z)<.7)pts.shift();
   const l=uz([[x,z],...pts]),bek=ad==='thyra'?0:.25+ge*.34,h=sik(l/Math.max(2,sure-bek+ge*.35),1.15,1.95);const o={hiz:ad==='thyra'?hiz:h,son:sp[2]!=null?sp[2]:null,yavas:.8};S.yt.push({ad,t:S.t+bek+.01,pts,o});}S.varT=S.t+.5;}
 function heroGit(pts,o){const L=[[P.x,P.z],...pts],c=new T.CatmullRomCurve3(L.map(p=>V(p[0],0,p[1])),false,'centripetal'),n=Math.max(8,Math.ceil(c.getLength()/.22)),C=c.getSpacedPoints(n).map(p=>[p.x,p.z]);let l=0;const U=[0];for(let i=1;i<C.length;i++)U.push(l+=Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]));S.pyol={C,U,l,s:0,hiz:o.hiz||1.4,son:o.son,i:0};}
 function heroKare(dt){const y=S.pyol;let v=0;if(y){const kal=y.l-y.s;v=y.hiz*ss(-.05,.7,kal);v=S.pv=yak(S.pv||0,Math.max(v,kal>.02?.18:0),3.4,dt);y.s=Math.min(y.l,y.s+v*dt);if(y.U[y.i]>y.s)y.i=0;while(y.i<y.U.length-2&&y.U[y.i+1]<y.s)y.i++;const a=y.C[y.i],b=y.C[y.i+1],k=(y.s-y.U[y.i])/Math.max(1e-5,y.U[y.i+1]-y.U[y.i]);S.px=a[0]+(b[0]-a[0])*k;S.pz=a[1]+(b[1]-a[1])*k;S.pf=y.son!=null&&kal<.35?y.son:Math.atan2(b[0]-a[0],b[1]-a[1]);if(kal<.015){if(y.son!=null)S.pf=y.son;S.pyol=null;S.pv=0;}}
  if(S.i<ix('inis')){S.px=S.gx+1.9;S.pz=ZG+.7;S.pf=PI-.2;}P.x=S.px;P.z=S.pz;P.moving=v;P.face=P.face+aci(P.face,S.pf)*Math.min(1,dt*6);P.act=null;P.busy=0;P.path=null;P.hp=Math.max(P.hp,ST.maxHp);if(typeof CLK!=='undefined')CLK.kind=null;S.py=yer(P.x,P.z);}
 const hero=(x,z,f)=>{S.px=P.x=x;S.pz=P.z=z;S.pf=P.face=f;S.pyol=null;if(P.rig&&P.rig.yaw)P.rig.yaw.rotation.y=f;};
 /* ---------- yer yardımcıları ---------- */
 const oyr=(x,y,z)=>(oy,v)=>oy.kok.localToWorld(v.set(x,y,z)),sb=(x,y,z)=>(oy,v)=>v.set(x,y,z),dn=(x,y,z)=>(oy,v)=>v.set(x,y,z);
 const gemide=(a,x,z,yon,ust)=>{S.gemi.add(a.kok);a.yer=ust?GEMI1110.yerUst:GEMI1110.yer;a.koy(x,z,yon,ust?3.62:1.5);return a;},karada=(a,x,z,yon)=>{S.G.add(a.kok);a.yer=yer;a.koy(x,z,yon,yer(x,z));return a;};
 const KUZ=PI,GUN=0,DOG=PI/2,BAT=-PI/2;
 const kd=(x,y,z,x2,y2,z2)=>{cp.set(x,y,z);cb.set(x2,y2,z2);},ar=(a,b,k)=>a.map((q,j)=>q+(b[j]-q)*k),K=(a,b,c,d,k)=>{kd(...ar(a,b,k),...ar(c,d,k));};
 const ev={};
 function mizrakH(i,p,d){const m=S.E.miz[i];m.ph.set(...p);m.dh.set(...d).normalize();}
 /* nöbet yerleri: 0 Stig (kuzey), 1 Birger (güney) */
 const NB=[[80.55,79.02],[80.55,81.72]];
 function nobet(kapali){const A=S.A;karada(A.stig,NB[0][0],NB[0][1],DOG);karada(A.birger,NB[1][0],NB[1][1],DOG);mizrakDur(0,'r');mizrakDur(1,'l');if(kapali)capraz();for(const m of S.E.miz){m.p.copy(m.ph);m.d.copy(m.dh);}}
 function mizrakDur(i,el){const a=S.A[S.E.miz[i].ad],s=el==='r'?-1:1;S.E.miz[i].izle=()=>{a.kok.updateMatrixWorld(true);S.E.miz[i].ph.set(.37*s,.02,.16).applyMatrix4(a.kok.matrixWorld);S.E.miz[i].dh.set(.02*s,1,.01).transformDirection(a.kok.matrixWorld);};S.E.miz[i].izle();a.birak();const m=S.E.miz[i];a.elle(el,(oy,v)=>v.copy(m.p).addScaledVector(m.d,1.16),{f:(o,v)=>v.copy(m.d).multiplyScalar(.15).add(yk.set(0,0,1).transformDirection(a.kok.matrixWorld)),n:(o,v)=>v.set(-s,0,0).transformDirection(a.kok.matrixWorld),yerel:false,sik:.9,hizi:8,k:[.8*s,-.5,-.6]});m.el=el;}
 function capraz(){for(const i of [0,1]){const m=S.E.miz[i],a=S.A[m.ad],s=i?-1:1;m.izle=null;m.ph.set(80.86+i*.045,.95,NB[i][1]-.30*s);m.dh.set(0,.28,.96*s).normalize();a.egilH=.10;a.elle(m.el,(oy,v)=>v.copy(m.p).addScaledVector(m.d,.90),{f:(q,v)=>v.set(1,.25,0),n:(q,v)=>v.copy(m.d).multiplyScalar(s*(m.el==='r'?1:1)),yerel:false,sik:.9,k:[m.el==='l'?.8:-.8,-.6,0]});
   const o=i?'r':'l';a.elle(o,(oy,v)=>v.copy(m.p).addScaledVector(m.d,.30),{f:(q,v)=>v.set(1,.1,0),n:(q,v)=>v.copy(m.d).multiplyScalar(-1),yerel:false,sik:.9,k:[o==='l'?.8:-.8,-.6,0]});}}
 function mizrakKare(dt){if(!S.E)return;for(const m of S.E.miz){if(m.izle)m.izle();const h=m.izle?22:7;m.p.lerp(m.ph,1-Math.exp(-h*dt));m.d.lerp(m.dh,1-Math.exp(-h*dt)).normalize();m.g.position.copy(m.p);m.g.quaternion.setFromUnitVectors(Y,m.d);}}
 function kagitTut(a,y,o,p=[0,.075,.02],r=[0,0,0]){S.A[a].tut(y,o,p,r);}
 const imza=(a)=>{/* masaya eğilip yazan el */a.egilH=.72;a.elle('r',(oy,v)=>v.set(77.06+.05*Math.sin(S.t*2.1)*(S.im?1:.15)+.012*Math.sin(S.t*13),.885+.006*Math.sin(S.t*9),79.14),{f:dn(-.25,-.35,-.9),n:dn(-.35,-.9,.1),yerel:false,sik:.55}).elle('l',sb(76.80,.848,79.17),{f:dn(.15,-.1,-1),n:dn(0,-1,0),yerel:false,sik:.08});a.baksin(()=>t1.set(77.04,.83,79.0));};
 const kalemAl=a=>{const k=S.E.kalem;a.tut('r',k,[0,.03,.01],[.5,0,.4]);},kalemKoy=()=>{const k=S.E.kalem;S.G.add(k);k.position.set(77.26,.853,78.62);k.rotation.set(0,0,.35);};
 const gemiX=[104,XG];
 const bas={
  yanas(){const A=S.A;S.gx=106;S.gxH=99;S.gv=0;gemide(A.skarde,2.1,1.9,.3);gemide(A.tyge,9.2,1.25,-.2);gemide(A.toke,-2.2,2.1,0);gemide(A.sunniva,-6.1,1.0,PI/2,1);gemide(A.aslak,-7.99,0,PI/2,1);gemide(A.mico,4.9,1.7,0);
   gemide(A.thyra,3.3,1.75,0);gemide(A.ingrid,1.1,1.55,.3);gemide(A.hroald,4.2,.75,0);gemide(A.vidar,6.2,1.55,.2);gemide(A.jorunn,.2,.75,.4);
   karada(A.stig,79.6,80.2,DOG);karada(A.birger,73.6,80.4,1.2);karada(A.oddvar,77,77.75,GUN);mizrakDur(0,'r');mizrakDur(1,'r');for(const m of S.E.miz){m.p.copy(m.ph);m.d.copy(m.dh);}
   for(const a of [A.stig,A.birger,A.oddvar])a.baksin(()=>t1.set(S.gx-6,2.5,86));for(const a of [A.thyra,A.ingrid,A.hroald,A.vidar,A.jorunn,A.sunniva])a.baksin(()=>t1.set(60,6,60));S.tahta.visible=false;S.borda.visible=true;S.borda.rotation.set(0,0,0);
   A.skarde.elle('l',oyr(.24,1.02,.06),{f:[-.6,-.6,.5],n:[-1,0,-.1],sik:.3,k:[1,-.1,-.5]});S.acik=1;},
  usturma(){const A=S.A;S.gx=Math.min(S.gx,97.4);S.gxH=90.2;A.skarde.baksin(()=>t1.set(S.gx-2,0,83));A.skarde.elle('r',oyr(-.34,1.45,.44),{f:[-.1,.2,1],n:[.7,-.6,0],sik:.06});A.toke.egilH=.5;A.toke.baksin(()=>t1.set(S.gx+2,-.5,83));},
  halatat(){const A=S.A;S.gx=Math.min(S.gx,90.8);S.gxH=XG;A.skarde.birak();A.tyge.don_(-.15);A.tyge.baksin(()=>t1.set(71.6,1.2,81));for(const y of ['l','r'])A.tyge.elle(y,oyr(y==='l'?.13:-.13,1.02,.38),{f:[y==='l'?-.7:.7,-.2,.7],n:[0,1,-.2],sik:.75});A.birger.baksin(A.tyge);karada(A.birger,71.6,80.75,.95);mizrakDur(1,'r');ev.at=S.t+2.7;},
  halattut(){const A=S.A;A.tyge.birak();S.E.miz[1].izle=null;S.E.miz[1].ph.set(72.9,.035,79.75);S.E.miz[1].dh.set(-1,.004,.10).normalize();ev.at=0;ev.uc=null;ev.elde=1;const h=S.E.halat;h.b.set(71.75,1.12,81.2);A.birger.birak();
   for(const y of ['l','r'])A.birger.elle(y,oyr(y==='l'?.10:-.10,1.04,.36),{f:[y==='l'?-.8:.8,-.1,.6],n:[0,.9,-.3],sik:.85,hizi:9});A.birger.baksin(()=>t1.set(71,.6,82));ev.bag=S.t+2.6;},
  iskele(){const A=S.A;S.gx=S.gxH=XG;ev.bag=0;halatBitir();S.tahta.visible=true;S.bordaH=1;S.thH=0;S.th=-1.15;ev.gum=S.t+3.4;A.birger.egilH=0;A.birger.birak();gemide(A.mico,2.60,2.78,0);gemide(A.skarde,3.42,2.78,0);for(const a of [A.mico,A.skarde]){const b=a===A.skarde;a.egilH=b?1.02:.95;a.comelH=b?.46:.32;a.baksin(()=>t1.set(TX,.4,82.2));const c=a===A.skarde?1:-1;a.elle('l',(oy,v)=>S.tahta.localToWorld(v.set(c>0?.46:-.12,.02,.98)),{sik:.75}).elle('r',(oy,v)=>S.tahta.localToWorld(v.set(c>0?.12:-.46,.02,.98)),{sik:.75});a.oturt();}ev.brk=1;},
  inis(){const A=S.A;S.tahta.visible=true;S.th=S.thH=0;S.bordaH=1;for(const a of [A.mico,A.skarde]){a.egilH=0;a.birak();}gemide(A.skarde,4.25,1.9,-.5).baksin(A.thyra);gemide(A.mico,1.75,2.0,.5).baksin(A.ingrid);nobet(false);A.stig.koy(79.2,79.0,DOG);A.birger.koy(79.2,81.6,DOG);
   const s=[['thyra',84.05,84.0,[[84,83],[84,81],[82.0,80.35]],BAT,0],['ingrid',84.35,84.75,[[84.1,83],[84,81],[83.2,79.0]],BAT,2.4],['hroald',83.55,85.05,[[84,83.2],[84,81],[84.5,80.0]],BAT,5.0],['vidar',84.6,85.6,[[84,83.4],[84,81],[85.7,80.7]],BAT-.2,7.4],['jorunn',83.7,86.1,[[84,83.6],[84,81],[86.0,79.2]],BAT,9.2]];
   ev.in=s.map(q=>{const a=karada(S.A[q[0]],q[1],q[2],PI);a.baksin(()=>t1.set(80,1.4,79));return{a,p:q[3],son:q[4],t:S.t+.5+q[5]};});hero(84.1,86.6,PI);ev.hi=S.t+11;S.A.thyra.konusH=1;},
  toprak(){const A=S.A;ev.in=null;for(const [a,x,z,y] of [[A.thyra,82.0,80.35,BAT],[A.ingrid,83.2,79.0,BAT],[A.vidar,85.7,80.7,BAT-.2],[A.jorunn,86.0,79.2,BAT]])karada(a,x,z,y).baksin(A.hroald);karada(A.hroald,84.5,80.0,BAT).baksin(()=>t1.set(84.0,.0,79.8));A.hroald.egilH=.18;A.ingrid.don_(.9);ev.hi=0;hero(84.1,82.3,PI);},
  mizrak(){const A=S.A;A.hroald.egilH=0;A.hroald.koy(84.5,80.0,BAT);hero(83.45,81.0,BAT);for(const a of [A.ingrid,A.hroald,A.vidar,A.jorunn]){a.don_(BAT);a.baksin(A.stig);}karada(A.thyra,82.5,80.35,BAT);A.thyra.git([[81.6,80.35]],{hiz:.9,son:BAT});A.thyra.baksin(A.stig);nobet(false);ev.cap=S.t+.55;for(const a of [A.stig,A.birger])a.baksin(A.thyra);A.oddvar.koy(77,77.75,GUN);A.oddvar.baksin(()=>t1.set(82,1.5,80.4));},
  ayni(){const A=S.A;nobet(true);A.thyra.koy(81.6,80.35,BAT);A.thyra.baksin(A.stig);A.stig.baksin(A.thyra);const k=S.E.izin;k.visible=true;kagitTut('thyra','r',k,[0,.09,.02],[-.2,0,0]);A.thyra.elle('r',oyr(-.10,1.02,.20),{f:[.3,.6,.7],n:[.3,.2,-.9],sik:.5});ev.uzat=S.t+2.1;A.oddvar.koy(78.25,79.0,.3);A.oddvar.git([[78.27,80.1],[80.05,80.38]],{hiz:1.0,son:DOG});A.oddvar.baksin(A.thyra);},
  izin(){const A=S.A;ev.uzat=0;A.oddvar.koy(80.2,80.38,DOG);A.thyra.koy(81.5,80.36,BAT);A.thyra.elle('r',sb(81.05,1.10,80.42),{f:dn(-1,.25,0),n:dn(0,.3,1),yerel:false,sik:.5});A.oddvar.elle('r',sb(80.76,1.10,80.42),{f:dn(1,.25,0),n:dn(0,.3,-1),yerel:false,sik:.35});A.thyra.baksin(A.oddvar);A.oddvar.baksin(()=>t1.set(80.9,1.15,80.4));ev.al=S.t+1.5;ev.kaldir=S.t+3.2;},
  sayim(){const A=S.A;ev.al=ev.kaldir=0;izinOddvar();A.oddvar.koy(80.2,80.38,DOG);A.thyra.birak();A.thyra.baksin(A.oddvar);A.oddvar.elle('r',oyr(-.10,1.16,.36),{f:[.2,.75,.6],n:[.2,.5,-.8],sik:.6});A.oddvar.elle('l',oyr(.10,1.10,.34),{f:[-.2,.75,.6],n:[-.2,.5,-.8],sik:.6});ev.say=S.t+2.6;},
  gec(){const A=S.A;A.oddvar.baksin(A.stig);A.oddvar.elle('l',oyr(.32,1.20,.32),{f:[.4,.5,.7],n:[.3,-.5,-.6],sik:.08});ev.ac=S.t+1.3;},
  ingrid(){const A=S.A;S.E.izin.visible=false;masada('ingrid');},ingrid2(){A2('ingrid');},hroald(){masada('hroald');S.A.hroald.elle('r',oyr(-.19,1.04,.31),{f:[.5,.2,.7],n:[.5,.3,-.7],sik:.2});},hroald2(){A2('hroald',1);},vidar(){masada('vidar');S.A.vidar.elle('r',sb(77.26,.848,79.20),{f:dn(-.2,-.1,-1),n:dn(0,-1,0),yerel:false,sik:.2}).egilH=.55;},vidar2(){A2('vidar');},jorunn(){masada('jorunn');},
  jorunn2(){const A=S.A;A.oddvar.koy(76.90,78.14,GUN);A.oddvar.egilH=.60;A.oddvar.baksin(()=>t1.set(76.64,.86,78.86));A.oddvar.elle('l',(oy,v)=>v.set(76.84-.04*ss(1.0,2.2,S.u)+.008*Math.sin(S.t*.8),.900,78.72),{f:dn(-.55,-.35,.75),n:dn(-.2,-.95,-.2),yerel:false,sik:.35}).elle('r',sb(76.62,.848,78.47),{f:dn(.1,-.1,1),n:dn(0,-1,0),yerel:false,sik:.15});A.oddvar.oturt();},
  jorunn3(){const A=S.A;A.oddvar.egilH=0;A.oddvar.birak();A.oddvar.baksin(A.jorunn,2);A.jorunn.baksin(A.oddvar,2.2);ev.im=S.t+3.2;},
  siradaki(){masada('hero');const A=S.A;A.oddvar.egilH=.26;A.oddvar.baksin(()=>t1.copy(camera.position),2);A.oddvar.elle('r',sb(76.84,.848,78.48),{f:dn(.15,-.1,1),n:dn(0,-1,0),yerel:false,sik:.15}).elle('l',sb(77.18,.848,78.48),{f:dn(-.1,-.1,1),n:dn(0,-1,0),yerel:false,sik:.18});A.oddvar.oturt();},
  senet(){S.A.oddvar.baksin(()=>t1.copy(camera.position),2);S.bekle=true;if(typeof SENET1110!=='undefined')SENET1110.ac(imzalandi);else imzalandi(P.name);},
  altin(){masada('hero');const A=S.A;S.E.altin.forEach((c,i)=>{c.visible=true;c.position.set(0,-9,0);});ev.pr=[0,1,2,3,4].map(i=>S.t+.9+i*1.25);S.pi=-1;A.oddvar.egilH=.45;A.oddvar.baksin(()=>t1.set(77.2,.84,79.0));A.oddvar.elle('r',sb(76.84,.848,78.48),{f:dn(.15,-.1,1),n:dn(0,-1,0),yerel:false,sik:.15});A.oddvar.oturt();A.oddvar.elle('l',(oy,v)=>{const k=S.t-(REPt()+.9),n=Math.floor(k/1.25),f=(k/1.25)-n;if(k<-.4||n>4)return v.set(77.46,.95,78.60);const h=n<0?0:f<.32?1:f<.62?1-ss(.32,.62,f):ss(.72,.98,f);return v.set(77.46+(altX(Math.min(4,Math.max(0,f<.62?n:n+1)))-77.46)*h,.875+.08*(1-h)+.08*Math.sin(PI*sik(h)),78.60+.26*h);},{f:dn(-.10,-.55,.8),n:dn(-.1,-.75,-.6),yerel:false,sik:.62,hizi:9});},
  silah(){silahVer();},
  defter(){const A=S.A;masada('hero');S.E.altin.forEach(c=>c.visible=false);A.oddvar.egilH=.5;A.oddvar.donHed=-.25;kalemAl(A.oddvar);A.oddvar.baksin(()=>t1.set(76.55,.84,78.9));A.oddvar.elle('r',(oy,v)=>v.set(76.75-.045*sik(S.u/2.6)+.006*Math.sin(S.t*9),.935+.004*Math.sin(S.t*11),78.63),{f:dn(-.35,-.35,.85),n:dn(-.4,-.85,-.1),yerel:false,sik:.55});A.oddvar.elle('l',sb(77.12,.848,78.48),{f:dn(-.1,-.1,1),n:dn(0,-1,0),yerel:false,sik:.1});A.oddvar.oturt();setTimeout(()=>S.on&&deftere(4),900);ev.bk=S.t+3.4;},
  kapi(){const A=S.A;ev.bk=0;kalemKoy();A.oddvar.egilH=A.oddvar.donHed=0;A.oddvar.birak();A.oddvar.koy(77,78.05,GUN);yerles();A.oddvar.baksin(A.thyra);ev.gos=S.t+2.6;A.thyra.baksin(A.oddvar);},
  yuru(){const A=S.A;S.acik=1;yerles();A.oddvar.birak();A.oddvar.baksin(()=>t1.set(P.x,1.4,P.z));for(const i of [0,1])tasi(i);A.thyra.birak();A.thyra.baksin(null);
   git([[69.5,80.6],[66.4,78.4],[66,74.5],[65.9,68.5],[64.2,64.6],[60.5,64]]);ev.don=S.t+1.6;},
  rihtim(){},
  ev(){git([[52,64],[43,64],[37.4,62.6],[34.4,59.8],[34,56.4]],{thyra:[34.1,55.6,2.5],stig:[32.0,56.0,KUZ+.4],hero:[34.5,58.0,KUZ],ingrid:[33.1,57.9,KUZ+.2],vidar:[35.7,58.2,KUZ-.2],hroald:[33.7,59.4,KUZ],jorunn:[35.0,59.5,KUZ-.1],birger:[34.0,60.7,KUZ]});},
  surkapi(){const A=S.A;for(const a of [A.stig,A.ingrid,A.vidar,A.hroald,A.jorunn,A.birger])a.baksin(A.thyra);A.thyra.baksin(()=>S.t%7<3.4?t1.set(34,5,51.2):t1.set(P.x,1.5,P.z));A.thyra.elle('l',oyr(.42,1.62,-.10),{f:[.35,.75,-.35],n:[-.3,-.3,-.9],sik:.1});},
  neyekarsi(){const A=S.A;A.thyra.birak();A.thyra.baksin(A.vidar);A.vidar.elle('r',oyr(-.28,1.10,.32),{f:[-.2,.5,.8],n:[.1,.9,-.2],sik:.15});for(const a of [A.stig,A.ingrid,A.hroald,A.jorunn])a.baksin(A.vidar);},
  cikana(){const A=S.A;A.vidar.birak();A.thyra.baksin(A.vidar,2);A.thyra.yuz.kasH=.5;for(const a of [A.stig,A.ingrid,A.hroald,A.jorunn,A.vidar])a.baksin(A.thyra);},
  iceri(){const A=S.A;A.thyra.yuz.kasH=0;for(const a of S.L)a.baksin(null);git([[34,53],[34,49],[33.6,46],[33,43.6]],{thyra:[33,42.6,GUN+.2],stig:[30.9,43.3,.6],hero:[33.3,45.1,KUZ],ingrid:[31.8,45.0,KUZ+.2],vidar:[34.6,45.3,KUZ-.3],hroald:[32.4,46.4,KUZ],jorunn:[33.9,46.6,KUZ-.1],birger:[33.0,47.7,KUZ]});},
  carsi(){const A=S.A;for(const a of S.L)a.baksin(A.thyra);A.thyra.baksin(()=>S.u<4.4?t1.set(16,2,44):t1.set(46,2,44));A.thyra.elle('r',oyr(-.52,1.36,.36),{f:[-.85,.1,.5],n:[.2,-.8,.4],sik:.1});ev.sag=S.t+4.4;},
  ustalar(){const A=S.A;ev.sag=0;A.thyra.birak();for(const a of S.L)a.baksin(null);git([[32.2,40],[31.6,37],[31.2,35.6]],{thyra:[31.2,34.4,GUN],stig:[28.5,35.3,.8],hero:[31.1,36.9,KUZ],ingrid:[29.6,36.8,KUZ+.2],vidar:[32.5,37.1,KUZ-.3],hroald:[30.2,38.2,KUZ],jorunn:[31.8,38.4,KUZ-.1],birger:[31,39.5,KUZ]},1.4);ev.goster=S.t+4.6;},
  saray(){const A=S.A;ev.goster=0;A.thyra.birak();A.thyra.don_(KUZ-.25);A.thyra.elle('r',oyr(-.12,1.66,.50),{f:[-.05,.45,.9],n:[.9,-.3,0],sik:.12});for(const a of S.L)a.baksin(()=>t1.set(30,18,-6),1.8);},
  kuyu(){const A=S.A;A.thyra.birak();for(const a of S.L)a.baksin(()=>t1.set(30,.4,26),2.4);git([[30.9,33.4]],KS,1.2);},
  agabey(){const A=S.A;for(const a of S.L)a.baksin(()=>t1.set(30,.2,26),2);A.thyra.baksin(()=>S.u<4.6?t1.set(29.6,.2,27.5):t1.set(P.x,1.55,P.z),2);A.thyra.yuz.kasH=.45;ev.gul=S.t+5;},
  hazir(){const A=S.A;A.thyra.yuz.kasH=0;A.thyra.yuz.gulusH=.25;A.thyra.don_(2.0);A.thyra.baksin(()=>t1.set(P.x,1.55,P.z),2.2);A.thyra.elle('l',oyr(.30,1.12,.32),{f:[.3,.25,.9],n:[0,.9,.1],sik:.15});ev.ind=S.t+3;}
 };
 const KS={thyra:[28.6,32.1,KUZ-.35],stig:[25.3,33.2,2.4],hero:[30,32.8,KUZ],ingrid:[27.0,33.3,KUZ+.3],vidar:[31.7,33.3,KUZ-.3],hroald:[28.5,34.4,KUZ+.1],jorunn:[33.3,34.2,KUZ-.5],birger:[34.9,35.4,-2.4]};
 const altX=i=>77.225+i*.045,REPt=()=>S.bt;
 function tasi(i){const m=S.E.miz[i];mizrakDur(i,'r');void m;}
 function izinOddvar(){if(ev.iz)return;ev.iz=1;kagitTut('oddvar','r',S.E.izin,[0,.09,.02],[-.2,0,0]);}
 function halatBitir(){const h=S.E.halat;ev.elde=0;S.E.halka.visible=true;t1.set(12.0,3.9,.6);S.gemi.localToWorld(t1);h.a.copy(t1);h.b.set(71.1,.55,82.15);zin(h,h.a,h.b,.35);t1.set(-10.9,3.2,1.9);S.gemi.localToWorld(t1);const k=S.E.halat2;k.a.copy(t1);k.b.set(98,.55,82.1);zin(k,k.a,k.b,.3);}
 /* masadaki sıra: konuşan masada, ötekiler beklerken */
 const SR=['ingrid','hroald','vidar','jorunn','hero'];
 function masada(kim){const A=S.A,n=SR.indexOf(kim);deftere(n-1);const bek=[[79.35,80.75],[80.35,81.25],[81.4,80.7],[82.4,81.2]],gec_=[[74.4,80.4],[73.4,79.3],[72.4,80.6],[73.2,81.6]];
  SR.forEach((s,i)=>{const p=i===n?[77.02,79.62,KUZ]:i>n?[...bek[i-n-1],BAT]:[...gec_[i],DOG-.2];if(s==='hero')hero(...p);else{const a=A[s];if(Math.hypot(a.x-p[0],a.z-p[1])>.05||a.yol){karada(a,...p);}a.birak();a.egilH=0;a.baksin(i===n?A.oddvar:i<n?()=>t1.set(77,1.4,79.4):A.oddvar);}});
  karada(A.thyra,74.9,81.6,DOG-.5).baksin(()=>t1.set(77,1.4,79.6));A.thyra.birak();nobet(false);A.stig.koy(80.9,78.8,DOG);A.birger.koy(72.0,78.6,1.1);mizrakDur(0,'r');mizrakDur(1,'r');for(const m of S.E.miz){m.p.copy(m.ph);m.d.copy(m.dh);}
  karada(A.oddvar,77,78.14,GUN).baksin(kim==='hero'?(()=>t1.copy(camera.position)):A[kim]);A.oddvar.birak();A.oddvar.egilH=0;kalemKoy();for(const a of S.L)a.oturt();}
 function A2(kim,parmak){const a=S.A[kim];if(!parmak)kalemAl(a);S.im=1;imza(a);if(parmak){a.elle('r',(oy,v)=>v.set(77.05,.838+.05*(1-ss(1.6,2.0,S.u)+ss(3.0,3.4,S.u)),79.13),{f:dn(-.1,-.5,-.85),n:dn(-.1,-.9,.4),yerel:false,sik:.55});a.elle('l',null);}S.A.oddvar.egilH=.14;S.A.oddvar.baksin(a);S.A.oddvar.elle('r',sb(76.86,.850,78.47),{f:dn(.25,-.2,.95),n:dn(0,-1,0),yerel:false,sik:.45});}
 /* imzadan sonra herkes yürüyüşe dizilir */
 const DIZ={thyra:[74.6,81.0,DOG],stig:[73.0,79.2,DOG],ingrid:[75.9,81.5,KUZ],hroald:[78.6,81.3,KUZ],vidar:[77.9,80.75,KUZ],jorunn:[79.7,80.9,KUZ+.3],birger:[81.2,80.2,BAT],hero:[76.9,80.25,KUZ]};
 function yerles(){for(const k in DIZ)if(k==='hero')hero(...DIZ[k]);else{const a=karada(S.A[k],...DIZ[k]);a.egilH=0;a.birak();a.baksin(S.A.oddvar);}for(const i of [0,1]){mizrakDur(i,'r');const m=S.E.miz[i];m.p.copy(m.ph);m.d.copy(m.dh);}for(const a of S.L)a.oturt();for(const k of ['stig','birger'])S.A[k].el.r.w=1;}
 /* oyuncunun başlangıç silahı: aynı model önce Oddvar'ın elinde */
 function silahKur(){if(S.sil||!P.rig||!P.rig.weapon)return;const w=P.rig.weapon.clone(true),G=new T.Group();w.position.set(0,0,0);w.rotation.set(0,0,0);w.scale.setScalar(BOY172?.P||1.1);w.visible=true;w.traverse(o=>{o.visible=true;o.layers.set(0);if(o.isMesh)o.material=[].concat(o.material).map(m=>{const n=m.clone();if(n.color)n.color.multiplyScalar(.42);if(n.isMeshStandardMaterial){n.metalness=Math.max(n.metalness,.55);n.roughness=Math.min(n.roughness,.5);}else if(n.isMeshPhongMaterial){n.shininess=60;n.specular&&n.specular.setRGB(.5,.42,.34);}S.silM=(S.silM||[]).concat(n);return n;})[0];});G.add(w);const b=new T.Box3().setFromObject(G),s=b.getSize(V()),c=b.getCenter(V());w.position.sub(c);const I=new T.Group();I.add(G);if(s.y>=s.x&&s.y>=s.z)G.rotation.z=PI/2;else if(s.z>s.x)G.rotation.y=PI/2;S.silL=Math.max(s.x,s.y,s.z);S.sil=I;S.G.add(I);}
 function silahVer(){const A=S.A;masada('hero');S.E.altin.forEach((c,i)=>c.position.set(altX(i),.822,78.90));silahKur();if(S.sil)S.sil.visible=true;ev.ver=S.t+5.2;A.oddvar.egilH=.1;A.oddvar.baksin(()=>S.u<2.4?t1.set(77,.9,78.8):t1.copy(camera.position),2.6);
  const pz=(x)=>(oy,v)=>{silahYer(t2);return v.copy(t2).add(yk.set(x,-.02,0));};A.oddvar.elle('l',pz(.24),{f:dn(-.1,.15,1),n:dn(0,1,0),yerel:false,sik:.6,hizi:7}).elle('r',pz(-.24),{f:dn(.1,.15,1),n:dn(0,1,0),yerel:false,sik:.6,hizi:7});}
 const silahYer=v=>{const k=ss(.6,2.4,S.u),g=ss(3.0,4.6,S.u);return v.set(77,.62+.54*k+.02*g,78.27+.17*k+.42*g);};
 function imzalandi(ad){const M=P.s1110||(P.s1110={});S.bekle=false;S.ad=ad||P.name;P.name=S.ad;senede();if(M.st!=='yol'&&M.st!=='bitti'){P.gold=Math.max(0,P.gold||0)+5;const w=M.w;if(w&&!P.eq.weapon)P.eq.weapon=w;delete M.w;M.st='yol';}try{calcStats();buildPlayerRig();}catch(e){console.warn('1110 silah',e);}/* web betası: imza gerçek ilerlemedir, buluta yazılsın */try{dispatchEvent(new Event('ash-cloud-advance145'));}catch(e){}try{save();}catch(e){}gir(ix('altin'));}
 const heroSilah=g=>{const r=P.rig;if(!r)return;for(const k of ['weapon','shield','weaponL10','book2'])if(r[k])r[k].scale.setScalar(g?1:.0001);};
 /* ---------- olaylar ---------- */
 function olay(dt){const A=S.A,t=S.t;
  /* gemi: yaklaşırken yavaşlar, taşa değince geri teper */
  if(S.gx!=null){const d=S.gxH-S.gx;S.gx=yak(S.gx,S.gxH,.42,dt);void d;}const G=S.gemi,sal=S.gx>XG+.3?1:.55;G.position.set(S.gx??XG,YG+Math.sin(t*.8)*.035*sal,ZG+.02*Math.sin(t*.6));G.rotation.set(Math.sin(t*.7)*.011*sal,PI,Math.sin(t*.53+1)*.006*sal);G.updateMatrixWorld(true);
  S.borda.rotation.x=yak(S.borda.rotation.x,S.bordaH?2.9:0,3,dt);S.borda.visible=S.borda.rotation.x<2.6;
  /* iskele tahtası: üst ucu gemide, alt ucu taşta */
  if(S.tahta.visible){S.thv=Math.min(.62,(S.thv||0)+dt*(S.th<-.5?.35:1.3));S.th=Math.min(0,(S.th||0)+(S.th<-.001?S.thv*dt:0));if(S.th===0)S.thv=0;t1.set(TX,TY0+.02,TZ0+.1);G.worldToLocal(t1);S.tahta.position.copy(t1);const L=TZ0+.1-TZ1,a=Math.atan2(TY0-.02,L);S.tahta.rotation.x=a+(S.th||0);S.tahta.updateMatrixWorld(true);}
  if(ev.brk&&S.th>-1.0){ev.brk=0;for(const a of [A.mico,A.skarde]){a.birak();a.egilH=a.comelH=0;}}
  if(ev.gum&&t>ev.gum){ev.gum=0;try{sfx('door');}catch(_){}}
  if(KENT1110.su){const g=KENT1110.su.material.uniforms.gem.value;g.set(S.gx??XG,ZG,1,1);}
  const h=S.E.halat;if(ev.at){const k=(t-ev.at)/1.35;t1.set(9.5,2.6,2.2);G.localToWorld(t1);h.a.copy(t1);if(k<0){for(const y of ['l','r'])A.tyge.elle(y,oyr((y==='l'?.13:-.13)-.25*ss(-.7,-.2,k),1.02+.18*ss(-.7,-.2,k),.38-.35*ss(-.7,-.2,k)+.52*ss(-.18,0,k)),{f:[y==='l'?-.7:.7,.2,.7],n:[0,1,-.2],sik:k>-.02?.05:.75,hizi:12});A.tyge.elYeri('r',h.b);zin(h,h.a,h.b,.25);}
   else{const q=sik(k);if(!ev.uc){ev.uc=h.b.clone();for(const y of ['l','r'])A.birger.elle(y,oyr(y==='l'?.16:-.16,1.34,.46),{f:[y==='l'?-.4:.4,.6,.7],n:[y==='l'?-.7:.7,0,-.5],sik:.1,hizi:5});S.E.miz[1].izle=null;S.E.miz[1].ph.set(72.9,.035,79.75);S.E.miz[1].dh.set(-1,.004,.10).normalize();}h.b.copy(ev.uc).lerp(t2.set(71.95,1.32,81.15),q);h.b.y+=2.1*4*q*(1-q)*.5;zin(h,h.a,h.b,.2+.9*q);}}
  if(ev.elde){t1.set(9.5,2.6,2.2);G.localToWorld(t1);h.a.copy(t1);A.birger.elYeri('l',t1);A.birger.elYeri('r',t2);h.b.copy(t1).add(t2).multiplyScalar(.5);if(ev.bag&&t>ev.bag){if(!ev.bg2){ev.bg2=1;A.birger.git([[71.05,81.38]],{hiz:.9,son:GUN});}const u=t-ev.bag;if(u>1.0){A.birger.egilH=.75;for(const [y,f] of [['l',0],['r',PI]])if(!A.birger['b_'+y]){A.birger['b_'+y]=1;A.birger.elle(y,(oy,v)=>v.set(71+.21*Math.cos(S.t*3.2+f),.60,82.1+.17*Math.sin(S.t*3.2+f)-.10),{f:dn(0,-.45,.9),n:dn(0,-.9,-.3),yerel:false,sik:.8});}if(u>2.2)S.E.halka.visible=true;}}zin(h,h.a,h.b,.55);}
  if(ev.in)for(const q of ev.in)if(q.t&&t>q.t){q.t=0;q.a.git(q.p,{hiz:1.12,son:q.son,yavas:.7});}
  if(ev.hi&&t>ev.hi){ev.hi=0;heroGit([[84.05,83.2],[84,81.2]],{hiz:1.2,son:PI});}
  if(ev.hg&&t>ev.hg){ev.hg=0;heroGit([[84,81.4],[83.45,81.0]],{hiz:1.1,son:BAT});}
  if(ev.cap&&t>ev.cap){ev.cap=0;capraz();try{sfx('block');}catch(_){}}
  if(ev.uzat&&t>ev.uzat){ev.uzat=0;A.thyra.elle('r',sb(80.97,1.10,80.42),{f:dn(-1,.25,0),n:dn(0,.3,1),yerel:false,sik:.5,hizi:3});}
  if(ev.al&&t>ev.al){ev.al=0;izinOddvar();A.oddvar.elle('r',null);A.oddvar.elle('r',sb(80.74,1.14,80.40),{f:dn(.8,.5,0),n:dn(-.3,.3,-.8),yerel:false,sik:.6});A.thyra.elle('r',null);}
  if(ev.kaldir&&t>ev.kaldir){ev.kaldir=0;A.oddvar.don_(BAT-.42);A.oddvar.elle('r',sb(79.86,1.66,80.02),{f:dn(-.2,.97,-.1),n:dn(.9,0,.35),yerel:false,sik:.6,hizi:2.4});A.oddvar.baksin(()=>t1.set(79.84,1.80,80.02));}
  if(ev.say&&t>ev.say){const s=[A.ingrid,A.hroald,A.vidar,A.jorunn];const n=Math.floor((t-ev.say)/.85);if(n!==ev.sn){ev.sn=n;A.oddvar.baksin(n<4?s[n]:n===4?()=>t1.set(P.x,1.6,P.z):A.thyra,4.5);}if(n>5)ev.say=0;}
  if(ev.ac&&t>ev.ac){ev.ac=0;for(const a of [A.stig,A.birger])a.egilH=0;mizrakDur(0,'r');mizrakDur(1,'l');for(const i of [0,1])S.E.miz[i].izle();A.oddvar.birak();A.oddvar.git([[78.27,80.2],[78.27,78.9]],{hiz:1.05});}
  if(ev.im&&t>ev.im){ev.im=0;A2('jorunn');}
  if(ev.pr&&S.pi<5){const k=(t-S.bt-.9)/1.25;for(let i=0;i<5;i++){const c=S.E.altin[i];if(k>=i+.60){if(c.position.y<0||c.position.y>.83){c.position.set(altX(i),.822,78.90);S.pi=i;try{sfx('coin');}catch(_){}}}else if(k>=i-.10&&k<i+.60&&i===Math.max(0,Math.floor(k+.1))){A.oddvar.elYeri('l',t1);c.position.copy(t1);c.position.y-=.02;c.position.z+=.03;if(c.position.y<=.83)c.position.y=.831;}}}
  if(S.sil&&S.sil.visible){silahYer(t1);S.sil.position.copy(t1);S.sil.rotation.set(.1,Math.sin(S.t*.8)*.02,0);if(ev.ver&&t>ev.ver){ev.ver=0;S.sil.visible=false;S.verildi=1;heroSilah(1);A.oddvar.birak();try{sfx('equip');}catch(_){}}}
  if(!S.verildi&&S.i>=ix('altin')&&S.i<=ix('silah'))heroSilah(0);
  if(ev.bk&&t>ev.bk){ev.bk=0;A.oddvar.egilH=.08;A.oddvar.donHed=0;A.oddvar.baksin(()=>t1.copy(camera.position),2);}
  if(ev.gos&&t>ev.gos){ev.gos=0;A.oddvar.elle('r',oyr(-.50,1.30,.40),{f:[-.8,.15,.6],n:[.2,-.8,.4],sik:.1});}
  if(ev.don&&t>ev.don){ev.don=0;A.thyra.baksin(()=>t1.set(P.x,1.5,P.z));setTimeout(()=>{if(S.on&&S.i===ix('yuru'))S.A.thyra.baksin(null);},2400);}
  if(ev.sag&&t>ev.sag){ev.sag=0;A.thyra.elle('r',null).elle('l',oyr(.52,1.36,.36),{f:[.85,.1,.5],n:[-.2,-.8,.4],sik:.1});}
  if(ev.goster&&t>ev.goster&&A.thyra.vardi){ev.goster=0;A.thyra.elle('r',oyr(-.50,1.42,-.18),{f:[-.7,.35,-.6],n:[.2,-.8,.4],sik:.1});for(const a of S.L)if(a!==A.thyra)a.baksin(A.thyra);}
  if(ev.gul&&t>ev.gul){ev.gul=0;A.thyra.don_(2.4);A.thyra.yuz.gulusH=.35;}
  if(ev.ind&&t>ev.ind){ev.ind=0;A.thyra.elle('l',null);}
  if(S.yt)for(const y of S.yt)if(y.t&&t>=y.t){y.t=0;if(y.ad==='hero')heroGit(y.pts,y.o);else S.A[y.ad].git(y.pts,y.o);}}
 const varildi=()=>!S.yt||S.yt.every(y=>!y.t&&(y.ad==='hero'?!S.pyol:S.A[y.ad].vardi));
 /* ---------- kamera ---------- */
 const orta=(v,k=.5)=>{const a=S.A.thyra;return v.set(a.x+(P.x-a.x)*k,0,a.z+(P.z-a.z)*k);};
 let od=V(),odH=V();
 function ustten(az,yuk,uzk,fov,on=1.2){orta(odH,.55);const a=S.A.thyra;if(!a.vardi){odH.x+=Math.sin(a.yon)*on;odH.z+=Math.cos(a.yon)*on;}if(!S.od0){od.copy(odH);S.od0=1;S.kz=[az,yuk,uzk];}od.lerp(odH,1-Math.exp(-1.7*S.dt));const z=S.kz;z[0]=yak(z[0],az,.8,S.dt);z[1]=yak(z[1],yuk,.8,S.dt);z[2]=yak(z[2],uzk,.8,S.dt);const A=z[0]*PI/180,E=z[1]*PI/180;cp.set(od.x+Math.sin(A)*Math.cos(E)*z[2],1+Math.sin(E)*z[2],od.z+Math.cos(A)*Math.cos(E)*z[2]);cb.set(od.x,1,od.z);return fov;}
 const bas_=(a,v)=>a.basYeri(v);
 const CEK={
  yanas(k){K([70.5,5.6,78.2],[72.5,4.2,78.8],[96,2.6,87],[91,2.4,86.4],e(k));return 40;},
  usturma(k){K([80.6,1.15,81.7],[80.0,1.35,81.4],[86.5,1.7,84.0],[84.5,2.0,84.2],e(k));el(1);return 48;},
  halatat(k){K([70.0,1.85,79.3],[69.9,1.75,79.45],[77.2,2.5,84.6],[75.6,2.0,83.4],e(k));el(2);return 46;},
  halattut(k){K([69.3,1.45,81.95],[69.2,1.15,82.1],[71.7,1.42,81.0],[71.2,1.05,81.5],e(k*1.3));el(3);return 40;},
  iskele(k){K([87.2,1.7,80.3],[86.8,1.5,80.1],[83.9,.7,82.9],[83.8,.5,82.2],e(k));el(4);return 40;},
  inis(k){K([80.9,1.75,79.4],[81.3,1.6,78.7],[84.2,1.35,83.2],[84.2,1.15,81.3],e(k));el(5);return 41;},
  toprak(k){const a=S.A.hroald;K([82.62,1.42,80.95],[82.70,1.55,80.85],[84.45,1.50,80.0],[84.45,1.66,80.0],e(k));el(6);return 33;},
  mizrak(k){K([83.3,1.95,81.35],[83.1,1.9,81.2],[80.7,1.32,80.0],[80.7,1.36,80.1],e(k));el(7);return 44;},
  ayni(k){K([80.98,1.66,79.05],[81.02,1.62,79.2],[81.74,1.50,80.32],[81.74,1.50,80.32],e(k));el(8);return 37;},
  izin(k){const u=S.u;if(u<3.0){K([81.75,1.62,78.65],[81.62,1.55,78.85],[80.85,1.26,80.4],[80.85,1.24,80.4],e(u/3));el(9);return 40;}K([78.87,1.60,80.98],[79.05,1.62,80.86],[80.03,1.64,80.2],[80.03,1.66,80.2],e((u-3)/5));el(9);return 34;},
  sayim(k){K([80.80,1.62,81.32],[80.76,1.60,81.22],[80.22,1.50,80.36],[80.22,1.52,80.36],e(k));el(10);return 44;},
  gec(k){K([83.4,2.5,81.2],[83.2,2.3,81.0],[80.0,1.2,80.2],[79.6,1.2,80.1],e(k));el(11);return 44;},
  ingrid(k){return yolcu('ingrid',k);},ingrid2(k){return katip(k);},hroald(k){return yolcu('hroald',k);},hroald2(k){K([77.66,1.36,78.62],[77.54,1.26,78.70],[77.02,.98,79.22],[77.03,.90,79.14],e(k));el(12);return 38;},vidar(k){return yolcu('vidar',k);},vidar2(k){return katip(k);},jorunn(k){return yolcu('jorunn',k);},
  jorunn2(k){K([76.02,1.46,78.30],[76.16,1.36,78.38],[76.66,.90,78.80],[76.64,.88,78.83],e(k*1.3));el(13,.4);return 40;},jorunn3(k){return yolcu('jorunn',k,-3);},
  siradaki(k){const q=e((S.u-4.0)/2.4);K([77.10,1.66,80.0],[77.04,1.60,79.56],[77,1.60,78.0],[77.02,.82,78.96],q);el(14,.7*(1-q)+.2);return 40-4*q;},
  senet(){kd(77.04,1.60,79.56,77.02,.82,78.96);el(14,.2);return 36;},
  altin(k){K([77.30,1.45,79.55],[77.26,1.30,79.42],[77.24,.90,78.85],[77.26,.86,78.92],e(k));el(15,.5);return 36;},
  silah(k){const u=S.u;if(u<5.0){K([77.55,1.62,80.0],[77.45,1.58,79.95],[77,1.22,78.3],[77,1.25,78.5],e(u/5));el(16,.6);return 40;}K([75.2,1.55,78.9],[75.1,1.5,78.7],[77.0,1.15,79.75],[77.0,1.2,79.75],e((u-5)/3.4));el(16,.6);return 38;},
  defter(k){const u=S.u;if(u<3.3){K([76.34,1.40,78.02],[76.42,1.28,78.14],[76.62,.88,78.76],[76.63,.88,78.74],e(u/3.3));el(17,.4);return 34;}K([77.0,1.62,79.95],[76.97,1.62,79.80],[77,1.56,78.0],[77,1.57,78.0],e((u-3.3)/4));el(17,.7);return 33;},
  kapi(k){K([79.6,2.3,83.4],[79.0,2.9,83.8],[76.6,1.2,79.6],[76.0,1.2,79.4],e(k));el(18);return 46;},
  yuru(){return ustten(20,50,17,34,2);},rihtim(){return ustten(8,56,17.5,34,2.4);},ev(){return ustten(-10,52,16,34,2.4);},
  surkapi(k){return ustten(6,34,12.5,34,0);},neyekarsi(){return ustten(24,30,9.5,32,0);},cikana(){return ustten(-14,24,8.2,30,0);},
  iceri(){return ustten(0,58,18,34,2);},carsi(){return S.u<4.4?ustten(38,40,15,38,0):ustten(-38,40,15,38,0);},ustalar(){return ustten(0,46,19,40,3);},
  saray(k){const q=e(k*1.25);S.od0=0;K([31.8,3.0,43.8],[31.6,5.4,46.8],[30.4,4.2,28],[30.2,12.5,4],q);return 40+6*q;},
  kuyu(k){S.od0=0;K([23.2,9.4,39.8],[25.2,7.0,37.6],[29.8,.6,28.8],[29.9,.2,27.6],e(k));return 40;},
  agabey(k){S.od0=0;K([30.15,1.74,33.05],[30.0,1.72,32.95],[28.62,1.52,32.08],[28.62,1.54,32.08],e(k));el(20,.6);return 37;},
  hazir(k){/* oyun kamerasına iner */const q=e((S.u-2.6)/5.6);K([30.0,1.72,32.95],[30.0,1.72,32.95],[28.62,1.54,32.08],[28.62,1.54,32.08],0);if(S.u<2.6){el(20,.6);return 37;}
   if(!S.ok)S.ok=1;const a=cp.clone(),b=cb.clone();oyunKam(t2,t3);/* yay çizerek yüksel: kişilerin içinden geçme */const m=V(32.6,6.2,36.4);const u=1-q;cp.set(u*u*a.x+2*u*q*m.x+q*q*t2.x,u*u*a.y+2*u*q*m.y+q*q*t2.y,u*u*a.z+2*u*q*m.z+q*q*t2.z);cb.copy(b).lerp(t3,q);return 37+3*q;}
 };
 const yolcu=(ad,k,az=0)=>{const a=S.A[ad];K([76.35,1.62,78.0],[76.45,1.60,78.15],[77.02,1.50,79.78],[77.02,1.52,79.78],e(k));void a;el(21,.7);return 34+az;},katip=k=>{K([77.98,1.74,80.25],[77.84,1.70,80.12],[77,1.22,78.35],[77,1.26,78.3],e(k));el(22,.7);return 40;};
 /* oyunun kendi kamerası: iç sarmalayıcının bu karede hesapladığı poz */
 const ok_={p:V(),b:V(),f:40};function oyunKam(p,b){p.copy(ok_.p);b.copy(ok_.b);}
 {const _uc=updateCamera;updateCamera=function(dt,snap){const r=_uc.apply(this,arguments);if(!S.on||MODE!=='play'||Z!==TOWN||S.i<0)return r;
   ok_.p.copy(camera.position);ok_.f=camera.fov;camera.getWorldDirection(t1);ok_.b.copy(camera.position).addScaledVector(t1,(camera.position.y-1)/Math.max(.2,-t1.y));
   const R=REP2_1110[S.i];let f=40;try{f=CEK[R.id](sik(S.u/Math.min(R.d,60)))||40;}catch(e){if(!S.kh){S.kh=1;console.warn('1110 kamera '+R.id,e);}}if(innerWidth<innerHeight)f=Math.min(70,f*1.4);
   camera.position.copy(cp);camera.lookAt(cb);const D=cp.distanceTo(cb);if(scene.fog){if(!S.sis)S.sis=[scene.fog.near,scene.fog.far];const q=R.id==='saray'?1:0,g=S.i<=ix('inis')?1:0;scene.fog.near=q?40:g?34:Math.max(16,D+9);scene.fog.far=q?110:g?210:Math.max(46,D+34);}if(camera.far<400){S.uzak=camera.far;camera.far=420;camera.updateProjectionMatrix();}if(Math.abs(camera.fov-f)>.01){camera.fov=f;camera.updateProjectionMatrix();}
   cam.x=cb.x;cam.z=cb.z;dirL.position.set(cb.x-6,12,cb.z+3);dirL.target.position.set(cb.x,0,cb.z);camera.updateMatrixWorld();
   if(KENT1110.U){const u=KENT1110.U.uK.value;if(cp.y>6&&R.id!=='saray'&&R.id!=='yanas')u.set(cb.x,1.1,cb.z,5.6);else u.w=0;}return r;};}
 /* Sinema ışığı: yeni ışık yok, oyunun ışıkları yalnız çizim süresince ayarlanır ve geri konur. Son kareye doğru oyun değerine iner. */
 const ESK={c:new T.Color(),g:new T.Color(),d:new T.Color(),f:new T.Color(),b:new T.Color(),t:new T.Color(),tp:V(),dp:V()},REN={h:new T.Color(.42,.60,.70),g:new T.Color(.11,.085,.06),d:new T.Color(1,.62,.38),s:new T.Color(.020,.031,.036),t:new T.Color(1,.66,.36),uf:new T.Color(.16,.135,.115)};
 {const _r=render;render=function(){if(!(S.on&&S.i>=0&&MODE==='play'))return _r.apply(this,arguments);const R=REP2_1110[S.i],HR=P.rig&&P.rig.root,POV=R.id==='siradaki'||R.id==='senet'||R.id==='altin'||R.id==='defter'||R.id==='silah'&&S.u<5||R.id==='agabey'||R.id==='hazir'&&S.u<3.7,hv=HR&&HR.visible,olc=HR?S.boy+(1-S.boy)*(R.id==='hazir'?ss(3,7.6,S.u):0):1;if(HR){HR.position.y=S.py;HR.visible=!POV;HR.scale.setScalar(olc);}
   /* kahramanın ayağındaki arayüz halkaları yalnız çizim süresince saklanır */if(S.u>.15&&(S.halI!==S.i||Math.abs(S.t-S.halT)>2)){S.halI=S.i;S.halT=S.t;S.halka=[];const w=new T.Vector3();scene.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.name||!o.material||!o.material.transparent||!o.geometry)return;o.getWorldPosition(w);if(w.y>.4||Math.hypot(w.x-P.x,w.z-P.z)>.9)return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,x=b.max.x-b.min.x,y=b.max.y-b.min.y,z=b.max.z-b.min.z;if(Math.min(y,z)<.03&&x>.6&&x<6)S.halka.push(o);});}
   if(S.halka)for(const o of S.halka){o.userData.v1110=o.visible;o.visible=false;}try{/* bölgeye varış halkası (678 dalga) sahneye gri leke düşürür */const D=CEHRE678.D;for(let j=8;j<12;j++)D[j*4+3]=0;}catch(_){}try{if(AU149.s)AU149.s.visible=false;for(const x of AU684.L)x.visible=false;}catch(_){}
   const yakin=cp.y<5,son=R.id==='hazir'?1-ss(2.6,8,S.u):1;S.dr=yak(S.dr??1,(yakin||R.id==='yanas'||R.id==='saray'?1:.62)*son,2.2,S.dt);const k=S.dr*son;
   const F=scene.fog,B=scene.background,E=ESK;E.c.copy(hemi.color);E.g.copy(hemi.groundColor);E.d.copy(dirL.color);E.t.copy(torch.color);E.f.copy(F.color);if(B&&B.isColor)E.b.copy(B);const hi=hemi.intensity,di=dirL.intensity,ti=torch.intensity,td=torch.distance;E.tp.copy(torch.position);E.dp.copy(dirL.position);
   hemi.color.lerp(REN.h,k);hemi.groundColor.lerp(REN.g,k);const yuk=yakin||R.id==='yanas'||R.id==='saray'?0:1;hemi.intensity=hi+(1.55+2.2*yuk-hi)*k;dirL.color.lerp(REN.d,k);dirL.intensity=di+(.95+1.5*yuk-di)*k;F.color.lerp(REN.s,k);if(B&&B.isColor)B.copy(F.color);
   t1.subVectors(cp,cb).setY(0).normalize();if(yakin&&son>.3){const D=Math.min(2.4,cp.distanceTo(cb)*.8);dirL.position.set(cb.x-t1.x*5+t1.z*5,6.5,cb.z-t1.z*5-t1.x*5);torch.position.set(cb.x+t1.x*D*.75-t1.z*D*.85,cb.y+.75,cb.z+t1.z*D*.75+t1.x*D*.85);torch.color.lerp(REN.t,k);torch.intensity=ti+(4.6-ti)*k;torch.distance=9;}else if(son===1){orta(t2,.5);torch.position.set(t2.x-.3,3.6,t2.z+1.1);torch.intensity=3.1;torch.distance=17;}
   if(R.id==='jorunn2'||R.id==='defter'&&S.u<3.3){torch.position.set(77.25,1.62,79.25);torch.intensity=3;}else if(/2$|siradaki|defter/.test(R.id)&&R.id!=='jorunn2'&&S.i<ix('kapi')&&S.i>ix('gec'))torch.position.set(77.95,1.85,79.35);
   if(KENT1110.su){const u=KENT1110.su.material.uniforms;u.gun.value.set(.80,.115,.52,0).normalize();u.gun.value.w=k*(yakin||R.id==='yanas'?1:.5);u.sis.value.copy(F.color).lerp(REN.uf,k*.8);u.sa.value=F.near;u.sb.value=F.far;}
   if(S.gok){S.gok.visible=k>.02&&cp.y<14&&R.id!=='hazir';}
   try{return _r.apply(this,arguments);}finally{if(S.halka)for(const o of S.halka)o.visible=o.userData.v1110;if(HR){HR.visible=hv;HR.scale.setScalar(1);}if(KENT1110.su)KENT1110.su.material.uniforms.gun.value.w=0;hemi.color.copy(E.c);hemi.groundColor.copy(E.g);dirL.color.copy(E.d);torch.color.copy(E.t);F.color.copy(E.f);if(B&&B.isColor)B.copy(E.b);hemi.intensity=hi;dirL.intensity=di;torch.intensity=ti;torch.distance=td;torch.position.copy(E.tp);dirL.position.copy(E.dp);}};}
 /* ---------- akış ---------- */
 function gir(i){S.i=i;S.u=0;S.bt=S.t;S.yaz=0;const R=REP2_1110[i];for(const a of S.L)a.konus=0;try{bas[R.id]&&bas[R.id]();}catch(e){console.warn('1110 '+R.id,e);}UI1110.satir(R);if(S.acik){S.acik=0;UI1110.kara(0,1.1);}UI1110.gec(atlanir());if(S.S0&&S.L.length)adim(.001);}
 const atlanir=()=>S.i<ix('siradaki')?1:S.i>=ix('yuru')&&S.gorduk?1:0;
 function atla(){if(!S.on)return;if(S.i<ix('siradaki')){UI1110.kara(1,.25);setTimeout(()=>{if(!S.on)return;hazirKiyi();gir(ix('siradaki'));S.u=2.6;UI1110.kara(0,.6);},270);}else if(S.i>=ix('yuru')&&S.gorduk&&S.i<ix('hazir')){UI1110.kara(1,.25);setTimeout(()=>{if(S.on)sonaGit();},270);}}
 function hazirKiyi(){for(const k in ev)ev[k]=0;ev.brk=0;S.gx=S.gxH=XG;S.tahta.visible=true;S.th=S.thH=0;S.bordaH=1;S.borda.rotation.x=2.9;S.gemi.position.set(XG,YG,ZG);S.gemi.rotation.set(0,PI,0);S.gemi.updateMatrixWorld(true);S.E.izin.visible=false;halatBitir();S.E.halka.visible=true;for(const a of TAYFA)if(S.A[a]){if(a==='aslak')gemide(S.A[a],-7.99,0,PI/2,1);else if(a==='sunniva')gemide(S.A[a],-6.1,1,PI/2,1);else gemide(S.A[a],{skarde:4.4,tyge:9,toke:-2,mico:1.6}[a],{skarde:1.8,tyge:1.2,toke:2,mico:1.9}[a],0);S.A[a].birak();S.A[a].egilH=0;}}
 function sonaGit(){S.yt=null;for(const k in ev)ev[k]=0;const Y={...KS,thyra:[28.6,32.1,2.0]};delete Y.hero;for(const k in Y){karada(S.A[k],...Y[k]).birak();S.A[k].egilH=0;}hero(30,32.8,KUZ);for(const i of [0,1]){mizrakDur(i,'r');}gir(ix('hazir'));S.u=2.4;UI1110.kara(0,.7);}
 function ses(R){const id=SES1110[R.ses];void id;}
 /* bir adım: kesmeden sonra gir() de çağırır ki yeni kamera eski pozu göstermesin */
 function adim(dt){S.dt=dt;const R=REP2_1110[S.i];
  let konusan=null;if(R.kim)konusan=S.A[R.kim.toLowerCase()];
  olay(dt);for(const a of S.L){a.konus=0;if(a===konusan){const n=(T16(R.tr,R.en)||'').length*.066+.4,u=S.u-.35,s=u*5.1;if(u>0&&u<n)a.konus=.5*Math.max(0,.34+.38*Math.sin(s*2.3+Math.sin(s*.9)*2)+.2*Math.sin(s*5.1))*(Math.sin(u*1.7+1)>-.82?1:.1);}
   if(a.kok.visible)a.guncelle(dt,a.kok.parent===S.gemi);}
  sira();mizrakKare(dt);heroKare(dt);golgeYaz();ayrıl(dt);}
 function kare(dt){dt=Math.min(dt,.1);S.S0=1;S.t+=dt;S.u+=dt;const R=REP2_1110[S.i];if(!R)return;adim(dt);
  if(S.bekle)return;const vr=!R.var||varildi();if(S.u>=R.d&&vr||S.u>R.d+30){if(R.id==='hazir'){bitir();return;}gir(S.i+1);}}
 /* kafile: önündekine yaklaşan yavaşlar, kimse kimsenin içinden geçmez */
 function sira(){if(!S.yt)return;const n=S.yt.length;for(let i=1;i<n;i++){const y=S.yt[i],h=y.ad==='hero',a=h?P:S.A[y.ad],yl=h?S.pyol:a.yol;if(!yl)continue;const yn=h?P.face:a.yon,sx=Math.sin(yn),cz=Math.cos(yn);let k=1;for(let j=0;j<n;j++){if(j===i)continue;const w=S.yt[j],b=w.ad==='hero'?P:S.A[w.ad],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d>1.05)continue;const on=(dx*sx+dz*cz)/(d||1);if(on>.35)k=Math.min(k,ss(.5,1.05,d)*.95+.03);else if(j<i&&on>-.2&&d<.62)k=Math.min(k,.45);}yl.hiz=y.o.hiz*k;}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const A_=S.yt[i],B_=S.yt[j],a=A_.ad==='hero'?P:S.A[A_.ad],b=B_.ad==='hero'?P:S.A[B_.ad],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01;if(d>.74)continue;const q=(.74-d)*1.6*S.dt/d;it(A_,-dx*q,-dz*q);it(B_,dx*q,dz*q);}}
 const it=(y,x,z)=>{const h=y.ad==='hero',a=h?S.pyol:S.A[y.ad].yol;if(a){for(let i=Math.max(0,(h?a.i:S.A[y.ad].yi)||0);i<a.C.length;i++){a.C[i][0]+=x;a.C[i][1]+=z;}}else if(h){S.px+=x;S.pz+=z;}else{S.A[y.ad].x+=x;S.A[y.ad].z+=z;}};
 /* sokak halkı kafilenin içinden geçmesin */
 function ayrıl(dt){if(typeof HK29==='undefined')return;const kiyi=S.i<ix('rihtim'),meydan=S.i>=ix('yuru');/* kafilenin geçeceği şeritte kimse beklemez */if(meydan&&!S.nobetci)S.nobetci=[scene,TOWN.group].flatMap(g=>g.children).filter(o=>o.type==='Group'&&o.userData.s149&&Math.hypot(o.position.x-33.5,o.position.z-47)<.6&&!HK29.list.some(h=>h.root===o));if(S.nobetci)for(const o of S.nobetci)o.visible=!meydan;for(const o of HK29.list){if((kiyi&&o.x>63&&o.z>73||meydan&&o.x>27&&o.x<34.6&&o.z>31.2&&o.z<49)&&o.root){o.root.visible=false;o.g1110=1;continue;}if(o.g1110){o.g1110=0;if(o.root)o.root.visible=true;}if(cp.y<4&&o.root&&Math.hypot(o.x-cp.x,o.z-cp.z)<2.6){o.root.visible=false;o.g1110=1;continue;}if(!o.vis||o.x==null)continue;for(const a of S.L){if(a.kok.parent!==S.G)continue;const dx=o.x-a.x,dz=o.z-a.z,d=dx*dx+dz*dz;if(d<1.3&&d>1e-4){const q=Math.sqrt(d),k=(1.14-q)*Math.min(1,dt*5)/q,nx=o.x+dx*k,nz=o.z+dz*k,W=TOWN.W;if(!TOWN.grid[(nz|0)*W+(nx|0)]){o.x=nx;o.z=nz;}}}}}
 async function basla(o={}){if(S.on)return;if(S.G){temizle();if(S.G.parent)S.G.parent.remove(S.G);}S.gorduk=!!localStorage.getItem('km_1110_gor');S.i=-1;S.t=0;S.verildi=0;S.sat=0;S.halka=null;S.halI=-1;for(const k in ev)delete ev[k];for(let n=0;KENT1110.hazir!==2&&n<600;n++)await new Promise(r=>setTimeout(r,50));
  const st=P.s1110?.st;await kur(st!=='yol');IN27.on=true;IN27.shot=null;S.on=true;S.zoom=cam.zoomT||1;hideHud27(true);if(typeof duck27==='function')duck27(true);try{closePanel();}catch(_){}try{DLG.q.length=0;}catch(_){}hero(TX,85.4,PI);return true;}
 function oynat(id){UI1110.kur();hazirKiyi();if(id==='yuru'){yerles();S.verildi=1;}S.acik=1;/* hangi bölümden girilirse girilsin perde açılır */if(id==='yanas'){S.bordaH=0;S.borda.rotation.x=0;S.tahta.visible=false;S.E.halka.visible=S.E.halat.o.visible=S.E.halat2.o.visible=false;ev.iz=0;}gir(ix(id));}
 function bitir(){const M=P.s1110||(P.s1110={});M.st='bitti';delete M.w;S.on=false;IN27.on=false;IN27.shot=null;heroSilah(1);if(S.nobetci)for(const o of S.nobetci)o.visible=true;S.nobetci=null;if(typeof HK29!=='undefined')for(const o of HK29.list)if(o.g1110){o.g1110=0;if(o.root)o.root.visible=true;}try{localStorage.setItem('km_1110_gor','1');}catch(_){}
  P.moving=0;if(typeof duck27==='function')duck27(false);cam.zoomT=S.zoom;if(S.halka)for(const o of S.halka)o.visible=true;S.halka=null;if(S.sis&&scene.fog){scene.fog.near=S.sis[0];scene.fog.far=S.sis[1];}S.sis=null;camera.fov=40;if(S.uzak)camera.far=S.uzak;S.uzak=0;camera.updateProjectionMatrix();cam.x=P.x;cam.z=P.z;cam.px=cam.pz=0;try{updateCamera(0,true);camera.updateMatrixWorld();}catch(_){}
  hideHud27(false);UI1110.kapat();if(S.halka)for(const o of S.halka)o.visible=true;S.halka=null;if(P.rig)P.rig.root.position.y=0;
  /* kafile dağılır: her biri kendi işine */
  const ye={ingrid:[44.7,11.8],hroald:[30,16.6],vidar:[15.6,40.7],jorunn:[30.4,17.0],stig:[34,54],birger:[34.4,55],thyra:[27.6,16.8]},ge={ingrid:1.5,hroald:4,vidar:.6,jorunn:26,stig:2.2,birger:2.8,thyra:60};S.veda=[];
  for(const k in ye){const a=S.A[k];a.birak();a.baksin(k==='jorunn'?()=>t1.set(30,.2,26):null);S.veda.push({a,p:ye[k],t:ge[k]});}for(const a of [...TAYFA,'oddvar'])if(S.A[a]){S.A[a].at();}S.L=S.veda.map(v=>v.a);S.A.oddvar=null;
  try{save();}catch(_){}try{banner(T16('Kül Kalesi','Ash Keep'),T16('Kuyu seni bekliyor','The well awaits'));}catch(_){}const f=S.sonra;S.sonra=null;if(f)try{f();}catch(e){console.warn(e);}}
 function dagit(dt){for(const v of S.veda){const a=v.a;if(!v.g&&(v.t-=dt)<=0){v.g=1;let p=null;try{p=astar(a.x,a.z,v.p[0],v.p[1]);}catch(_){}a.baksin(null);a.git(p&&p.length?p.map(q=>[q.x,q.z]):[v.p],{hiz:1.45});}a.guncelle(dt);}
  mizrakKare(dt);golgeYaz();S.veda=S.veda.filter(v=>{const u=Math.hypot(v.a.x-P.x,v.a.z-P.z);if(v.g&&(v.a.vardi||u>30)){v.a.at();const i=S.E.miz.find(m=>m.ad===v.a.ad);if(i){i.g.visible=false;i.izle=null;}S.L=S.L.filter(q=>q!==v.a);return false;}return true;});if(!S.veda.length||Z!==TOWN)temizle();}
 function temizle(){for(const v of S.veda)v.a.at();for(const k in S.A)if(S.A[k])S.A[k].at();S.veda=[];S.L=[];S.A={};if(S.G){for(const o of S.G.children.slice()){if(o===S.gemi)continue;S.G.remove(o);o.traverse&&o.traverse(n=>{if(n.isMesh&&!n.isSkinnedMesh&&n.geometry)n.geometry.dispose();});}}for(const m of S.silM||[])m.dispose();S.silM=null;S.E=null;S.gol=null;S.sil=null;}
 XTICK.push(dt=>{if(S.elle||dik1110())return;if(S.on&&S.i>=0&&MODE==='play'){if(Z!==TOWN){S.on=false;IN27.on=false;UI1110.kapat();hideHud27(false);temizle();return;}kare(dt);}else if(S.veda.length)dagit(Math.min(dt,.1));});
 {const _s=step27;step27=function(){if(S.on)return;return _s.apply(this,arguments);};const _k=skip27;skip27=function(){if(S.on){atla();return;}return _k.apply(this,arguments);};}
 return{S,basla,oynat,atla,gir,ix,bitir,atlanir,kare,CEK,ev};
})();
