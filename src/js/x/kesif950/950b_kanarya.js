/* 950 · Kanarya (Emre'nin 12. seçimi). Eski madencinin kafesli kuşu omuzdaki sırıkta taşınır.
   Ötüş   Yürüme yoluyla yakında gizli bir şey varsa öter: notalar kafesten o yere giden yola uçar, yaklaştıkça sıklaşır ve incelir.
          Aradıkları: kendi gizli odası (aşağıda), çatlak duvardaki sır (39), gizli hazine (916), içi dolu duvar (718), okunmamış iz (714).
   Susma  Yakında gömülü pusu (623), pusu odası ve dalga (499), çökecek zemin ya da spor (712) varsa susar, büzülür, grileşir; başının üstünde
          kırmızı ünlem yanar, HUD yazısı döner. Ses kapalıyken de okunur. Susmuşken gömülü düşmana ilk sen vurursan pusu bozulur (iki kat, sersemler).
   Oda    Uygun katların çoğunda taşın içinde kapalı bir oda. Kat planında duvardır: ızgarada 1 kalır, yalnız karolar oda varmış gibi örülür,
          üstünü göçük kayalar örter. Duvar kırılınca kayalar çöker, hücreler açılır. Bu yüzden düşman, eşya ve yol bulma açılana dek odayı görmez, kimse içeride kalmaz.
          İçindeki yem kesesi kuşu büyütür: menzil 14'ten 26 adıma çıkar.
   Partide yalnız sinyal çalışır (oda kurulmaz); misafirde kural yok. Kayıt: P.kan950={y:yem,o:oda}. Kapatma: Ayarlar ya da ?c950=0 */
const KAN950=(()=>{
 const T=KSF950.T,on=()=>KSF950.acik(950);PERSIST.push('kan950');
 KSF950.ayar(950,['Kanarya','Canary'],['Kafesli kuş gizli odaya öter, tehlikede susar.','The caged bird sings toward hidden rooms and falls silent near danger.']);
 const S={z:null,hal:'bos',h:null,d:0,ox:0,oz:0,t:0,nt:0,st:0,L:[],m:null,sal:0,sv:0,px:0,pz:0,sus:0,soyle:null,chip:'',tk:null,hop:0,kor:0,hazir:0,err:0};
 const FL=new WeakMap();
 /* ---------- model: sırık, kafes, kuş (3 çizim, ışık yok) ---------- */
 let G=null;
 function geo(){if(G)return G;const c=new THREE.CylinderGeometry(1,1,1,6),r=new THREE.TorusGeometry(1,.075,5,18),s=new THREE.SphereGeometry(1,10,8),k=new THREE.ConeGeometry(1,1,6),b=new THREE.BoxGeometry(1,1,1),P0=[];
  const kf=[[c,0,-.62,0,.215,.045,.215,0x6a4a28],[r,0,-.59,0,.215,.215,.3,0xb08a4a,1.5708],[r,0,-.36,0,.212,.212,.18,0x9a7a42,1.5708],[r,0,-.2,0,.2,.2,.2,0xb08a4a,1.5708],[s,0,-.015,0,.035,.035,.035,0xd0a860],[c,0,-.46,0,.008,.012,.008,0x6a4a28],[c,0,-.47,0,.012,.36,.012,0x7a5a34,0,1.5708]];
  for(let i=0;i<9;i++){const a=i/9*6.2832;kf.push([c,Math.sin(a)*.208,-.4,Math.cos(a)*.208,.0085,.4,.0085,0xb8945a]);const m=.55;kf.push([c,Math.sin(a)*.115,-.105,Math.cos(a)*.115,.008,.255,.008,0xb8945a,Math.cos(a)*m*1.15*-1,Math.sin(a)*m*1.15]);}
  const ks=[[s,0,0,0,.082,.078,.105,0xff9604],[s,0,.082,.062,.056,.054,.056,0xffb010],[k,0,.078,.13,.018,.05,.018,0xf04804,1.5708],[b,0,-.02,-.135,.05,.016,.14,0xc86402,.35],[b,.075,.005,-.02,.016,.07,.12,0xe07a02],[b,-.075,.005,-.02,.016,.07,.12,0xe07a02],[s,.036,.095,.1,.011,.011,.011,0x100804],[s,-.036,.095,.1,.011,.011,.011,0x100804]];
  const sr=[[c,0,0,0,.024,1.5,.024,0x5a3f26,0,.42],[c,.33,.67,0,.018,.3,.018,0x5a3f26,0,1.45],[r,.47,.665,0,.03,.03,.3,0xb08a4a]];
  return G={kf:KIR718.paint(kf),ks:KIR718.paint(ks),sr:KIR718.paint(sr)};}
 let KM=null;
 function kur(){const g=geo(),kok=new THREE.Group(),as=new THREE.Group(),ku=new THREE.Group();KM=KM||new THREE.MeshBasicMaterial({vertexColors:true,color:0xffffff});
  const sm=KIR718.mt(),a=new THREE.Mesh(g.sr,sm),b=new THREE.Mesh(g.kf,sm),c=new THREE.Mesh(g.ks,KM);for(const m of[a,b,c]){m.userData.keep12=1;m.castShadow=false;}
  /* sırık sırtta sola yatık; kafes omzun dışında, baş hizasında */
  kok.scale.set(-1.25,1.25,1.25);kok.name='kanarya950';as.position.set(.47,.64,0);ku.position.set(0,-.38,0);as.scale.setScalar(1.25);ku.scale.setScalar(1.3);ku.add(c);as.add(b,ku);kok.add(a,as);S.m={kok,as,ku,c};return S.m;}
 const tasir=()=>!!(P&&P.kan950&&on()&&P.rig&&P.rig.yaw);
 function tak(){if(!tasir()){if(S.m&&S.m.kok.parent)S.m.kok.parent.remove(S.m.kok);return false;}const m=S.m||kur(),r=P.rig.root,y=P.rig.yaw.rotation.y,s=Math.sin(y),c=Math.cos(y);if(m.kok.parent!==scene)scene.add(m.kok);/* sahnede durur, omzu izler: beden birleştirme ve anahat geçişleri kafese karışmaz */
  m.kok.visible=r.visible&&!P.dead&&!P.riding;m.kok.position.set(r.position.x-.16*c-.25*s,r.position.y+1.5,r.position.z+.16*s-.25*c);m.kok.rotation.y=y;return true;}
 /* ---------- gizli oda ---------- */
 function sec(z){/* tohumla: duvar içinde 5×4 boşluk, bir hücre payla */
  const r=KSF950.RNG((z.seed||1)^0x950950),W=z.W,H=z.H,g=z.grid,D=[[0,-1],[1,0],[-1,0],[0,1]];if(r()>.85||ACTS[z.act]&&ACTS[z.act].outdoor)return null;
  const O=z.rooms.filter(q=>q!==z.rooms[0]&&q!==z.exitRoom&&q.w>=4&&q.h>=4&&q.k713!=='v');if(!O.length)return null;
  for(let t=0;t<260;t++){const q=O[Math.floor(r()*O.length)],[nx,ny]=D[Math.floor(r()*4)],px=-ny,py=nx;
   const x=nx?(nx>0?q.x+q.w-1:q.x):q.x+1+Math.floor(r()*(q.w-2)),y=ny?(ny>0?q.y+q.h-1:q.y):q.y+1+Math.floor(r()*(q.h-2));
   const at=(a,b)=>{const X=x+nx*a+px*b,Y=y+ny*a+py*b;return X<2||Y<2||X>=W-2||Y>=H-2?9:g[Y*W+X];};
   if(at(0,0)!==0||at(0,1)!==0||at(-1,0)!==0||at(-1,1)!==0)continue;
   let ok=1;for(let a=1;a<=7&&ok;a++)for(let b=-3;b<=4;b++){if(a===1&&(b<-1||b>2))continue;const v=at(a,b);if(v!==1||z.pil&&z.pil.has((y+ny*a+py*b)*W+x+nx*a+px*b)){ok=0;break;}}
   if(!ok)continue;const K=[],E=[];const k=(a,b)=>(y+ny*a+py*b)*W+x+nx*a+px*b;for(const b of[0,1])for(const a of[1,2])K.push(k(a,b));for(let a=3;a<=6;a++)for(let b=-2;b<=3;b++){if((a===3||a===6)&&(b===-2||b===3))continue;K.push(k(a,b));}
   for(let a=2;a<=7;a++)for(let b=-3;b<=4;b++)E.push(k(a,b));
   const c=(a,b)=>[x+.5+nx*a+px*b,y+.5+ny*a+py*b];return{K,E,n:[nx,ny],kapi:c(.72,.5),on:c(-.1,.5),orta:c(4.6,.5),yem:c(5.4,-1),kose:c(4.4,2.4),kemik:c(3.9,-1.2),acik:0};}
  return null;}
 {const _bt=buildTiles;buildTiles=function(z){let o=null;try{if(on()&&!NET.on&&KSF950.uygun(z)&&P&&z.seed)o=z.oda950=sec(z);}catch(e){console.warn('950 oda',e);o=null;}
  if(!o)return _bt.apply(this,arguments);const g=z.grid;for(const k of o.K)g[k]=0;try{return _bt.apply(this,arguments);}finally{for(const k of o.K)g[k]=1;}};}
 let OG=null;
 function ortu(z,o){/* göçük: odanın üstü kaya yığınıyla dolu görünür; duvar kırılınca yığın çöker */
  OG=OG||new THREE.DodecahedronGeometry(1,0);const r=KSF950.RNG((z.seed||1)^0x9501),M=actMats(z.act),n=o.E.length+o.K.length,im=new THREE.InstancedMesh(OG,M.wall,n),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color();
  const L=o.E.concat(o.K);L.forEach((k,i)=>{const ust=i>=o.E.length,b=ust?.55+r()*.35:.74+r()*.24;e.set(r()*6,r()*6,r()*6);q.setFromEuler(e);p.set(k%z.W+.5+(r()-.5)*.35,ust?1.25+r()*.35:.62+r()*.3,(k/z.W|0)+.5+(r()-.5)*.35);s.set(b,b*(.75+r()*.35),b);m.compose(p,q,s);im.setMatrixAt(i,m);const v=.34+r()*.2;c.setRGB(v,v*.97,v*.93);im.setColorAt(i,c);});
  im.frustumCulled=false;im.userData.keep12=1;im.userData.dyn=1;im.name='ortu950';z.group.add(im);o.ort=im;
  const d=KIR718.ob(z,KIR718.geo().duvar,o.kapi[0],-.12,o.kapi[1]);d.rotation.y=Math.atan2(-o.n[0],-o.n[1]);d.scale.set(1.38,.86,1.5);o.dv=d;}
 function odaKur(z){const o=z.oda950;if(!o||o.dv)return;ortu(z,o);
  const g=new THREE.Group();g.position.set(o.on[0],0,o.on[1]);z.group.add(g);
  o.it={kind:'oda950',x:o.on[0],z:o.on[1],r:1.7,get label(){return T('Duvarın ardı boş · kır','Hollow wall · break');},g,act(){ac(z,o);}};z.inter.push(o.it);
  o.br={x:o.kapi[0]-o.n[0]*.35,z:o.kapi[1]-o.n[1]*.35,r:.8,g:o.dv,kind:'duvar950',o};z.brk.push(o.br);}
 function ac(z,o){if(o.acik||Z!==z)return;o.acik=1;o.it.used=true;o.br.dead=1;for(const k of o.K)z.grid[k]=0;if(typeof FLOW!=='undefined'){FLOW=null;flowT=0;}
  z.group.remove(o.dv);const[x,y]=o.kapi;sfx('break');sfx('slam');shake(.4);smoke(x,.6,y,LOW?6:16,[.26,.22,.18],1.1,1.6);KIR718.ob(z,KIR718.geo().tas,x-o.n[0]*.5,0,y-o.n[1]*.5).scale.setScalar(.7);
  o.cok=1.05;const[a,b]=o.orta;z.lights.push({x:a,y:1.7,z:b,c:0xffb858,i:1.7,r:6});lightSort=0;
  addChest(z,o.kose[0],o.kose[1],false);const gr=.35*(z.ff||1)/50;KSF950.odul(makeGear(z.alvl+2,chance(.3+gr)?KSF950.nadir(3,2):2),a,b);dropGold(Math.round(R(50,95)*(1+z.alvl*.5)),a+o.n[0]*.8,b+o.n[1]*.8);
  /* madencinin kalıntısı ve yem kesesi */
  const gk=new THREE.Group(),M=propMats(),[kx,kz]=o.kemik;gk.position.set(kx,0,kz);gk.rotation.y=Math.atan2(-o.n[0],-o.n[1])+.5;mesh(RG.sph,M.bone,gk,0,.62,-.12,.13,.15,.14);mesh(RG.box,M.bone,gk,0,.36,-.16,.26,.34,.13);mesh(RG.box,M.bone,gk,-.1,.06,.2,.08,.08,.55);mesh(RG.box,M.bone,gk,.12,.06,.16,.08,.08,.5).rotation.y=.4;mesh(RG.box,M.stoneD,gk,0,.1,-.3,.8,.2,.25);z.group.add(gk);
  inter(z,o.yem[0],o.yem[1],'yem950',T('Yem kesesi · al','Seed pouch · take'),0xffd23a,function(){if(this.used)return;this.used=true;this.g.visible=false;const k=P.kan950;if(!k)return;k.y=Math.min(6,(k.y||0)+1);sfx('unlock');S.hop=1.4;
    for(let i=0;i<6;i++)KSF950.isaret(i&1,P.x+R(-.5,.5),1.9+R(0,.5),P.z+R(-.5,.5),.42,0xffe060,1.3,R(-.6,.6),.9,R(-.6,.6),.05);
    msg(`<b style="color:#ffe070">${T('Kanarya doydu.','The canary is well fed.')}</b> ${k.y<6?T('Artık daha uzaktan duyuyor: ','It hears farther now: ')+menzil()+T(' adım.',' steps.'):T('Kulağı en keskin hâlinde.','Its ear is as sharp as it gets.')}`);save();},
   g=>{const m=mesh(RG.sph,M.wood||M.stoneD,g,0,.2,0,.2,.2,.2);mesh(RG.cyl,M.metal,g,0,.38,0,.07,.08,.07);const h=new THREE.Mesh(RG.oct,new THREE.MeshBasicMaterial({color:0xffd23a}));h.position.y=.85;h.scale.setScalar(.12);g.add(h);z.anim.push({t:'spin',o:h});});
  P.kan950&&(P.kan950.o=(P.kan950.o||0)+1);P.rec=P.rec||{};P.rec.sec=(P.rec.sec||0)+1;
  bigMsg(T('GİZLİ ODA','HIDDEN ROOM'),'#ffd86a');say(T('Madencinin son yazısı',"The miner's last note"),[YAZI[KSF950.tohum(z.seed||1,3)%YAZI.length]],'#e8d8a8');after(.5,()=>{try{sfx('myth');}catch(e){}});save();}
 const YAZI=[T('“Kuş sustuğunda ben hâlâ kazıyordum. Kazmayı bırakmak aklıma gelmedi.”','“When the bird went quiet I was still digging. It never crossed my mind to stop.”'),T('“Kapıyı içeriden ördüm. Dışarıdakiler kürekle değil elleriyle kazıyordu.”','“I walled the door from inside. The ones outside were digging with their hands, not shovels.”'),T('“Kanaryayı saldım. Geri döndü. Aşağıda gidecek daha iyi bir yer yokmuş.”','“I let the canary go. It came back. There was nowhere better to be down here.”'),T('“Yem bana kalsın demiştim. Sonra ona baktım. Ona kalsın.”','“I meant to keep the seed for myself. Then I looked at it. Let it have the seed.”'),T('“Üç gündür ötüyor. Demek biri geliyor. Ya da kuş yalan söylemeyi öğrendi.”','“It has been singing for three days. So someone is coming. Or the bird has learned to lie.”')];
 {const _bp=breakProp;breakProp=function(b){if(b&&b.kind==='duvar950'){if(!b.dead&&!guestNet())ac(Z,b.o);return;}return _bp.apply(this,arguments);};}
 /* ---------- hedefler ---------- */
 const menzil=()=>14+2*((P.kan950&&P.kan950.y)||0);
 const GIZ=/^(w3secret|giz916|iz714|oda950)$/;
 function tara(){const L=S.L;L.length=0;for(const it of Z.inter)if(!it.used&&!it.hidden&&GIZ.test(it.kind))L.push(it);for(const b of Z.brk)if(b.kind==='duvar718'&&b.oda&&!b.dead)L.push(b);
  for(const o of L)if(!FL.has(o)){/* duvara yapışık olabilir: en yakın açık hücreden başlar */let x=o.x,y=o.z;if(cellAt(Z,x|0,y|0)!==0)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])if(cellAt(Z,(o.x+a)|0,(o.z+b)|0)===0){x=o.x+a;y=o.z+b;break;}FL.set(o,KSF950.alan(Z,x,y));}}
 function hedef(){let b=null,bd=menzil()+.5;const c=(P.z|0)*Z.W+(P.x|0);for(const o of S.L){if(o.used||o.dead||o.hidden)continue;const d=FL.get(o)[c];if(d>=0&&d<bd-(o.kind==='oda950'?-2:0)){bd=d;b=o;}}S.d=bd;return b;}
 const TK={x:0,z:0,d:99,k:''};
 function tehlike(){TK.d=99;TK.k='';const dene=(x,z,k,r)=>{const d=dist(x,z,P.x,P.z);if(d<r&&d<TK.d){TK.d=d;TK.x=x;TK.z=z;TK.k=k;}};
  for(const e of Z.enemies)if(e.dead)continue;else if(e.amb623)dene(e.x,e.z,'gomulu',10);else if(e.av954&&!e.aggro)dene(e.x,e.z,'av',14);
  const p=Z.p499;if(p){const kut=(r,k)=>{const x=clamp(P.x,r.x,r.x+r.w),y=clamp(P.z,r.y,r.y+r.h);if(dist(x,y,P.x,P.z)<4.5&&losClear(P.x,P.z,x,y))dene(x,y,k,6);};for(const o of p.amb||[])if(!o.done&&!o.r.w1k)kut(o.r,'oda');if(p.wave&&!p.wave.done)kut(p.wave.r,'oda');if(p.col&&!p.col.on)dene(p.col.x,p.col.y,'zemin',6);}
  if(typeof LAW712!=='undefined'&&LAW712.S.k==='bahce'&&LAW712.S.z===Z)for(const o of LAW712.S.pods)if(!o.dead)dene(o.x,o.z,'spor',o.cr+1.2);
  return TK.k?TK:null;}
 const kavga=()=>{for(const e of Z.enemies)if(!e.dead&&e.aggro&&!e.ally&&!e.amb623&&Math.abs(e.x-P.x)<12&&Math.abs(e.z-P.z)<12)return true;return false;};
 /* ---------- ses: kısa, ince, gerçek ötüş gibi iki yana kayan ıslıklar ---------- */
 function sakI(n,k,v){if(!KSF950.ses())return;let t=0;for(let i=0;i<n;i++){const f=(2900+k*1300)*(1+((i*7)%5-2)*.07),d=.05+((i*3)%4)*.022;tone(f,d,'sine',v,f*(i%2?1.22:.82),t);if(i%3===2){tone(f*1.18,.035,'sine',v*.8,f*1.3,t+d+.012);t+=.04;}t+=d+.035+((i*5)%3)*.018;}}
 function cirp(){if(KSF950.ses()){nz(.16,2600,.05,.9,900);nz(.12,3000,.04,.9,1200,'bandpass',.12);tone(2600,.09,'sine',.03,1300);}}
 const UYARI={gomulu:['Yakında külün altında bir şey bekliyor.','Something waits under the ash nearby.'],oda:['Önündeki oda pusu olabilir.','The room ahead may be a trap.'],zemin:['Buradaki zemin sağlam değil.','The floor here is not sound.'],av:['Yakında çok büyük bir şey nefes alıyor.','Something very large is breathing nearby.'],spor:['Hava zehirli.','The air is foul.']};
 /* ---------- kat ---------- */
 function kat(){S.z=Z;S.L.length=0;S.h=null;S.hal='bos';S.t=.6;S.sus=0;S.soyle=new Set();S.tk=null;if(!on()||!Z||Z.kind!=='dungeon')return;if(!guestNet())odaKur(Z);if(!P.kan950&&!guestNet()&&realFloor(Z)&&!Z.boss&&!Z.prolog10&&!Z.train&&(Z.ff||Z.floor)>=2)bulunur(Z);}
 function bulunur(z){let p=null;const s=z.start,d=KSF950.alan(z,s.x,s.z);for(let r=3;r<9&&!p;r+=.5)for(let a=0;a<6.28;a+=.4){const x=s.x+Math.cos(a)*r,y=s.z+Math.sin(a)*r,k=d[(y|0)*z.W+(x|0)];if(k>1&&k<14&&!blocked(x,y,.7)&&!z.inter.some(i=>dist(i.x,i.z,x,y)<2.4)&&!z.brk.some(i=>!i.dead&&dist(i.x,i.z,x,y)<1)){p=[x,y];break;}}if(!p)return;
  const it=inter(z,p[0],p[1],'kus950',T('Madencinin kanaryası · al',"The miner's canary · take"),0xffd23a,function(){if(this.used)return;this.used=true;this.g.visible=false;P.kan950={y:0,o:0};S.hop=1.6;sfx('unlock');bigMsg(T('KANARYA','CANARY'),'#ffe070');
    say(T('Kanarya','The Canary'),[T('Sahibi çoktan susmuş, kuş susmamış. Kafesi omzuna asıyorsun.','Its owner fell silent long ago. The bird did not. You hang the cage over your shoulder.'),T('Öterse yakında gizli bir oda vardır, notaların gittiği yöne bak. Susarsa dur: orada seni bekleyen bir şey var.','When it sings, a hidden room is near: follow the notes. When it falls silent, stop: something is waiting for you.')],'#ffe8a0');save();S.t=0;},
   g=>{const M=propMats(),q=geo();mesh(RG.sph,M.bone,g,-.5,.16,.1,.15,.16,.15);mesh(RG.box,M.bone,g,-.82,.1,.1,.42,.16,.26);mesh(RG.box,M.bone,g,-1.2,.07,.22,.5,.08,.08);mesh(RG.box,M.stoneD,g,-.8,.04,.1,1,.06,.5);
    const a=new THREE.Mesh(q.kf,KIR718.mt()),b=new THREE.Mesh(q.ks,KM||(KM=new THREE.MeshBasicMaterial({vertexColors:true})));a.position.set(.15,.98,0);b.position.set(.15,.58,0);a.scale.setScalar(1.5);b.scale.setScalar(1.7);b.rotation.y=.5;g.add(a,b);g.rotation.y=.4;});it.r=2;S.yer=it;}
 ON.add('floor',()=>{try{kat();}catch(e){console.warn('950',e);}},-95,'kanarya950');
 ON.add('roll',()=>{S.sv+=5;},0,'kanarya950');
 ON.add('hurt',()=>{S.sv+=4;S.kor=.6;},-50,'kanarya950');
 ON.add('preHit',(e,s,C)=>{if(!P.kan950||!on()||guestNet())return;
  if(e.amb623&&S.hal==='sus'&&!e.boz950){e.boz950=1;C.m*=2;after(.02,()=>{if(!e.dead)e.ail.stunned=Math.max(e.ail.stunned||0,1.4);});ringFx(e.x,e.z,0xffd860,.3,2,.4);bigMsg(T('PUSU BOZULDU','AMBUSH BROKEN'),'#ffe070');sfx('crit');}
  else if(S.hazir>0)C.m*=1.2;},13,'kanarya950');
 /* ---------- kare ---------- */
 function kare(dt){
  if(!tak())return;const m=S.m,z=Z;
  /* salınım: hızın değişimi kafesi iter */
  const vx=(P.x-S.px)/Math.max(dt,.004),vz=(P.z-S.pz)/Math.max(dt,.004);S.px=P.x;S.pz=P.z;const v=Math.min(9,Math.hypot(vx,vz));S.fz=(S.fz||0)+dt*(3+v*1.5);
  S.sv+=(-S.sal*38-S.sv*2.6)*dt+Math.sin(S.fz)*v*.32*dt*10;S.sal=clamp(S.sal+S.sv*dt,-.7,.7);const sus=S.hal==='sus',ot=S.hal==='ot';
  m.as.rotation.z=S.sal*.8;m.as.rotation.x=S.sal*.35+(sus?Math.sin(T10()*46)*.035:0);
  S.hop=Math.max(0,S.hop-dt);S.kor=Math.max(0,S.kor-dt);const q=ot||S.hop>0?Math.abs(Math.sin(S.st*11)):0;S.st+=dt;
  m.ku.position.y=-.38+q*.05-(sus?.045:0);m.c.rotation.z=S.kor>0?Math.sin(S.st*60)*.5:q*.1;m.c.rotation.x=sus?.5:ot?-.28-q*.12:Math.sin(S.st*1.3)*.08;
  if(!sus)m.c.rotation.y=ot?m.hy||0:Math.sin(S.st*.7)*1.2+Math.sin(S.st*.31)*.6;const by=sus?1.18:1;m.c.scale.set(by,by*(sus?.86:1),by);
  const r=sus?.42:1,g=sus?.40:ot?1:.86,b=sus?.40:ot?1:.86,k=Math.min(1,dt*6);KM.color.r+=(r-KM.color.r)*k;KM.color.g+=(g-KM.color.g)*k;KM.color.b+=(b-KM.color.b)*k;
  if(z!==S.z||z.kind!=='dungeon'||P.dead){S.hal='bos';return;}
  if(S.hazir>0)S.hazir-=dt;
  if((S.t-=dt)<=0){S.t=.25;S.tn=(S.tn||0)+1;if(S.tn%4===1)tara();const kv=kavga(),tk=kv?null:tehlike(),eski=S.hal;
   if(eski==='sus'&&!tk&&kv&&S.sus>.8)S.hazir=6;
   if(tk){S.hal='sus';S.sus+=.25;if(eski!=='sus'){S.sus=0;cirp();S.nt=0;if(!S.soyle.has(tk.k)){S.soyle.add(tk.k);const u=UYARI[tk.k];msg(`<b style="color:#ff8a70">${T('Kanarya sustu.','The canary fell silent.')}</b> ${T(u[0],u[1])}`);}}}
   else{S.h=kv?null:hedef();S.hal=S.h?'ot':kv?'kavga':'bos';if(S.h&&eski!=='ot'){S.nt=0;if(!S.soyle.has('ot')){S.soyle.add('ot');msg(`<b style="color:#ffe070">${T('Kanarya ötüyor.','The canary is singing.')}</b> ${T('Notalar gizli yere gidiyor.','The notes drift toward something hidden.')}`);}}}
   if(S.h){KSF950.ileri(z,FL.get(S.h),P.x,P.z,5);let dx=KSF950.IL[0]-P.x,dz=KSF950.IL[1]-P.z;if(S.d<4){dx=S.h.x-P.x;dz=S.h.z-P.z;}const l=Math.hypot(dx,dz)||1;S.ox=dx/l;S.oz=dz/l;m.hy=-(Math.atan2(S.ox,S.oz)-(P.rig.yaw.rotation.y||0));}}
  /* kafesin dünya konumu */
  if(sus||ot||S.hop>0){m.as.getWorldPosition(V);}
  if(sus){const nab=.72+.28*Math.sin(S.st*7);KSF950.surekli(2,V.x,V.y+.5,V.z,1.05,0xff4a2a,nab);if(S.tk!==TK.k){S.tk=TK.k;}
   if((S.nt-=dt)<=0){S.nt=.55;/* gömülünün üstünden incecik kül kalkar: susan kuş sana yeri de söyler */if(TK.k==='gomulu'&&TK.d<8)smoke(TK.x+R(-.4,.4),.12,TK.z+R(-.4,.4),LOW?1:2,[.55,.2,.12],.55,.9);else if(TK.k==='zemin')smoke(TK.x+R(-.8,.8),.1,TK.z+R(-.8,.8),1,[.5,.3,.15],.5,.9);}}
  else if(ot){const y=clamp(1-S.d/menzil(),0,1);if((S.nt-=dt)<=0){S.nt=lerp(1.15,.3,y);S.n=(S.n||0)+1;const h=1.6+y*1.5;KSF950.isaret(S.n&1,V.x+S.ox*.25,V.y-.1,V.z+S.oz*.25,.62+y*.16,y>.8?0xfff0a0:0xffd23a,1.35,S.ox*h,.32,S.oz*h,.07);
    if(S.n%(y>.7?4:3)===1)sakI(3+Math.round(y*4),y,.035+y*.03);
    if(S.h&&S.d<5&&!LOW)PN.emit(S.h.x+R(-.5,.5),R(.4,1.5),S.h.z+R(-.5,.5),0,R(.2,.6),0,.8,.05,GOLD,0,.1,0);}}
  else if(S.hal==='bos'&&(S.nt-=dt)<=0){S.nt=R(11,19);S.hop=.5;sakI(2,.1,.02);}}
 const V=new THREE.Vector3(),GOLD=[1,.85,.35],T10=()=>S.st;
 XTICK.push(dt=>{if(!P||!Z||MODE!=='play'||!(dt>0)){return;}
  try{if(Z.oda950&&Z.oda950.cok>0){const o=Z.oda950;o.cok-=dt;const v=1-o.cok/1.05;o.ort.scale.y=Math.max(.001,1-v*v);o.ort.position.y=-v*v*1.1;if(o.cok<=0)Z.group.remove(o.ort);}
   if(!P.kan950){if(S.yer&&S.z===Z&&!S.yer.used&&on()){const d=dist(S.yer.x,S.yer.z,P.x,P.z);if(d<16&&(S.nt-=dt)<=0){S.nt=.9;S.n=(S.n||0)+1;KSF950.isaret(S.n&1,S.yer.x,1.2,S.yer.z,.46,0xffd23a,1.3,R(-.3,.3),.9,R(-.3,.3),.08);if(S.n%3===1)sakI(4,.4,.04*(1-d/20));}}}
   kare(dt);}catch(e){if(++S.err<3)console.warn('950',e);}KSF950.kare(dt);});
 /* ---------- HUD yazısı ---------- */
 {const _xh=xhud;xhud=function(dt){_xh(dt);const el=document.getElementById('xhud');if(!el)return;let c=el.querySelector('.x950');const w=!P||!P.kan950||!on()||!Z||Z.kind!=='dungeon'?'':S.hal==='sus'?T('Kanarya sustu','Canary silent'):S.hal==='ot'?T('Kanarya ötüyor ','Canary sings ')+KSF950.ok(S.ox,S.oz):'';
   if(!w){if(c)c.remove();return;}if(!c){el.insertAdjacentHTML('beforeend','<span class="xc x2 x950"></span>');c=el.querySelector('.x950');}if(c&&c.dataset.w!==w){c.dataset.w=w;c.textContent=w;c.style.color=S.hal==='sus'?'#ff8a70':'#ffe070';}};}
 return{S,sec,ac,kat,tara,hedef,tehlike,menzil,tasir,odaKur,geo};
})();
