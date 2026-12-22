/* ================= 519 · Kasaba: fener dizileri, Han'da lord kupaları, Ölü Defteri künyeleri, halkın dilinde sen, sakinlerin bakışı =================
 6 Fener dizileri  · köşe kapıların iki yanına direk, yakın direkler arasına sarkık ip ve küçük fenerler. Üç InstancedMesh (direk, ip, fener),
                    ışık yok, fener MeshBasic (bloom zaten yakalar). LOW'da yalnız direk ve direk feneri; kale kurulurken bir kez.
 7 Lord kupaları   · Han'ın kuzey duvarında 32 yuvalı kupa duvarı: devirdiğin her lord, rengindeki mühürle bir levha. İki InstancedMesh,
                    kaleye her dönüşte sayı/matris güncellenir (karede iş yok). Yakınında "Kupa duvarı" etkileşimi listeyi okur.
 8 Künyeler        · Konsey kâtibi Asger ölü defterini tutar (kale tarihindeki "ölü defteri"). 2. kattan aşağı katlarda bazen bir künye
                    bulunur; Asger'e götürünce sahibinin kısa hikâyesi ve ödül. 10 künye = zincirin sonu. Not: Mezarcı Holt NPC3 listesinde
                    tanımlı ama bugünkü kalede doğmuyor (w6Npcs çağrılmıyor), bu yüzden defteri onun yerine kâtip tutar.
 9 Halkın dilinde  · tellal (news29) senin işlerini de okur: 10/20/25/30/40/50. kat, devrilen lordlar, kapanan kan davası. Haber o oyun günü
                    tellalın ikinci haberi olur, sakinler kendi tutumlarıyla cevaplar. Sakinler yanından geçerken günde bir kez selam verir.
 10 Bakış          · duran sakin 4,5 m içindeysen başını sana çevirir (yalnız baş/boyun, ±50°, yumuşak; konuşmada 144 dönüşü önceliklidir).
                    ACCAD yürüyüş ritmi (362) Haldor'la birlikte diğer erkek muhafızlara da uygulanır (362'de kişi başı durum).
 Kapatma: SET.k519=false. Kayıt: P.ky519 (künye), P.hb519 (duyurulan işler). */
PERSIST.push('ky519','hb519');
const K519={on(){return SET.k519!==false;},im:null,tr:null,
 KY:[['Kolsk','kafesçi','Kafesin ipini kırk yıl çekti. Bir gün kendi de indi, ip boş geldi.','He hauled the cage rope for forty years. One day he went down himself and the rope came back empty.'],
  ['Hedvig','eser avcısı','Soğuk yanan bir taş bulduğunu yazmıştı. Taş defterin arasından çıktı, kendisi çıkmadı.','She wrote that she had found a stone that burns cold. The stone came back in her notebook. She did not.'],
  ['Osk','hamal','Sırtında üç kişinin yükünü taşırdı. Künyesi yükün altında bulundu.','He carried three men\'s loads. His tag was found under the load.'],
  ['Brynja','değerleyici','Her eseri tartardı. Kendi canını tartmayı unuttu.','She weighed every relic. She forgot to weigh her own life.'],
  ['Halli','çırak','Ustasına bir kılıç getirecekti. Kılıç onu getirdi.','He meant to bring his master a sword. The sword brought him instead.'],
  ['Gudrid','rahibe','Aşağıda dua edenin sesi yukarı çıkar derdi. Kimse duymadı.','She said a prayer below rises above. No one heard it.'],
  ['Thorkel','Kapakçı','Kuyuyu kapatmak için indi. Kapı onu kapattı.','He went down to seal the well. The door sealed him.'],
  ['Solvi','kaçakçı','Konsey payını hiç ödemedi. Kuyu kendi payını aldı.','She never paid the Council\'s share. The well took its own.'],
  ['Eyolf','eski muhafız','Sigvald\'ın izini sürdüğünü söyledi. Otuz altıncı katta iz bitti.','He said he followed Sigvald\'s trail. On the thirty-sixth floor the trail ended.'],
  ['Arnora','kâtibin kızı','Babasının defterine kendi adını yazmamak için indi. Defter yine de yazdı.','She went down so her father would never write her name. The ledger wrote it anyway.']],
 KAT:'Konsey kâtibi Asger',
 /* 9) haberler: [eşik, haber TR, haber EN] */
 DF:[[10,'Bir yabancı onuncu mahzene inip döndü. Konsey defterine yeni bir ad yazıldı.'],[20,'Yirminci mahzenden bir yabancı sağ döndü. Hancı ona bedava bir kupa koydu.'],
  [25,'Bölüm Muhafızı\'nın gölgesi yenildi! Yabancı yirmi beşinci kattan yürüyerek çıktı.'],[30,'Otuzuncu kat! Eser avcıları yabancının arkasından inmek için sıraya girdi.'],
  [40,'Yabancı Sigvald\'ın otuz yedisini geçti. Han bu gece kimin adını kaldıracağını bilmiyor.'],[50,'Yabancı ellinci mahzenden döndü. Konsey kafes ücretini ona sormadan kaldırdı.']],
 RP:{kapat:'Ne kadar derine inerse kapı o kadar aralanır.',kaz:'İşte! Kuyu cesura cevap veriyor.',kork:'Bir gün dönmeyecek. Hep öyle olur.',kazanc:'Onun indiği yerden eser çıkar. Konsey sevinsin.'},
 GR:['Selam, aşağıdan dönen.','Kül üstünde ama ayakta. İyi.','Tellal senden söz etti.','Dönüşün hayırlı olsun.','Yine mi indin? Yine mi döndün?'],
 hb(){const H=P.hb519||(P.hb519={f:0,l:0,n:0,day:-1,cur:null});return H;},
 deed(d){const H=this.hb();if(H.day===d)return H.cur;H.day=d;H.cur=null;const mf=P.maxFloor||0;
  for(const[f,t]of this.DF)if(mf>=f&&H.f<f){H.f=f;H.cur={h:t,r:this.RP,k519:1};return H.cur;}
  const lc=typeof LD_LORDS!=='undefined'&&P.lords?LD_LORDS.filter(L=>P.lords[L.id]).length:0;
  if(lc>H.l){const L=typeof LD_LORDS!=='undefined'?LD_LORDS.filter(L=>P.lords[L.id]).pop():null;H.l=lc;H.cur={h:(L?L.n:'Bir Kat Lordu')+' artık konuşmuyor. Yabancı onun katından sessizlik getirdi.',r:this.RP,k519:1};return H.cur;}
  const nk=(typeof P.ach5==='object'&&P.ach5&&P.ach5.c&&P.ach5.c.nem)||0;if(nk>H.n){H.n=nk;H.cur={h:'Yabancının kan davası kapandı. Onu iki kez deviren şey bir daha çıkmayacak.',r:this.RP,k519:1};return H.cur;}
  return null;},
 /* 6+7) geometri: bir kez */
 geo:null,
 mats(){if(this.geo)return this.geo;const b=new THREE.BoxGeometry(1,1,1);
  this.geo={b,wood:mkMat(0x2e2218,{nomap:1}),rope:new THREE.MeshLambertMaterial({color:0x1a1410}),lamp:new THREE.MeshBasicMaterial({color:0xffb45a}),
   plq:mkMat(0x3a2a1c,{nomap:1}),seal:new THREE.MeshBasicMaterial({color:0xffffff})};for(const k in this.geo)if(this.geo[k].userData)this.geo[k].userData.own=1;return this.geo;},
 posts(){const pts=[];if(typeof KB21==='undefined'||typeof cor21!=='function')return pts;
  for(const b of KB21){let K=null;try{K=cor21(b);}catch(_){}if(!K)continue;const s=K.L/2+.45;for(const sg of[-1,1])pts.push([+(K.mx+K.ux*s*sg+K.nx*.8).toFixed(2),+(K.mz+K.uz*s*sg+K.nz*.8).toFixed(2)]);}return pts;},
 links(pts){const L=[],deg=pts.map(()=>0);const C=[];for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const d=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);if(d>4.5&&d<14)C.push([d,i,j]);}
  C.sort((a,b)=>a[0]-b[0]);for(const[d,i,j]of C){if(deg[i]>=2||deg[j]>=2)continue;deg[i]++;deg[j]++;L.push([i,j,d]);}return L;},
 lamps(z){const pts=this.posts();if(!pts.length)return 0;const G=this.mats(),m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),e=new THREE.Euler();
  const H=3.3,links=LOW?[]:this.links(pts),pos=[],rope=[];for(const[x,y]of pts)pos.push([x,H-.35,y]);
  for(const[i,j,d]of links){const a=pts[i],b=pts[j],n=Math.max(3,Math.ceil(d/1.5));let px=a[0],py=H,pz=a[1];
   for(let k=1;k<=n;k++){const t=k/n,x=a[0]+(b[0]-a[0])*t,zz=a[1]+(b[1]-a[1])*t,y=H-.7*4*t*(1-t);rope.push([px,py,pz,x,y,zz]);if(k<n&&k%1===0&&(k%2===1||n<=4))pos.push([x,y-.2,zz]);px=x;py=y;pz=zz;}}
  const post=new THREE.InstancedMesh(G.b,G.wood,pts.length);pts.forEach(([x,y],i)=>{m.compose(p.set(x,H/2,y),q.identity(),s.set(.13,H,.13));post.setMatrixAt(i,m);});
  const lamp=new THREE.InstancedMesh(G.b,G.lamp,pos.length);pos.forEach(([x,y,zz],i)=>{m.compose(p.set(x,y,zz),q.identity(),s.set(.17,.22,.17));lamp.setMatrixAt(i,m);});
  z.group.add(post);z.group.add(lamp);let n=2;
  if(rope.length){const R=new THREE.InstancedMesh(G.b,G.rope,rope.length);rope.forEach(([a,b,c,x,y,w],i)=>{const dx=x-a,dy=y-b,dz=w-c,l=Math.hypot(dx,dy,dz);
    e.set(0,Math.atan2(dx,dz),0,'YXZ');e.x=-Math.atan2(dy,Math.hypot(dx,dz));q.setFromEuler(e);m.compose(p.set((a+x)/2,(b+y)/2,(c+w)/2),q,s.set(.03,.03,l));R.setMatrixAt(i,m);});z.group.add(R);n++;}
  for(const o of[post,lamp])o.matrixAutoUpdate=false;this.lp={pts:pts.length,lamps:pos.length,rope:rope.length};return n;},
 slots(){if(typeof KB21==='undefined')return null;const h=KB21.find(b=>b.id==='han');if(!h)return null;const[x0,z0,x1]=h.r,S=[];
  for(let blk=0;blk<2;blk++)for(let row=0;row<2;row++)for(let i=0;i<8;i++){const x=blk?x1-4.1+i*.5:x0+.9+i*.5;S.push([+x.toFixed(2),row?2.25:1.7,z0+.56]);}
  if(h.map21&&typeof inOld21==='function')for(const s of S){try{if(inOld21(h,s[0],s[2])){const q=h.map21(s[0],s[2]);s[0]=q[0];s[2]=q[1];}}catch(_){}}return S;},
 trophies(z){const S=this.slots();if(!S)return 0;const G=this.mats();const a=new THREE.InstancedMesh(G.b,G.plq,32),b=new THREE.InstancedMesh(G.b,G.seal,32);
  a.count=b.count=0;z.group.add(a);z.group.add(b);this.tr={a,b,S};this.refresh();
  const cx=(S[0][0]+S[31][0])/2,cz=S[0][2]+1.3,self=this;z.inter.push({kind:'kupa519',x:cx,z:cz,r:2.2,label:T16('Kupa duvarı','Trophy wall'),g:a,act(){self.wall();}});return 2;},
 won(){return typeof LD_LORDS==='undefined'||!P||!P.lords?[]:LD_LORDS.filter(L=>P.lords[L.id]);},
 refresh(){const T=this.tr;if(!T)return 0;const W=this.won().slice(0,32),m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),c=new THREE.Color();
  W.forEach((L,i)=>{const[x,y,z]=T.S[i];m.compose(p.set(x,y,z),q.identity(),s.set(.36,.42,.05));T.a.setMatrixAt(i,m);m.compose(p.set(x,y+.03,z+.035),q.identity(),s.set(.16,.16,.03));T.b.setMatrixAt(i,m);T.b.setColorAt(i,c.setHex(L.c||0xd4ba8a));});
  T.a.count=T.b.count=W.length;T.a.instanceMatrix.needsUpdate=T.b.instanceMatrix.needsUpdate=true;if(T.b.instanceColor)T.b.instanceColor.needsUpdate=true;return W.length;},
 wall(){const W=this.won();if(!W.length){say(T16('Kupa duvarı','Trophy wall'),[T16('Boş levhalar. Hancı her lord için bir çivi çakmış bile.','Empty plaques. The innkeeper has already driven a nail for every lord.')],'#b89b6a');return;}
  say(T16('Kupa duvarı','Trophy wall'),[T16(`${W.length} / 32 lord. Son asılan: ${W[W.length-1].n}.`,`${W.length} / 32 lords. Last hung: ${W[W.length-1].n}.`)],'#b89b6a');},
 /* 8) künye */
 ky(){return P.ky519||(P.ky519={h:0,d:0,s:0});},
 drop(z){if(!this.on()||!z||!realFloor(z)||guestNet()||z.floor<2||z.ky519)return false;const S=this.ky();if(S.d+S.h>=this.KY.length)return false;
  z.ky519=1;if(!chance(.22))return false;const r=pick((z.rooms||[]).slice(1));const p=r&&randIn(z,r);if(!p)return false;const g=new THREE.Group(),M=propMats();
  mesh(RG.box,M.metal||M.stone,g,0,.04,0,.22,.03,.32);mesh(RG.box,M.stoneD||M.stone,g,.05,.02,.12,.3,.02,.06);g.position.set(p.x,0,p.z);g.rotation.y=R(0,6.28);z.group.add(g);
  const it={kind:'kunye519',x:p.x,z:p.z,r:1.4,label:T16('Künye · Ölü Defteri','Tag · Ledger of the Dead'),g,act(){if(this.used)return;this.used=true;g.visible=false;const i=z.inter.indexOf(it);if(i>=0)z.inter.splice(i,1);
   K519.ky().h++;sfx('ui_tab');msg('<b style="color:#b89b6a">'+T16('Künye','Tag')+'</b> · '+T16('Konsey kâtibi Asger\'e götür.','Take it to Asger, the Council scribe.'));}};z.inter.push(it);return true;},
 turnIn(){const S=this.ky(),L=[];if(!S.s){S.s=1;L.push(T16('Ölü defterini ben tutarım. Aşağıda künye bulursan getir; her ada bir satır düşerim, karşılığını da veririm.','I keep the ledger of the dead. Bring me any tags you find below; I give each name a line, and you a fee.'));}
  let g=0;while(S.h>0&&S.d<this.KY.length){S.h--;const k=this.KY[S.d++];L.push(T16(`${k[0]}, ${k[1]}. ${k[2]}`,`${k[0]}, ${k[1]}. ${k[3]}`));g+=Math.round(40*(1+(P.lvl||1)*.3));}
  if(g)dropGold(g,P.x+1,P.z);if(S.d>=this.KY.length&&!S.fin){S.fin=1;dropItem(makeGear(Math.max(2,(P.lvl||1)+1),3),P.x-1,P.z);
   L.push(T16('On ad. Defterin bu sayfası kapandı. Bunu al; sahibi artık sormaz.','Ten names. This page of the ledger is closed. Take this; its owner will not ask.'));}
  if(L.length)say(this.KAT,L,'#b89b6a');return L.length;},
 /* 10) bakış */
 look(o,dt){const r=o.rig,h=r&&r.head;if(!h||!r.yaw)return;const dx=P.x-o.x,dz=P.z-o.z,d=dx*dx+dz*dz;const st=o.k519||(o.k519={w:0,q:new THREE.Quaternion(),on:false,y:0});
  const want=d<20.25&&o.m!=='walk'&&!o.talk&&!o.carry&&!o.sz28?1:0;st.w+=(want-st.w)*(-Math.expm1(-6*Math.min(dt,.065)));if(st.w<.02)return;
  const ty=Math.atan2(dx,dz),rel=Math.max(-.87,Math.min(.87,angDiff(ty,r.yaw.rotation.y)));st.y+=(rel-st.y)*(-Math.expm1(-8*Math.min(dt,.065)));
  st.q.copy(h.quaternion);st.on=true;h.rotation.y+=st.y*st.w;}
};
/* 6+7 kurulum: kale kurulurken bir kez */
{const _b=build21;build21=function(z){const r=_b.apply(this,arguments);try{if(K519.on()&&z&&!z.k519){z.k519=1;K519.lamps(z);K519.trophies(z);}}catch(e){console.warn('k519',e);}return r;};}
/* kaleye her dönüşte kupaları tazele: switchZone sıcak, sarmalamak yerine kare başında bölge değişimi */
{let lz=null;XTICK.push(()=>{if(Z===lz)return;lz=Z;try{if(K519.on()&&Z===TOWN&&TOWN)K519.refresh();}catch(e){}});}
/* 8 */
ON.add('floor',()=>{try{K519.drop(Z);}catch(e){}},-12,'k519f');
{const _t=talk29;talk29=function(o){const r=_t.apply(this,arguments);try{if(K519.on()&&o&&o.n==='Asger'){const S=K519.ky();if(S.h>0||!S.s)after(.6,()=>K519.turnIn());}}catch(e){}return r;};}
/* 9 */
{const _n=news29;news29=function(d){const N=_n.apply(this,arguments);try{if(K519.on()){const D=K519.deed(d);if(D)return[N[0],D];}}catch(e){}return N;};}
/* 9 selam + 10 bakış: pose29 en dış katman; önceki karenin baş katmanı önce geri alınır */
{const _p=pose29;pose29=function(o,dt){const st=o&&o.k519;if(st&&st.on&&o.rig&&o.rig.head){o.rig.head.quaternion.copy(st.q);st.on=false;}
 const r=_p.apply(this,arguments);try{if(!K519.on()||!dt||!o||!o.vis||!o.rig||!P||P.dead||MODE!=='play'||LOW||SET.bat||SET.motion180===false||DLG.on||PANEL)return r;
  K519.look(o,dt);const dx=P.x-o.x,dz=P.z-o.z;if(dx*dx+dz*dz<9&&(P.maxFloor||0)>=10){const c=typeof clk29==='function'?clk29():null,day=c?c.d:0;
   if(o.g519!==day){o.g519=day;if(chance(.35))bark29(o,pick(K519.GR),3);}}}catch(e){}return r;};}
