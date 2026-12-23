/* 984 · Feneri fırlat: fener elinden uçar, düştüğü yer yanar. Kahramanın ışığı fenerle gider: düşman ışığa koşar, sen karanlıkta kalırsın.
   Işığa koşan düşman feneri döver, ateşte yanar ve seni görmez. Karanlıktan ona attığın ilk vuruş kritiktir (×1.6); vurduğun uyanır.
   7 sn yanar, sonra döner; erken çağırabilirsin (yine bas). Patron, lord ve bekçi kanmaz ama bekçiye karanlıktan vuruş geçerlidir.
   Yeni ışık yok: oyuncunun tek ışığı taşınır (HAMLE980.isikYer), gerçek gölge (831) oradan hesaplanır. 712 mahzen yasasında atış 12 yağ yakar.
   Bekleme 9 sn (döndükten sonra). Kapatma: ?c984=0 */
const FENER984=(()=>{
 const H=HAMLE980,S={d:0,t:0,m:null,x:0,z:0,y:0,can:0,say:0,vur:new WeakSet()},SURE=7,T3=THREE;/* d: 0 belde · 1 uçuyor · 2 yerde · 3 dönüyor */
 let SR=null,G=null,al=null;const isik={x:0,y:2.7,z:0,k:1};
 /* fener: demir kafes, içinde alev; tek kez kurulur */
 function kur(){if(G)return;G=new T3.Group();G.name='fener984';const D=mkMat(0x3a2c1e,{m:.75,r:.45}),B=(g,x,y,z,a,b,c)=>{const m=new T3.Mesh(g,D);m.position.set(x,y,z);m.scale.set(a,b,c);G.add(m);return m;};
  const s=new T3.CylinderGeometry(1,1,1,8);B(s,0,.03,0,.15,.05,.15);B(s,0,.40,0,.15,.05,.15);B(new T3.ConeGeometry(1,1,8),0,.49,0,.13,.15,.13);for(let i=0;i<4;i++){const a=i*1.571+.785;B(s,Math.cos(a)*.125,.21,Math.sin(a)*.125,.013,.34,.013);}const h=new T3.Mesh(new T3.TorusGeometry(.07,.012,5,12),D);h.position.y=.62;G.add(h);
  const c=new T3.Mesh(new T3.SphereGeometry(.085,10,8),new T3.MeshBasicMaterial({color:0xffd58a,fog:false}));c.position.y=.2;c.scale.y=1.5;G.add(c);
  al=new T3.Sprite(new T3.SpriteMaterial({map:TEX.dot,color:0xff9a3c,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,fog:false}));al.position.y=.24;al.scale.setScalar(1.7);G.add(al);G.traverse(o=>{o.userData.keep12=1;o.frustumCulled=false;});G.scale.setScalar(1.35);}
 /* düşeceği yer: hedef düşman ya da bakılan yön, 3–8 m, duvarın önü */
 function yer(){const t=aimTarget(9.5);let a=P.face,L=6;if(t){a=Math.atan2(t.x-P.x,t.z-P.z);L=Math.max(2.6,Math.min(8,dist(t.x,t.z,P.x,P.z)));}P.face=a;let x=P.x,z=P.z;for(let d=.4;d<=L;d+=.2){const X=P.x+Math.sin(a)*d,K=P.z+Math.cos(a)*d;if(blocked(X,K,.3))break;x=X;z=K;}return[x,z];}
 function at(){kur();const[x,z]=yer();S.x0=P.x+Math.sin(P.face)*.4;S.z0=P.z+Math.cos(P.face)*.4;S.x=x;S.z=z;S.d=1;S.t=0;S.zn=Z;S.sur=.30+dist(x,z,P.x,P.z)*.045;S.vur=new WeakSet();if(!SR)SR=new H.Serit(20,'serit984');SR.renk(0xff9a3c);SR.gen=.22;SR.om=.3;scene.add(G);G.position.set(S.x0,1.4,S.z0);P.busy=Math.max(P.busy,.3);P.act=null;S.kt=0;isik.x=P.x;isik.z=P.z;isik.y=2.7;isik.k=1;sfx('swing');
  if(typeof LAW712!=='undefined'&&LAW712.S.k==='mahzen'&&LAW712.S.z===Z)LAW712.S.v=Math.max(0,LAW712.S.v-12);return true;}
 const s1=()=>{const s=H.vs();if(!(s.pk.fire>0)){const v=s.pk;s.pk={phys:0,fire:(v.phys||0)+(v.cold||0)+(v.light||0),cold:0,light:0};}s.ign=Math.max(s.ign||0,.5);s.fn984=1;return s;};
 /* karanlık perdesi: yalnız durum değişince bir kez yazılır */
 let kv=null,kd=0;const perde=a=>{if(a===kd)return;kd=a;if(!kv){kv=document.createElement('div');kv.id='hmv980';const g=document.getElementById('vig');g?g.after(kv):document.body.prepend(kv);void kv.offsetWidth;}kv.className=a?'ac':'';};
 function dustu(){perde(1);S.d=2;S.t=0;S.can=1;const x=S.x,z=S.z;S.gy=gY10(x,z)||0;sfx('break');sfx('fire');shake(.3);fireBurst(x,.4,z,1.7);ringFx(x,z,0xff9a3c,.3,3,.45);impactDecal(TEX.scorch,x,z,3.8,0xffffff,.9,12);if(typeof KG800!=='undefined')KG800.iz(x,z,2.6,2.6,0,3,1,.9);const s=s1();hitArea(x,z,2,s,1,{kb:4,noLuck:1});
  S.hz=hazard({x,z,r:1.9,t:SURE,s,mult:.55,own:'p',kind:'fire'});let n=0;for(const e of Z.enemies){if(!H.uygun(e)||e.boss||e.lord||e.guard)continue;const d=dist(e.x,e.z,x,z);if(d<(e.aggro?14:7.5)&&(d<5||losClear(e.x,e.z,x,z))&&cek(e))n++;}
  S.say=n;if(n)sfx('growl');H.GIZ.push(kural);H.rozet(T16('Karanlıktasın','You are in the dark'),SURE,'#ff9a3c');
  H.bir('fener','Işık fenerde, sen karanlıktasın. Işığa koşanlara arkadan vur: ilk vuruşun kritik.','The light went with the lantern. You are in the dark: your first strike on each of them is critical.');}
 const cek=e=>H.yem(e,{x:S.x,z:S.z,t:SURE+1,bit:()=>S.d!==2,vur(u){sparks(S.x,.4,S.z,[[1,.7,.3]],LOW?2:5,3,.3,.07);sfx('clang');},son(u){if(!u.dead&&Z===S.zn){const d=dist(u.x,u.z,P.x,P.z);if(d>4.5&&!(u.hp<u.max*.999)){u.aggro=false;u.tm.al=.8;}}}});
 /* karanlık: fener yerdeyken ışığın dışındaki sen görünmezsin; vurduğun düşman seni bilir */
 const kural=e=>S.d===2&&!S.vur.has(e)&&!e.guard&&!e.lord&&dist(P.x,P.z,S.x,S.z)>2.4&&dist(e.x,e.z,P.x,P.z)>1.5;
 function cagir(){if(S.d!==2)return false;perde(0);S.d=3;S.t=0;if(S.hz)S.hz.t=Math.min(S.hz.t,S.hz.age+.3);const i=H.GIZ.indexOf(kural);if(i>=0)H.GIZ.splice(i,1);H.rozet('');sfx('phase');ringFx(S.x,S.z,0xff9a3c,2,.3,.3);return true;}
 function bit(ok){perde(0);if(G&&G.parent)scene.remove(G);S.d=0;HAMLE980.isikYer=null;const i=H.GIZ.indexOf(kural);if(i>=0)H.GIZ.splice(i,1);if(ok){H.bitti(M);sparks(P.x,1,P.z,[[1,.75,.35]],LOW?4:9,2.5,.4,.07);sfx('pick');}H.rozet('');H.S.k='?';}
 ON.add('preHit',(e,s,C)=>{if(S.d!==2||!e||s.cosm||s.fn984||s.call&&!s.hm980||S.vur.has(e))return;if(dist(P.x,P.z,S.x,S.z)<=2.4)return;S.vur.add(e);C.m*=1.6;C.crit=1;if(e.dc980)e.dc980.t=0;if(!LOW)smoke(e.x,1,e.z,3,[.05,.04,.05],.5,.7);},8,'fener984');
 const M=H.ekle({k:'fener',no:984,cd:9,ad:['Feneri fırlat','Throw the lantern'],ad2:['Feneri geri çağır','Call the lantern back'],d:['Fenerin düştüğü yer yanar, düşman ışığa koşar, sen karanlıkta kalırsın.','Where it lands burns. Enemies run to the light and you are left in the dark.'],
  ikon:'<path d="M20 4h8v3h-8zM17 9h14l4 6H13zM15 17h4v18h-4zM29 17h4v18h-4zM13 37h22v5H13z"/><path d="M24 17c5 6 5 9 3 13-1 3-5 3-6 0-2-4 0-7 3-13z"/>',
  aktif:()=>S.d===2,kullan(){return S.d===2?cagir():S.d?false:at();},sifirla(){if(S.d)bit(0);if(SR)SR.sil();}});
 H.tik('984',(dt,y)=>{if(SR)SR.tik(dt);if(!S.d)return;if(Z!==S.zn||P.dead||NET.on){bit(0);return;}S.t+=dt;S.kt+=dt;
  if(S.kt<.42&&!(P.roll>0)){const k=S.kt/.42,o=k<.35?k/.35:1;H.kol('L',k<.35?[-.35,.9,-.55*o]:[-.12,.35,1],k<.35?[-.1,1,-.2]:[-.05,.1,1],k>.8?(1-k)/.2:1);H.bel(k<.35?-.45*o:.4*(1-k),.06);}
  if(S.d===1){const k=Math.min(1,S.t/S.sur),h=1.2+dist(S.x0,S.z0,S.x,S.z)*.16,x=S.x0+(S.x-S.x0)*k,z=S.z0+(S.z-S.z0)*k;G.position.set(x,1.4*(1-k)+4*h*k*(1-k)*.9,z);G.rotation.set(S.t*9,0,S.t*5);SR.ekle(x,G.position.y+.3,z);isik.x=x-.2;isik.z=z+.35;isik.y=Math.max(1.4,G.position.y+1);HAMLE980.isikYer=isik;if(chance(.7))PA.emit(x,G.position.y+.3,z,R(-.4,.4),R(0,.8),R(-.4,.4),.5,.12,pick(C_FIRE),-.3,1,-.3);if(k>=1){G.rotation.set(0,1.1,.30);G.position.set(S.x,gY10(S.x,S.z)||0,S.z);dustu();}return;}
  const f=.9+.14*Math.sin(T*13)+.08*Math.sin(T*23.7);al.scale.setScalar(S.d===2?2.7*f:1.7*f);
  if(S.d===2){const k=Math.min(1,S.t*4),son=Math.max(0,Math.min(1,(SURE-S.t)/1.2));isik.x=S.x-.2;isik.z=S.z+.35;isik.y=1.5+.9*k;isik.k=(1.05+.35*son)*f;HAMLE980.isikYer=isik;if(chance(dt*(LOW?8:22)))PA.emit(S.x+R(-.5,.5),R(.1,.6),S.z+R(-.5,.5),R(-.3,.3),R(1.2,2.6),R(-.3,.3),R(.5,.9),R(.18,.36),pick(C_FIRE),-.5,1,-.4);if(S.t>=SURE)cagir();return;}
  /* geri dönüş */const dx=P.x-G.position.x,dz=P.z-G.position.z,d=Math.hypot(dx,dz),sp=Math.min(26,8+S.t*40)*dt;if(d<sp+.4||S.t>3){bit(1);return;}G.position.x+=dx/d*sp;G.position.z+=dz/d*sp;G.position.y+=(1.3-G.position.y)*Math.min(1,dt*7);G.rotation.z+=dt*10;SR.ekle(G.position.x,G.position.y+.3,G.position.z);isik.x=G.position.x;isik.z=G.position.z+.3;isik.y=2.4;HAMLE980.isikYer=isik;});
 return {S,at,cagir,M,karanlik:()=>S.d===2};
})();
