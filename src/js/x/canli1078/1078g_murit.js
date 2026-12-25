/* 1078g · Dirilenin müritleri: ölüp geri dönen tek kişi sensin ve bunu gören insanlar var. Her ölümün kuyunun başına birkaç kişi daha diz çöktürür; onları kalede mumlarıyla görürsün.
   Yanlarına gidip ne olduğunu sen söylersin, beş günde bir fikrini değiştirebilirsin:
     Kabul et   sadaka toplanır, sayıları artar; altı günde bir içlerinden biri seni taklit edip kuyuya atlar. Dirilmez. Bedeli budur ve defterde adıyla yazar.
     Reddet     dağılırlar. Küsenler aşağı iner: bazı katlarda "Yalancı Dirilen" çıkar, öldürünce bir kez kalkar.
     Kürek ver  mumu bırakıp külü süpürürler; kül her gün iner, sadaka yoktur, sayıları yavaş azalır.
   Konsey yasaklarsa (1078d) kuyunun başı boşalır. Gövdeler tek InstancedMesh, alevler ikinci; ışık yok. */
const TAR1078=(()=>{
 const C=CK1078,T=C.T,kl=C.kl;
 const AD=['Aldr','Birna','Colm','Drifa','Emund','Fridr','Gils','Hallgerd','Iri','Jorid','Kari','Lofn','Moldi','Nidr','Orn','Salbjorg','Tind','Unnr','Vigi','Yrs'];
 const S={z:null,im:null,al:null,it:null,son:-1,t:1.2,q:0};
 function rec(){const r=C.rec();if(!(r.mur>=0))r.mur=Math.min(9,Math.max(0,((P.deaths||0)*1.2)|0));if(!r.tut)r.tut='';if(!(r.atl>=0))r.atl=0;return r;}
 C.dgun('murit',60,(r,g,x)=>{rec();if(r.mur<=0)return;const yk=C.yasa('murit');
  if(yk){r.mur=Math.max(0,r.mur-.4);return;}
  if(r.tut==='kabul'){r.mur=kl(r.mur+.3,0,40);const p=Math.round(r.mur*.0045*C.olcu());P.gold+=p;r.sad=(r.sad||0)+p;if(r.mur>=5&&g>=(r.atg||0)){r.atg=g+6;r.mur-=1;r.atl++;const n=C.sec(AD,x);r.ofk=kl((r.ofk||0)+2,0,100);C.yaz(`${n} senin gibi olmak için kuyuya atladı. Üç gece beklediler. Dirilmedi.`,`${n} jumped into the well to be like you. They waited three nights. No one came back.`,'murit',2);KON1078.huy('sote',-1);KON1078.huy('idunn',-1);}}
  else if(r.tut==='red'){r.mur=Math.max(0,r.mur*.93-.1);r.yal=kl((r.yal||0)+.12,0,3);}
  else if(r.tut==='kurek'){r.kul=kl((r.kul||0)-r.mur*.035,0,100);r.mur=Math.max(0,r.mur*.985);}
  else r.mur=kl(r.mur+.05,0,40);});
 function yasak(r){r.mur*=.35;r.yal=kl((r.yal||0)+1.5,0,3);C.yaz('Muhafızlar kuyunun başındaki mumları topladı. Birkaç mürit kafesi beklemeden aşağı indi.','The guards cleared the candles from the well. A few followers went down without waiting for the cage.','murit',1);}
 const TUT={kabul:['Kabul et','Accept it'],red:['Reddet','Refuse it'],kurek:['Eline kürek ver','Hand them shovels']};
 function sec(k){const r=rec();if(!TUT[k]||r.tut===k||(r.tutg||0)>r.g)return false;r.tut=k;r.tutg=r.g+5;r.atg=r.g+4;if(k==='kabul')KON1078.huy('sote',-2);if(k==='kurek'){KON1078.huy('sote',1);KON1078.huy('idunn',1);}save();sfx('ui_ok');S.son=-1;
  say(T('Diz çökenler','The kneeling'),[k==='kabul'?T('“Biliyorduk,” dediler. Hepsi birden. Bu kısmı hoşuna gitmedi.','“We knew,” they said. All at once. You did not like that part.'):k==='red'?T('Sessizce mumlarını söndürdüler. Bir tanesi söndürmedi.','They put out their candles in silence. One did not.'):T('Önce kürekle ne yapacaklarını sordular. Sonra küle baktılar.','First they asked what the shovels were for. Then they looked at the ash.')],'#d8c0a0');return true;}
 function ac(){const r=rec(),bek=(r.tutg||0)>r.g;BOON_OPEN=true;const b=(k,s)=>`<button class="iki719o${r.tut===k?' on':''}" data-s="${k}" ${bek||r.tut===k?'disabled':''}><b>${T(TUT[k][0],TUT[k][1])}</b><small>${s}</small></button>`;
  modal(`<div class="rcw iki719" data-dur><small>${T(`${Math.round(r.mur)} mürit · ${r.atl} kişi atladı`,`${Math.round(r.mur)} followers · ${r.atl} have jumped`)}</small><h3>${T('Dirilenin müritleri','Followers of the Returned')}</h3><p>${T('Öldün ve geri döndün. Bunu görenler var. Mumlar senin için yanıyor ve senden bir cümle bekliyorlar.','You died and you came back. There are those who saw it. The candles burn for you, and they are waiting for one sentence.')}</p><div class="iki719s">${b('kabul',T('Her gün sadaka gelir, çoğalırlar. Seni taklit edenler olacak.','Alms come every day and they multiply. Some will imitate you.'))}${b('red',T('Dağılırlar. Küsenler aşağıda karşına çıkar.','They scatter. The bitter ones will meet you below.'))}${b('kurek',T('Mumları bırakır, külü süpürürler. Sadaka yok.','They set down the candles and sweep the ash. No alms.'))}</div>${bek?`<p><small>${T(`Sözünü ${r.tutg-r.g} gün sonra değiştirebilirsin.`,`You may change your word in ${r.tutg-r.g} days.`)}</small></p>`:''}<button class="btn" data-s="git">${T('Bir şey söyleme','Say nothing')}</button></div>`,e=>e.querySelectorAll('[data-s]').forEach(n=>n.onclick=()=>{BOON_OPEN=false;modalClose();if(n.dataset.s!=='git')sec(n.dataset.s);}));sfx('ui_open');}
 /* ---------- kuyunun başındakiler ---------- */
 const EN=16;
 function geo(){return KIR718.paint([[RG.cone,0,.42,0,.34,.86,.36,0x4a4038],[RG.sph,0,.62,.05,.22,.27,.2,0x524740],[RG.sph,0,.93,.13,.135,.16,.14,0xa8876a],[RG.sph,0,.97,.08,.17,.2,.18,0x3a322c],[RG.box,.14,.6,.26,.08,.08,.34,0x524740,.35,.3],[RG.box,-.14,.6,.26,.08,.08,.34,0x524740,.35,-.3],[RG.box,0,.1,.24,.44,.18,.36,0x3a322c],[RG.cyl,0,.68,.43,.035,.2,.035,0xe0d4b4]]);}
 function kur(){const z=TOWN;if(!z||!z.group)return;if(S.im&&S.z===z&&S.im.parent)return;S.z=z;S.im=new THREE.InstancedMesh(geo(),KIR718.mt(),EN);S.al=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,5),new THREE.MeshBasicMaterial({color:0xffb050}),EN);for(const m of[S.im,S.al]){m.frustumCulled=false;m.userData.keep12=1;m.name='murit1078';z.group.add(m);}S.im.castShadow=true;S.son=-1;
  /* güney (iniş) ve çıkrığın yanı boş kalır; iki sıra yay */
  S.Y=[];for(let i=0;i<EN;i++){const a=2.35+(i%8)/7*1.55+(i>7?.1:0),rr=7.2+(i>7?1.15:0),x=K21.cx+Math.sin(a)*rr,y=K21.cz+Math.cos(a)*rr;S.Y.push([x,y,Math.atan2(K21.cx-x,K21.cz-y)]);}
  const p=S.Y[3];S.it={kind:'murit1078',x:p[0],z:p[1],r:2.4,g:null,label:T('Diz çökenler · konuş','The kneeling · speak'),get hidden(){return !(C.dy()&&S.q>0);},act(){ac();}};z.inter.push(S.it);}
 const M4=new THREE.Matrix4(),V=new THREE.Vector3(),Q=new THREE.Quaternion(),SC=new THREE.Vector3(),YY=new THREE.Vector3(0,1,0);
 function yerles(){const r=C.dy()?rec():null,n=r?Math.min(EN,Math.ceil(r.mur*.7)):0;S.q=n;if(S.son===n)return;S.son=n;for(let i=0;i<EN;i++){const y=S.Y[(i*5)%EN],k=i<n?.95+((i*37)%10)*.016:0,sn=cellAt(TOWN,y[0]|0,y[1]|0)===0;Q.setFromAxisAngle(YY,y[2]+((i*13)%7-3)*.03);const s=sn?k:0;M4.compose(V.set(y[0],s?0:-9,y[1]),Q,SC.setScalar(s+.0001));S.im.setMatrixAt(i,M4);
   M4.compose(V.set(y[0]+Math.sin(y[2])*.43*s,s?.84*s:-9,y[1]+Math.cos(y[2])*.43*s),Q,SC.set(.028,.06,.028));S.al.setMatrixAt(i,M4);}S.im.instanceMatrix.needsUpdate=S.al.instanceMatrix.needsUpdate=true;S.im.visible=S.al.visible=n>0;}
 /* ---------- Yalancı Dirilen ---------- */
 function katta(){const z=Z;if(!C.dy()||!C.sade(z)||(z.ff||0)<4||!P.k1078)return;const r=rec();if(!(r.yal>=1))return;const rn=KSF950.RNG((z.seed||1)^0x1c78);if(rn()>.4)return;const O=z.rooms.filter(o=>o!==z.rooms[0]&&o!==z.exitRoom&&o.k713!=='v'),o=O[Math.floor(rn()*O.length)],p=o&&C.yer(z,o.cx,o.cy,2);if(!p||!KSF950.yer(z,'yalanci'))return;r.yal-=1;
  const e=spawnEnemy(z,ENEMY.flagell?'flagell':'cultist',p.x,p.z,2,{hpMul:.8});if(!e)return;e.dir1078=1;e.name=T('Yalancı Dirilen','False Returned');for(let i=0;i<3;i++){const q=freeSpot(z,p.x+Math.sin(i*2.1)*1.6,p.z+Math.cos(i*2.1)*1.6),d=spawnEnemy(z,'cultist',q.x,q.z,0,{});if(d)d.name=T('Küskün Mürit','Bitter Follower');}
  after(4,()=>{if(Z===z&&!P.dead)msg(`<i style="color:#c9a890">${T('Bu katta biri senin sözlerini tekrar ediyor. Yanlış yerlerini vurgulayarak.','Someone on this floor is repeating your words, stressing the wrong ones.')}</i>`);});}
 if(C.AK){
  ON.add('floor',katta,-230,'tar1078');
  /* gerçekten ölürsen (kimse kurtarmadıysa): tanıklar çoğalır */
  ON.add('die',()=>{if(!C.dy()||!P.k1078||!C.gercek(Z))return undefined;const r=rec();if(C.yasa('murit'))return undefined;const a=r.mur;r.mur=kl(r.mur+(r.tut==='kabul'?2.2:r.tut==='red'?.6:1.4),0,40);if(a<1&&r.mur>=1)C.yaz('Kuyunun başında biri mum yakıp diz çökmüş. Senin adını soruyor.','Someone has lit a candle and knelt at the well. They are asking for your name.','murit',2);return undefined;},-400,'tar1078');
  ON.add('kill',e=>{if(!e||!e.dir1078)return;const z=Z,x=e.x,y=e.z;if(e.dir1078===1)after(1.5,()=>{if(Z!==z)return;const d=spawnEnemy(z,ENEMY.flagell?'flagell':'cultist',x,y,2,{hpMul:.45,aggro:1});if(!d)return;d.dir1078=2;d.rise=1;d.xp=0;d.name=T('Yalancı Dirilen','False Returned');smoke(x,.3,y,6,[.3,.2,.12],.6,1);sfx('summon');msg(`<i style="color:#c9a890">${T('Kalktı. Bir kez.','They got up. Once.')}</i>`);});else{dropMat('ruh',3,x,y);C.yaz(`${z.floor}. katta seni taklit eden biri vardı. İkinci seferde kalkmadı.`,`There was someone imitating you on floor ${z.floor}. The second time, they stayed down.`,'murit',1);}},0,'tar1078');
  XTICK.push(dt=>{if((S.t-=dt||.016)>0)return;S.t=1.3;if(!P||Z!==TOWN)return;try{if(!S.im&&!(C.dy()&&P.k1078&&P.k1078.mur>=1))return;kur();yerles();}catch(e){S.t=1e9;console.warn('1078 mürit',e);}});
 }
 return{S,TUT,rec,sec,ac,yasak,katta,kur,yerles};
})();
