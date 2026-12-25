/* ===== x29 · Kale halkı (motor): 71 sakin, evleri, kale saatine bağlı günlük program, anlamlı işler, Han müdavimleri, konuşma kartı =====
   Veri: 29_halk_veri.js. Arka plan: docs/fikir/HIKAYE_KUYU.md.
   - Kale saati: 1 oyun günü = 24 gerçek dk (Date tabanlı, herkes için aynı). Gün ışığı da bu saate bağlanır (18_km2'nin 4 dk döngüsünün üstüne yazar).
   - Sakinler TL10.act içinde yaşar (28_soz sohbetleri, bark balonları onlarla da çalışır); adım fonksiyonu tlStep10 sarmalayıcısından gelir.
   - Program: evden çık → iş noktası (işine uygun hareket) → öğle → iş → akşam Han / meydan / ev → gece evde (gizli). Derin işçileri ve avcılar kafesle iner (gizli), akşam çıkar.
   - Çizim bütçesi: iskelet yalnız 30 birim içinde ve gerektiğinde kurulur, parçaları birleştirilir (≈7 çağrı); aynı anda en çok HK29.cap görünür (MID 16, LOW 10).
     Bina içindekiler yalnız oyuncu içerideyken ya da çatı saydamken görünür. Yol (A*) kare başına en çok 1, önbellekli; 30 birimden uzakta yürüyüş yok, ışınlanır.
   - Konuşma: sakine yaklaş → "konuş". Kart: kendini anlat, kuyu, kül, Sigvald, Kapakçılar, para, tarih, bugünün haberi; 3. konuşmadan sonra sır. */
PERSIST.push('halk29');
const DAY29=1440;
const HK29={list:[],by:{},paths:{},np:0,pq:[],cap:16,vt:0,mt:12,seats:[],chat:{},talk:null,el:null,mat:null,boxM:null,rodM:null,shM:null,day:-1,news:[],built:0,crier:0,lastH:-1,inTown:false,cg:null};
function clk29(){const s=Date.now()/1000;return{h:(s%DAY29)/DAY29*24,d:Math.floor(s/DAY29)};}
function hName29(h){return h<5?'gece':h<8?'sabah':h<12?'öğleden önce':h<14?'öğle':h<18?'öğleden sonra':h<22?'akşam':'gece';}
function hFmt29(h){const H=Math.floor(h),M=Math.floor((h-H)*60);return String(H).padStart(2,'0')+':'+String(M).padStart(2,'0');}
function st29(){if(!P.halk29||typeof P.halk29!=='object')P.halk29={};const S=P.halk29;for(const k of ['n','h','s','dp','b'])if(!S[k]||typeof S[k]!=='object')S[k]={};if(!(S.tar>=0))S.tar=0;return S;}
/* ---------- mekânlar ---------- */
const WC29=[30,26];
const RIM29=[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map(a=>{const r=a*Math.PI/180;return[30+Math.sin(r)*5.8,26+Math.cos(r)*5.8,r];});
const HANS29=[/* [x,z,yüzX,yüzZ,poz] masa A, masa B, tezgâh, ocak, ayakta */
 [17.95,11.9,19,11.9,'sit'],[20.05,11.9,19,11.9,'sit'],[19,12.7,19,11.9,'sit'],
 [27.35,11.9,28.4,11.9,'sit'],[29.45,11.9,28.4,11.9,'sit'],[28.4,12.7,28.4,11.9,'sit'],
 [20.9,6.95,20.9,6,'bar'],[21.9,6.95,21.9,6,'bar'],[25.1,6.95,25.1,6,'bar'],[26.1,6.95,26.1,6,'bar'],
 [18.3,8.3,17.3,9.4,'sitg'],[23.0,10.9,24.0,11.5,'talk'],[24.0,11.5,23.0,10.9,'talk'],[16.8,4.9,17.6,5.6,'talk'],[17.6,5.6,16.8,4.9,'talk']];
const SIG29=[30.4,12.35,28.4,12.0,'sit'];
const CHAT29=[[[20.2,20.5],[21.6,21.4]],[[39.5,31.5],[40.8,30.6]],[[22.5,36.8],[23.9,37.4]],[[38.0,19.0],[39.3,19.8]],[[45.8,26.5],[47.1,27.2]],[[18.2,26.8],[19.5,27.5]]];
const TENT29=[[5.5,54.2],[9.2,54.1],[12.8,54.3],[16.4,54.1]],FIRE29=[11.0,56.8];
const CAMP29=[[9.6,56.0,'sitg'],[12.4,56.1,'sitg'],[11.0,58.2,'sitg'],[13.0,57.6,'stir']];
const STALL29=[[67,33],[71.6,23],[76.2,33],[80.8,23],[85.4,33],[90,23]];
const GATEE29=[61.5,26.2],DOCK29=[[74.5,81.4],[76.8,81.2]],CARSID29=[18.2,40.8],HAND29=[30.0,17.2],DEMIRD29=[15.8,14.2],SIMYAD29=[44.2,14.2];
const PATROL29=[[[19,17.5],[41,17.5],[55,34],[39,48.5],[21,48.5],[17.5,34]],[[62,53],[98,53],[98,74],[62,74]],[[61,13],[98,13],[98,32],[61,32]]];
const SWEEP29=[[[20,18.5],[40,18.5],[43,34],[36,36.5],[24,36.5],[18,32],[18,21]],[[23,53.5],[39,53.5],[51,55],[51,67],[36,67],[21,67],[8,69]],[[62,15],[79,15],[98,16],[98,39],[79,40],[62,46]]];
const FISH29=[[78.8,82.2],[81.4,82.2],[84.0,82.2]],WASH29=[[70.6,82.3],[72.8,82.3]];
/* iş başına sabit noktalar: [x,z,hareket,yüzX,yüzZ] */
const SPOT29={
 asci:[[18.1,9.0,'stir',17.3,9.4]],kafes:[[27.2,19.8,'crank',30,26],[32.8,19.8,'crank',30,26]],defter:[[35.8,19.5,'read',35.8,18]],
 cirakd:[[6.6,7.9,'hammer',7.5,7.2],[9.8,4.7,'work',9.8,3.9]],ciraks:[[35.2,5.2,'work',35.2,4.2],[42.0,9.2,'stir',42.3,9.9]],
 yazman:[[3.9,22.0,'read',3.1,22.0],[8.0,23.0,'read',8.6,23.7]],deger:[[12.6,31.0,'count',12.6,30.0]],katip:[[12.6,33.8,'read',13.6,33.8]],
 talim:[[33.6,30.7,'spar',33.6,29.7],[35.4,30.7,'spar',35.4,29.7]],seyis:[[39.6,34.2,'groom',40.4,34.8]],
 vaiz:[[22.0,34.2,'preach',30,26]],mumin:[[20.2,33.2,'pray',30,26],[19.6,35.2,'pray',30,26]],dilenci:[[24.5,33.0,'beg',30,26]],
 crier:[[37.2,33.8,'preach',30,26]],well:[[30.0,19.2,'idle',30,26],[28.4,19.4,'idle',30,26],[31.6,19.4,'idle',30,26]],nwatch:[[30.0,34.2,'idle',30,26]]};
/* ---------- yardımcılar ---------- */
function free29(x,z){const c=(a,b)=>cellAt(TOWN,Math.floor(a),Math.floor(b))===0;return c(x,z)&&c(x+.3,z)&&c(x-.3,z)&&c(x,z+.3)&&c(x,z-.3);}
function hdoor29(i){const H=typeof HOUSES3!=='undefined'?HOUSES3[i]:null;if(!H)return[30,38];const[x,y,w,h]=H,cx=x+w/2,cz=y+h/2,ry=Math.atan2(30-cx,26-cz),rad=Math.hypot(w/2,h/2)+1.6;
 for(const da of [0,.5,-.5,1,-1,1.6,-1.6,3.14]){const a=ry+da,px=cx+Math.sin(a)*rad,pz=cz+Math.cos(a)*rad;if(free29(px,pz))return[px,pz];}return[30,38];}
const BHOME29={han:[29.6,4.6],demir:[4.3,10.2],simya:[42.2,4.5],muhur:[3.3,24.3],talim:[32.4,29.2]};
function home29(o){const h=o.home;if(h==='cadir'){const t=TENT29[o.k%TENT29.length];return[t[0],t[1]+1.1];}if(BHOME29[h])return BHOME29[h];if(h[0]==='h')return hdoor29(+h.slice(1));return[30,38];}
function rnd29(o,d,k){return hash2(o.i*31+k,d%9973,29);}
/* ---------- günlük program ---------- */
const HANP29={sarhos:.95,konuskan:.6,alayci:.5,umutlu:.45,yorgun:.25,agzisiki:.3,dindar:.15};
function plan29(o,d){const S=[],r=k=>rnd29(o,d,k),j=o.job,W=5.4+r(1)*1.3,L=12+r(2)*.5,E=18+r(3)*.9,B=21.6+r(4)*1.4;
 const seg=(a,b,s)=>{if(b>a)S.push([a,b,s]);};const at=(x,z,a,fx,fz,pl)=>({t:'at',x,z,a,fx,fz,pl});const sp=(L0,pl)=>{const s=L0[o.ji%L0.length];return at(s[0],s[1],s[2],s[3],s[4],pl);};
 const home={t:'home'};
 const evening=(a)=>{let p=HANP29[o.trait]||.3;if(o.kind==='ref')p=.12;if(j==='avci'||j==='kumar')p=Math.max(p,.85);if(o.kind==='kid'||j==='yasli')p=0;
  if(r(5)<p){seg(a,B+.8,{t:'han'});seg(B+.8,24,home);}else if(o.home==='cadir'){seg(a,B,{t:'camp'});seg(B,24,home);}else if(r(6)<.5){seg(a,a+1.6,{t:'chat'});seg(a+1.6,24,home);}else seg(a,24,home);};
 const lunch=(a,b,pl)=>{if(o.kind!=='ref'&&r(7)<.4)seg(a,b,{t:'han'});else if(pl)seg(a,b,pl);else seg(a,b,home);};
 switch(j){
  case'asci':seg(0,9,home);seg(9,24,sp(SPOT29.asci,'han'));break;
  case'garson':seg(0,10,home);seg(10,23.6,{t:'serve'});seg(23.6,24,home);break;
  case'sig':seg(0,10,home);seg(10,24,at(SIG29[0],SIG29[1],'drink',SIG29[2],SIG29[3],'han'));break;
  case'kumar':seg(0,1.2,{t:'han'});seg(1.2,11,home);seg(11,24,{t:'han',a:'count'});break;
  case'avci':seg(0,7+r(8),home);seg(7+r(8),16+r(9),{t:'down'});seg(16+r(9),17.3,{t:'carry',a:SPOT29.well[0],b:CARSID29,once:1});evening(17.3);break;
  case'derin':seg(0,W,home);seg(W,15,{t:'down'});seg(15,16,home);evening(E);break;
  case'kafes':seg(0,W,home);seg(W,L,sp(SPOT29.kafes,'kuyu'));seg(L,L+.7,at(RIM29[o.ji*4][0],RIM29[o.ji*4][1],'rim',30,26,'kuyu'));seg(L+.7,20,sp(SPOT29.kafes,'kuyu'));evening(20);break;
  case'defter':seg(0,6.5,home);seg(6.5,19,sp(SPOT29.defter,'kuyu'));evening(19);break;
  case'tellal':{seg(0,7.5,home);const c=sp(SPOT29.crier,'meydan');c.cry=1;seg(7.5,9,c);seg(9,11.5,{t:'han'});seg(11.5,13,c);seg(13,16.5,{t:'shop'});seg(16.5,18,c);evening(18);break;}
  case'vaiz':case'mumin':seg(0,8.5+r(8)*.5,home);seg(8.5+r(8)*.5,12,sp(SPOT29[j],'meydan'));seg(12,13.5,home);seg(13.5,18,sp(SPOT29[j],'meydan'));evening(18.5);break;
  case'dilenci':seg(0,7,home);seg(7,21,sp(SPOT29.dilenci,'meydan'));seg(21,24,{t:'camp'});break;
  case'yasli':{const R0=RIM29[(o.ji*3+1)%8];const rim=at(R0[0],R0[1],'rim',30,26,'meydan');seg(0,8+r(8),home);seg(8+r(8),11,rim);seg(11,14,home);seg(14,16,{t:'shop'});seg(16,19.5,rim);seg(19.5,24,home);break;}
  case'cocuk':seg(0,8,home);seg(8,12,{t:'play'});seg(12,13,home);seg(13,19.5,{t:'play'});if(o.n==='Liv'){seg(19.5,23,home);seg(23,24,at(30,32.5,'listen',30,26,'kuyu'));}else seg(19.5,24,home);break;
  case'supur':seg(0,6,home);seg(6,14,{t:'route',pts:SWEEP29[o.ji%SWEEP29.length],a:'sweep',dw:[5,9]});lunch(14,15);evening(E);break;
  case'hamal':{const dk=DOCK29[o.ji%2],to=o.ji%2?HAND29:CARSID29;seg(0,7,home);seg(7,12,{t:'carry',a:dk,b:to});lunch(12,13,{t:'at',x:dk[0]+.8,z:dk[1]-.6,a:'sitg',fx:dk[0],fz:dk[1]+2,pl:'rihtim'});seg(13,17,{t:'carry',a:dk,b:o.ji%2?CARSID29:HAND29});evening(17.2);break;}
  case'balik':{const f=FISH29[o.ji%3];const s=at(f[0],f[1],'fish',f[0],f[1]+3,'rihtim');seg(0,5,home);seg(5,12,s);seg(12,13,at(f[0]-.4,f[1]-1,'sitg',f[0],f[1]+2,'rihtim'));seg(13,16,s);evening(16.5);break;}
  case'camasir':{const w=WASH29[o.ji%2];seg(0,8,home);seg(8,15,at(w[0],w[1],'scrub',w[0],w[1]+2,'rihtim'));seg(15,16,{t:'shop'});evening(E);break;}
  case'tuccar':{const s=STALL29[o.ji%STALL29.length];seg(0,7.5,home);seg(7.5,18,at(s[0],s[1]-.95,'count',s[0],s[1]+2,'carsi'));evening(18.3);break;}
  case'firin':{const dh=home29(o),s=STALL29[5];seg(0,4,home);seg(4,10,at(dh[0],dh[1],'work',dh[0],dh[1]-2,'carsi'));seg(10,15,at(s[0],s[1]-.95,'count',s[0],s[1]+2,'carsi'));evening(E);break;}
  case'odun':seg(0,7,home);seg(7,15,{t:'carry',a:GATEE29,b:DEMIRD29});evening(E);break;
  case'deger':case'katip':seg(0,9,home);seg(9,17.5,sp(SPOT29[j],'carsi'));lunch(L,L+.8,null);evening(17.6);break;
  case'cirakd':case'ciraks':case'yazman':{const pl=j==='cirakd'?'demir':j==='ciraks'?'simya':'muhur';seg(0,7,home);seg(7,L,sp(SPOT29[j],pl));lunch(L,L+.8,null);seg(L+.8,18,at(SPOT29[j][(o.ji+1)%2][0],SPOT29[j][(o.ji+1)%2][1],SPOT29[j][(o.ji+1)%2][2],SPOT29[j][(o.ji+1)%2][3],SPOT29[j][(o.ji+1)%2][4],pl));evening(18.2);break;}
  case'talim':seg(0,6.5,home);seg(6.5,12,sp(SPOT29.talim,'talim'));lunch(12,13,null);seg(13,17,sp(SPOT29.talim,'talim'));evening(17.3);break;
  case'seyis':seg(0,6,home);seg(6,19,sp(SPOT29.seyis,'talim'));evening(19.2);break;
  case'ebe':seg(0,8,home);seg(8,17,{t:'visit',pts:[0,3,5,7,8,11,12].map(i=>hdoor29((i+o.i)%17)),dw:[25,50]});evening(E);break;
  case'otaci':seg(0,6.5,home);seg(6.5,12,{t:'out',x:GATEE29[0],z:GATEE29[1]});seg(12,13.5,{t:'carry',a:GATEE29,b:SIMYAD29,once:1});seg(13.5,16,{t:'shop'});evening(E);break;
  case'konsey':seg(0,8.5,home);seg(8.5,17.5,{t:'visit',pts:[[16.5,41.5],[33,19.5],HAND29,[16.8,25.5],[78,28],[28,39]],dw:[40,80]});evening(18);break;
  case'kacak':seg(0,3,at(78,82,'idle',78,84.5,'rihtim'));seg(3,11,home);seg(11,14,{t:'shop'});seg(14,20,{t:'han'});seg(20,24,at(78,82,'idle',78,84.5,'rihtim'));break;
  case'nobet':{const night=o.ji%3===1;const pat={t:'route',pts:PATROL29[o.ji%3],a:'idle',dw:[2,5],guard:1};
   const post=o.n==='Haldor'?at(58.5,26,'idle',61,26,'kapi'):o.n==='Tobin'||o.n==='Corvin'?sp(SPOT29.nwatch,'kuyu'):pat;
   if(night){seg(0,6,post);seg(6,14,home);seg(14,17.5,{t:'han'});seg(17.5,24,post);}else{seg(0,W,home);seg(W,L,o.n==='Vigdis'?pat:post);lunch(L,L+.8,null);seg(L+.8,18,o.n==='Vigdis'?pat:post);evening(18.3);}break;}
  case'multeci':{seg(0,6.5+r(8),home);seg(6.5+r(8),9,{t:'carry',a:[61,83],b:[FIRE29[0]+1.2,FIRE29[1]-.4]});
   const day=o.n==='Vem'?{t:'carry',a:DOCK29[0],b:CARSID29}:o.n==='Mira'?sp(SPOT29.mumin,'meydan'):o.n==='Sabeth'?at(20.5,33.5,'pray',30,26,'meydan'):o.n==='Elke'?{t:'at',x:RIM29[6][0],z:RIM29[6][1],a:'rim',fx:30,fz:26,pl:'kuyu'}:{t:'camp'};
   seg(9,12,{t:'camp'});seg(12,13,{t:'camp'});seg(13,17.5,day);seg(17.5,22,{t:'camp'});seg(22,24,home);break;}
  default:seg(0,W,home);seg(W,18,{t:'shop'});evening(E);}
 return S;}
function curSeg29(o,c){if(o.pd!==c.d){o.plan=plan29(o,c.d);o.pd=c.d;}const h=c.h;for(let i=0;i<o.plan.length;i++){const s=o.plan[i];if(h>=s[0]&&h<s[1])return i;}return -1;}
/* ---------- sakin nesnesi ---------- */
const PAL29={guard:[[0x3a3e48,0x5a5a62],[0x30343c,0x6a6a72],[0x403830,0x5a5048]],work:[[0x5a4630],[0x4a3a2a],[0x3a4a3a],[0x5a3a2a],[0x46402e],[0x6a5a40],[0x4a4a3a],[0x5a5040]],
 ref:[[0x4a4038,0x3a3430],[0x3a3a40,0x2e2e34],[0x50463a,0x40382e]],kid:[[0x6a5a3a],[0x5a6a4a],[0x7a5a4a],[0x4a5a6a]]};
const JOBCOL29={vaiz:[0x24222a,0x18161c],mumin:[0x3a3a42,0x2a2a30],konsey:[0x2a3a5a,0x1e2a40],tellal:[0x7a2a1a,0],avci:[0x4a3a2a,0x3a2e22],deger:[0x4a2a4a,0],katip:[0x2a3a5a,0],sig:[0x2e2a26,0x1e1a16],kacak:[0x223038,0x1a2228],ebe:[0x6a5a5a,0x4a3a3a],asci:[0x8a7a62,0],garson:[0x7a4a3a,0]};
function mk29(row,i){const[n,t,kind,home,job,org,mot,sta,trait,g]=row;const o={h29:1,i:1000+i,n,title:t,kind,home,job,org,mot,sta,trait,g,x:30,z:38,tx:0,tz:0,st:'idle',t:0,spd:1,ph:hash2(i,7,29)*6,stuck:0,acc:0,lod:0,
  rig:null,root:null,seg:-1,m:'new',path:null,pi:0,gx:0,gz:0,hid:false,vis:false,a:'idle',fx:0,fz:0,pl:'',seat:-1,chat:null,k:0,ji:0,cd:0,dw:0,carry:0,sit:0,nm28b:n,nm28:n};
 o.spd=(kind==='kid'?1.35:job==='yasli'?.7:kind==='guard'?1.2:1.1)*(.84+hash2(i,5,3)*.32);return o;}
function init29(){if(HK29.list.length)return;const cnt={};HALK29.forEach((row,i)=>{const o=mk29(row,i);o.ji=cnt[o.job]=(cnt[o.job]||0);cnt[o.job]++;o.k=i;HK29.list.push(o);HK29.by[o.n]=o;});}
/* iskelet: buildRig + parça birleştirme (≈7 çağrı) */
function mat29(){if(!HK29.mat){const SM=typeof HIGH!=='undefined'&&HIGH?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial;const o={vertexColors:true,color:0xd8d0c4};if(TEX&&TEX.grime)o.map=TEX.grime;if(HIGH){o.roughness=.9;o.metalness=0;}HK29.mat=new SM(o);}return HK29.mat;}
const C29=new THREE.Color();
function merge29(g){const ms=g.children.filter(c=>c.isMesh&&c.geometry&&c.material&&!Array.isArray(c.material)&&!c.material.transparent&&!c.userData.k29);if(ms.length<2)return;
 const parts=[];let n=0;for(const m of ms){m.updateMatrix();const geo=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone());geo.applyMatrix4(m.matrix);if(!geo.attributes.normal)geo.computeVertexNormals();parts.push([geo,m.material.color?m.material.color.getHex():0x808080]);n+=geo.attributes.position.count;}
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),uv=new Float32Array(n*2);let o=0;
 for(const[geo,c]of parts){const A=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv;C29.setHex(c);for(let i=0;i<A.count;i++){const k=(o+i)*3;if(U){uv[(o+i)*2]=U.getX(i);uv[(o+i)*2+1]=U.getY(i);}pos[k]=A.getX(i);pos[k+1]=A.getY(i);pos[k+2]=A.getZ(i);nor[k]=N.getX(i);nor[k+1]=N.getY(i);nor[k+2]=N.getZ(i);col[k]=C29.r;col[k+1]=C29.g;col[k+2]=C29.b;}o+=A.count;geo.dispose();}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('color',new THREE.BufferAttribute(col,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.computeBoundingSphere();
 const M=new THREE.Mesh(G,mat29());M.userData.k29=1;for(const m of ms)g.remove(m);g.add(M);}
function rig29(o){if(o.rig)return;const L=PAL29[o.kind]||PAL29.work,p=JOBCOL29[o.job]||L[o.k%L.length];
 const skin=[0xc89a78,0xb08060,0xd8b090,0x9a7050,0xc8a080,0x8a5c40,0xe0bc9c][o.k%7];
 const spec={rig:'hum',col:p[0],skin,eye:0x222222};
 if(o.kind==='guard'){spec.helm=o.job==='talim'?null:0x5a5a62;spec.pads=p[1]||0x6a6a72;}
 if(o.kind==='ref'||o.job==='vaiz'||o.job==='mumin'||o.job==='sig')spec.hood=p[1]||0x3a3430;
 if(o.job==='konsey'||o.job==='vaiz'||o.job==='sig'||o.job==='kacak')spec.cloak=p[1]||0x2a2a30;
 if(o.job==='avci')spec.pads=0x4a4038;
 if(o.g==='f'&&!spec.hood&&!spec.helm&&o.k%2)spec.hood=[0x6a4a3a,0x5a5a4a,0x7a6a5a,0x4a3a4a][o.k%4];
 /* 990 · kılık çeşidi: giysi tonu, kemer, atkı/başlık ve omuz örtüsü kişiye göre (aynı işten iki kişi aynı görünmez); parçalar gövde kurucunun kendi parçaları */
 if(o.kind!=='guard'&&!JOBCOL29[o.job]){const h=n=>hash2(o.k,n,29),c=new THREE.Color([0x5a4630,0x4a3a2a,0x3a4a3a,0x6a3a2a,0x46402e,0x34485a,0x5a3a56,0x7a6238,0x2e4a46,0x62584a][Math.floor(h(2)*10)]);c.multiplyScalar(.82+h(3)*.4);spec.col=c.getHex();
  if(h(4)<.6)spec.beltC=[0x3a2616,0x5a3a20,0x241a12][Math.floor(h(5)*3)];if(!spec.cloak&&h(6)<.3)spec.cloak=[0x4a2a22,0x2a3a44,0x3e4430,0x54442c][Math.floor(h(7)*4)];if(!spec.hood&&o.g!=='f'&&h(8)<.22)spec.hood=[0x4a3a2a,0x3a4440,0x5a4a3a][Math.floor(h(9)*3)];}
 const r=buildRig(spec);
 try{for(const g of [r.chest,r.head,r.armL,r.armR,r.legL,r.legR,r.hips,r.body])if(g)merge29(g);}catch(e){console.warn('halk29 birleştirme',e);}
 const sc=(o.kind==='kid'?.66:o.g==='f'?.93:1)*(.95+hash2(o.k,11,2)*.1);{const en=o.job==='yasli'?.92:.93+hash2(o.k,7,5)*.2;r.root.scale.set(sc*en,sc,sc*en);}
 /* iş eşyası: sandık, olta, süpürge (tek çağrı, gerektiğinde görünür) */
 if(o.job==='hamal'||o.job==='odun'||o.job==='avci'||o.job==='otaci'||o.job==='multeci'||o.job==='garson'){if(!HK29.boxM)HK29.boxM=mkMat(0x6a4a2a);const b=new THREE.Mesh(RG.box,HK29.boxM);b.scale.set(.42,.3,.3);b.position.set(0,.22,.36);b.visible=false;r.chest.add(b);o.box=b;}
 if(o.job==='balik'||o.job==='supur'){if(!HK29.rodM)HK29.rodM=mkMat(0x5a3a26);const t=new THREE.Mesh(RG.cyl,HK29.rodM);t.scale.set(.025,o.job==='balik'?1.9:1.2,.025);t.position.set(0,-.1,o.job==='balik'?.7:.2);t.rotation.x=o.job==='balik'?1.15:.35;t.visible=false;r.handR.add(t);o.tool=t;}
 o.rig=r;r.root.position.set(0,0,0);o.root.add(r.root);
 if(TEX&&TEX.dot){if(!HK29.shM)HK29.shM=new THREE.MeshBasicMaterial({map:TEX.dot,color:0x000000,transparent:true,opacity:.42,depthWrite:false});const sh=new THREE.Mesh(FXG.plane,HK29.shM);sh.rotation.x=-Math.PI/2;sh.position.y=.03;sh.scale.setScalar(.9);sh.renderOrder=1;o.root.add(sh);}
 o.inter={kind:'npc3',x:o.x,z:o.z,r:1.25,label:o.n+' · '+o.title,g:o.root,hidden:true,act(){talk29(o);}};TOWN.inter.push(o.inter);}
/* ---------- yol ---------- */
function goal29(o,x,z){if(blocked(x,z,.28)){const p=tlFree10(x,z);x=p.x;z=p.z;}o.gx=x;o.gz=z;o.path=null;o.pi=0;const d=Math.hypot(P.x-o.x,P.z-o.z),d2=Math.hypot(P.x-x,P.z-z);
 if(d>30&&d2>30){o.x=x;o.z=z;o.m='arr';return;}if(Math.hypot(x-o.x,z-o.z)<.3){o.m='arr';return;}
 if(losClear(o.x,o.z,x,z)&&walkLine(o.x,o.z,x,z)){o.path=[{x,z}];o.m='walk';return;}
 const key=Math.floor(o.x)+','+Math.floor(o.z)+'>'+Math.floor(x)+','+Math.floor(z);const c=HK29.paths[key];if(c){o.path=c;o.m='walk';return;}o.pk=key;o.m='wait';if(HK29.pq.indexOf(o)<0)HK29.pq.push(o);}
function pathTick29(){const o=HK29.pq.shift();if(!o||o.m!=='wait')return;let p=null;try{p=astar(o.x,o.z,o.gx,o.gz);}catch(e){}
 if(p&&p.length){if(HK29.np++>500){HK29.paths={};HK29.np=0;}HK29.paths[o.pk]=p;o.path=p;o.m='walk';}else{if(!o.vis){o.x=o.gx;o.z=o.gz;o.m='arr';}else if(walkLine(o.x,o.z,o.gx,o.gz)){o.path=[{x:o.gx,z:o.gz}];o.m='walk';}else{o.m='act';o.dw=0;}}}
/* ---------- bölüm başlatma ---------- */
function seat29(o){const S=HK29.seats;for(let k=0;k<HANS29.length;k++){const i=(k+o.k*5)%HANS29.length;if(!S[i]||S[i]===o){S[i]=o;o.seat=i;return HANS29[i];}}return null;}
function unseat29(o){if(o.seat>=0&&HK29.seats[o.seat]===o)HK29.seats[o.seat]=null;o.seat=-1;}
function chat29(o){for(let k=0;k<CHAT29.length;k++){const i=(k+o.k)%CHAT29.length,C=HK29.chat[i]||(HK29.chat[i]=[null,null]);for(let s=0;s<2;s++)if(!C[s]||C[s]===o){C[s]=o;o.chat=[i,s];const q=CHAT29[i][s],w=CHAT29[i][1-s];return[q[0],q[1],w[0],w[1]];}}return null;}
function unchat29(o){if(o.chat){const C=HK29.chat[o.chat[0]];if(C&&C[o.chat[1]]===o)C[o.chat[1]]=null;o.chat=null;}}
function release29(o){unseat29(o);unchat29(o);if(o.box)o.box.visible=false;if(o.tool)o.tool.visible=false;o.carry=0;}
function begin29(o,spec,snap){release29(o);o.spec=spec;o.fx=o.fz=null;o.mv=0;o.stuck=0;o.sub=0;o.dw=0;o.a='idle';o.pl='';let T=null;
 switch(spec.t){
  case'home':T=home29(o);o.after='hide';break;
  case'down':{const w=SPOT29.well[o.k%3];T=[w[0],w[1]];o.after='down';o.pl='kuyu';break;}
  case'out':T=[spec.x,spec.z];o.after='hide';break;
  case'at':T=[spec.x,spec.z];o.after='act';o.a=spec.a;o.fx=spec.fx;o.fz=spec.fz;o.pl=spec.pl||'';break;
  case'han':{const s=seat29(o);if(!s){T=home29(o);o.after='hide';break;}T=[s[0],s[1]];o.after='act';o.a=spec.a||(s[4]==='sit'&&o.trait==='sarhos'?'drink':s[4]==='sit'?(Math.random()<.5?'drink':'eat'):s[4]==='bar'?'drink':s[4]);o.fx=s[2];o.fz=s[3];o.pl='han';break;}
  case'chat':{const c=chat29(o);if(!c){T=home29(o);o.after='hide';break;}T=[c[0],c[1]];o.after='act';o.a='talk';o.fx=c[2];o.fz=c[3];o.pl='meydan';break;}
  case'camp':{const c=CAMP29[o.k%CAMP29.length];T=[c[0]+R(-.3,.3),c[1]+R(-.2,.2)];o.after='act';o.a=c[2];o.fx=FIRE29[0];o.fz=FIRE29[1];o.pl='kamp';break;}
  case'serve':T=[33.2,7.4];o.after='serve';o.pl='han';break;
  case'carry':T=spec.a;o.after='load';break;
  case'route':case'visit':{const pts=spec.pts;let bi=0,bd=1e9;for(let i=0;i<pts.length;i++){const d=Math.hypot(pts[i][0]-o.x,pts[i][1]-o.z);if(d<bd){bd=d;bi=i;}}o.sub=bi;T=pts[bi];o.after='dwell';break;}
  case'play':T=play29(o);o.after='dwell';break;
  case'shop':{const s=STALL29[(o.k+Math.floor(Date.now()/600000))%STALL29.length];T=[s[0]+R(-.5,.5),s[1]+1.15];o.after='act';o.a='idle';o.fx=s[0];o.fz=s[1];o.pl='carsi';break;}
  default:T=home29(o);o.after='hide';}
 if(snap){o.x=T[0];o.z=T[1];o.m='arr';if(o.after==='down'){o.hid=true;o.m='hid';o.hidAt='well';}}else{if(o.hid){const w=SPOT29.well[o.k%3];const hd=o.hidAt==='well'?[w[0],w[1]]:o.hidAt==='out'?[GATEE29[0],GATEE29[1]]:home29(o);o.x=hd[0];o.z=hd[1];o.hid=false;}goal29(o,T[0],T[1]);}}
function play29(o){for(let t=0;t<10;t++){const a=R(0,6.28),d=R(6.8,12.5),x=30+Math.sin(a)*d,z=26+Math.cos(a)*d;if(free29(x,z)&&!(typeof inAny21==='function'&&inAny21(x,z,.5)))return[x,z];}return[30,34.5];}
/* varınca */
function arrive29(o){const s=o.spec||{};switch(o.after){
  case'hide':o.hid=true;o.m='hid';o.hidAt=s.t==='out'?'out':'home';break;
  case'down':o.m='act';o.a='idle';o.dw=R(2,5);o.after='godown';break;
  case'act':o.m='act';break;
  case'dwell':o.m='act';o.a=s.a||(s.t==='play'?'idle':'idle');o.dw=s.dw?R(s.dw[0],s.dw[1]):R(1,3.5);break;
  case'serve':o.m='act';o.a='wipe';o.fx=33.2;o.fz=6;o.dw=R(3,6);break;
  case'load':o.m='act';o.a='work';o.dw=R(2.5,4.5);o.fx=o.x;o.fz=o.z+1;break;
  case'drop':o.m='act';o.a='work';o.dw=R(1.5,3);o.fx=o.x+1;o.fz=o.z;break;}}
function dwellDone29(o){const s=o.spec||{};
 if(o.after==='godown'){o.hid=true;o.m='hid';o.hidAt='well';return;}
 if(s.t==='route'||s.t==='visit'){o.sub=(o.sub+1)%s.pts.length;const p=s.pts[o.sub];goal29(o,p[0],p[1]);o.after='dwell';return;}
 if(s.t==='play'){const p=play29(o);goal29(o,p[0],p[1]);o.after='dwell';return;}
 if(s.t==='serve'){if(o.after==='serve'){let tg=null;for(const q of HK29.seats)if(q&&q.m==='act'&&Math.random()<.5){tg=q;break;}const p=tg?[tg.x+.55,tg.z-.45]:[R(25,35),R(9.5,13.5)];goal29(o,p[0],p[1]);o.after='dwell';o.carry=1;if(o.box){o.box.visible=true;o.box.scale.set(.36,.05,.28);}}else{goal29(o,33.2,7.4);o.after='serve';o.carry=0;if(o.box)o.box.visible=false;}return;}
 if(s.t==='carry'){if(o.after==='load'){o.carry=1;if(o.box){o.box.visible=true;o.box.scale.set(.42,.3,.3);}goal29(o,s.b[0],s.b[1]);o.after='drop';}else{o.carry=0;if(o.box)o.box.visible=false;if(s.once){o.a='idle';o.m='act';o.dw=0;o.after='act';return;}goal29(o,s.a[0],s.a[1]);o.after='load';}return;}}
/* ---------- adım ---------- */
const V29={spd:0,act:null,hurt:0,T:0};
function step29(o,dt){const c=HK29.c;if(!c)return;
 if(o.talk){o.m=o.m==='walk'?'act':o.m;}
 /* 28_soz: tutuluyorsa dur; yürütülüyorsa yürü */
 const held=!!o.sz28;
 if(!held&&!o.talk){if(o.st==='go'&&typeof SZ28!=='undefined'&&SZ28.wb===o){walkTo29(o,o.tx,o.tz,dt,true);if(Math.hypot(o.tx-o.x,o.tz-o.z)<.3)o.st='idle';o.m28=1;pose29(o,dt);return;}
  if(o.m28){o.m28=0;if(o.spec)begin29(o,o.spec,false);}
  const si=curSeg29(o,c);if(si!==o.seg){o.seg=si;if(si>=0)begin29(o,o.plan[si][2],!o.placed);o.placed=1;}}
 if(o.hid){return;}
 if(!held&&!o.talk){
  if(o.m==='arr'){arrive29(o);}
  else if(o.m==='walk'){const p=o.path&&o.path[o.pi];if(!p){o.m='arr';}else{walkTo29(o,p.x,p.z,dt,false);if(Math.hypot(p.x-o.x,p.z-o.z)<.25){o.pi++;if(o.pi>=o.path.length){o.m='arr';}}}}
  else if(o.m==='act'&&o.dw>0){o.dw-=dt;if(o.dw<=0)dwellDone29(o);}}
 pose29(o,dt);}
function walkTo29(o,x,z,dt,free){const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz)||1;let vx=dx/d,vz=dz/d;const dP=Math.hypot(P.x-o.x,P.z-o.z);
 if(dP<1.3&&dP>.12&&(P.x-o.x)*vx+(P.z-o.z)*vz>0){const sx=-vz,sz=vx,sd=(P.x-o.x)*sx+(P.z-o.z)*sz>0?-1:1;vx+=sx*sd*1.1;vz+=sz*sd*1.1;const l=Math.hypot(vx,vz)||1;vx/=l;vz/=l;}
 /* 1092: dikili uzuv taşıyanın çevresinden dolanırlar */{const u=typeof DIKIS1092!=='undefined'?DIKIS1092.uzak():0;if(u&&dP<u&&dP>.12){const g=(u-dP)/u*1.6;vx+=(o.x-P.x)/dP*g;vz+=(o.z-P.z)/dP*g;const l=Math.hypot(vx,vz)||1;vx/=l;vz/=l;}}
 const sp=o.spd*(o.spec&&o.spec.t==='play'?1.7:1)*(o.carry?.85:1),x0=o.x,z0=o.z;const st=Math.min(d,sp*dt);
 moveEnt(o,vx*st,vz*st,.28);
 const mx=o.x-x0,mz=o.z-z0,mv=Math.hypot(mx,mz);
 if(mv<st*.3){if((o.stuck+=dt)>2){o.stuck=0;if(free){o.st='idle';}else{
  if(o.pk)delete HK29.paths[o.pk];o.path=null;o.pi=0;o.pk=Math.floor(o.x)+','+Math.floor(o.z)+'>'+Math.floor(o.gx)+','+Math.floor(o.gz);o.m='wait';
  if(!HK29.pq.includes(o))HK29.pq.push(o);}}}else o.stuck=0;
 o.mv=mv/Math.max(dt,1e-3);if(o.rig&&mv>.001){const yw=Math.atan2(mx,mz);o.rig.yaw.rotation.y+=angDiff(yw,o.rig.yaw.rotation.y)*(1-Math.exp(-dt*6));}}
/* ---------- duruşlar ---------- */
function pose29(o,dt){const r=o.rig;o.root.position.x=o.x;o.root.position.z=o.z;if(o.inter){o.inter.x=o.x;o.inter.z=o.z;}if(!r||!o.vis)return;
 const moving=o.m==='walk'&&!o.sz28&&!o.talk||(o.st==='go'&&o.m28);V29.T=T;V29.spd=moving?Math.min(3,(o.mv??0))*1.6:0;animRig(r,dt,V29);
 if(o.tool)o.tool.visible=!moving&&(o.a==='fish'||o.a==='sweep');
 if(moving){if(o.carry){r.armL.rotation.x=r.armR.rotation.x=-1.2;}else if(o.kind==='kid'&&r.body)r.body.position.y+=Math.abs(Math.sin(T*9+o.ph))*.08;return;}
 const t=(o.tp=(o.tp||0)+dt)+o.ph;let face=null;
 if(o.talk)face=[P.x,P.z];else if(o.fx!=null&&o.fz!=null)face=[o.fx,o.fz];
 if(face&&!o.sz28&&Math.hypot(face[0]-o.x,face[1]-o.z)>.22){const yw=Math.atan2(face[0]-o.x,face[1]-o.z);r.yaw.rotation.y+=angDiff(yw,r.yaw.rotation.y)*Math.min(1,dt*5);}
 const sitL=v=>{if(r.legL){r.legL.rotation.x=r.legR.rotation.x=v;}};let a=o.talk?(o.a==='sit'||o.a==='drink'||o.a==='eat'||o.a==='sitg'||o.a==='rim'||o.a==='beg'?o.a:'talk'):o.sz28&&(o.a==='idle'||o.a==='work')?'talk':o.a;
 /* Emre 2026-12-10: yukaridan kamerada oturan/yere cokmus sakin yatiyor ve yere gomulmus gorunuyor: hepsi ayakta */if(a==='sit'||a==='sitg'||a==='rim'||a==='beg'||a==='scrub')a='idle';
 switch(a){
  case'sit':case'drink':case'eat':if(a==='sit'){sitL(-1.4);r.body.position.y=-.16;}r.armL.rotation.x=-.75;r.armR.rotation.x=-.75;
   if(a==='drink'){const q=(t*.16)%1;if(q<.18){r.armR.rotation.x=-2.15;r.head.rotation.x=-.28;}}else if(a==='eat'){r.armR.rotation.x=-1.05+Math.abs(Math.sin(t*2.2))*.45;}
   if(o.sz28){r.armR.rotation.x=-.9+Math.sin(t*2.6)*.3;}break;
  case'rim':sitL(-1.35);r.body.position.y=.1;r.armL.rotation.x=r.armR.rotation.x=-.35;r.head.rotation.y=Math.sin(t*.3)*.5;break;
  case'sitg':case'beg':sitL(-1.5);r.body.position.y=-.5;r.armL.rotation.x=-.3;r.armR.rotation.x=a==='beg'?-1.25+Math.sin(t*.7)*.08:-.3;break;
  case'stir':r.armR.rotation.x=-1.1;r.armR.rotation.z=Math.sin(t*2.4)*.35;r.armL.rotation.x=-.5;break;
  case'sweep':r.chest.rotation.x+=.3;r.armR.rotation.x=-.75;r.armL.rotation.x=-.55;r.armR.rotation.z=Math.sin(t*2.6)*.4;r.armL.rotation.z=Math.sin(t*2.6)*.3;break;
  case'fish':r.armR.rotation.x=-1.0+(t%7<.25?-.4:0);r.armL.rotation.x=-.9;break;
  case'scrub':sitL(-1.2);r.body.position.y=-.4;r.chest.rotation.x+=.45;r.armL.rotation.x=r.armR.rotation.x=-1.15+Math.sin(t*6)*.25;break;
  case'crank':r.armL.rotation.x=r.armR.rotation.x=-1.1+Math.sin(t*2)*.4;r.armR.rotation.z=Math.cos(t*2)*.25;break;
  case'preach':r.armR.rotation.x=-2.4+Math.sin(t*1.3)*.35;r.armL.rotation.x=-.5+Math.sin(t*.9)*.3;r.chest.rotation.x-=.08;break;
  case'pray':sitL(-1.1);r.body.position.y=-.38;r.armL.rotation.x=r.armR.rotation.x=-.85;r.armL.rotation.z=.25;r.armR.rotation.z=-.25;r.head.rotation.x=.4;break;
  case'hammer':case'spar':{const q=(t*1.4)%1;r.armR.rotation.x=q<.55?-2.5+q/.55*.4:(q<.68?-2.1+(q-.55)/.13*1.9:-.2-(q-.68)/.32*2.3);r.armL.rotation.x=-.6;break;}
  case'read':r.armL.rotation.x=r.armR.rotation.x=-.95+Math.sin(t*.8)*.06;r.head.rotation.x=.22;break;
  case'count':r.armR.rotation.x=-1.15+Math.abs(Math.sin(t*4))*.35;r.armL.rotation.x=-.8;break;
  case'groom':r.armR.rotation.x=-1.25;r.armR.rotation.z=Math.sin(t*2.2)*.45;r.armL.rotation.x=-.4;break;
  case'wipe':r.armR.rotation.x=-1.0;r.armR.rotation.z=Math.sin(t*3.4)*.35;break;
  case'work':r.armR.rotation.x=-1.0+Math.sin(t*5)*.25;r.armL.rotation.x=-.8+Math.sin(t*5+1)*.15;break;
  case'talk':r.armR.rotation.x=-.45+Math.max(0,Math.sin(t*1.7))*.5;r.armL.rotation.x=-.2;r.head.rotation.y=Math.sin(t*.8)*.25;break;
  case'listen':r.head.rotation.x=-.15;r.head.rotation.z=.18;r.armL.rotation.x=r.armR.rotation.x=-.2;break;
  default:r.head.rotation.y=Math.sin(t*.4)*.6;}
 /* yakındaki oyuncuya baş çevir (oturan/çalışan) */
 if(!o.talk&&!o.sz28){const d=Math.hypot(P.x-o.x,P.z-o.z);if(d<3.2){const w=clamp(angDiff(Math.atan2(P.x-o.x,P.z-o.z),r.yaw.rotation.y),-1,1);r.head.rotation.y=w*.8;}}}
/* ---------- görünürlük + bütçe ---------- */
function inside29(o){if(typeof KB21==='undefined')return null;for(const b of KB21)if(inRect21(o.x,o.z,b,-.2))return b;return null;}
function seeIn29(b){if(inRect21(P.x,P.z,b,-.3))return true;for(const F of (K21.fade||[]))if(F.b===b)return F.o<.9;return false;}
function visTick29(){HK29.cap=(LOW||SET.bat||SET.q==='low')?8:(typeof HIGH!=='undefined'&&HIGH?17:12);const L=[];for(const o of HK29.list){o.wantVis=false;if(o.hid)continue;const d=Math.hypot(o.x-P.x,o.z-P.z);if(d>(o.vis?28:24))continue;const b=inside29(o);if(b&&!seeIn29(b))continue;L.push([o,d-(o.talk||o.sz28?99:o.vis?2.5:0)]);}
 L.sort((a,b)=>a[1]-b[1]);let built=0;for(let i=0;i<L.length&&i<HK29.cap;i++){const o=L[i][0];if(!o.rig){if(built>=1)continue;built++;rig29(o);}o.wantVis=true;}}
/* ---------- Han büyümesi ve sığınmacı kampı (tek seferlik, birleşik geometri) ---------- */
function camp29(z){if(HK29.cg||typeof Bag21==='undefined')return;const M=mats21(),C=new Bag21(),W=new Bag21(),G=new Bag21();
 TENT29.forEach(([x,y],i)=>{const col=[0x8a7a62,0x6a5a4a,0x7a6a52,0x5a5040][i];C.add(G21.tri,x,0,y,2.0,1.5,2.2,col,0,0,0);W.box(x,1.5,y,.08,.08,2.3,0x4a3222);});
 for(let i=0;i<6;i++){const a=i/6*6.28;W.add(G21.box,FIRE29[0]+Math.sin(a)*.32,.08,FIRE29[1]+Math.cos(a)*.32,.5,.1,.1,0x3a2a1a,0,a,0);}G.cyl(FIRE29[0],.2,FIRE29[1],.22,.3,0xff7a30,6);
 const g=new THREE.Group();g.userData.k21=1;C.build(M.cloth,g);W.build(M.wood,g);G.build(M.glow,g);z.group.add(g);HK29.cg=g;
 try{z.emit.push({x:FIRE29[0],y:.3,z:FIRE29[1],k:'flame',c:[1,.48,.14],a:0,k21:1});}catch(e){}}
/* ---------- TL10 bağlantısı ---------- */
{for(let i=ACTDEF10.length-1;i>=0;i--)if(ACTDEF10[i][0]==='work'||ACTDEF10[i][0]==='ref')ACTDEF10.splice(i,1);}
{const _tb=tlBuild10;tlBuild10=function(z){const r=_tb.apply(this,arguments);try{init29();camp29(z);HK29.cap=(LOW||SET.bat||SET.q==='low')?10:(typeof HIGH!=='undefined'&&HIGH?22:16);
  for(const o of HK29.list){if(!o.root){o.root=new THREE.Group();}o.root.position.set(o.x,0,o.z);z.group.add(o.root);if(o.inter&&z.inter.indexOf(o.inter)<0)z.inter.push(o.inter);o.seg=-1;o.placed=0;o.hid=false;TL10.act.push(o);}
  HK29.seats.length=0;HK29.chat={};}catch(e){console.warn('halk29 kur',e);}return r;};}
{const _ts=tlStep10;tlStep10=function(o,dt){if(o&&o.h29)return step29(o,dt);return _ts.apply(this,arguments);};}
/* bark: sakin kendi işine göre konuşur; tellal haberi okur */
{const _bl=barkLine10;barkLine10=function(o){try{if(o&&o.h29){const dl=depth29(o);if(dl&&Math.random()<.5)return dl;const L=(BRK29[o.job]||[]).concat(BRK29['*']);if(Math.random()<.75)return L[RI(0,L.length-1)];}}catch(e){}return _bl.apply(this,arguments);};}
function depth29(o){try{const f=floorFF(P.maxFloor||1);let best=null;for(const x of DER29)if(f>=x[0])best=x;return best?best[1]:null;}catch(e){return null;}}
function bark29(o,txt,sec){if(typeof TL10==='undefined')return;if(typeof SZ28!=='undefined'&&(SZ28.on||SZ28.walk>0))return;if(!TL10.bark){const d=document.createElement('div');d.id='bark10';document.body.appendChild(d);TL10.bark=d;}
 TL10.bark.textContent=txt;TL10.bark.style.display='block';TL10.barkO=o;TL10.barkT=sec||(typeof rt28==='function'?rt28(txt):4);TL10.barkCd=Math.max(TL10.barkCd||0,6);}
function news29(d){const n=HAB29.length;return[HAB29[(d*2)%n],HAB29[(d*2+1)%n]];}
/* ---------- mekân sohbetleri ---------- */
const MR29=[];
function mekan29(){if(typeof start28!=='function'||typeof SZ28==='undefined'||SZ28.on||SZ28.walk>0||paused28())return;
 const L=HK29.list.filter(o=>o.vis&&o.m==='act'&&!o.sz28&&!o.talk&&o.kind!=='kid'&&o.pl&&MEK29[o.pl]&&Math.hypot(o.x-P.x,o.z-P.z)<11);
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const A=L[i],B=L[j];if(A.pl!==B.pl||Math.hypot(A.x-B.x,A.z-B.z)>2.8)continue;
  const pool=MEK29[A.pl];let k=-1;for(let t=0;t<8;t++){const q=RI(0,pool.length-1);if(MR29.indexOf(A.pl+q)<0){k=q;break;}}if(k<0)k=RI(0,pool.length-1);
  MR29.push(A.pl+k);if(MR29.length>24)MR29.shift();start28({A,B,nA:A.n,nB:B.n,d:pool[k],sid:null});return;}}
/* ---------- konuşma kartı ---------- */
function el29(){if(!HK29.el){const d=document.createElement('div');d.id='halk29';document.body.appendChild(d);d.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-h29]');if(!b)return;e.stopPropagation();answer29(b.dataset.h29);});HK29.el=d;}return HK29.el;}
function talk29(o){if(HK29.talk&&HK29.talk!==o)HK29.talk.talk=false;HK29.talk=o;o.talk=true;const S=st29();S.n[o.n]=(S.n[o.n]||0)+1;
 const n=S.n[o.n];let g=TRT29[o.trait]?TRT29[o.trait][(n+o.k)%TRT29[o.trait].length]:'Efendim?';
 if(o.kind==='kid')g=['Sen gemiyle gelen yabancısın! Kuyuya inecek misin?','Annem yabancılarla konuşma diyor. Ama sen iyi birine benziyorsun.'][n%2];
 if(n>=3&&o.kind!=='kid')g=(P.name?P.name+', ':'')+['yine sen. Gel, otur.','seni unutmadım. Ne soracaksın bugün?','kale seni tanımaya başladı.'][n%3];
 const f=(()=>{try{return floorFF(P.maxFloor||1);}catch(e){return 1;}})(),dl=S.dp[o.n]||0;let dx=null;for(const x of DER29)if(f>=x[0]&&x[0]>dl)dx=x;if(dx){S.dp[o.n]=dx[0];g=dx[1]+' '+g;}
 show29(o,g);try{sfx('ui_open');}catch(e){}}
function show29(o,txt){const e=el29(),S=st29(),c=HK29.c||clk29();const kid=o.kind==='kid';
 const tops=kid?[['ben','Sen kimsin?'],['kuyu','Kuyu'],['haber','Bugün ne oldu?']]:[['ben','Kendini anlat'],['kuyu','○ Kuyu'],['kul','≋ Kül yağmuru'],['efs','⚔ '+HALK29_EFS],['kapak','⛓ Kapakçılar'],['para','¤ Para · iş'],['tarih','❡ Kuyunun tarihi'],['haber','❢ Bugünün haberi']];
 if(!kid&&(S.n[o.n]||0)>=3&&!S.s[o.n])tops.push(['sir','… Sana bir şey söyleyeyim mi?']);
 e.innerHTML=`<header><b>${esc(o.n)}</b><small>${esc(o.title)} · ${hFmt29(c.h)} ${hName29(c.h)}</small><button data-h29="x" aria-label="Kapat">✕</button></header><p>${esc(txt)}</p><nav>${tops.map(t=>`<button data-h29="${t[0]}">${esc(t[1])}</button>`).join('')}</nav>`;
 e.style.display='block';}
function pick29(k,o){const S=st29();const T=TOP29[k];const H=S.h[k]||(S.h[k]=[]);const ok=[];for(let i=0;i<T.L.length;i++){const s=T.L[i][0];if((s==='*'||s===o.sta)&&H.indexOf(i)<0)ok.push(i);}
 if(!ok.length){S.h[k]=[];return pick29(k,o);}const i=ok[(o.k+H.length)%ok.length];H.push(i);return T.L[i][1];}
function answer29(k){const o=HK29.talk;if(!o)return;if(k==='x'){close29();return;}const S=st29();let t='';
 try{if(k==='ben'){const b=S.b[o.n]=(S.b[o.n]||0)+1;const J=JOB29[o.job]||{d:['…']};
   const seq=[(ORG29[o.org]||ORG29.yerli)[o.k%2]||ORG29[o.org][0],(MOT29[o.mot]||MOT29.yerli)[(o.k+1)%(MOT29[o.mot]||MOT29.yerli).length],J.d[0],J.d[1]||J.d[0],STA29[o.sta][o.k%STA29[o.sta].length],homeLine29(o)];
   t=o.kind==='kid'?[J.d[0],J.d[1],'Babam '+(o.n==='Liv'?'hamal Bram':'çalışıyor')+'. Ben büyüyünce kafesçi olacağım!'][(b-1)%3]:seq[(b-1)%seq.length];}
  else if(TOP29[k]){t=pick29(k,o);}
  else if(k==='tarih'){const i=S.tar%TAR29.length;S.tar++;t=(o.org==='yerli'||o.job==='yasli'?'':'Bana anlatılana göre… ')+TAR29[i];}
  else if(k==='haber'){const c=HK29.c||clk29(),N=news29(c.d),nw=c.h<12?N[0]:N[(o.k+S.tar)%2];t=(o.kind==='kid'?'Tellal amca bağırdı: ':'Tellal bugün okudu: “')+nw.h+(o.kind==='kid'?'':'” ')+(o.kind==='kid'?'':nw.r[o.sta]||'');}
  else if(k==='sir'){S.s[o.n]=1;t=(JOB29[o.job]||{}).s||'…';try{if(o.trait!=='agzisiki'&&o.kind!=='ref'){const gld=10+(P.lvl||1)*3;P.gold+=gld;t+=` (${o.n} sana ${gld} altın sıkıştırdı: “Sus, kimseye söyleme.”)`;}}catch(e){}}
 }catch(err){t='…';}
 try{save();}catch(e){}show29(o,t);}
function homeLine29(o){const h=o.home;const w=h==='han'?'Han\'ın üst katında bir oda tutuyorum. Brann her ay kirayı biraz artırıyor.':h==='cadir'?'Kalenin güneybatısındaki çadırlarda kalıyorum. Ateşin başında bul beni.':h==='talim'?'Talimhane\'nin koğuşunda yatarım. On iki ranza, on iki horlama.':h==='demir'?'Demirhane\'nin çatı arasında uyurum. Kışın sıcak, yazın cehennem.':h==='simya'?'Simyahane\'nin arka odasında kalıyorum. Rüyalarım kokulu.':h==='muhur'?'Mühürhane\'de, kitapların arasında yatarım. Kitaplar fısıldaşır.':(+h.slice(1)<7?'Doğu mahallesinde, rıhtım yolunun üstünde oturuyorum.':'Güney mahallesinde, kanala yakın bir evde oturuyorum.');return w;}
function close29(){const o=HK29.talk;if(o)o.talk=false;HK29.talk=null;if(HK29.el)HK29.el.style.display='none';}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&HK29.talk)close29();});
/* ---------- kare döngüsü (TL10'dan sonra çalışır) ---------- */
XTICK.push(dt=>{try{
 const inTown=!!(P&&TOWN&&Z===TOWN);if(!inTown){if(HK29.talk)close29();return;}
 const c=HK29.c=clk29();
 /* gün ışığı kale saatine bağlı */
 if(typeof hemi!=='undefined'&&typeof dirL!=='undefined'){const day=clamp((.5+.5*Math.cos((c.h-13)/24*6.2832))*1.35-.12,0,1);hemi.intensity=lerp(.32,.8,day);dirL.intensity=lerp(.1,.55,day);}
 if(!HK29.list.length||TL10.zid!==TOWN.id)return;
 /* yol araması 3 ms'ye varır: karede bir, üst üste iki karede değil */if(HK29.pq.length&&(HK29.pk=!HK29.pk))pathTick29();
 if((HK29.vt-=dt)<=0){HK29.vt=.35;visTick29();}
 for(const o of HK29.list){const v=!!(o.wantVis&&o.rig&&!o.hid);o.vis=v;if(o.root)o.root.visible=v;if(o.inter)o.inter.hidden=!v;}
 /* tellal: duyuru saatinde haber balonu */
 const cr=HK29.by.Odd;if(cr&&cr.vis&&cr.spec&&cr.spec.cry&&cr.m==='act'&&(HK29.crier-=dt)<=0&&Math.hypot(cr.x-P.x,cr.z-P.z)<16){HK29.crier=14;const N=news29(c.d);bark29(cr,'❢ '+(c.h<12?N[0]:N[1]).h,6);}
 /* konuşma kartı: uzaklaşınca kapanır */
 if(HK29.talk){const o=HK29.talk;if(Math.hypot(o.x-P.x,o.z-P.z)>3.6||o.hid||panelOpen())close29();}
 if((HK29.mt-=dt)<=0){HK29.mt=R(9,15);mekan29();}
}catch(err){if(!HK29.err){HK29.err=1;console.warn('halk29',err);}}});
/* KALE21 düzen 2 (geniş/simetrik binalar, köşe kapılar): bina içi iş/oturma/ev noktaları yeni dikdörtgene orantılı taşınır
   (pah önüne düşen içeri itilir), kapı önü noktaları yeni kapılara alınır. Yüz dönme hedefi aynı orantıyla taşınır. */
(function relay29(){try{if(typeof KB21==='undefined'||typeof inOld21!=='function')return;const fb=(x,z)=>KB21.find(b=>b.r0&&b.map21&&inOld21(b,x,z));
 const mv=(a,i,j,k,l)=>{const b=fb(a[i],a[j]);if(!b)return;if(k!=null&&typeof a[k]==='number'&&inOld21(b,a[k],a[l])){const q=b.lm21(a[k],a[l]);a[k]=+q[0].toFixed(2);a[l]=+q[1].toFixed(2);}const p=b.map21(a[i],a[j]);a[i]=+p[0].toFixed(2);a[j]=+p[1].toFixed(2);};
 for(const k in BHOME29)mv(BHOME29[k],0,1);for(const k in SPOT29)for(const s of SPOT29[k])mv(s,0,1,3,4);for(const h of HANS29)mv(h,0,1,2,3);mv(SIG29,0,1,2,3);
 const dr=(a,id)=>{const b=KB21.find(x=>x.id===id),K=b&&cor21(b);if(K){a[0]=+(K.mx+K.nx*1.4).toFixed(2);a[1]=+(K.mz+K.nz*1.4).toFixed(2);}};dr(CARSID29,'carsi');dr(DEMIRD29,'demir');dr(SIMYAD29,'simya');}catch(e){console.warn('relay29',e);}})();

