/* 720 · V9-B11 · Kaleyi büyütme: mahzenden kurtardığın işçiler altı yapıyı üç katta yükseltir, kale gözle değişir.
     Han Katı        her inişte artı can iksiri          Dükkân Sırası   satışta daha iyi pay
     Doğu Suru       kata inişte kısa koruma             Şifahane        kata inişte can
     Taş Atölyesi    avize, fıçı, duvar, heykel sertleşir  Gözcü Kulesi  kattakini önceden söyler, 3. katta çıkışın yönünü verir
   İşçi: 3. kattan sonra katların üçte birinde, iki bekçiyle. Yapı başına tek geometri, tek çizim; temel, birinci kat, çatı olarak görünür. Kalıcı: P.insa720={isci,y:{}}. Kapatma: ?c720=0 */
const INS720=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(720);
 PERSIST.push('insa720');
 const R0=()=>{const r=P.insa720||(P.insa720={});r.isci=r.isci||0;r.toplam=r.toplam||0;r.y=r.y||{};return r;};
 /* x,y,w,h: kale ızgarası; yön: kapı -z / +z */
 const Y={han:{n:T('Han Katı','Inn Loft'),x:24,y:55,w:7,h:5,c:0x7a4a30,d:[T('Her inişte +1 can iksiri','+1 life potion on every descent'),T('Her inişte +2 can iksiri','+2 life potions on every descent'),T('Her inişte +2 can, +1 mana iksiri','+2 life and +1 mana potion on every descent')]},
  carsi:{n:T('Dükkân Sırası','Market Row'),x:45,y:30,w:7,h:4,c:0x6a5a34,d:[T('Eşya satışın %15 artar','You sell for 15% more'),T('Eşya satışın %30 artar','You sell for 30% more'),T('Eşya satışın %50 artar','You sell for 50% more')]},
  sur:{n:T('Doğu Suru','East Wall'),x:95,y:25,w:5,h:4,c:0x5a5650,d:[T('Kata inişte 15 sn: yaraların %20 hafif','15 s after descending: wounds 20% lighter'),T('Kata inişte 30 sn: yaraların %25 hafif','30 s after descending: wounds 25% lighter'),T('Kata inişte 45 sn: yaraların %30 hafif','45 s after descending: wounds 30% lighter')]},
  sifa:{n:T('Şifahane','Infirmary'),x:38,y:70,w:7,h:4,c:0x8a8478,d:[T('Kata inişte canının %8’i dolar','Restores 8% life on each floor'),T('Kata inişte canının %15’i dolar','Restores 15% life on each floor'),T('Kata inişte canının %25’i dolar','Restores 25% life on each floor')]},
  tas:{n:T('Taş Atölyesi','Stone Yard'),x:82,y:46,w:7,h:5,c:0x6a645c,d:[T('Mahzenin kırılan parçaları %30 sert vurur','Breakable dungeon pieces hit 30% harder'),T('Kırılan parçalar %60 sert vurur','Breakable pieces hit 60% harder'),T('Kırılan parçalar iki kat vurur','Breakable pieces hit twice as hard')]},
  kule:{n:T('Gözcü Kulesi','Watchtower'),x:51,y:84,w:4,h:4,c:0x504a44,d:[T('Kata inince: kattaki olayları söyler','On arrival: names the events on the floor'),T('Kata inince: sandık sayısını da söyler','On arrival: counts the chests as well'),T('Kata inince: inişin yönünü de söyler','On arrival: gives the direction of the way down')]}};
 const KY=Object.keys(Y),lv=k=>AK&&P&&P.insa720&&P.insa720.y?P.insa720.y[k]||0:0;
 const cost=l=>({isci:[1,2,3][l],gold:Math.round([260,900,2600][l]*(typeof PARA728!=='undefined'?PARA728.k:1))});
 /* ---------- görünüş ---------- */
 let GG=null;const g0=()=>GG||(GG={b:new THREE.BoxGeometry(1,1,1),c:new THREE.CylinderGeometry(1,1,1,10),p:new THREE.ConeGeometry(1,1,4),r:(()=>{const s=new THREE.Shape([new THREE.Vector2(-.5,0),new THREE.Vector2(.5,0),new THREE.Vector2(0,1)]);const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);g.rotateY(Math.PI/2);return g;})()});
 function parts(k,l){const g=g0(),d=Y[k],w=d.w-.4,h=d.h-.4,L=[],B=(x,y,z,a,b,c,col,rx,rz,ry)=>L.push([g.b,x,y,z,a,b,c,col,rx,rz,ry]),wall=d.c,wood=0x4a3220,st=0x5c564e,win=0xffc070;
  B(0,.15,0,w+.3,.3,h+.3,st);
  if(k==='kule'){const H=[2.6,5.2,7.4][l-1];L.push([g.c,0,H/2,0,1.45,H,1.45,wall]);for(let i=0;i<l*2;i++)L.push([g.b,Math.sin(i*2.1)*1.4,1.3+i*1.15,Math.cos(i*2.1)*1.4,.34,.6,.34,win]);
   if(l<3)for(let i=0;i<4;i++){const a=i*1.571+.8;L.push([g.c,Math.sin(a)*1.9,(H+1)/2,Math.cos(a)*1.9,.07,H+1,.07,wood]);B(Math.sin(a+.78)*1.4,H+.3,Math.cos(a+.78)*1.4,2.6,.08,.3,0x6a4c30,0,0,a+.78);}
   else{L.push([g.c,0,H+.1,0,1.9,.3,1.9,st]);for(let i=0;i<8;i++){const a=i*.785;B(Math.sin(a)*1.75,H+.5,Math.cos(a)*1.75,.42,.55,.3,st,0,0,a);}for(let i=0;i<4;i++){const a=i*1.571+.785;L.push([g.c,Math.sin(a)*1.3,H+1.1,Math.cos(a)*1.3,.08,1.7,.08,wood]);}L.push([g.p,0,H+2.7,0,2.2,1.7,2.2,0x3a2c2c,0,0,.785]);B(0,H+.8,0,.6,.6,.6,win);}return L;}
  if(k==='sur'){const H=[1.6,3,4.4][l-1];B(0,H/2,0,w,H,1.4,wall);for(let i=0;i<Math.floor(H/.55);i++)B(((i%2)-.5)*.5,.4+i*.55,.72,w-.5,.05,.06,0x3e3a35);if(l>1)for(let i=0;i<6;i++)B(-w/2+.5+i*(w-1)/5,H+.3,.5,.55,.6,.4,wall);
   for(const s of[-1,1])if(l>1){L.push([g.c,s*(w/2-.4),(H+1.2)/2,0,1.15,H+1.2,1.15,0x625c54]);if(l>2){L.push([g.p,s*(w/2-.4),H+2.1,0,1.5,1.9,1.5,0x3a2c2c,0,0,.785]);B(s*(w/2-.4),H-.2,1.12,.3,.55,.1,win);}}
   if(l>2){B(0,1.05,.75,1.5,2.1,.12,wood);B(0,H-1.1,.76,.9,1.7,.05,0x7a1f18);}else{for(let i=0;i<4;i++)L.push([g.c,-w/2+.8+i*(w-1.6)/3,(H+1)/2,1.5,.06,H+1,.06,wood]);B(0,H*.7,1.5,w-1,.08,.7,0x6a4c30);}return L;}
  const H=1.9;for(let f=0;f<Math.min(l,2);f++){const y=.3+f*H,s=f?.94:1,ww=w*s,hh=h*s;B(0,y+H/2,0,ww,H,hh,f?(k==='sifa'?0x9a9488:0x8a7a62):wall);
   for(const sx of[-1,1])for(const sz of[-1,1])B(sx*ww/2,y+H/2,sz*hh/2,.22,H,.22,wood);B(0,y+H-.05,0,ww+.3,.16,hh+.3,wood);
   for(const sz of[-1,1])for(let i=0;i<3;i++){const x=(i-1)*ww*.3;if(f===0&&i===1){B(x,y+.7,sz*(hh/2+.02),.85,1.4,.1,0x2c1d12);continue;}B(x,y+1.05,sz*(hh/2+.02),.62,.7,.08,win);B(x,y+1.05,sz*(hh/2+.06),.05,.7,.05,wood);B(x,y+.66,sz*(hh/2+.08),.75,.08,.16,wood);}
   if(f)for(const sz of[-1,1])for(let i=0;i<2;i++)B((i-.5)*ww*.55,y+H/2,sz*(hh/2+.03),.1,H*1.05,.05,wood,0,i?.5:-.5);}
  const top=.3+Math.min(l,2)*H;
  if(l<3){for(const sx of[-1,1])for(const sz of[-1,1])L.push([g.c,sx*(w/2+.35),(top+1.1)/2,sz*(h/2+.35),.07,top+1.1,.07,0x6a4c30]);for(const sz of[-1,1]){B(0,top+.1,sz*(h/2+.35),w+1,.08,.55,0x6a4c30);B(0,top+.75,sz*(h/2+.35),w+.8,.07,.07,0x6a4c30);}for(let i=0;i<4;i++)B(-w/2+.8+i*w/4,top+.35,0,.16,.5,h*.8,0x5a4028);for(let i=0;i<5;i++)B(w/2+.9,.35+(i>2?.3:0),-1+((i%3)*.6),.5,.28,.45,0x7a7264,0,0,i);}
  else{L.push([g.r,0,top,0,w+.9,1.9,h+.9,k==='sifa'?0x46545a:0x4a2a22]);B(w*.28,top+1.5,-h*.18,.6,1.7,.6,0x5a4a40);B(0,top+.75,h/2+.42,.5,.55,.1,win);
   if(k==='carsi')for(let i=0;i<3;i++){B((i-1)*w*.31,1.95,h/2+.75,w*.28,.08,1.4,[0x7a2a1c,0x3a5a4a,0x8a6a2a][i],.28);B((i-1)*w*.31,.65,h/2+.8,w*.26,.7,.6,0x5a4028);}
   if(k==='han'){B(w/2+.1,2.6,h/2-.3,.08,.08,1.3,wood);B(w/2+.1,2.1,h/2+.2,.08,.8,.7,0x8a6a2a);}
   if(k==='sifa'){B(0,3.05,h/2+.1,.18,.8,.06,0x9a2a22);B(0,3.05,h/2+.11,.6,.18,.06,0x9a2a22);}
   if(k==='tas'){for(let i=0;i<4;i++)B(-w/2-.7,.4+(i>2?.55:0),-1.2+((i%3)*.8),.7,.55,.65,0x8a8276,0,0,i*.7);L.push([g.c,-w/2+.6,top+1.1,h/2+.2,.08,3,.08,wood]);B(-w/2+.6,top+2.5,h/2+1,.1,.1,2,wood);}}
  return L;}
 const MESH={};
 function build(k){const z=TOWN,d=Y[k],l=lv(k),cx=d.x+d.w/2,cz=d.y+d.h/2;if(!z||!z.grid)return;let m=MESH[k];if(m){m.parent&&m.parent.remove(m);m.geometry.dispose();delete MESH[k];}
  for(let i=d.x;i<d.x+d.w;i++)for(let j=d.y;j<d.y+d.h;j++){const c=j*z.W+i;if(l>0){z.grid[c]=1;z.bld&&z.bld.add(c);}else if(z.ins720&&z.ins720.has(c)){z.grid[c]=0;z.bld&&z.bld.delete(c);}(z.ins720||(z.ins720=new Set())).add(c);}
  if(typeof HK29!=='undefined'&&HK29.paths)HK29.paths={};
  const L=l>0?parts(k,l):[[g0().b,0,.06,0,d.w-.6,.12,d.h-.6,0x3a3128],[g0().c,-d.w/2+.5,.6,-d.h/2+.5,.06,1.2,.06,0x6a4c30],[g0().c,d.w/2-.5,.6,-d.h/2+.5,.06,1.2,.06,0x6a4c30],[g0().c,-d.w/2+.5,.6,d.h/2-.5,.06,1.2,.06,0x6a4c30],[g0().c,d.w/2-.5,.6,d.h/2-.5,.06,1.2,.06,0x6a4c30],[g0().b,0,1,d.h/2-.5,d.w-1,.04,.04,0x9a8a60],[g0().b,0,1,-d.h/2+.5,d.w-1,.04,.04,0x9a8a60]];
  const ko=c=>((c>>16)*.62<<16)|(((c>>8&255)*.6)<<8)|((c&255)*.58);for(const q of L)if(q[7]!==0xffc070)q[7]=ko(q[7]);m=KIR718.ob(z,KIR718.paint(L),cx,0,cz);m.userData.insa720=k;m.castShadow=!LOW;m.receiveShadow=!LOW;MESH[k]=m;}
 /* ---------- kapıda konuşma ---------- */
 function ask(k){const d=Y[k],l=lv(k),r=R0();if(l>=3){msg(`<b style="color:#e8c890">${d.n}</b> · ${d.d[2]}`);return;}const c=cost(l),ok=r.isci>=c.isci&&(P.gold||0)>=c.gold;
  modal(`<div class="rcw iki719"><small>${T('Kale inşaatı','Castle works')} · ${T('kat','level')} ${l}/3</small><h3>${d.n}</h3><p>${l?`${T('Şimdi','Now')}: ${d.d[l-1]}<br>`:''}${T('Sonraki kat','Next level')}: <b style="color:#ffd890">${d.d[l]}</b></p><div class="iki719s"><button class="iki719o" data-y="1" ${ok?'':'disabled style="opacity:.55"'}><b>${T('Yükselt','Build')}</b><small>${c.isci} ${T('işçi','workers')} (${T('sende','you have')} ${r.isci}) · ${c.gold} ${T('altın','gold')}</small></button><button class="iki719o" data-y="0"><b>${T('Vazgeç','Not now')}</b><small>${T('İşçi mahzende: esirleri kurtar','Workers are below: free the captives')}</small></button></div></div>`,o=>o.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{modalClose();if(b.dataset.y==='1')raise(k);}));sfx('ui_open');}
 function raise(k){const r=R0(),l=lv(k);if(l>=3)return false;const c=cost(l);if(r.isci<c.isci||(P.gold||0)<c.gold){sfx('ui_err');return false;}r.isci-=c.isci;P.gold-=c.gold;r.y[k]=l+1;build(k);const d=Y[k],x=d.x+d.w/2,z=d.y+d.h/2;
  if(Z===TOWN){for(let i=0;i<(LOW?5:12);i++)smoke(x+R(-d.w/2,d.w/2),.4,z+R(-d.h/2,d.h/2),2,[.5,.45,.38],1,1.5);shake(.25);sfx('anvil');after(.35,()=>sfx('anvil'));after(.7,()=>sfx('craft_ok'));if(!TOWN_free(P.x,P.z)){const p=freeSpot(TOWN,x,d.y+d.h+1.4);P.x=p.x;P.z=p.z;}}
  banner(d.n,`${l+1}. ${T('kat bitti','level finished')} · ${d.d[l]}`);save();return true;}
 const TOWN_free=(x,z)=>cellAt(TOWN,Math.floor(x),Math.floor(z))===0;
 let own=null;
 function sync(){if(!AK||!TOWN||!TOWN.grid||!P)return;for(const k of KY)build(k);own=P;
  if(!TOWN.insI720){TOWN.insI720=1;for(const k of KY){const d=Y[k],p={x:d.x+d.w/2,z:d.y+d.h+.9};TOWN.inter.push({kind:'insa720',x:p.x,z:p.z,r:1.7,get label(){return d.n+(lv(k)<3?' · '+T('kat','level')+' '+lv(k)+'/3':'');},g:null,act(){ask(k);}});}}}
 /* ---------- etkiler ---------- */
 let kor=0;
 ON.add('floor',()=>{const z=Z;if(!AK||!z||z.kind!=='dungeon'||!realFloor(z)||P.dead||z.prolog10)return;const h=lv('han');
  if(h&&P.maxIn720!==z.floor){P.maxIn720=z.floor;P.fl[0]=Math.min((P.flMax||9),P.fl[0]+Math.min(2,h));if(h>2)P.fl[1]=Math.min(9,P.fl[1]+1);}
  const s=lv('sifa');if(s)after(.8,()=>{if(Z===z&&!P.dead)P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*[.08,.15,.25][s-1]);});
  kor=lv('sur')*15;
  const g=lv('kule');if(g&&!z.boss)after(4.5,()=>{if(Z!==z)return;const n=[];const say=(q,t)=>{if(z.inter.some(i=>i.kind===q&&!i.used))n.push(t);};if(z.kv717)n.push(T('iki grup birbirine girmiş','two packs at odds'));if(z.soyF716)n.push(T('yeni bir soy','a strange brood'));say('iki719',T('bir karar','a choice'));say('iz714',T('bir iz','a trace'));say('esir720',T('esir bir işçi','a captive worker'));
    if(g>1){const c=z.inter.filter(i=>/chest/.test(i.kind||'')&&!i.used).length;if(c)n.push(c+' '+T('sandık','chests'));}
    if(g>2&&z.exitIt){const a=Math.atan2(z.exitIt.x-z.start.x,-(z.exitIt.z-z.start.z)),y=Math.round(a/(Math.PI/4)+8)%8;n.push(T('iniş ','way down ')+[T('kuzeyde','north'),T('kuzeydoğuda','northeast'),T('doğuda','east'),T('güneydoğuda','southeast'),T('güneyde','south'),T('güneybatıda','southwest'),T('batıda','west'),T('kuzeybatıda','northwest')][y]);}
    if(n.length)msg(`<b style="color:#d8c890">${T('Gözcü','Watch')}:</b> ${n.join(' · ')}`);});
  if(!z.boss&&!guestNet()&&(z.ff||0)>=3&&!z.train&&!z.pvp)seeded((z.seed||1)+720,()=>captive(z));},-95,'insa720');
 ON.add('hurt',d=>kor>0&&lv('sur')?d*(1-[.2,.25,.3][lv('sur')-1]):undefined,0,'insa720');
 XTICK.push(dt=>{if(kor>0)kor-=dt;if(own!==P&&Z===TOWN&&P)sync();});
 {const _iv=itemValue;itemValue=function(it){const v=_iv.apply(this,arguments);const l=lv('carsi');return l&&v>0&&it&&!it.shop47&&!(typeof CIM47!=='undefined'&&CIM47.buy)?Math.round(v*[1.15,1.3,1.5][l-1]):v;};}
 const tasMul=()=>[1,1.3,1.6,2][lv('tas')];
 /* ---------- esir işçi ---------- */
 function captive(z){const h=Math.imul((z.seed||1)^(z.floor*3371),2654435761)>>>0,r=R0();if(h%100>=(r.toplam<2?60:34))return;const L=z.rooms.filter(q=>q!==z.rooms[0]&&q!==z.exitRoom&&q.k713!=='v'&&q.w>=6);if(!L.length)return;const q=randIn(z,L[(h>>>7)%L.length],1.8);if(!q)return;
  const who=typeof HALK721!=='undefined'?HALK721.pickLost(h):null,g=new THREE.Group();g.position.set(q.x,0,q.z);let rg=null;try{rg=buildRig({rig:'hum',col:0x5a4630,skin:0xb08060,eye:0x222222});rg.root.position.y=-.32;rg.root.rotation.x=.12;g.add(rg.root);}catch(e){}
  const M=propMats();mesh(RG.cyl,M.woodD,g,0,1,-.4,.09,2,.09);mesh(RG.cyl,M.metal,g,0,1.1,-.2,.03,.5,.03).rotation.x=1.2;z.group.add(g);
  for(let i=0;i<2;i++){const p=freeSpot(z,q.x+(i?1.8:-1.8),q.z+1);spawnEnemy(z,pick(ACTS[z.act].mobs),p.x,p.z,1,{aff:['kalkan']});}
  z.esir720=who||1;z.inter.push({kind:'esir720',x:q.x,z:q.z,r:1.7,g,label:who?who.n+' · '+T('esir','captive'):T('Esir işçi','Captive worker'),act(){if(this.used)return;if(z.enemies.some(e=>!e.dead&&e.aggro&&dist(e.x,e.z,q.x,q.z)<8)){msg(T('Önce etrafını temizle.','Clear the area first.'));sfx('ui_err');return;}
   this.used=true;z.esir720=null;sfx('clang');const k=R0();k.isci++;k.toplam++;const L2=[T('“Elim taşa alışık. Kalende duvarım olsun.”','“My hands know stone. Let me raise a wall in your keep.”'),T('“Yukarıda güneş var mı hâlâ?”','“Is there still a sun up there?”'),T('“Borcumu tuğlayla öderim.”','“I pay my debts in brick.”')];say(this.label.split(' · ')[0],[L2[k.toplam%3]],'#d8c8a0');if(who)HALK721.saved(who.n);
   after(2,()=>{msg(`<b style="color:#e8c890">${T('İşçi kaleye döndü','A worker returns to the keep')}</b> · ${T('bekleyen','waiting')}: ${k.isci}`);if(Z===z){smoke(q.x,.5,q.z,5);z.group.remove(g);}});save();}});}
 return{Y,KY,lv,cost,raise,ask,sync,parts,build,captive,tasMul,rec:R0,MESH};
})();
