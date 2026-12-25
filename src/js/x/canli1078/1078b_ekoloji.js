/* 1078b · Ekoloji: düşmanlar tükenen, göçen, birbirini yiyen üç takımdır. Kuyu 25 katmandır (10'ar kat); her katmanda sürü, avcı ve leşçil ayrı sayılır (1 = olağan).
   Sürü   kendiliğinden çoğalır, avcıya yem olur.  Avcı   sürüyle beslenir; sürü biterse açlıktan azalır ve göçer.  Leşçil   ölüyle beslenir: çok öldürürsen onlar çoğalır.
   Kestiğin takım o katmanda gerçekten azalır; boşluğu alttaki ve üstteki katmandan göç doldurur. Az nüfus az düşman, çok nüfus kalabalık kat demektir (0,62–1,34 kat).
   Yer sofrası: avcı bolken bazı odalarda avın başında yemek yiyen avcılar bulursun; başları öne eğikken ilk vuruş sana aittir.
   Alfa: bir katmanda avcı 1,45'i geçerse o katlarda sürünün başı dolaşır; onu indirmek avcı nüfusunu tek başına kırar.
   Eti yenen hayvanlar ambarı doldurur (1078c). Havuz tek noktadan değişir: ON 'havuz' (07_combat spawnZone). */
const EKO1078=(()=>{
 const C=CK1078,T=C.T,{N,kl}=C;
 const TK={zombie:0,fiend:0,imp:0,drowned:0,bomber:0,cultist:0,archer:0,flagell:0,slag:0,choir:0,spore:0,dryad:0,stag:0,caster:0,shade:0,siren:0,
  wolf:1,hound:1,charger:1,wraith:1,huntress:1,golem:1,knight:1,inquis:1,gargoyle:1,angel:1,forgeghost:1,treant:1,brute:1,smelter:1,
  ghoul:2,gravedog:2,crawler:2,leech:2,eel:2,necro:2,magmaw:2};
 const AD=[['Sürü','Swarm'],['Avcı','Hunters'],['Leşçil','Scavengers']];
 /* yenir mi: ambara giden pay */
 const ET={stag:3,charger:2,wolf:1,hound:1,eel:1,gravedog:.5,crawler:.5,slag:.3,leech:.5};
 const takim=t=>{const k=String(t||'').replace(/^v_/,'');return TK[k]!==undefined?TK[k]:0;};
 function rec(){const r=C.rec();if(!Array.isArray(r.b)||r.b.length!==N){const x=C.x(11);r.b=[];for(let i=0;i<N;i++)r.b.push([1+(x()-.5)*.3,1+(x()-.5)*.3,1+(x()-.5)*.3]);}if(!Array.isArray(r.les)||r.les.length!==N)r.les=new Array(N).fill(0);if(!r.yok)r.yok={};return r;}
 const ort=b=>(b[0]*.46+b[1]*.3+b[2]*.24);
 const carpan=f=>kl(.62+(ort(rec().b[C.band(f)])-.35)*.585,.62,1.34);
 /* ---------- günlük adım ---------- */
 function adim(r,g,x){rec();const B=r.b,m=r.mev||0,Y=B.map(b=>b.slice());
  for(let i=0;i<N;i++){const[s,a,l]=B[i],kis=m===1?.8:m===0?1.08:1,ku=1+((r.kul||0)-20)*.002;
   const av=.12*s*a;let ds=.32*kis*s*(1-s/1.6)-av,da=a*(.10*(s-1)-.05*(a-1)),yem=.55*s*a+.45+r.les[i]*3,dl=l*(.10*(Math.min(2.2,yem)*ku-1)-.05*(l-1));
   Y[i][0]+=ds+(x()-.5)*.09;Y[i][1]+=da+(x()-.5)*.06;Y[i][2]+=dl+(x()-.5)*.06;r.les[i]*=.55;}
  /* göç: komşu katmana, bölüm eşiğinde güçleşir; avcı sürünün çok olduğu yere yürür */
  for(let i=0;i<N-1;i++){const e=(i+1)%5?1:.3;for(let k=0;k<3;k++){let d=(B[i+1][k]-B[i][k])*.07*e;if(k===1)d+=(B[i][0]-B[i+1][0])*.035*e*Math.min(B[i][1],B[i+1][1]);Y[i][k]+=d;Y[i+1][k]-=d;}}
  for(let i=0;i<N;i++)for(let k=0;k<3;k++)B[i][k]=kl(Y[i][k],.05,2.2);
  /* kendi olayları: yuva patlaması, avcı kıranı, sürü ölümü; oyuncunun indiği yerlerde haber olur */
  if(x()<.16){const i=Math.floor(x()*N),q=Math.floor(x()*3),f=`${i*10+1}–${i*10+10}`,gor=i<=C.band(P.maxFloor||1);if(q===0){B[i][0]=kl(B[i][0]+.75,.05,2.2);if(gor)C.yaz(`${f}. katlarda yuvalar açıldı. Sürü iki katına çıktı.`,`Nests have opened on floors ${f}. The swarm has doubled.`,'kuyu',2);}
   else if(q===1){B[i][1]=kl(B[i][1]+.6,.05,2.2);if(gor)C.yaz(`${f}. katlara aşağıdan bir avcı sürüsü çıktı.`,`A hunting pack has come up to floors ${f} from below.`,'kuyu',2);}
   else{B[i][0]*=.55;B[i][2]=kl(B[i][2]+.6,.05,2.2);if(gor)C.yaz(`${f}. katlarda sürü bir gecede öldü. Neden bilinmiyor. Leşçiller biliyor.`,`On floors ${f} the swarm died in a single night. No one knows why. The scavengers do.`,'kuyu',2);}}
  /* tükeniş ve taşma yalnız oyuncunun gördüğü derinlikte haber olur */
  const en=C.band(P.maxFloor||1);for(let i=0;i<=en;i++)for(let k=0;k<3;k++){const id=i+'_'+k,v=B[i][k],f=`${i*10+1}–${i*10+10}`;
   if(v<.22&&!r.yok[id]){r.yok[id]=g;C.yaz(`${f}. katlarda ${['sürü kesildi. Koridorlar yankılanıyor','avcı kalmadı. Sürü bunu yakında anlar','leşçiller bitti. Ölüler oldukları yerde duruyor'][k]}.`,`Floors ${f}: ${['the swarm is gone. The halls echo','no hunters are left. The swarm will soon notice','the scavengers are gone. The dead stay where they fall'][k]}.`,'kuyu',2);}
   else if(v>.55&&r.yok[id]){delete r.yok[id];C.yaz(`${f}. katlara ${AD[k][0].toLocaleLowerCase('tr')} geri döndü.`,`The ${AD[k][1].toLowerCase()} have returned to floors ${f}.`,'kuyu');}}
  /* ağızdan taşma: üst katman tıka basa doluysa gece kaleye çıkarlar */
  const u=B[0],ks=C.yasa('kapak');if(u[0]+u[2]>3.0&&!ks&&!(r.tas>g)){r.tas=g+9;const z=2+Math.floor(x()*3);r.amb=kl((r.amb||0)-z*2,0,100);r.ofk=kl((r.ofk||0)+6,0,100);u[0]*=.72;u[2]*=.72;C.yaz(`Gece kuyunun ağzından çıktılar. ${z} ambar talan edildi, sabah kapağın iç yüzünde tırnak izi vardı.`,`They came out of the well at night. ${z} stores were raided, and by morning there were claw marks inside the lid.`,'kuyu',2);}}
 C.dgun('ekoloji',10,adim);
 /* ---------- kat ---------- */
 const uygun=z=>C.dy()&&C.gercek(z)&&!z.boss&&!z.hand557;
 /* havuz: aynı türler, nüfusa göre ağırlıklı tekrar */
 function havuz(z,L){if(!uygun(z)||!L||L.length<3)return undefined;const b=rec().b[C.band(z.floor)],R=[];for(const t of L){const n=Math.max(1,Math.round(b[takim(t)]*3));for(let i=0;i<n;i++)R.push(t);}return R;}
 const sirad=e=>!!e&&!e.dead&&tempoMob11(e)&&!e.guard&&!e.summon&&!e.k716&&!e.neutral&&!e.ally&&!e.mapBoss&&!e.champ&&!e.ev&&!e.breach&&!e.kal766&&!e.hab766;
 const S={z:null,n0:1,sofra:[],alfa:null,t:0,ek:0,ck:0};
 let GL=null;const lesGeo=()=>GL||(GL=KIR718.paint([[RG.sph,0,.2,0,.62,.24,.36,0x4a2018],[RG.sph,.5,.17,.1,.2,.16,.18,0x5a4a38],[RG.sph,.16,.3,.06,.3,.12,.22,0x7a1c14],
   [RG.box,-.1,.36,-.02,.045,.36,.05,0xd8ccb0,.3,0,.2],[RG.box,.04,.38,-.02,.045,.4,.05,0xd8ccb0,.32],[RG.box,.18,.36,-.02,.045,.36,.05,0xd8ccb0,.3,0,-.2],[RG.cyl,-.55,.08,.25,.05,.5,.05,0xcabb98,1.4,.5],[RG.cyl,-.5,.08,-.26,.05,.46,.05,0xcabb98,1.5,-.6]]));
 function sofra(z,b,rn){/* avın başında yemek */
  const O=z.rooms.filter(o=>o!==z.rooms[0]&&o!==z.exitRoom&&o.w>=5&&o.h>=5&&o.k713!=='v');if(!O.length)return;const av=ACTS[z.act].mobs.filter(t=>takim(t)===1&&['flank','melee','leaper','charger','blink'].includes(ENEMY[t].ai)),L=av.length?av:null;if(!L)return;
  const n=b[1]>1.3?2:1;for(let i=0;i<n&&O.length;i++){const o=O.splice(Math.floor(rn()*O.length),1)[0],p=C.yer(z,o.cx,o.cy,2.6);if(!p)continue;const m=new THREE.Mesh(lesGeo(),KIR718.mt());m.position.set(p.x,0,p.z);m.rotation.y=rn()*6;m.userData.keep12=1;z.group.add(m);decal(TEX.blood[1],p.x,p.z,2.4,0x5a0e08,.7,1e9,false,z);
   const t=L[Math.floor(rn()*L.length)],E=[];for(let k=0;k<3;k++){const a=k*2.1+rn(),q=freeSpot(z,p.x+Math.sin(a)*1.35,p.z+Math.cos(a)*1.35),e=spawnEnemy(z,t,q.x,q.z,0,{});if(!e)continue;e.face=Math.atan2(p.x-q.x,p.z-q.z);if(e.rig&&e.rig.yaw)e.rig.yaw.rotation.y=e.face;e.sof1078=1;e.tm&&(e.tm.w=1e9);E.push(e);}
   if(E.length)S.sofra.push({x:p.x,z:p.z,E,g:0});}}
 function kat(){const z=Z;S.z=z;S.sofra.length=0;S.alfa=null;S.ek=S.ck=0;if(!uygun(z))return;const f=z.floor,r=rec(),b=r.b[C.band(f)],rn=KSF950.RNG((z.seed||1)^0x1078),k=carpan(f);
  if(!z.eko1078){z.eko1078=1;const L=z.enemies.filter(sirad),ilk=z.rooms[0];
   if(k<.97){let n=Math.round(L.length*(1-k));for(let i=L.length-1;i>0;i--){const j=Math.floor(rn()*(i+1));[L[i],L[j]]=[L[j],L[i]];}
    for(const e of L){if(n<=0)break;/* seyrelen takım önce eksilir */if(b[takim(e.t)]>1.05&&rn()<.6)continue;n--;S.ck++;MNG766.cek(z,e);}z.enemies=z.enemies.filter(e=>!e.cek766);}
   else if(k>1.04&&L.length&&z.enemies.length<(LOW||MOBILE?70:110)){const n=Math.min(12,Math.round(L.length*(k-1))),O=z.rooms.filter(o=>o!==ilk);for(let i=0;i<n&&O.length;i++){const o=O[Math.floor(rn()*O.length)],p=randIn(z,o),H=havuz(z,ACTS[z.act].mobs);if(p&&H&&spawnEnemy(z,H[Math.floor(rn()*H.length)],p.x,p.z,0,{}))S.ek++;}}
   if(C.sade(z)&&(z.ff||0)>=4&&b[1]>.75&&rn()<.28+b[1]*.18)sofra(z,b,rn);
   if(C.sade(z)&&b[1]>1.45&&(z.ff||0)>=6&&!(r.alf&&r.alf[C.band(f)]>r.g)){const O=z.rooms.filter(o=>o!==ilk&&o!==z.exitRoom),o=O[Math.floor(rn()*O.length)],A=ACTS[z.act].mobs.filter(t=>takim(t)===1),p=o&&randIn(z,o,1.4);if(p&&A.length){const e=spawnEnemy(z,A[Math.floor(rn()*A.length)],p.x,p.z,2,{hpMul:1.5});if(e){e.alfa1078=1;e.name=T('Alfa','Alpha')+' · '+e.name;e.r=(e.r||.4)*1.2;if(e.rig)e.rig.root.scale.multiplyScalar(1.22);S.alfa=e;}}}}
  S.n0=Math.max(14,z.enemies.length);
  /* ilk girişte katın hâli tek satır */
  if(r.soz!==C.band(f)){r.soz=C.band(f);const e=k<.8?T('Bu katlar seyrelmiş. Buradan geçen çok olmuş, belki sensin.','These floors have thinned. Many have passed through, perhaps all of them you.'):k>1.17?T('Bu katlar tıklım tıklım. Aşağıda onları iten bir şey var.','These floors are packed. Something below is pushing them up.'):b[1]>1.45?T('Avcılar çoğalmış. Sürünün başı bu katlarda.','The hunters have multiplied. The head of the pack walks these floors.'):b[2]>1.5?T('Leşçiller şişmanlamış. Onları sen besledin.','The scavengers have grown fat. You fed them.'):'';if(e)after(4.5,()=>{if(Z===z&&!P.dead)msg(`<i style="color:#b8a890">${e}</i>`);});}}
 function oldu(e){if(!C.dy()||!C.gercek(Z)||e.owner||e.summon||e.ally||e.pvp||e.boss||e.dummy||e.dummy10)return;const r=rec(),i=C.band(Z.floor),k=takim(e.t),v=.34/S.n0;
  r.b[i][k]=kl(r.b[i][k]-v*(e.alfa1078?14:1),.05,2.2);r.les[i]=Math.min(.6,(r.les[i]||0)+v*.5);
  const et=ET[String(e.t||'').replace(/^v_/,'')];if(et)r.amb=kl((r.amb||0)+et*.12,0,100);
  if(e.alfa1078){r.alf=r.alf||{};r.alf[i]=r.g+6;C.yaz(`${Z.floor}. katta alfayı indirdin. Sürüsü dağıldı.`,`You brought down the alpha on floor ${Z.floor}. Its pack has scattered.`,'kuyu');msg(`<b style="color:#d4ba8a">${T('Alfa düştü','The alpha falls')}</b> · ${T('bu katmanda avcı nüfusu kırıldı','the hunters of these floors are broken')}`);dropMat('ruh',2,e.x,e.z);}}
 if(C.AK){
  ON.add('havuz',havuz,0,'eko1078');
  ON.add('floor',kat,-200,'eko1078');
  ON.add('kill',e=>{if(e)oldu(e);},0,'eko1078');
  /* sofradaki avcıya ilk vuruş: dalgın */
  ON.add('preHit',(e,s,c)=>{if(e.sof1078&&!e.aggro){c.m*=1.6;c.crit=1;}},0,'eko1078');
  /* yemek: baş aşağı yukarı; canlandırmadan sonra yazılır, yalnız yakındaki uyuyan sofrada (en çok altı gövde) */
  ON.add('enemies',dt=>{if(!S.sofra.length||Z!==S.z)return;for(const s of S.sofra){if(s.bit||Math.abs(s.x-P.x)>18||Math.abs(s.z-P.z)>18)continue;s.g+=dt||.016;let uy=0;for(let i=0;i<s.E.length;i++){const e=s.E[i];if(e.dead||e.aggro){if(e.sof1078)e.sof1078=0;continue;}uy++;if(e.rig&&e.rig.chest)e.rig.chest.rotation.x+=.7+Math.sin(s.g*5+i*2)*.16;}if(!uy)s.bit=1;}},0,'eko1078');
 }
 return{TK,AD,ET,S,takim,rec,ort,carpan,adim,havuz,kat,uygun,sirad};
})();
