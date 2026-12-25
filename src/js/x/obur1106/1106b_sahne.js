/* 1106b · Öbür taraf: sahne. Oyuncu bir yaratığın bedeninde yürür; inen Demir, oyuncunun kendi kahramanının birebir kopyasıdır (sınıf, zırh, silah).
   Oyunda sıcak ışık güvendir, burada tersi: kahramanın meşalesi Demir'in elindedir, o ışık yaklaşıyorsa sana geliyordur. Yeni dinamik ışık yok.
   Üç tuş: ısır (sersemletir, üstüne çeker), çağır (yakındakiler peşine düşer, ses çıkar), yat (ölünün ya da karanlığın içinde görünmezsin; elin doluysa bırakırsın).
   Süs: kalıcı ve deviren hiçbir şey asıl oyuna karışmaz; can, eşya ve altın değişmez. */
const TARAF1106=(()=>{
 const O=OBUR1106,{T,PI,kl,uz,B}=O,S={z:null,el:null,bar:null,err:null,wip:0,son:null},rnd=(a,b)=>a+Math.random()*(b-a);
 HIZ=4.5,YUK=3.1,HALK=3.7,DEM=3.15,KOV=4.05;
 const tag=(q)=>O.AD[q.i];
 /* ---------- söz ---------- */
 function soyle(tr,en,kim,oncele){const a=S.z&&S.z.an;if(!a)return;if(oncele){a.L.length=0;a.so=0;}if(a.L.length<4)a.L.push([T(tr,en),kim||'']);}
 function sozTik(a,dt){if(a.so>0){a.so-=dt;if(a.so<=0&&S.el)S.el.classList.remove('on');return;}if(!a.L.length)return;const[t,k]=a.L.shift();if(!S.el){S.el=document.createElement('div');S.el.id='ob6s';S.el.setAttribute('role','status');S.el.innerHTML='<b></b><p></p>';document.body.appendChild(S.el);}S.el.children[0].textContent=k;S.el.children[1].textContent=t;S.el.classList.add('on');a.so=1.5+t.length*.045;}
 /* ---------- üç tuş ---------- */
 const IK={isir:'<path d="M5 9c4 3 10 3 14 0l-1.500 7-2.500-3-1.500 6-1.500-6-1.500 6-1.500-6L6.500 16z"/>',cagir:'<path d="M4 10v4h3l5 4V6L7 10zM15 8c2 2 2 6 0 8M18 5c4 4 4 10 0 14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 10v4h3l5 4V6L7 10z"/>',yat:'<path d="M3 15h18v3H3zM5 13a2.500 2.500 0 1 1 0-.1zM9 14c0-3 4-4 11-1v1z"/>',birak:'<path d="M12 4v9M8 10l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M4 17h16v3H4z"/>',pence:'<path d="M6 4c0 7 1 12 3 16M12 3c0 7 0 12 1 18M18 4c0 7-1 12-3 16" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>',ez:'<path d="M12 3v9M7 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M2 17l5-1 2 3 3-4 3 4 2-3 5 1v3H2z"/>',soz:'<path d="M4 5h16v10H11l-5 4v-4H4z"/>'};
 function tusla(a){const q=a.ben,dip=a.o.dip,soz=a.o.soz&&a.ka;return soz?[['soz',T('Dur','Stop')],['soz',T('Çocuk','Child')],['soz',T('Aşağı','Down')]]:dip?[['pence',T('Pençe','Claw')],['ez',T('Ez','Crush')],['cagir',T('Yığıl','Swarm')]]:[['isir',T('Isır','Bite')],['cagir',T('Çağır','Call')],q&&q.yuk?['birak',T('Bırak','Drop')]:['yat',q&&q.yat?T('Kalk','Rise'):T('Yat','Lie still')]];}
 function cubuk(a){let e=S.bar;if(!e){e=S.bar=document.createElement('div');e.id='ob6b';e.innerHTML='<div class="ob6k"><b></b><i></i><span></span></div><div class="ob6t"></div>';document.body.appendChild(e);const x=S.cb=document.createElement('button');x.type='button';x.id='ob6x';x.textContent=T('Maskeyi çıkar','Take off the mask');x.onclick=()=>{const z=S.z;if(z&&z.an&&!z.an.bitti&&!PANEL){sfx('ui_tab');cik(z);}};document.body.appendChild(x);
   e.addEventListener('pointerdown',v=>{const b=v.target.closest&&v.target.closest('[data-o6]');if(!b)return;v.preventDefault();v.stopPropagation();fiil(+b.dataset.o6);});}
  const q=a.ben,t=tusla(a),im=t.map(x=>x[1]).join()+'|'+(q?q.i:'')+'|'+(q?q.can:0)+'|'+sag(a)+'|'+a.kur.length+(q&&q.yuk?q.yuk.t:'');if(im===a.im){const c=e.children[1].children;for(let i=0;i<c.length;i++){const k=kl(a.cd[i]/(a.cm[i]||1),0,1);if(c[i].k6!==k){c[i].k6=k;c[i].style.setProperty('--k',k);}}return;}a.im=im;
  const k=e.children[0].children;k[0].textContent=q?tag(q):'';k[1].innerHTML=q?Array.from({length:q.cm},(_,i)=>`<u${i<q.can?'':' class="b"'}></u>`).join(''):'';k[2].textContent=a.o.dip?T(`${sag(a)} kişi arkanda`,`${sag(a)} behind you`):T(`${sag(a)} burada · ${a.kur.length} indi`,`${sag(a)} here · ${a.kur.length} down`)+(q&&q.yuk?` · ${q.yuk.t==='yumurta'?T('ağzında yumurta','an egg in your mouth'):T('ağzında parlak bir şey','a bright thing in your mouth')}`:'');
  e.children[1].innerHTML=t.map((x,i)=>`<button type="button" data-o6="${i}" aria-label="${x[1]}"><svg viewBox="0 0 24 24" fill="currentColor">${IK[x[0]]}</svg><span>${x[1]}</span></button>`).join('');}
 const sag=a=>a.K.filter(q=>!q.ol&&!q.indi).length;
 /* ---------- bedenler ---------- */
 function beden(z,t,x,y,sc){const n=z.enemies.length,e=spawnEnemy(z,ENEMY[t]?t:'zombie',x,y,0,{xpm:0});for(let i=z.enemies.length-1;i>=n;i--)z.enemies.splice(i,1);if(e.bar)e.bar.visible=false;e.aggro=false;try{BESTIARY635.apply(e,t);}catch(_){}if(sc)e.rig.root.scale.multiplyScalar(sc);return e;}
 function ciz(e,x,y,f,sp,act,at,ad,dt,hurt){const r=e.rig;e.x=x;e.z=y;e.face=f;r.root.position.set(x,gY10(x,y)||0,y);r.yaw.rotation.y+=angDiff(f,r.yaw.rotation.y)*Math.min(1,dt*12);e.act=act;e.actT=at;e.actDur=ad;e.hurt=hurt||0;if(!gmEnemy(e,dt,sp))animRig(r,dt,{spd:sp,act,actT:at,actDur:ad||.5,hurt:hurt||0,T:S.z.an.t});}
 function devril(e,dt){e.dead=(e.dead||.02)+dt;if(e.rig.gm)gmEnemy(e,dt,0);else e.rig.body.rotation.x=-Math.min(1,e.dead/.35)*1.45;}
 /* ---------- kur ---------- */
 const ek=(z,g,m,n)=>{const q=new THREE.Mesh(g,m);q.name=n;q.userData.keep12=1;q.receiveShadow=true;z.group.add(q);return q;};
 function parmakG(){const c=RG.cyl,b=RG.box,A=[];for(let i=0;i<7;i++)A.push([c,0,1.15,-.86+i*.287,.055,2.3,.055,i%2?0x4a4038:0x584c40],[RG.cone,0,.06,-.86+i*.287,.07,.2,.07,0x3a322c,PI]);for(const y of[.5,1.4,2.2])A.push([b,0,y,0,.09,.08,2.05,0x3f362e]);return KIR718.paint(A);}
 function davulG(){const c=RG.cyl,b=RG.box,A=[[c,0,.62,0,.62,.95,.62,0x5a2a1c],[c,0,1.11,0,.6,.05,.6,0xcbb48a],[c,0,1.13,0,.2,.03,.2,0x8c4a2c],[c,0,.2,0,.7,.1,.7,0x33241a],[c,0,1.02,0,.66,.08,.66,0x33241a]];for(let i=0;i<10;i++){const a=i*.628;A.push([b,Math.sin(a)*.65,.62,Math.cos(a)*.65,.04,.82,.04,0xb39868,0,i%2?.14:-.14,a]);}return KIR718.paint(A);}
 function yiginG(){const A=[],c=RG.cyl,s=RG.sph;for(let i=0;i<26;i++){const a=i*2.4,q=.08+.022*i;A.push([c,Math.sin(a)*q,.04+Math.max(0,.24-q*.42)*(1+i%3*.3),Math.cos(a)*q,.09,.025,.09,[0xf0c050,0xd89a30,0xffe08a][i%3],i%4*.3,i%5*.2]);}A.push([c,.12,.3,0,.09,.2,.09,0xe0a83a],[s,.12,.44,0,.13,.1,.13,0xf0c050],[RG.box,-.2,.22,.12,.14,.1,.1,0x3fd8c0,.4,.5,.3]);return KIR718.paint(A);}
 function yumG(){const s=RG.sph;return KIR718.paint([[s,0,.26,0,.23,.31,.23,0xa89a74],[s,.05,.4,.08,.13,.13,.12,0xc4b88e],[s,-.1,.2,.12,.07,.08,.06,0x6a7a48]]);}
 function sunakG(){const c=RG.cyl,b=RG.box,A=[[c,0,.1,0,2.1,.2,2.1,0x3a332e],[c,0,.24,0,1.5,.12,1.5,0x4a4038],[c,0,.33,0,1.15,.06,1.15,0x0c0808]];for(let i=0;i<8;i++){const a=i*.785;A.push([b,Math.sin(a)*1.78,.55,Math.cos(a)*1.78,.24,.8,.24,0x5a4e42,0,0,a],[RG.cone,Math.sin(a)*1.78,1.05,Math.cos(a)*1.78,.17,.24,.17,0x6a5c4c]);}return KIR718.paint(A);}
 function catlakG(){const A=[],b=RG.box;for(let i=0;i<9;i++){const a=i*2.39,q=.18+.09*i;A.push([b,Math.sin(a)*q,.022,Math.cos(a)*q,.05,.02,.34+.05*(i%4),0x080504,0,0,a*1.7]);}for(let i=0;i<5;i++)A.push([b,-.7+i*.36,.03,-.6+(i*7%5)*.3,.28,.05,.22,0x6e5a48,.06,.05,i]);return KIR718.paint(A);}
 function kur(b,k){const o=B[b],m=O.oku(o),r=O.rec(),oz=k&&k.don940?k.don940:{z:DZ,x:P.ret?P.ret.x:0,z0:P.ret?P.ret.z:0},z=newZone('dungeon',{act:o.act,alvl:Math.max(1,P.lvl),floor:0});
  z.ara940='obur1106';z.act940=o.act;z.seed=1106+b;z.ff=1;z.depth=1;z.git940=()=>{};z.don940=oz;z.t940=0;z.kap1106=k&&k.kap1106||{x:P.x,z:P.z,hp:P.hp};
  Object.assign(z,{w1:1,ev7:1,k499:{on:0},noVar:1,noScale9:1,noW46:1,p2:1,w5:1,dc152:1,lt154:1,w2p:1,pop25:1,p268:1,p623:1,clrDone:1,layout:'rooms',reg9:null,dip767:1});
  z.W=m.W;z.H=m.H;z.grid=m.g;z.pil=new Set();const n=m.n,rr=ARA940.oda(2,2,m.W-4,m.H-4);z.rooms=[rr];z.exitRoom=rr;z.start={x:n.S[0].x,z:n.S[0].z};
  const a=z.an={k:'obur',b,o,t:0,sup:0,L:[],so:0,cd:[0,0,0],cm:[1.1,2.5,.4],K:[],E:[],M:[],G:[],V:[],C:[],kur:[],D:null,ses:null,im:'',nb:0,gor:new Set(),X:o.soz?n.S:n.X||(n.A?[]:null)};S.z=z;
  seeded(z.seed,()=>{buildTiles(z);});
  for(const q of n.m||[]){const l0=z.lights.length,e0=z.emit.length,f0=z.anim.length;brazier(z,q.x,q.z,0xff8a3c);const w={x:q.x,z:q.z,on:1,l:z.lights[l0],e:z.emit[e0],f:z.anim[f0]};a.M.push(w);}
  if(!o.kr)(n.k||[]).slice(0,4).forEach(q=>z.lights.push({x:q.x,y:1.6,z:q.z,c:0x8fb0a0,i:.75,r:7}));
  for(const q of a.X||[])z.lights.push({x:q.x,y:.6,z:q.z,c:0x46d8c0,i:1.5,r:6});
  if(n.f)brazier(z,n.f[0].x,n.f[0].z,0xff8a3c);if(n.A)z.lights.push({x:n.A[0].x,y:1,z:n.A[0].z,c:0xff6a30,i:1.6,r:9});
  z.seen=new Uint8Array(z.W*z.H).fill(1);z.netReady=1;z.name=T('Öbür taraf','The other side');P.ret=null;switchZone(z,z.start);document.body.classList.add('obur1106');
  /* gövde: bütün sabit süs tek ağda */
  const A=[],R=KSF950.RNG(z.seed),mt=KIR718.mt();for(const q of n.o||[])for(let i=0;i<3;i++)KIRACI1105.les(A,q.x+(i-1)*.75,q.z+(i%2?.5:-.35),1,q.x*1.7+i*2.1,0,R);for(const q of n.f||[])for(let i=0;i<6;i++)A.push([RG.dod||RG.sph,q.x+Math.sin(i*1.05)*.62,.1,q.z+Math.cos(i*1.05)*.62,.18,.14,.17,0x584e46]);
  for(const q of a.X||[])if(!o.soz){A.push([RG.cyl,q.x,.03,q.z,.98,.05,.98,0x0a0a0c],[RG.cyl,q.x,.025,q.z,1.16,.045,1.16,0x5c5248]);for(let i=0;i<5;i++)A.push([RG.box,q.x,.055-.0*i,q.z-.6+i*.28,1.2-.1*i,.02,.12,[0x3c352f,0x332d28,0x2a2521,0x211d1a,0x171412][i]]);}
  /* kalın duvarların içi oyunda boş kalır, altından kuyu görünür: üstünü koyu taşla kapat */const DO=[];for(let y=0;y<z.H;y++)for(let x=0;x<z.W;x++){if(z.grid[y*z.W+x]!==1)continue;let ic=1;for(let j=-1;j<2&&ic;j++)for(let i=-1;i<2;i++)if(cellAt(z,x+i,y+j)===0||cellAt(z,x+i,y+j)===2){ic=0;break;}if(ic){const h=1.02+((x*7+y*13)%5)*.035;DO.push([RG.box,x+.5,h/2,y+.5,1.02,h,1.02,[0x2b2623,0x26211f,0x302a26][(x*3+y*5)%3]]);}}if(DO.length)ek(z,KIR718.paint(DO),mt,'dolgu1106');
  if(A.length)ek(z,KIR718.paint(A),mt,'obur1106');(n.o||[]).forEach(q=>a.E.push({t:'olu',x:q.x,z:q.z}));
  for(const q of n.u||[]){const g=propMesh('urn',z,q.x,q.z);z.group.add(g);a.E.push({t:'testi',x:q.x,z:q.z,g});}
  for(const q of n.s||[]){const g=new THREE.Group();g.position.set(q.x,0,q.z);try{const c0=z.inter.length;addChest(z,q.x,q.z,false);const it=z.inter[c0];z.inter.length=c0;if(it&&it.g){a.E.push({t:'sandik',x:q.x,z:q.z,g:it.g,it});continue;}}catch(e){}z.group.add(g);a.E.push({t:'sandik',x:q.x,z:q.z,g});}
  const YG=n.p&&yiginG(),EG=n.y&&yumG();for(const q of n.p||[])a.E.push({t:'parlak',x:q.x,z:q.z,g:yer(z,YG,mt,q)});for(const q of n.y||[])a.E.push({t:'yumurta',x:q.x,z:q.z,g:yer(z,EG,mt,q)});
  if(n.G){const g=parmakG();for(const q of n.G){const f=ek(z,g,mt,'parmak1106');f.position.set(q.x,2.05,q.z);f.castShadow=!LOW;const yatay=z.grid[(q.z)*z.W+q.x+2]!==0&&z.grid[(q.z)*z.W+q.x-3]!==0;if(yatay)f.rotation.y=PI/2;a.G.push({x:q.x,z:q.z,f,d:0});}}
  if(n.v){const g=davulG();for(const q of n.v){const f=ek(z,g,mt,'davul1106');f.position.set(q.x,0,q.z);f.castShadow=!LOW;a.V.push({x:q.x,z:q.z,f,u:1,n:0});}}
  if(n.A){ek(z,sunakG(),mt,'sunak1106').position.set(n.A[0].x,0,n.A[0].z);a.A=n.A[0];}
  if(n.c){const g=catlakG();for(const q of n.c){const f=ek(z,g,mt,'catlak1106');f.position.set(q.x,.0,q.z);a.C.push({x:q.x,z:q.z,f,k:0});}}
  if(n.f)a.f=n.f[0];
  /* halk */
  const H=r.h.slice();for(let i=H.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[H[i],H[j]]=[H[j],H[i]];}const ye=[{x:z.start.x,z:z.start.z}].concat(n.k||[]);ye.forEach((q,i)=>{if(H[i]==null)return;const t=o.tur[i%o.tur.length],y={i:H[i],x:q.x+(i?rnd(-.3,.3):0),z:q.z+(i?rnd(-.3,.3):0),t,f:rnd(0,6.28),m:'bek',can:o.dip&&!i?8+Math.floor(r.h.length/4):i?1:3,sp:0,act:null,at:9,ad:.5,hiz:rnd(.92,1.08),kor:0};y.cm=y.can;if(o.dip&&i)y.t=B[(i*2)%9].tur[0];if(o.ay&&i)y.m='ayin';y.e=beden(z,y.t,y.x,y.z,o.dip&&!i?1.75:o.dip?.9:0);a.K.push(y);});
  a.ben=a.K[0];if(!a.ben)throw new Error('halk yok');a.ben.m='ben';
  /* kahramanın kopyası */const rg=buildRig(eqLook());rg.root.position.set(n.D[0].x,0,n.D[0].z);z.group.add(rg.root);const D=a.D={x:n.D[0].x,z:n.D[0].z,x0:n.D[0].x,z0:n.D[0].z,f:PI,rig:rg,m:o.soz?'ates':'yok',bek:o.gel,t:0,sp:0,act:null,at:9,ad:.5,h:null,gz:new Set(),sr:0,al:{},hz:1,dus:0,isir:0,can:12,cm:12,iks:3,oldu:0,ro:0,sup:0,ko:[]};rg.root.visible=!!o.soz;
  /* gezeceği yerler: planın düğümleri, kendi girişine yakından uzağa */const d0=O.alan(z,D.x,D.z);for(let y=4;y<z.H;y+=6)for(let x=4;x<z.W;x+=6)if(d0[y*z.W+x]>0)D.ko.push({x:x+.5,z:y+.5,d:d0[y*z.W+x]});D.ko.sort((p,q)=>p.d-q.d);
  etkiles(z,a,n);P.hp=ST.maxHp;soyle(o.alt[0],o.alt[1],T(...o.ad));if(o.gel>6)soyle(['Geliyor.','Yine geliyor.','Kapı açıldı. Duydunuz.','Merdivende demir sesi.'][b%4],['It is coming.','It comes again.','The door opened. You heard.','Iron on the stairs.'][b%4],tag(a.ben));calcStats();cubuk(a);return z;}
 const yer=(z,g,m,q)=>{const f=ek(z,g,m,'esya1106');f.position.set(q.x,0,q.z);return f;};
 function etkiles(z,a,n){const o=a.o,I=(q,ad,fn,r)=>{const i=ARA940.is(z,q.x,q.z,ad,fn,r||1.7);i.o6=1;return i;};
  for(const e of a.E)if(e.t==='parlak'||e.t==='yumurta')e.it=I(e,e.t==='yumurta'?T('Yumurtayı ağzına al','Take the egg in your mouth'):T('Parlağı ağzına al','Take the bright thing'),()=>al(a,e),1.6);
  a.M.forEach(m=>{m.it=I(m,T('Meşaleyi söndür','Put out the torch'),()=>{if(!m.on)return;m.on=0;m.it.used=1;cikar(z,m.it);if(m.f&&m.f.o)m.f.o.visible=false;const i=z.emit.indexOf(m.e);if(i>=0)z.emit.splice(i,1);sfx('light');smoke(m.x,1,m.z,LOW?3:6);},1.7);});
  a.G.forEach(g=>{g.it=I(g,T('Parmaklığı indir','Drop the grate'),()=>indir(z,a,g),2.3);});
  a.V.forEach(v=>{v.it=I(v,T('Davula vur','Strike the drum'),()=>{if(v.b>0)return;v.b=5;v.n++;v.u=1+(v.n-1)*1.4;a.ses={x:v.x,z:v.z,t:a.t,v};sfx('roar');sfx('stamp');shake(.25);ringFx(v.x,v.z,0xff7a3a,.4,9,.8);},1.9);});
  if(a.X&&!o.dip&&a.X.length){const x=a.X[0],c={x:a.X.reduce((s,q)=>s+q.x,0)/a.X.length,z:a.X.reduce((s,q)=>s+q.z,0)/a.X.length};a.cx=c;gecit(z,a,c);}}
 function gecit(z,a,c){a.cx=c;const i=ARA940.is(z,c.x,c.z,'',()=>bitir(z,'in'),2.1);i.o6=1;Object.defineProperty(i,'label',{get(){const n=a.K.filter(q=>!q.ol&&!q.indi&&q!==a.ben).length;return n?T(`Aşağı in · ${n} kişi geride kalır`,`Go down · ${n} stay behind`):T('Aşağı in','Go down');}});a.ci=i;}
 const cikar=(z,it)=>{const i=z.inter.indexOf(it);if(i>=0)z.inter.splice(i,1);};
 /* ---------- eşya, kapı ---------- */
 function al(a,e){const q=a.ben;if(q.yuk||e.al||q.yat)return;q.yuk=e;e.al=1;e.it.used=1;cikar(S.z,e.it);sfx('pickup');}
 function birak(a,q){const e=q.yuk;if(!e)return;q.yuk=null;e.al=0;e.x=q.x+Math.sin(q.f)*.7;e.z=q.z+Math.cos(q.f)*.7;if(cellAt(S.z,e.x|0,e.z|0)!==0){e.x=q.x;e.z=q.z;}e.g.position.set(e.x,0,e.z);e.g.rotation.set(0,0,0);e.it.used=0;e.it.x=e.x;e.it.z=e.z;if(e.it.g)e.it.g.position.set(e.x,0,e.z);if(q===a.ben)S.z.inter.push(e.it);e.yeni=a.t;sfx('coin');
  if(e.t==='yumurta'&&a.cx&&uz(e,a.cx)<3.2){e.kur=1;e.g.visible=false;cikar(S.z,e.it);a.nb++;sfx('heal');soyle('Yumurta indi.','The egg is down.',tag(q));}}
 const blok=g=>{const L=[];for(let i=-1;i<1;i++)for(let j=-1;j<1;j++)L.push((g.z+j)*S.z.W+g.x+i);return L;};
 function indir(z,a,g){if(g.d)return;for(const q of a.K.concat([a.D]))if(!q.ol&&!q.indi&&(q!==a.D||a.D.m!=='yok')&&Math.abs(q.x-g.x)<1.25&&Math.abs(q.z-g.z)<1.25){soyle('Altında biri var.','Someone is under it.',tag(a.ben),1);return;}g.d=1;for(const k of blok(g))z.grid[k]=3;g.it.used=1;cikar(z,g.it);sfx('gate');shake(.2);a.ses={x:g.x,z:g.z,t:a.t,u:1.1};}
 function kirKapi(z,a,g){g.d=2;for(const k of blok(g))z.grid[k]=0;g.f.visible=false;sfx('smash');sfx('clang');shake(.5);debris(g.x,1,g.z);}
 function debris(x,y,z){for(let i=0;i<(LOW?6:16);i++)PN.emit(x+rnd(-.5,.5),rnd(.2,1.8),z+rnd(-.5,.5),rnd(-2,2),rnd(1,3),rnd(-2,2),rnd(.5,1),rnd(.08,.18),[.34,.3,.27],6,.4,0,.9);}
 /* ---------- fiiller ---------- */
 function fiil(i){const z=S.z,a=z&&z.an;if(!a||Z!==z||a.bitti||PANEL)return true;const q=a.ben;if(!q||q.ol||a.cd[i]>0)return true;a.cd[i]=a.cm[i];
  if(a.o.dip)return SON1106.fiil(z,a,i);
  if(a.o.soz&&a.ka){SON1106.soz(z,a,i);return true;}
  if(i===0){if(q.yat)kalk(a,q);q.act=q.e.rig.kind==='beast'?'bite':'claw';q.at=0;q.ad=.45;sfx('growl');const D=a.D;if(D.rig.root.visible&&uz(q,D)<2.5&&D.m!=='dus'&&D.m!=='yok'){D.isir++;D.kiz=5.5;D.h=null;D.act=null;D.m='sers';D.t=.85;D.hurt=1;sfx('hit');sfx('clang');shake(.25);sparks(D.x,1.1,D.z,[[1,.7,.35]],6,3,.3,.08);if(a.o.soz)a.sup=1;if(D.isir%4===0){D.m='ic';D.t=O.SURE.ic;}}}
  else if(i===1){sfx('growl');ringFx(q.x,q.z,0x7fc8b0,.4,7,.5);let n=0;const L=a.K.filter(k=>k!==q&&!k.ol&&!k.indi&&k.m!=='ayin'&&uz(k,q)<9),gel=L.some(k=>k.m!=='gel');for(const k of L){k.m=gel?'gel':'bek';k.kor=0;n++;}if(!a.ses||a.t-a.ses.t>3)a.ses={x:q.x,z:q.z,t:a.t,u:1.6,r:13};soyle(n?gel?'Peşimden.':'Burada kalın.':'Kimse duymadı.',n?gel?'After me.':'Stay here.':'No one heard.',tag(q),1);}
  else if(q.yuk)birak(a,q);else if(q.yat)kalk(a,q);else yat(z,a,q);return true;}
 const orten=(z,a,q)=>{for(const e of a.E)if(e.t==='olu'&&uz(e,q)<2.1)return e;return a.o.kr&&!isikta(a,q)?1:null;};
 function yat(z,a,q){const e=orten(z,a,q);if(!e){soyle(a.o.kr?'Işığın içindesin.':'Yanında ölü yok, saklanamazsın.',a.o.kr?'You are in the light.':'There is no body to lie beside.',tag(q),1);return;}q.yat=e;a.im='';for(const k of a.K)if(k!==q&&!k.ol&&!k.indi&&k.m==='gel'&&orten(z,a,k)){k.yat=1;}sfx('flesh');}
 function kalk(a,q){q.yat=null;a.im='';for(const k of a.K)if(k!==q&&k.yat)k.yat=null;}
 const isikta=(a,q)=>a.M.some(m=>m.on&&uz(m,q)<5.6)||a.D.rig.root.visible&&uz(a.D,q)<3.4;
 /* ---------- ölüm ---------- */
 function oldur(z,a,q){if(q.ol||q.indi)return;q.ol=a.t;q.yat=null;if(q.yuk)birak(a,q);sfx('p_die');sfx('flesh');for(let i=0;i<(LOW?5:12);i++)PN.emit(q.x,rnd(.4,1.3),q.z,rnd(-1.5,1.5),rnd(.5,2),rnd(-1.5,1.5),.7,.12,[.3,.05,.03],5,.4,0,.9);a.E.push({t:'olu',x:q.x,z:q.z,q});const r=O.rec(),i=r.h.indexOf(q.i);if(i>=0)r.h.splice(i,1);r.o.push([q.i,a.b]);
  if(q!==a.ben){soyle(`${tag(q)} öldü.`,`${tag(q)} is dead.`);return;}
  if(a.o.dip){q.can=0;bitir(z,'dip');return;}/* göz yanındakine geçer */let en=null,m=1e9;for(const k of a.K)if(!k.ol&&!k.indi){const d=uz(k,q);if(d<m){m=d;en=k;}}if(!en){bitir(z,'kimse');return;}const ay=en.m==='ayin';a.ben=en;en.m='ben';en.can=en.cm=3;en.yat=null;en.ay=ay?1:0;P.x=en.x;P.z=en.z;P.face=en.f;a.im='';a.D.kiz=0;ringFx(en.x,en.z,0x7fc8b0,3,.4,.6);sfx('phase');soyle(`${tag(q)} düştü. Artık ${tag(en)} bakıyor.`,`${tag(q)} fell. Now ${tag(en)} is looking.`,'',1);}
 function vuruldu(z,a,q,n){if(q===a.ben){q.can-=n||1;a.im='';P.hurt=.6;shake(.5);sfx('hurt');q.hurt=1;q.yat=null;if(q.can>0)return;}oldur(z,a,q);}
 /* ---------- Demir ---------- */
 const adim=(z,o,dx,dz,l)=>{moveEnt(o,dx*l,dz*l,.3);};
 function yuru(z,o,hd,hz,dt,cache,dem){const c=o.y6&&o.y6.k===((hd.z|0)*z.W+(hd.x|0))&&z.an.t-o.y6.t<(dem?1.2:.7)&&o.y6.g===z.an.gs?o.y6:null;let d;if(c)d=c.d;else{let g=null;if(dem){g=z.grid;const kp=z.an.G.filter(q=>q.d===1);if(kp.length){z.grid=g.slice();for(const q of kp)for(const k of blok(q))z.grid[k]=0;}}d=O.alan(z,hd.x,hd.z);if(g)z.grid=g;o.y6={k:(hd.z|0)*z.W+(hd.x|0),t:z.an.t,d,g:z.an.gs};}
  if(d[(o.z|0)*z.W+(o.x|0)]<0){const p=freeSpot(z,o.x,o.z);if(p&&d[(p.z|0)*z.W+(p.x|0)]>=0&&uz(p,o)<1.6){o.x=p.x;o.z=p.z;}else return-1;}
  let p=O.yon(z,d,o)||hd;const dx=p.x-o.x,dy=p.z-o.z,l=Math.hypot(dx,dy);if(l<.05)return 0;const s=Math.min(l,hz*dt),x=o.x,y=o.z;o.f=Math.atan2(dx,dy);adim(z,o,dx/l,dy/l,s);return Math.hypot(o.x-x,o.z-y)/dt;}
 const gorur=(z,a,D,q)=>{if(q.yat)return false;const d=uz(D,q);return d<O.goru(a.o,isikta(a,q))&&losClear(D.x,D.z,q.x,q.z);};
 function hedef(z,a,D){const L=[];
  if(D.kiz>0&&!a.ben.ol&&!a.ben.yat)return{t:'canli',q:a.ben,d:uz(D,a.ben)};
  for(const q of a.K)if(!q.ol&&!q.indi&&!(q.m==='ayin'&&uz(D,q)>6.5)&&gorur(z,a,D,q))L.push({t:'canli',q,d:uz(D,q),u:q===a.ben?1.15:1});
  for(const e of a.E){if(e.al||e.bak||e.kur)continue;const d=uz(D,e),r=e.t==='parlak'||e.t==='sandik'?12:e.t==='olu'?5:e.t==='testi'?5.5:e.t==='yumurta'?9:0;if(d<r&&losClear(D.x,D.z,e.x,e.z))L.push({t:e.t==='yumurta'?'olu':e.t,e,d,u:e.t==='yumurta'?.55:1+(D.al[e.t]||0)*.22});}
  if(a.ses){const s=a.ses,d=uz(D,s);if(a.t-s.t>22||d<1.6||s.r&&d>s.r)a.ses=null;else L.push({t:'ses',e:s,d:s.v?1:d,u:s.v?s.v.u:s.u});}
  if(a.o.ay&&a.A&&a.t<a.o.ay)L.push({t:'ses',e:a.A,d:uz(D,a.A)+9,u:1.25,A:1});
  const h=O.sec(L);if(h)return h;
  while(D.ko.length&&uz(D,D.ko[0])<3.2)D.ko.shift();if(D.ko.length){let en=0,m=1e9;for(let i=0;i<Math.min(6,D.ko.length);i++){const q=uz(D,D.ko[i])+i*1.5;if(q<m){m=q;en=i;}}if(en)D.ko.unshift(D.ko.splice(en,1)[0]);return{t:'yol',e:D.ko[0],d:9};}
  let en=null,m=1e9;for(const q of a.K)if(!q.ol&&!q.indi&&!q.yat){const d=uz(D,q);if(d<m){m=d;en=q;}}return en?{t:'iz',e:en,d:m}:null;}
 const DUR={yok:['Henüz gelmedi','Not here yet'],gez:['Demir arıyor','Iron is searching'],kov:['Demir birini gördü','Iron has seen someone'],vur:['Demir vuruyor','Iron strikes'],sandik:['Demir sandığı açıyor','Iron opens a chest'],parlak:['Demir parlak şeyi inceliyor','Iron studies the bright thing'],testi:['Demir testi kırıyor','Iron breaks a jar'],olu:['Demir ölünün üstünü arıyor','Iron searches the dead'],kapi:['Demir parmaklığı kırıyor','Iron breaks the grate'],ic:['Demir şişeden içiyor','Iron drinks from a bottle'],sers:['Demir sendeledi','Iron staggers'],dus:['Demir düştü','Iron has fallen'],atla:['Demir atladı','Iron leaps'],ates:['Demir ateşin başında','Iron rests by the fire'],ses:['Demir sese gidiyor','Iron walks toward the sound']};
 function indiD(z,a,D,ilk){D.x=D.x0;D.z=D.z0;D.m='gez';D.h=null;D.t=0;D.rig.root.visible=true;D.rig.body.rotation.x=0;D.dy=0;sfx('door');sfx('clang');shake(.3);ringFx(D.x,D.z,0xffb060,.4,4,.6);if(ilk){soyle('Demir indi.','Iron is down.','',1);}else{D.hz=Math.min(1.35,D.hz+.12);soyle('Geri geldi. Yarası yok.','It is back. There is no wound on it.','',1);}}
 function demir(z,a,D,dt){D.at+=dt;if(D.act&&D.at>=D.ad)D.act=null;D.hurt=Math.max(0,(D.hurt||0)-dt*3);D.kiz=Math.max(0,(D.kiz||0)-dt);D.sr-=dt;let sp=0;
  if(D.m==='yok'){if(!a.hrk&&!D.dus){if((P.moving||0)>.5||a.t>14)a.hrk=1;else return;}if((D.bek-=dt)<=0)indiD(z,a,D,!D.dus);return;}
  if(D.m==='dus'){D.t+=dt;D.dy=(D.dy||0)-dt*(4+D.t*16);if(D.t>.9){D.rig.root.visible=false;D.m='yok';D.bek=a.o.ca?19:14;D.dus++;if(D.dus===1)soyle('Düştü! Düştü!','It fell! It fell!','',1);else soyle('Yine düştü. Sevinmeyin.','It fell again. Do not cheer.','',1);}return;}
  if(D.m==='atla'){D.t+=dt;const k=Math.min(1,D.t/.7);D.x=D.a0.x+(D.a1.x-D.a0.x)*k;D.z=D.a0.z+(D.a1.z-D.a0.z)*k;D.dy=Math.sin(k*PI)*1.8;if(k>=1){D.dy=0;D.m='gez';D.y6=null;sfx('slam');shake(.35);}return;}
  if(D.m==='sers'||D.m==='ic'){D.t-=dt;if(D.m==='ic'&&!D.act){D.act='cast';D.at=0;D.ad=1.3;sfx('drink');}if(D.t<=0)D.m='gez';return;}
  if(D.m==='vur'){D.t+=dt;const q=D.vq;if(q&&!q.ol)D.f+=angDiff(Math.atan2(q.x-D.x,q.z-D.z),D.f)*Math.min(1,dt*8);if(D.t>.34&&!D.vk){D.vk=1;sfx('swing');arcFx(D.x,D.z,D.f,2.1,0xffd0a0);for(const k of a.K)if(!k.ol&&!k.indi&&uz(k,D)<2.15&&!(k.yat&&k!==q)&&Math.abs(angDiff(Math.atan2(k.x-D.x,k.z-D.z),D.f))<1.05&&losClear(D.x,D.z,k.x,k.z)){vuruldu(z,a,k);if(a.bitti)return;}}if(D.t>.78)D.m='gez';return;}
  if(D.is){/* oyalandığı iş */D.t-=dt;const e=D.is;if(e.t==='yumurta'?0:e.al){D.is=null;D.m='gez';return;}if(D.kiz>0&&e.t!=='kapi'){D.is=null;D.m='gez';return;}
   if(e.t==='olu'&&a.ben.yat===e&&D.t<.7){D.is=null;e.bak=1;soyle('Buldu seni.','It has found you.','',1);vuruldu(z,a,a.ben);D.kiz=4;D.m='gez';return;}
   if(e.t==='kapi'&&(D.vs=(D.vs||0)-dt)<=0){D.vs=.95;D.act='swing';D.at=0;D.ad=.6;after(.25,()=>{if(Z===z&&D.is===e){sfx('clang');shake(.12);e.g.f.position.x=e.g.x+rnd(-.05,.05);sparks(e.g.x,1,e.g.z,[[1,.7,.3]],4,2,.25,.07);}});}
   if(D.t>0)return;D.is=null;D.m='gez';
   if(e.t==='kapi')kirKapi(z,a,e.g);else{e.bak=1;D.al[e.t]=(D.al[e.t]||0)+1;if(e.t==='testi'){e.g.visible=false;sfx('shatter');debris(e.x,.3,e.z);}else if(e.t==='parlak'){e.g.visible=false;cikar(z,e.it);sfx('coins');}else if(e.t==='yumurta'){e.g.visible=false;cikar(z,e.it);e.yok=1;sfx('flesh');soyle('Yumurtayı kırdı. İçine bile bakmadı.','It broke the egg. It did not even look inside.','',1);}else if(e.t==='sandik'){sfx('coins');e.g.rotation.z=.12;}}return;}
  if(D.sr<=0||!D.h){D.sr=.22;D.h=hedef(z,a,D);if(D.h&&D.h.t==='canli'&&!a.gor.has(D.h.q)){a.gor.add(D.h.q);sfx('beat');}}
  const h=D.h;if(!h){D.m='gez';ciz2(D,0,dt);return;}const p=h.q||h.e,d=uz(D,p),kos=h.t==='canli';D.m=kos?'kov':h.t==='ses'?'ses':'gez';
  if(kos&&d<1.7){D.m='vur';D.t=0;D.vk=0;D.vq=h.q;D.act='swing';D.at=0;D.ad=.72;return;}
  if(!kos&&h.t!=='yol'&&h.t!=='iz'&&h.t!=='ses'&&d<1.35){const e=h.e;D.is=e;D.m=e.t==='yumurta'?'olu':e.t;D.t=(O.SURE[e.t]||1.2)*Math.pow(.78,D.al[e.t]||0);D.act=e.t==='testi'?'swing':'cast';D.at=0;D.ad=e.t==='testi'?.5:Math.max(.9,D.t);if(e.t==='sandik')sfx('chest');return;}
  if(h.A&&d<3)D.h=null;
  sp=yuru(z,D,p,(kos?KOV:DEM)*D.hz*(a.o.ay&&!kos?.92:1),dt,0,1);
  if(sp<0){/* yol yok: boşluğun üstünden atlar */D.tk=(D.tk||0)+dt;sp=0;if(D.tk>3){D.tk=0;let en=null,m=1e9;const dd=O.alan(z,p.x,p.z);for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++){const X=(D.x|0)+x,Y=(D.z|0)+y;if(X<1||Y<1||X>=z.W-1||Y>=z.H-1)continue;const g=dd[Y*z.W+X],l=Math.hypot(x,y);if(g<0||l<2||l>9)continue;const v=g+l*.5;if(v<m){m=v;en={x:X+.5,z:Y+.5};}}if(en){D.a0={x:D.x,z:D.z};D.a1=en;D.t=0;D.m='atla';D.f=Math.atan2(en.x-D.x,en.z-D.z);sfx('leap');}else D.ko.shift();}}
  else D.tk=0;D.sp=sp;
  /* parmaklık önünde */for(const g of a.G)if(g.d===1&&Math.abs(D.x-g.x)<1.95&&Math.abs(D.z-g.z)<1.95&&sp<1.2){D.is={t:'kapi',g};D.m='kapi';D.t=9;D.vs=0;D.f=Math.atan2(g.x-D.x,g.z-D.z);break;}
  /* çatlak taş */for(const c of a.C)if(!c.k&&Math.abs(D.x-c.x)<1&&Math.abs(D.z-c.z)<1){c.k=1;sfx('smash');const e=c;after(.28,()=>{if(Z!==z)return;cokert(z,a,e);});}}
 function cokert(z,a,c){for(const k of blok(c))z.grid[k]=2;a.gs=(a.gs||0)+1;c.f.visible=false;if(!S.kr){S.kr=new THREE.MeshBasicMaterial({color:0x020101,fog:false});S.kg=KIR718.paint((()=>{const A=[],b=RG.box;for(let i=0;i<14;i++){const a=i*.449,q=1+.12*((i*7)%3);A.push([b,Math.sin(a)*q,.03,Math.cos(a)*q,.3+.1*(i%3),.1,.24,0x4a3c30,.2,.1,a]);}return A;})());}const f=ek(z,new THREE.PlaneGeometry(2.05,2.05),S.kr,'cukur1106');f.rotation.x=-PI/2;f.position.set(c.x,.025,c.z);ek(z,S.kg,KIR718.mt(),'cukur1106').position.set(c.x,0,c.z);sfx('boom');shake(.6);debris(c.x,.2,c.z);const D=a.D;if(D.m!=='yok'&&D.m!=='dus'&&Math.abs(D.x-c.x)<1.5&&Math.abs(D.z-c.z)<1.5){D.m='dus';D.t=0;D.is=null;D.h=null;D.x=c.x;D.z=c.z;D.act=null;sfx('chain');}
  for(const q of a.K)if(!q.ol&&!q.indi&&Math.abs(q.x-c.x)<.95&&Math.abs(q.z-c.z)<.95){if(q===a.ben){const p=freeSpot(z,q.x,q.z);P.x=p.x;P.z=p.z;vuruldu(z,a,q);}else oldur(z,a,q);}}
 function ciz2(D,sp,dt){const r=D.rig;r.root.position.set(D.x,D.dy||0,D.z);r.yaw.rotation.y+=angDiff(D.f,r.yaw.rotation.y)*Math.min(1,dt*12);animRig(r,dt,{spd:sp,act:D.act,actT:D.at,actDur:D.ad,hurt:D.hurt||0,T:S.z.an.t});if(D.ro>0)r.body.rotation.x=(1-D.ro/.4)*6.283;else if(Math.abs(r.body.rotation.x)>3)r.body.rotation.x=0;}
 /* ---------- halk ---------- */
 function halk(z,a,q,dt){const D=a.D,ben=a.ben;let sp=0;q.at+=dt;if(q.act&&q.at>=q.ad)q.act=null;q.hurt=Math.max(0,(q.hurt||0)-dt*3);const dd=D.rig.root.visible&&D.m!=='dus'?uz(q,D):99,gz=dd<6.2&&!a.o.soz&&losClear(q.x,q.z,D.x,D.z);
  if(q.yat){if(!ben.yat)q.yat=null;return 0;}
  if(q.m==='ayin'){q.f=Math.atan2(a.A.x-q.x,a.A.z-q.z);if(!q.act){q.act='cast';q.at=0;q.ad=2.4;}return 0;}
  if(gz&&q.m!=='cik'&&(D.m!=='sandik'&&D.m!=='parlak'&&D.m!=='kapi'&&D.m!=='olu'||dd<3)){if(q.m!=='kac'){q.on=q.m;q.m='kac';q.kt=2.6+Math.random();if(Math.random()<.4)sfx('growl');}}
  if(q.m==='kac'){q.kt-=dt;q.ky=(q.ky||0)-dt;if(q.ky<=0||!q.kh){q.ky=.35;let en=null,m=-1e9;for(let i=0;i<12;i++){const w=i*.5236,x=q.x+Math.sin(w)*4,y=q.z+Math.cos(w)*4;if(cellAt(z,x|0,y|0)!==0)continue;const v=Math.hypot(x-D.x,y-D.z)-(walkLine(q.x,q.z,x,y)?0:3)+Math.random()*.6;if(v>m){m=v;en={x,z:y};}}q.kh=en;}if(q.kh)sp=yuru(z,q,q.kh,HALK*1.02*q.hiz,dt);if(q.kt<=0&&!gz){q.m=q.on==='gel'?'gel':'bek';}}
  else if(a.cx&&uz(q,a.cx)<4.6||q.m==='cik'){q.m='cik';if(!a.cx)return 0;if(uz(q,a.cx)<1.5){indir2(z,a,q);return 0;}sp=yuru(z,q,a.cx,HALK*q.hiz,dt);if(sp<0)sp=0;}
  else if(q.m==='gel'){const d=uz(q,ben);if(d>2.1+(q.i%4)*.45){sp=yuru(z,q,ben,Math.min(1.12,.7+d*.09)*HALK*q.hiz,dt);if(sp<0)sp=0;}else q.f+=angDiff(Math.atan2(ben.x-q.x,ben.z-q.z),q.f)*dt*2;}
  else{q.dn=(q.dn||rnd(1,4))-dt;if(q.dn<=0){q.dn=rnd(2,5);q.hf=q.f+rnd(-1.4,1.4);}if(q.hf!=null)q.f+=angDiff(q.hf,q.f)*dt*2;}
  /* birbirinin içinden geçmesinler */for(const k of a.K)if(k!==q&&!k.ol&&!k.indi){const x=q.x-k.x,y=q.z-k.z,l=Math.hypot(x,y);if(l<.75&&l>.01)adim(z,q,x/l,y/l,(.75-l)*.3);}return sp;}
 function indir2(z,a,q){if(q.indi)return;q.indi=1;q.e.rig.root.visible=false;a.kur.push(q.i);a.im='';sfx('step');ringFx(q.x,q.z,0x46d8c0,.3,1.2,.35);}
 /* ---------- kare ---------- */
 function tik(z,dt){const a=z.an;if(!a)return;while(z.tele.length){const o=z.tele.pop();if(o.g&&o.g.parent)o.g.parent.remove(o.g);}if(z.enemies.length)z.enemies.length=0;a.t+=dt;sozTik(a,dt);P.ifr=Math.max(P.ifr||0,.5);P.hp=ST.maxHp;P.lightT=.5;P.rig.root.visible=false;if(P.pend)P.pend=null;
  if(a.bitti){ciz2(a.D,0,dt);return;}if(PANEL==='obur1106')return;const q=a.ben,D=a.D;for(let i=0;i<3;i++)if(a.cd[i]>0)a.cd[i]-=dt;for(const v of a.V)if(v.b>0)v.b-=dt;
  if(q.yat){if((P.moving||0)>.4)kalk(a,q);}q.x=P.x;q.z=P.z;q.f=P.face;ST.move=q.yuk?YUK:q.yat?HIZ:a.o.dip?4.1:HIZ;q.at+=dt;if(q.act&&q.at>=q.ad)q.act=null;q.hurt=Math.max(0,(q.hurt||0)-dt*3);
  if(a.o.dip)SON1106.dip(z,a,dt);else if(a.o.soz&&!a.kp)SON1106.sozTik(z,a,dt);else demir(z,a,D,dt);if(a.bitti||Z!==z)return;
  if(a.o.ay){if(!a.acik&&a.t>=a.o.ay){a.acik=1;gecit(z,a,a.A);sfx('boom');shake(.5);ringFx(a.A.x,a.A.z,0x46d8c0,.5,6,1);soyle('Geçit açıldı. Aşağı!','The way is open. Down!','',1);for(const k of a.K)if(k.m==='ayin')k.m='cik';if(q.ay)q.ay=0;}}
  for(const k of a.K){if(k.indi)continue;if(k.ol){if(k.e.dead===undefined||k.e.dead<3)devril(k.e,dt);continue;}const sp=k===q?P.moving||0:halk(z,a,k,dt);if(k.ol||k.indi)continue;const e=k.e,g=uz(k,q)<25;e.rig.root.visible=g;if(!g)continue;ciz(e,k.x,k.z,k.f,sp,k.act,k.at,k.ad,dt,k.hurt);
   if(k.yat){const b=e.rig.body;if(e.rig.gm)e.rig.root.rotation.x=-1.35;else b.rotation.x=-1.42;e.rig.root.position.y+=.12;k.yy=1;}else if(k.yy){k.yy=0;e.rig.root.rotation.x=0;e.rig.body.rotation.x=0;}
   if(k===q&&P.roll>0)e.rig.root.position.y+=Math.sin((1-P.roll/.34)*PI)*.7;if(k.yuk)k.yuk.g.position.set(k.x+Math.sin(k.f)*.55,.75,k.z+Math.cos(k.f)*.55);}
  if(D.rig.root.visible)ciz2(D,D.m==='gez'||D.m==='kov'||D.m==='ses'?D.sp:a.o.dip?D.sp:0,dt);
  for(const m of a.M)if(m.l){const h=m.on?m.l0||(m.l0=m.l.i):0;m.l.i=h;}
  for(const g of a.G)if(g.d===1){const y=g.f.position.y;if(y>0)g.f.position.y=Math.max(0,y-dt*11);}
  for(const e of a.E)if(e.t==='parlak'&&!e.al&&!e.bak&&!LOW&&Math.random()<dt*1.6)PA.emit(e.x+rnd(-.3,.3),.3,e.z+rnd(-.3,.3),0,rnd(.2,.6),0,.7,.07,[1,.8,.35],-.1,0,0);
  cubuk(a);if((a.hd=(a.hd||0)-dt)<=0){a.hd=.2;const u=Math.round(uz(D,q)),ds=T(...(DUR[D.m]||DUR.gez));ARA940.hud(a.o.dip?SON1106.hud(a):a.o.ay&&!a.acik?`${ds} · ${T(`geçide ${Math.ceil(a.o.ay-a.t)} nefes`,`${Math.ceil(a.o.ay-a.t)} breaths to go`)}`:D.m==='yok'?D.dus?T('Merdiven sessiz','The stairs are quiet'):T('Henüz gelmedi','Not here yet'):`${ds} · ${T(`${u} adım`,`${u} paces`)}`,a.o.ay&&!a.acik?a.t/a.o.ay:a.o.dip?SON1106.oran(a):D.m==='yok'?null:kl(1-u/26,0,1));}}
 /* kahramanın meşalesi Demir'e geçer: ışık yeri çizimden hemen önce değiştirilir, sonra geri alınır */
 if(O.AK){const SOG=new THREE.Color(0x86b8b0),K0=new THREE.Color(),_r=render;render=function(){const z=S.z,a=z&&Z===z&&z.an;if(!a||typeof torch==='undefined'||typeof LANT==='undefined')return _r.apply(this,arguments);
   const D=a.D,p=torch.position,x=p.x,y=p.y,q=p.z,i=torch.intensity,h=hemi.intensity,d=dirL.intensity,l=LANT.intensity;K0.copy(LANT.color);if(P.rig)P.rig.root.visible=false;if(typeof PET!=='undefined'&&PET.m)PET.m.visible=false;
   if(!S.arma||S.arma.parent!==scene)S.arma=scene.getObjectByName('arma931')||{parent:scene};S.arma.visible=false;
   if(D.rig.root.visible){p.set(D.x+Math.sin(D.f)*.5,2.1,D.z+Math.cos(D.f)*.5);torch.intensity=2.2;}else torch.intensity=0;LANT.color.copy(SOG);LANT.intensity=a.o.kr?.38:.8;hemi.intensity=Math.max(h*1.3,.9)*(a.o.kr?.55:1);dirL.intensity=Math.max(d*.9,.3)*(a.o.kr?.5:1);
   try{return _r.apply(this,arguments);}finally{p.set(x,y,q);torch.intensity=i;hemi.intensity=h;dirL.intensity=d;LANT.intensity=l;LANT.color.copy(K0);}};
  /* temel saldırı tuşu hedef yokken beceri çağırmıyor: burada doğrudan ısırır */addEventListener('keydown',e=>{const z=S.z;if(!z||Z!==z||PANEL||e.repeat||e.code!==(SET.kb12&&SET.kb12.Space||'Space')||e.target&&e.target.matches&&e.target.matches('input,textarea,button'))return;fiil(0);});
  ON.add('skillYerine',i=>{const z=S.z;if(!z||Z!==z)return;const n=i===0?0:i===1?1:i===2?2:-1;return n<0?true:fiil(n);},4,'obur1106');}
 /* ---------- bitiş ---------- */
 function bitir(z,k){const a=z.an;if(a.bitti)return;a.bitti=k;const r=O.rec(),q=a.ben;if(k==='in'){if(q&&!q.ol)a.kur.push(q.i);}if(a.o.dip)for(const x of a.K)if(!x.ol&&x.can>0)a.kur.push(x.i);
  const geri=[];if(k!=='kal')for(const x of a.K)if(!x.ol&&!a.kur.includes(x.i)){const i=r.h.indexOf(x.i);if(i>=0){r.h.splice(i,1);geri.push(x.i);r.o.push([x.i,a.b,1]);}}
  S.son={b:a.b,k,kur:a.kur.slice(),olu:a.K.filter(x=>x.ol).map(x=>x.i),geri,yum:a.nb,yumT:a.o.yu?5:0,dus:a.D.dus,oldu:a.D.oldu};
  /* kurtulan her yumurtadan bir ad daha: ölen bir ad yeniden verilir */if(a.nb&&r.o.length)for(let i=0;i<a.nb&&r.o.length;i++){const w=r.o.splice(Math.random()*r.o.length|0,1)[0];r.h.push(w[0]);}
  r.b=a.b+1;if(!r.h.length||a.b>=B.length-1||k==='yen'){r.n=(r.n||0)+1;r.s={g:O.C.rec().g,h:r.h.slice(),k,b:a.b,oldu:a.D.oldu};r.b=99;}try{save();}catch(e){}sfx(k==='in'?'door':'thud');after(k==='in'?.5:1.6,()=>{if(Z===z)openX('obur1106');});}
 function sil(){document.body.classList.remove('obur1106');if(S.el)S.el.classList.remove('on');if(S.bar){S.bar.remove();S.bar=null;}if(S.cb){S.cb.remove();S.cb=null;}if(P&&P.rig)P.rig.root.visible=true;if(typeof PET!=='undefined'&&PET.m)PET.m.visible=true;if(P&&S.z&&S.z.kap1106&&S.z.kap1106.hp)P.hp=S.z.kap1106.hp;S.z=null;ARA940.hud('');try{calcStats();}catch(e){}}
 function cik(z){if(!z||z.cik1106)return;z.cik1106=1;const d=z.kap1106;bossWipe(()=>{if(Z!==z)return;sil();P.ret=z.don940.z?{x:z.don940.x,z:z.don940.z0}:null;switchZone(TOWN,{x:d.x,z:d.z});save();});}
 if(O.AK){ARA940.ekle('obur1106',{ad:['Öbür taraf','The other side'],alt:['Maske','The mask'],kur(){},tik(z,dt){try{tik(z,dt);}catch(e){S.err=String(e&&e.stack||e);throw e;}},sil(o){if(S.z===o)sil();}},1106);ON.add('bolge',(z,o)=>{if(o&&o.ara940==='obur1106'&&z!==o&&S.z===o)sil();},1,'obur1106');}
 function gir(b){const k=Z&&Z.ara940==='obur1106'?Z:null;if(!O.on()||S.wip||!k&&Z!==TOWN||P.dead)return false;S.wip=1;const p=P;bossWipe(()=>{S.wip=0;if(P!==p||P.dead||Z!==(k||TOWN))return;try{if(k)sil();kur(b,k);}catch(e){S.err=String(e&&e.stack||e);console.warn('1106',e);sil();if(Z!==TOWN)switchZone(TOWN,{x:30,z:32.8});}});return true;}
 return{S,kur,gir,cik,tik,fiil,soyle,bitir,oldur,vuruldu,yuru,ciz2,indir2,gecit,sag,tag,demir,halk,ringle:rnd,beden,birak,al};
})();
