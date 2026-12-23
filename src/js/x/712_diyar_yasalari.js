/* 712 · V9-B03 · Diyar yasaları: beş diyarın her birinde oynayışı değiştiren TEK kural (3. kattan başlar, patron katında yok).
     buz     Kayma      bırakınca durmazsın, yön geç döner. Taklanın hızıyla çarptığın düşman yere serilir.
     mahzen  Fener      fenerin yağı biter: görüş daralır, karanlıktan gelen vuruş %25 sert. Öldürmek ve mangal yağ verir.
     kor     Isınma     sıcaklık durmadan artar: %50 üstünde daha sert vurursun, 100'de yanarsın. Takla ısıyı atar, arkanda alev bırakır.
     bahçe   Yayılan spor  keseler durdukça büyür ve çoğalır; içinde yavaşlar, erirsin. Keseyi kırarsan bulut ölür.
     boşluk  Yankı      attığın beceri 1,5 sn sonra durduğun yerde patlar: hem seni hem düşmanı vurur.
   Diyar, 678'in renk profiliyle aynı yerden okunur (gördüğün diyar = oynadığın yasa). Yeni ışık yok; kare işi yalnız birkaç toplama. Kapatma: ?c712=0 */
const LAW712=(()=>{
 const T=(a,b)=>T16(a,b);
 const L={buz:{n:T('Kayma','Slide'),c:'#9fd8ff',d:T('Zemin buz: hemen duramazsın. Takla hızıyla çarptığın düşman yere serilir.','The floor is ice: you cannot stop at once. Rolling into an enemy knocks it flat.')},
  mahzen:{n:T('Fener','Lantern'),c:'#ffd070',d:T('Fenerinin yağı azalıyor. Karanlıktan gelen vuruş sert olur. Öldürmek ve mangal yağ verir.','Your lantern burns oil. Blows out of the dark hit harder. Kills and braziers refill it.')},
  kor:{n:T('Isı','Heat'),c:'#ff8a4a',d:T('Isınıyorsun: yarıdan sonra sert vurursun, dolunca yanarsın. Takla ısıyı atar.','You heat up: past half you hit harder, at full you burn. Rolling vents it.')},
  bahce:{n:T('Spor','Spores'),c:'#b8d870',d:T('Spor keseleri büyür ve çoğalır. Kesesini kır, bulut ölsün.','Spore pods grow and spread. Break the pod and the cloud dies.')},
  bosluk:{n:T('Yankı','Echo'),c:'#c0a0ff',d:T('Her becerin durduğun yerde yankılanır. Vur, çekil, düşmanı içine çek.','Every skill echoes where you stood. Strike, step away, lure them in.')}};
 const S={k:null,z:null,v:0,t:0,vx:0,vz:0,px:0,pz:0,pods:[],far:0,fogv:0,echo:0,chip:'',ram:new Set(),grow:0,in:0};
 const on=()=>S.k&&Z===S.z&&!P.dead;
 function realm(z){
  if(!acik710(712)||!z||z.kind!=='dungeon'||z.boss||z.world||z.hand557||z.pvp||z.train||z.drill416||z.trial||!realFloor(z)||(z.ff||z.floor)<3)return null;
  const B=((z.biome5&&z.biome5.n)||'');
  if(/Buz|Kristal/.test(B))return'buz';if(/Kök|Batık/.test(B))return'bahce';if(/Dökümhane/.test(B))return'kor';if(/Obsidyen/.test(B))return'bosluk';if(B)return'mahzen';
  /* biyomsuz büyük katlar: 5'li dilim sırasıyla */
  return ['mahzen','bahce','buz','kor','bosluk'][(Math.floor(((z.ff||z.floor)-1)/5)+(z.act||0))%5];}
 let podG=null,podM,disG,disM;
 function pod(x,z,first){if(S.pods.length>=(LOW?5:8)||cellAt(Z,Math.floor(x),Math.floor(z))!==0)return;
  if(!podG){podG=new THREE.SphereGeometry(.34,9,7);podG.scale(1,1.25,1);podM=new THREE.MeshStandardMaterial({color:0x7a8a3a,roughness:.7,emissive:0x3a4a10});disG=new THREE.CircleGeometry(1,26);disG.rotateX(-Math.PI/2);disM=new THREE.MeshBasicMaterial({color:0x9ab840,transparent:true,opacity:.2,depthWrite:false});}
  const g=new THREE.Group(),a=new THREE.Mesh(podG,podM),d=new THREE.Mesh(disG,disM);a.position.y=.3;d.position.y=.05;d.renderOrder=2;g.add(a,d);g.position.set(x,0,z);Z.group.add(g);
  const o={x,z,r:.45,g,kind:'pod712',cr:first?1.6:.6,t:R(6,10),disc:d,ball:a};Z.brk.push(o);S.pods.push(o);return o;}
 function enter(){
  S.k=realm(Z);S.z=Z;S.v=S.k==='mahzen'?100:0;S.vx=S.vz=0;S.px=P.x;S.pz=P.z;S.pods=[];S.echo=0;S.ram.clear();S.far=0;S.in=0;
  if(!S.k)return;
  if(S.k==='bahce'){const L2=Z.rooms.filter(r=>r!==Z.rooms[0]&&r.w>=6&&r.h>=6);for(let i=0;i<Math.min(LOW?3:5,L2.length);i++){const r=L2[(i*3+1)%L2.length],p=randIn(Z,r,2);if(p)pod(p.x,p.z,1);}}
  if(S.k==='mahzen'&&scene.fog)S.far=scene.fog.far;
  const l=L[S.k],z=Z;after(2.4,()=>{if(Z===z&&!P.dead)msg(`<b style="color:${l.c}">${T('Diyar yasası','Realm law')} · ${l.n}</b> · ${l.d}`);});}
 ON.add('floor',()=>{try{enter();}catch(e){S.k=null;console.warn('712',e);}},-20,'law712');
 const mul=()=>S.k==='kor'?(S.v>=50?1.12+.18*Math.min(1,(S.v-50)/50):1):1;
 ON.add('preHit',(e,s,C)=>{if(S.k==='kor'&&on())C.m*=mul();},0,'law712');
 ON.add('hurt',(d,src)=>{if(S.k==='mahzen'&&on()&&S.v<=0&&src&&dist(src.x,src.z,P.x,P.z)>3)return d*1.25;},0,'law712');
 ON.add('kill',e=>{if(!on())return;if(S.k==='mahzen')S.v=Math.min(100,S.v+(e.rar>=2?25:9));},0,'law712');
 ON.add('roll',()=>{if(!on())return;S.ram.clear();
  if(S.k==='kor'){const h=S.v;S.v=Math.max(0,S.v-40);if(h>=50)hazard({kind:'fire',own:'p',x:P.x,z:P.z,r:1.2,t:2.2,s:skillInst(P.load[0]||CLASSES[P.cls].load[0]),mult:.7});}},0,'law712');
 ON.add('skill',i=>{if(!on())return;
  if(S.k==='kor')S.v=Math.min(100,S.v+1.6);
  if(S.k!=='bosluk'||S.echo>0)return;S.echo=2.4;const x=P.x,z=P.z,zz=Z,s=skillInst(P.load[i]||P.load[0]);
  tele({shape:'circle',x,z,r:1.9,delay:1.5,dmg:6*zoneMul(Z).dmg,el:'light',own:'e',src:null,col:0xa070ff,onRes:()=>{if(Z!==zz)return;ringFx(x,z,0xb090ff,.3,2.2,.35);hitArea(x,z,2.1,Object.assign({},s,{call:1}),s.a==='summon'||s.a==='buff'?0:1.5,{kb:3});}});},0,'law712');
 {const _bp=breakProp;breakProp=function(b){if(b&&b.kind==='pod712'){if(b.dead)return;b.dead=1;Z.group.remove(b.g);const i=S.pods.indexOf(b);if(i>=0)S.pods.splice(i,1);sfx('break');smoke(b.x,.5,b.z,LOW?4:9,[.45,.55,.15],.9,1.2);hitArea(b.x,b.z,Math.max(1.6,b.cr),Object.assign(skillInst(P.load[0]||CLASSES[P.cls].load[0]),{call:1}),.8,{kb:2});return;}return _bp.apply(this,arguments);};}
 const bleed=(frac,dt)=>{if(P.ifr>0)return;const v=ST.maxHp*frac*dt;if(P.hp-v>1)P.hp-=v;else{P.hp=1;S.kill=1;}};
 function tick(dt){
  if(!S.k)return;if(Z!==S.z||MODE!=='play'){if(Z!==S.z)S.k=null;return;}
  if(P.dead||!(dt>0))return;
  if(S.k==='buz'){
   const mx=P.x-S.px,mz=P.z-S.pz,go=INP.mv.x||INP.mv.z;
   if(Math.hypot(mx,mz)>3){S.vx=S.vz=0;}
   else if(P.roll>0||P.dashS||P.leap){S.vx=mx/dt*.75;S.vz=mz/dt*.75;}
   else{const ux=mx/dt-(S.ax||0),uz=mz/dt-(S.az||0),k=Math.min(1,dt*(go?2.6:0));S.vx+=(ux-S.vx)*k;S.vz+=(uz-S.vz)*k;const f=Math.max(0,1-dt*(go?.9:1.5));S.vx*=f;S.vz*=f;}
   const sp=Math.hypot(S.vx,S.vz);let ax=0,az=0;
   if(P.roll<=0&&!P.dashS&&!P.leap&&sp>.25){const q=go?.55:1,x0=P.x,z0=P.z;if(moveEnt(P,S.vx*q*dt,S.vz*q*dt,.3)){S.vx*=.4;S.vz*=.4;}ax=(P.x-x0)/dt;az=(P.z-z0)/dt;}
   S.ax=ax;S.az=az;S.px=P.x;S.pz=P.z;
   if(sp>6.5)for(const e of Z.enemies){if(e.dead||e.boss||S.ram.has(e)||dist(e.x,e.z,P.x,P.z)>e.r+.75)continue;S.ram.add(e);e.ail.stunned=Math.max(e.ail.stunned||0,e.rar>=2?.6:1.4);e.kb[0]+=S.vx*1.2;e.kb[1]+=S.vz*1.2;dealHit(e,skillInst(P.load[0]||CLASSES[P.cls].load[0]),.7,{fx:P.x,fz:P.z,kb:4});shake(.15);}
  }else if(S.k==='kor'){S.v=Math.min(100,S.v+dt*(P.moving>0?2.2:3.6));if(S.v>=100)bleed(.035,dt);}
  else if(S.k==='mahzen'){S.v=MES999.yanan()?Math.min(100,S.v+dt*6):Math.max(0,S.v-dt*1.15);/* 999: elinde alev varken fener dolar */}
  if(S.echo>0)S.echo-=dt;
  if((S.t-=dt)>0)return;const q=.2;S.t=q;
  if(S.k==='mahzen'){for(const l of Z.lights)if(l.r>3&&dist(l.x,l.z,P.x,P.z)<2.3){S.v=Math.min(100,S.v+q*22);break;}
   if(scene.fog&&S.far){const w=S.far*(.5+.5*Math.min(1,S.v/45));if(Math.abs(w-scene.fog.far)>.35)scene.fog.far=w;}}
  if(S.k==='bahce'){S.in=0;S.grow+=q;
   for(const o of S.pods.slice()){if(o.dead)continue;o.cr=Math.min(3,o.cr+q*.09);o.disc.scale.setScalar(o.cr);o.ball.scale.setScalar(.75+o.cr*.16);if(dist(o.x,o.z,P.x,P.z)<o.cr)S.in=1;
    if(dist(o.x,o.z,P.x,P.z)<22&&(o.t-=q)<=0){o.t=R(9,14);const a=R(0,6.28);const n=pod(o.x+Math.cos(a)*3,o.z+Math.sin(a)*3);if(n&&!LOW)smoke(n.x,.3,n.z,3,[.4,.5,.12],.6,.8);}}
   if(S.in){bleed(.022,q);P.ail.chill=Math.max(P.ail.chill||0,.35);}
   S.v=S.pods.length;}
  if(S.k==='kor'&&S.v>=100&&!LOW)sparks(P.x,1,P.z,[[1,.5,.15]],3,2,.4,.08);
 }
 XTICK.push(tick);
 const word=()=>{const v=Math.round(S.v);return S.k==='mahzen'?(v>0?T('Fener yağı ','Lantern oil ')+v:T('Fener söndü','Lantern is out')):S.k==='kor'?T('Isı ','Heat ')+v:S.k==='bahce'?(S.in?T('Spor içindesin','In the spores'):T('Spor kesesi ','Spore pods ')+v):S.k==='buz'?T('Buz · kayıyorsun','Ice · sliding'):T('Yankı · durma','Echo · keep moving');};
 {const _xh=xhud;xhud=function(dt){_xh(dt);const el=document.getElementById('xhud');if(!el)return;let c=el.querySelector('.x712');if(!on()){if(c)c.remove();return;}
   let w=word();if(S.k==='kor'||S.k==='mahzen')w=w.replace(/\d+$/,m=>Math.round(+m/5)*5);
   if(!c){el.insertAdjacentHTML('beforeend','<span class="xc x2 x712"></span>');c=el.querySelector('.x712');}
   if(c.dataset.w!==w){c.dataset.w=w;c.textContent=w;c.style.color=L[S.k].c;}};}
 return{S,L,realm,enter,tick,pod};
})();
