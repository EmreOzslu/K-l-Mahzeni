/* 764 · Tepkime: elementler mahzenle konuşur (82'nin birikintileri yerine; Emre, 23 Ara: "4'ü yap, ilk 25 kat kusursuz").
     yağ + ateş/şimşek   tutuşur, yanındaki yağa atlar, fıçıyı patlatır      su + şimşek   içindeki herkesi çarpar
     su + soğuk          buz tutar: içindekiler donar, üstünden geçen yavaşlar   su/buz + ateş  buhar: içindeki düşman savunmasız kalır
     donmuş + ağır darbe kırılır, kırıkları çevresine saplanır                spor + ateş   bulut patlar
     ıslak düşman        şimşeği yanındaki ıslağa iletir, soğukta daha çabuk donar
   Elementi olmayan sınıf da oynasın diye odalarda dört testi durur (su, yağ, ayaz, kıvılcım): her vuruş kırar.
   İlk 25 katta savaş olan her odada bir birikinti ve onu uyandıran bir testi vardır; sonrasında odaların yarısında.
   Bütün birikintiler TEK çizim (InstancedMesh), testi başına bir çizim. Yeni ışık yok; denetim saniyede dört kez. Kapatma: ?c764=0 */
const TEP764=(()=>{
 const AK=acik710(764),T=(a,b)=>T16(a,b),MAX=34,YAG=0,SU=1,BUZ=2;
 const S={z:null,L:[],m:null,t:0,el:0,ip:null};
 const AD={tutustu:[T('Tutuştu','Ignited'),'fire',T('Yağ alev aldı. Düşmanı içinde tut; alev yandaki yağa da atlar.','Oil burns. Keep enemies inside; fire leaps to the next pool.')],
  carpti:[T('Çarpıldı','Electrified'),'light',T('Su şimşeği iletir: içindeki herkes çarpılır.','Water carries lightning: everyone standing in it is struck.')],
  buz:[T('Buz tuttu','Frozen over'),'cold',T('Su dondu, içindekiler de. Donmuş düşmana ağır vur, kırılsın.','The water froze, and so did they. Hit a frozen enemy hard to shatter it.')],
  buhar:[T('Buhar','Steam'),'stun',T('Ateş suyu buhara çevirir. Buharın içindeki düşman savunmasızdır.','Fire turns water to steam. Enemies inside it are vulnerable.')],
  kirildi:[T('Paramparça','Shattered'),'cold',T('Donmuş düşman kırıldı, kırıkları çevresindekilere saplandı.','The frozen enemy shattered and its shards cut everyone near it.')],
  iletti:[T('İletti','Conducted'),'light',T('Islak düşman şimşeği yanındaki ıslağa geçirir.','A wet enemy passes lightning on to the next wet one.')],
  spor:[T('Spor patladı','Spores ignited'),'fire',T('Spor bulutu ateşle patlar. Uzaktan yak.','Spore clouds explode in fire. Light them from afar.')]};
 const soyle=(k,x,z)=>{const a=AD[k];dmgNum(x,z,a[0],a[1],false,2);const g=P.tep764||(P.tep764={});g[k]=(g[k]||0)+1;if(g[k]===1)msg(`<b style="color:#e8c890">${a[0]}</b> · ${a[2]}`);};
 const d2=(a,b,c,d)=>(a-c)*(a-c)+(b-d)*(b-d),canli=e=>e&&!e.dead&&!e.ally&&!e.gone&&!e.rise&&e.ail&&e.pvp==null;
 const icinde=(e,h,k=0)=>d2(e.x,e.z,h.x,h.z)<(h.r+k+(e.r||.4)*.5)**2;

 /* ---------- hasar: kuşanılı temel becerinin gücü, istenen elemente çevrilmiş ---------- */
 const guc=el=>{const s=Object.assign({},skillInst(P.load[0]||CLASSES[P.cls].load[0]),{call:1,leech:0,vuln:0,ign:el==='fire'?.6:0,shk:el==='light'?.6:0,stun:.3});let n=0;for(const q in s.pk)n+=s.pk[q];s.pk={phys:0,fire:0,cold:0,light:0};s.pk[el]=n;return s;};
 const vur=(e,s,m,x,z,kb)=>{S.el++;try{dealHit(e,s,m*(typeof INS720!=='undefined'?INS720.tasMul():1),{fx:x,fz:z,kb:kb||.1,noLuck:1});}finally{S.el--;}};
 const alan=(x,z,r,el,m,f,kb)=>{const s=guc(el);for(const e of Z.enemies.slice())if(canli(e)&&d2(e.x,e.z,x,z)<(r+e.r)**2){vur(e,s,m,x,z,kb);if(f&&!e.dead)f(e);}};

 /* ---------- görünüş: tek InstancedMesh. a=(tür, yanma, yük, tohum) b=(görünürlük, buz) ---------- */
 const VS=`attribute vec4 a;attribute vec2 b;varying vec2 u;varying vec4 q;varying vec2 w;varying vec3 g;
void main(){u=position.xy;q=a;w=b;vec4 p=instanceMatrix*vec4(position,1.);g=vec3(p.xyz);gl_Position=projectionMatrix*modelViewMatrix*p;}`;
 const FS=`varying vec2 u;varying vec4 q;varying vec2 w;varying vec3 g;uniform float t;uniform vec2 o;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 s=u*2.;float r=length(s),e=n(s*1.7+q.w*9.)*.36+n(s*4.+q.w*5.)*.12,k=1.-smoothstep(.70,.80,r+e*.62-.1);if(k<.01)discard;
float kenar=smoothstep(.42,.72,r+e*.62-.1),d=distance(g.xz,o),yak=mix(.16,1.,smoothstep(11.,1.5,d));
float dal=n(g.xz*2.3+vec2(t*.22,-t*.17))+n(g.xz*3.9-vec2(t*.19,t*.13))*.5,par=smoothstep(.98,1.16,dal);
vec3 yag=mix(vec3(.007,.005,.004),vec3(.075,.045,.020),par*.8+kenar*.3);
vec3 su=mix(vec3(.006,.022,.028),vec3(.045,.115,.13),par*.7+kenar*.25);
float cat=1.-smoothstep(.0,.06,abs(n(g.xz*2.1+q.w*7.)-.5));vec3 buz=mix(vec3(.022,.045,.060),vec3(.105,.165,.20),n(g.xz*5.)*.35+cat*.6+kenar*.25);
vec3 c=mix(mix(yag,su,step(.5,q.x)),buz,w.y)*yak;float al=mix(mix(.90,.74,step(.5,q.x)),.80,w.y);
float al1=n(g.xz*2.6+vec2(0.,-t*1.9))*.65+n(g.xz*5.7+vec2(t*.7,-t*2.7))*.35;
float at=smoothstep(.40,.86,al1+(.5-r)*.18);c=mix(c,mix(vec3(.055,.008,.002),mix(vec3(.42,.075,.010),vec3(.86,.34,.065),at*at),at),q.y*(.55+.45*at));
float sim=1.-smoothstep(.0,.05,abs(n(g.xz*2.8+vec2(floor(t*17.)*3.1,0.))-.5));c+=vec3(.30,.32,.72)*sim*q.z;
gl_FragColor=vec4(c,k*al*w.x);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`;
 let geo=null,mat=null;const O=new THREE.Object3D();
 function kur(z){if(!geo){geo=new THREE.PlaneGeometry(1,1);mat=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{t:{value:0},o:{value:new THREE.Vector2()}},transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});}
  const g=geo.clone(),m=new THREE.InstancedMesh(g,mat,MAX);g.setAttribute('a',new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4));g.setAttribute('b',new THREE.InstancedBufferAttribute(new Float32Array(MAX*2),2));
  m.count=0;m.frustumCulled=false;m.renderOrder=1;m.userData.keep12=1;m.userData.dyn=1;m.name='tepkime764';z.group.add(m);return m;}
 function yer(i,h){O.position.set(h.x,.046+i*.0005,h.z);O.rotation.set(-Math.PI/2,0,h.tohum*6.28);O.scale.setScalar(h.r*2.5);O.updateMatrix();S.m.setMatrixAt(i,O.matrix);S.m.instanceMatrix.needsUpdate=true;}
 function boya(){const A=S.m.geometry.attributes.a,B=S.m.geometry.attributes.b;for(let i=0;i<S.L.length;i++){const h=S.L[i];A.setXYZW(i,h.k===YAG?0:1,h.yv,h.sv,h.tohum);B.setXY(i,h.gor,h.bv);}A.needsUpdate=B.needsUpdate=true;}
 function ekle(k,x,z,r,omur){if(!S.m)return null;let i=S.L.length;if(i>=MAX){i=S.L.findIndex(h=>h.omur<1e8&&!h.yan);if(i<0)return null;}
  const h={x,z,r,k,tohum:Math.random(),omur:omur||1e9,yan:0,buz:0,zt:0,bt:0,tik:0,yv:0,sv:0,bv:0,gor:omur?0:1};S.L[i]=h;S.m.count=S.L.length;yer(i,h);return h;}

 /* ---------- tepkimeler ---------- */
 const buhar=(h,x,z)=>{if(h.bt>0)return;h.bt=4;sfx('ice');smoke(x,.5,z,LOW?5:11,[.50,.53,.55],1.15,2.2,.5);soyle('buhar',x,z);S.bu.push({x,z,r:h.r+.8,t:3.2});P.ail.ign=0;};
 function yak(h,der){if(h.yan>0)return;if(guestNet())h.hostReaction764=false;h.yan=4.2;h.tik=0;if(!der)soyle('tutustu',h.x,h.z);sfx('fire');fireBurst(h.x,.3,h.z,h.r*.6);ringFx(h.x,h.z,0xc85018,.3,h.r+.5,.4);
  after(.12,()=>{if(Z===S.z)breakAt(h.x,h.z,h.r*.8);});
  if((der||0)<4)for(const o of S.L)if(o!==h&&o.k===YAG&&!o.yan&&d2(o.x,o.z,h.x,h.z)<(o.r+h.r+.9)**2)after(.35,()=>{if(Z===S.z)yak(o,(der||0)+1);});}
 function carp(h){if(h.zt>0)return;h.zt=1.5;h.sv=1;sfx('zap');sparks(h.x,.2,h.z,C_LIT,LOW?6:14,5,.35,.1);soyle('carpti',h.x,h.z);let n=0;
  const s=guc('light');for(const e of Z.enemies.slice())if(canli(e)&&icinde(e,h)){if(n++<4)boltFx([[h.x,.1,h.z],[e.x,1,e.z]],0xb8b0ff);vur(e,s,1.9,h.x,h.z);if(!e.dead)e.ail.shock=Math.max(e.ail.shock,4);}}
 function dondur(h){if(h.buz>0){h.buz=Math.max(h.buz,6);return;}h.buz=9;soyle('buz',h.x,h.z);sfx('ice');frostBurst(h.x,.1,h.z,h.r*.8);const s=guc('cold');
  for(const e of Z.enemies.slice())if(canli(e)&&icinde(e,h)){vur(e,s,.8,h.x,h.z);if(!e.dead)e.ail.frozen=Math.max(e.ail.frozen||0,e.boss?.7:2);}}
 /* bir element bir yere değdi */
 function deg(el,x,z,r){if(!S.m||Z!==S.z||S.bas)return;
  for(const h of S.L){if(d2(h.x,h.z,x,z)>=(h.r+r)**2)continue;
   if(h.k===YAG){if(el==='fire'||el==='light')yak(h);else if(el==='cold'&&h.yan>0){h.yan=0;buhar(h,h.x,h.z);}}
   else if(el==='fire'){if(h.buz>0)h.buz=0;buhar(h,h.x,h.z);}
   else if(el==='cold')dondur(h);
   else if(el==='light'&&!(h.buz>0))carp(h);}
  if(el==='fire')for(const b of Z.brk)if(b.kind==='pod712'&&!b.dead&&d2(b.x,b.z,x,z)<((b.cr||1)+r)**2){const R0=(b.cr||1)+1;soyle('spor',b.x,b.z);breakProp(b);fireBurst(b.x,.6,b.z,1.6);sfx('boom');shake(.3);alan(b.x,b.z,R0,'fire',2.6,null,3);break;}}
 const elOf=s=>{const a=s.sk&&s.sk.el||s.el;if(a&&a!=='phys')return a;const p=s.pk;if(!p)return'phys';let k='phys',v=(p.phys||0)*.5;for(const q of['fire','cold','light'])if(p[q]>v){v=p[q];k=q;}return k;};

 ON.add('hit',(e,s,dmg,crit,o)=>{if(!S.m||Z!==S.z||S.el||!s||!e.ail)return;const el=elOf(s);
  if(el!=='phys')deg(el,e.x,e.z,.15);
  const agir=s.sk&&s.sk.tags&&s.sk.tags.includes('melee')||(crit&&s.key);
  if(el==='phys'&&agir&&e.ail.frozen>0&&!(e.kr764>S.t)){e.kr764=S.t+4;const x=e.x,z=e.z,q=guc('cold');soyle('kirildi',x,z);sfx('shatter');frostBurst(x,1,z,1);sparks(x,1,z,[[.75,.9,1],[1,1,1]],LOW?6:14,7,.45,.1,9);
   if(!e.boss)e.ail.frozen=0;after(.03,()=>{if(Z!==S.z)return;if(canli(e))vur(e,q,1.6,P.x,P.z,1);for(const b of Z.enemies.slice())if(b!==e&&canli(b)&&d2(b.x,b.z,x,z)<7.3)vur(b,q,1.3,x,z,2);});}
  if(e.islak764>S.t){
   if(el==='light'&&!(e.il764>S.t)){e.il764=S.t+1;let n=0,b0=e;const q=guc('light');for(const b of Z.enemies.slice())if(b!==e&&canli(b)&&b.islak764>S.t&&d2(b.x,b.z,b0.x,b0.z)<25){b.il764=S.t+1;boltFx([[b0.x,1,b0.z],[b.x,1,b.z]],0xb8b0ff);vur(b,q,1,b0.x,b0.z);b0=b;if(++n===3)break;}if(n)soyle('iletti',e.x,e.z);}
   else if(el==='cold')e.ail.frz+=.3/(e.boss?3:1);
   else if(el==='fire')e.islak764=0;}},-40,'tepkime764');
 /* boşa atılan beceri de yere değer; düşmanın ateşi de yağı tutuşturur */
 if(AK){
  const _ha=hitArea;hitArea=function(x,z,r,s){const v=_ha.apply(this,arguments);if(S.m&&Z===S.z&&s&&!S.el){const el=elOf(s);if(el!=='phys')deg(el,x,z,r*.7);}return v;};
  const _ex=explode;explode=function(p){const v=_ex.apply(this,arguments);if(S.m&&Z===S.z&&p&&p.own==='p'&&p.s){const el=elOf(p.s);if(el!=='phys')deg(el,p.x,p.z,.9);}return v;};
  const _hz=hazard;hazard=function(o){const v=_hz.apply(this,arguments);if(S.m&&Z===S.z&&o){const el=o.kind==='fire'?'fire':o.kind==='pool'?o.el:null;if(el&&el!=='phys')deg(el,o.x,o.z,(o.r||.6)*.6);}return v;};
  hzBuild82=function(){};/* 82'nin tek kullanımlık birikintileri yerine */
 }
 ON.add('hurt',(d,src,el)=>{if(!S.m||Z!==S.z)return;if(el!=='light'&&el!=='fire')return;for(const h of S.L)if(h.k===SU&&!(h.buz>0)&&d2(h.x,h.z,P.x,P.z)<h.r*h.r)return d*(el==='light'?1.25:.75);},0,'tepkime764');

 /* ---------- testiler ---------- */
 const TT={su:[0x0b7c92,0x28c4d8],yag:[0x0c0704,0xd07010],ayaz:[0x3f9fe0,0xc4ecff],kivilcim:[0x4020c8,0xa080ff]},TG={};
 function testiG(k){if(TG[k])return TG[k];const c=new THREE.CylinderGeometry(1,1,1,10),k6=new THREE.CylinderGeometry(1,.62,1,10),s=new THREE.SphereGeometry(1,10,8),r=new THREE.TorusGeometry(1,.16,5,14),[a,b]=TT[k];
  const L=[[k6,0,.2,0,.3,.4,.3,a],[s,0,.46,0,.33,.24,.33,a],[c,0,.70,0,.13,.2,.13,a],[r,0,.81,0,.15,.15,.2,0x241a10,1.5708],[c,0,.40,0,.325,.09,.325,b],[r,0,.52,0,.325,.325,.16,0x241a10,1.5708]];
  if(k==='ayaz'||k==='kivilcim')for(let i=0;i<3;i++)L.push([new THREE.ConeGeometry(1,1,5),Math.sin(i*2.1)*.06,.93,Math.cos(i*2.1)*.06,.05,.3-i*.05,.05,b,Math.cos(i*2.1)*.3,-Math.sin(i*2.1)*.3]);
  else L.push([c,0,.82,0,.11,.02,.11,b]);return TG[k]=KIR718.paint(L);}
 /* sıcak ışık altında dört renk ayırt edilsin: sırlı kil kendi rengini biraz taşır */
 let tm=null;const TM=()=>{if(tm)return tm;tm=new THREE.MeshLambertMaterial({vertexColors:true});tm.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ndiffuseColor.rgb*=.4;totalEmissiveRadiance+=vColor.rgb*.38;');};tm.customProgramCacheKey=()=>'testi764';return tm;};
 function testi(z,k,x,y){const g=KIR718.ob(z,testiG(k),x,0,y);g.material=TM();g.rotation.y=x*7;g.scale.setScalar(1.2);z.brk.push({x,z:y,r:.4,g,kind:'testi764',k});}
 function kir(b){const z=Z;b.dead=1;z.group.remove(b.g);sfx('break');const c=new THREE.Color(TT[b.k][0]);for(let i=0;i<qn(10);i++)PN.emit(b.x,.4,b.z,R(-3,3),R(1,4),R(-3,3),R(.4,.7),R(.07,.14),[c.r,c.g,c.b],12,1,0);
  if(z!==S.z)return;P.testi764=(P.testi764||0)+1;const {x,z:y}=b;
  if(b.k==='su'){ekle(SU,x,y,1.7,16);for(const h of S.L)if(h.yan>0&&d2(h.x,h.z,x,y)<(h.r+1.6)**2){h.yan=0;buhar(h,h.x,h.z);}for(const e of z.enemies)if(canli(e)&&d2(e.x,e.z,x,y)<7)e.islak764=S.t+7;P.ail.ign=0;return;}
  if(b.k==='yag'){const h=ekle(YAG,x,y,1.7,20);if(h&&(S.L.some(q=>q!==h&&q.yan>0&&d2(q.x,q.z,x,y)<(q.r+h.r+.5)**2)||z.hazards.some(q=>q.kind==='fire'&&d2(q.x,q.z,x,y)<(q.r+h.r)**2)))after(.25,()=>{if(Z===z)yak(h);});return;}
  const el=b.k==='ayaz'?'cold':'light',buz=el==='cold';ringFx(x,y,buz?0xa8d8ec:0xb8a8ff,.3,3,.4);if(buz)frostBurst(x,.3,y,1.7);else{sfx('zap');sparks(x,.6,y,C_LIT,LOW?8:18,7,.4,.1);}
  after(.02,()=>{if(Z!==z)return;if(!guestNet())alan(x,y,2.5,el,1.5,e=>{if(buz)e.ail.frozen=Math.max(e.ail.frozen||0,e.boss?.5:e.islak764>S.t?2.4:1.4);else e.ail.shock=Math.max(e.ail.shock,4);},2);deg(el,x,y,2.1);});}
 if(AK){const _bp=breakProp;breakProp=function(b){if(b&&b.kind==='testi764'){if(!b.dead&&!(typeof KOLTUK733!=='undefined'&&KOLTUK733.waterIntent(b)))kir(b);return;}return _bp.apply(this,arguments);};}

 /* ---------- yerleştirme: birikinti düşmanın durduğu yere, testi onun bir iki adım yanına ---------- */
 const DIYAR={buz:[SU,SU,YAG],kor:[YAG,YAG,SU],bahce:[SU,YAG],bosluk:[YAG,SU],mahzen:[YAG,SU]};
 const uygun=z=>AK&&z&&z.kind==='dungeon'&&realFloor(z)&&!z.boss&&!z.train&&!z.pvp&&!z.prolog10&&!z.drill416&&!z.trial&&z.rooms&&z.rooms.length>2;
 const bosmu=(z,x,y,r)=>{for(let i=0;i<12;i++){const a=i*.5236;for(const q of[r,r*.55])if(cellAt(z,Math.floor(x+Math.cos(a)*q),Math.floor(y+Math.sin(a)*q))!==0)return 0;}return cellAt(z,Math.floor(x),Math.floor(y))===0;};
 function birik(z,r,k,rnd){const E=z.enemies.filter(e=>!e.dead&&KIR718.inRoom(r,e.x,e.z));
  for(const cap of[2.3,1.9,1.5,1.2])for(let i=0;i<16;i++){const e=E.length&&i<11?E[Math.floor(rnd()*E.length)]:null,x=e?e.x+(rnd()-.5)*2:r.x+1+rnd()*(r.w-2),y=e?e.z+(rnd()-.5)*2:r.y+1+rnd()*(r.h-2);
   if(!bosmu(z,x,y,cap*.92)||d2(x,y,z.start.x,z.start.z)<30||z.inter.some(q=>d2(q.x,q.z,x,y)<(cap+.8)**2)||S.L.some(h=>d2(h.x,h.z,x,y)<(h.r+cap+.4)**2))continue;
   return ekle(k,x,y,cap);}
  /* dar oda: hücre hücre bak */
  for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){const a=x+.5,b=y+.5;if(bosmu(z,a,b,1)&&d2(a,b,z.start.x,z.start.z)>16&&!z.inter.some(q=>d2(q.x,q.z,a,b)<2)&&!S.L.some(h=>d2(h.x,h.z,a,b)<(h.r+.9)**2))return ekle(k,a,b,1.1);}
  return null;}
 function yanina(z,r,h,k,rnd){for(let i=0;i<90;i++){const a=rnd()*6.28,q=i<26?h.r+.35+rnd()*.7:rnd()*(h.r+1),x=h.x+Math.cos(a)*q,y=h.z+Math.sin(a)*q;if(blocked(x,y,.42)||!losClear(h.x,h.z,x,y)||z.inter.some(b=>d2(b.x,b.z,x,y)<1.7)||z.brk.some(b=>!b.dead&&d2(b.x,b.z,x,y)<(i<60?.8:.45)))continue;testi(z,k,x,y);return 1;}return 0;}
 function doseme(z){const rnd=KIR718.RNG((z.seed||1)^0x764),f=z.ff||z.floor||1,ilk=f<=25,D=DIYAR[z.law764||'mahzen'];let i=Math.floor(rnd()*4),n=0;
  for(const r of z.rooms){if(r===z.rooms[0]||r.k713==='v'||r.w<4||r.h<4||S.L.length>=24)continue;if(z.g557&&KIR718.inRoom(r,z.g557.x0,z.g557.z0))continue;
   const E=z.enemies.some(e=>!e.dead&&KIR718.inRoom(r,e.x,e.z));if(ilk?!E&&!z.ds767&&rnd()<.6:rnd()<.5)continue;
   const k=D[i%D.length],h=birik(z,r,k,rnd);if(!h)continue;const t=k===YAG?'kivilcim':i%4<2?'kivilcim':'ayaz';if(yanina(z,r,h,t,rnd)||yanina(z,r,h,t,rnd))n++;
   if(rnd()<.45)yanina(z,r,h,k===YAG?'su':rnd()<.5?'yag':'su',rnd);i++;}
  z.tep764=n;}
 ON.add('floor',()=>{S.L=[];S.bu=[];S.m=null;S.z=null;S.ip=null;const z=Z;if(!uygun(z))return;S.z=z;try{z.law764=z.hand557?'mahzen':(()=>{const B=(z.biome5&&z.biome5.n)||'';return/Buz|Kristal/.test(B)?'buz':/Kök|Batık/.test(B)?'bahce':/Dökümhane/.test(B)?'kor':/Obsidyen/.test(B)?'bosluk':'mahzen';})();
   if(z.tepM){S.L=z.tepL;S.m=z.tepM;}else{S.m=z.tepM=kur(z);z.tepL=S.L;doseme(z);z.hz82=[];}boya();}catch(e){S.m=null;console.warn('764',e);}},-90,'tepkime764');

 /* ---------- akış ---------- */
 S.bu=[];let c=0;
 XTICK.push(dt=>{if(!S.m||Z!==S.z||!(dt>0))return;S.t+=dt;mat.uniforms.t.value=(mat.uniforms.t.value+dt)%600;mat.uniforms.o.value.set(P.x,P.z);let kirli=0;
  for(let i=S.L.length-1;i>=0;i--){const h=S.L[i];if(h.zt>0)h.zt-=dt;if(h.bt>0)h.bt-=dt;if(h.buz>0)h.buz-=dt;if(h.omur<1e8)h.omur-=dt;
   const yv=h.yan>0?1:0,sv=h.zt>1?1:0,bv=h.buz>0?1:0,gor=h.omur>0?Math.min(1,h.omur/2):0,q=Math.min(1,dt*7);
   if(Math.abs(h.yv-yv)+Math.abs(h.sv-sv)+Math.abs(h.bv-bv)+Math.abs(h.gor-gor)>.004){h.yv+=(yv-h.yv)*q;h.sv+=(sv-h.sv)*q;h.bv+=(bv-h.bv)*q;h.gor+=(gor-h.gor)*Math.min(1,dt*9);kirli=1;}
   if(h.yan>0){h.yan-=dt;if(chance((LOW?.25:.6)*QF)&&d2(h.x,h.z,P.x,P.z)<250){const a=R(0,6.28),r=Math.sqrt(Math.random())*h.r*.85;PA.emit(h.x+Math.cos(a)*r,.1,h.z+Math.sin(a)*r,0,R(.9,2),0,R(.3,.6),R(.16,.32),pick(C_FIRE),-.5,1,-.4);}
    if((h.tik-=dt)<=0){h.tik=.5;if(!guestNet()||!h.hostReaction764){const s=guc('fire');for(const e of Z.enemies.slice())if(canli(e)&&icinde(e,h))vur(e,s,.5,h.x,h.z);}
     if((Z.ff||Z.floor)>=3&&!P.dead&&d2(P.x,P.z,h.x,h.z)<h.r*h.r*.8)enemyHitPlayer(null,ST.maxHp*.025,'fire','aoe');}
    if(h.yan<=0){h.k===YAG&&(h.omur=Math.min(h.omur,2));decal(TEX.scorch,h.x,h.z,h.r*2.1,0xffffff,.7,40);}}
   if(h.omur<=0&&h.gor<.02){const son=S.L.length-1;if(i<son){S.L[i]=S.L[son];yer(i,S.L[i]);}S.L.pop();S.m.count=S.L.length;kirli=1;}}
  if(kirli)boya();
  if((c-=dt)>0)return;c=.25;
  for(let i=S.bu.length-1;i>=0;i--){const b=S.bu[i];if((b.t-=.25)<=0){S.bu.splice(i,1);continue;}for(const e of Z.enemies)if(canli(e)&&d2(e.x,e.z,b.x,b.z)<b.r*b.r)e.ail.vuln=Math.max(e.ail.vuln,1.2);if(!LOW&&chance(.6))smoke(b.x+R(-1,1),.4,b.z+R(-1,1),1,[.5,.53,.55],1,1.6,.35);}
  for(const h of S.L){if(h.k!==SU||d2(h.x,h.z,P.x,P.z)>900)continue;const buz=h.buz>0;for(const e of Z.enemies)if(canli(e)&&icinde(e,h)){if(buz)e.ail.cslow=Math.max(e.ail.cslow||0,.6);else e.islak764=S.t+5;}if(!buz&&P.ail.ign>0&&d2(h.x,h.z,P.x,P.z)<h.r*h.r)P.ail.ign=0;}
  if(!LOW)for(const e of Z.enemies)if(e.islak764>S.t&&canli(e)&&chance(.5)&&d2(e.x,e.z,P.x,P.z)<140)PN.emit(e.x+R(-.25,.25),R(.6,1.3),e.z+R(-.25,.25),0,-.3,0,.4,.07,[.25,.5,.55],7,1,0);
  /* ilk karşılaşma: bir kez, tek satır */
  if(!P.ipu764)for(const b of Z.brk)if(b.kind==='testi764'&&!b.dead&&d2(b.x,b.z,P.x,P.z)<30){P.ipu764=1;msg(`<b style="color:#e8c890">${T('Testiye vur.','Strike the jar.')}</b> ${b.k==='ayaz'?T('Ayaz suyu ve içindekini dondurur.','Frost freezes the water and whoever stands in it.'):T('Kıvılcım yağı tutuşturur, suyu çarptırır.','Sparks ignite oil and electrify water.')}`);break;}});
 /* Party initial layout is host-authored. No host RNG, reaction, damage or
    reward change. Reconnect never recreates an already used guest object. */
 // A nearby guest may spill a plain water jar only. The host owns the
 // world transition, not the player's local achievements, ailments or gear.
 // Burning overlaps are refused (native steam would alter host P.ail/tep).
 function partyWater(z,b){
  if(!NET.on||!NET.host||z!==Z||S.z!==z||!S.m||!b||b.dead||b.kind!=='testi764'||b.k!=='su'||!z.brk.includes(b)||S.L.length>=MAX||
     S.L.some(h=>h.yan>0&&d2(h.x,h.z,b.x,b.z)<(h.r+1.6)**2))return false;
  const h=seeded(z.seed^Math.round(b.x*1000)^Math.imul(Math.round(b.z*1000),31),()=>ekle(SU,b.x,b.z,1.7,16));
  if(!h)return false;
  b.dead=1;b.g?.parent?.remove(b.g);
  for(const e of z.enemies)if(canli(e)&&d2(e.x,e.z,b.x,b.z)<7)e.islak764=S.t+7;
  return true;
 }
 function partyLayout(z){if(!NET.host||S.z!==z||!S.m||!z?.tepL)return null;
  return {pools:z.tepL.filter(h=>h.omur>=1e8&&(h.k===YAG||h.k===SU)).map(h=>[h.x,h.z,h.r,h.k,h.tohum]),
   jars:z.brk.filter(b=>b.kind==='testi764'&&!b.dead).map(b=>[b.x,b.z,b.k])};
 }
 function partyLayoutValid(z,m){
  if(!m||!Array.isArray(m.pools)||m.pools.length>24||!Array.isArray(m.jars)||m.jars.length>48)return false;
  const point=a=>Number.isFinite(a[0])&&Number.isFinite(a[1])&&a[0]>=0&&a[1]>=0&&(!z||a[0]<z.W&&a[1]<z.H&&cellAt(z,Math.floor(a[0]),Math.floor(a[1]))===0);
  if(!m.pools.every(a=>Array.isArray(a)&&a.length===5&&point(a)&&Number.isFinite(a[2])&&a[2]>=1&&a[2]<=2.3&&[YAG,SU].includes(a[3])&&Number.isFinite(a[4])&&a[4]>=0&&a[4]<1)||
     !m.jars.every(a=>Array.isArray(a)&&a.length===3&&point(a)&&['su','yag','ayaz','kivilcim'].includes(a[2])))return false;
  const unique=a=>new Set(a.map(b=>b[0]+','+b[1])).size===a.length;
  return unique(m.pools)&&unique(m.jars);
 }
 function partyApply(z,m){
  if(!guestNet()||S.z!==z||!S.m||z.partySync764||!partyLayoutValid(z,m))return false;
  // Fail closed rather than undo a reaction or recreate a jar consumed before receipt.
  if(S.L.some(h=>h.omur<1e8||h.yan||h.buz||h.zt||h.bt)||z.brk.some(b=>b.kind==='testi764'&&b.dead))return false;
  seeded(z.seed^0x764,()=>{
   for(let i=z.brk.length-1;i>=0;i--){const b=z.brk[i];if(b.kind==='testi764'){b.g?.parent?.remove(b.g);z.brk.splice(i,1);}}
   S.L.length=0;S.m.count=0;
   for(const [x,y,r,k,seed] of m.pools){const h=ekle(k,x,y,r);h.tohum=seed;yer(S.L.length-1,h);}
   for(const [x,y,k] of m.jars)testi(z,k,x,y);
   boya();
  });
  z.partySync764=true;return true;
 }
 /* Relative lifetimes, not host clock times. The receiver never calls kir,
    deg, soyle or vur; no enemy damage, reward or character counter is copied. */
 const stateKey=a=>a[0]+','+a[1]+','+a[4],jarKey=a=>a[0]+','+a[1]+','+a[2];
 function partyReaction(z){if(!NET.host||S.z!==z||!S.m||!z?.tepL)return null;
  return {version:1,pools:S.L.map(h=>[h.x,h.z,h.r,h.k,h.tohum,Math.max(0,h.omur),Math.max(0,h.yan),Math.max(0,h.buz),Math.max(0,h.zt),Math.max(0,h.bt),h.yv,h.sv,h.bv,h.gor]),
   dead:z.brk.filter(b=>b.kind==='testi764'&&b.dead).map(b=>[b.x,b.z,b.k]),
   steam:S.bu.slice(-MAX).map(b=>[b.x,b.z,b.r,Math.max(0,b.t)])};
 }
 function partyReactionValid(z,m){
  if(m?.version!==1||!Array.isArray(m.pools)||m.pools.length>MAX||!Array.isArray(m.dead)||m.dead.length>48||!Array.isArray(m.steam)||m.steam.length>MAX)return false;
  const point=a=>Number.isFinite(a[0])&&Number.isFinite(a[1])&&a[0]>=0&&a[1]>=0&&(!z||a[0]<z.W&&a[1]<z.H&&cellAt(z,Math.floor(a[0]),Math.floor(a[1]))===0);
  const within=(v,hi)=>Number.isFinite(v)&&v>=0&&v<=hi;
  if(!m.pools.every(a=>Array.isArray(a)&&a.length===14&&point(a)&&a[2]>=1&&within(a[2],2.3)&&[YAG,SU].includes(a[3])&&within(a[4],1)&&
    (a[5]===1e9||within(a[5],20))&&within(a[6],4.2)&&within(a[7],9)&&within(a[8],1.5)&&within(a[9],4)&&a.slice(10).every(v=>within(v,1)))||
    !m.dead.every(a=>Array.isArray(a)&&a.length===3&&point(a)&&['su','yag','ayaz','kivilcim'].includes(a[2]))||
    !m.steam.every(a=>Array.isArray(a)&&a.length===4&&point(a)&&a[2]>=1&&within(a[2],3.2)&&within(a[3],3.2)))return false;
  return new Set(m.pools.map(stateKey)).size===m.pools.length&&new Set(m.dead.map(jarKey)).size===m.dead.length;
 }
 function partyReactionApply(z,m){
  if(!guestNet()||S.z!==z||!S.m||!z.partySync764||!partyReactionValid(z,m))return false;
  const dead=new Set(m.dead.map(jarKey));
  for(const b of z.brk)if(b.kind==='testi764'&&!b.dead&&dead.has(jarKey([b.x,b.z,b.k]))){b.dead=1;b.g?.parent?.remove(b.g);}
  // Reuse matching pool records; static, temporary and expired host pools
  // are reconciled without RNG, local reaction callbacks or jar reconstruction.
  const old=S.L.slice(),byId=new Map(old.map(h=>[stateKey([h.x,h.z,h.r,h.k,h.tohum]),h]));
  S.L.length=m.pools.length;
  for(let i=0;i<m.pools.length;i++){
   const a=m.pools[i],[x,y,r,k,tohum,omur,yan,buz,zt,bt,yv,sv,bv,gor]=a;
   const h=byId.get(stateKey(a))||{x,z:y,r,k,tohum,tik:.5};
   const visualMoved=old[i]!==h||h.r!==r;
   // Locally ticking an old replicated pool cannot deal a second hit to an enemy.
   Object.assign(h,{x,z:y,r,k,tohum,omur,yan,buz,zt,bt,yv,sv,bv,gor,hostReaction764:true});
   S.L[i]=h;if(visualMoved)yer(i,h);
  }
  S.m.count=S.L.length;boya();
  S.bu=m.steam.map(([x,z,r,t])=>({x,z,r,t}));
  return true;
 }
 return{S,deg,ekle,testi,kir,doseme,uygun,YAG,SU,BUZ,elOf,partyWater,partyLayout,partyLayoutValid,partyApply,partyReaction,partyReactionValid,partyReactionApply};
})();
