/* 726 · V9-B17 · Oynayışı değiştiren eşyalar. Yüzde değil davranış; her birinin bedeli var.
   Şövalye ve Cadı: 493'ün yeminli eşsizleri (10'ar sınıf + 4 ortak) artık varsayılan açık; Ayarlar'da kapatılmışsa kapalı kalır.
   Gölge Avcısı ve Kan Rahibi: burada sekizer yeni eşsiz + aynı 4 ortak = 12'şer. Güçleri 725 ile başka eşyaya mühürlenebilir.
   Türetilen vuruş s.e726 taşır, hiçbir eşyayı yeniden tetiklemez. Kapatma: ?c726=0 */
const ESY726=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(726);if(!AK)return{D:[]};
 if(SET.yemin493===undefined)SET.yemin493=true;
 const D=[
 ['av_tuy','avci','ring','Eira’nın Dönen Tüyü',{crit:2,physP:12,life:12},T('Hızlı Ok yolun sonunda döner ve sana uçarken bir daha keser. Bedel: gidiş vuruşu %25 zayıf.','Quick Arrow turns at the end of its path and cuts again on the way back. Price: the first hit is 25% weaker.'),'Gitti. Unutmadı.'],
 ['av_pence','avci','gloves','Beş Parmaklı Pençe',{physP:14,aspd:5,life:10},T('Çoklu Atış arkana ve yanlarına da beş ok salar. Bedel: öndeki oklar %30 zayıf.','Multishot also looses five arrows behind and beside you. Price: the front arrows are 30% weaker.'),'Elin değil bu. Ama avucuna oturuyor.'],
 ['av_carik','avci','boots','Tuzakçının Çarığı',{move:7,life:14,eva:15},T('Tuzakların sürünür: en yakın düşmana doğru yürürler. Bedel: tuzaklar 7 sn dayanır.','Your traps crawl toward the nearest enemy. Price: traps last only 7 s.'),'Yerde diş izleri var. Demir dişler.'],
 ['av_ip','avci','belt','İp ve Çan',{life:22,physP:8,armP:12},T('Yakın iki tuzak arasına ip gerilir; ipe takılan düşman kesilir ve durur. Bedel: tuzak patlaması %30 zayıf.','A rope runs between two close traps; enemies who cross it are cut and stopped. Price: trap bursts are 30% weaker.'),'Çan çalarsa geç kalmışsın demektir.'],
 ['av_kor','avci','helm','Kör Avcının Bağı',{life:20,crit:2,allRes:6},T('Ok Yağmuru seninle yürür: 3 sn boyunca çevrene düşer. Bedel: uzağa yağdırılamaz.','Arrow Rain walks with you, falling around you for 3 s. Price: it cannot be cast at range.'),'Görmüyorum. Yağmur görüyor.'],
 ['av_duduk','avci','amulet','Av Düdüğü',{physP:12,life:12,cdr:3},T('Aynı düşmana art arda 4 vuruş: bütün tuzakların onun altına gelir. Bedel: %8 daha yavaş atarsın.','Four hits in a row on one enemy pull all your traps beneath it. Price: you attack 8% slower.'),'Bir kez üfle. Köpek değil, demir gelir.',{aspd:-8}],
 ['av_dal','avci','armor','Dal Paltosu',{life:28,armP:18,allRes:5},T('1,2 sn kıpırdamazsan kaybolursun; sonraki okun iki kat vurur ve deler. Bedel: %8 yavaş yürürsün.','Stand still for 1.2 s and you vanish; your next arrow hits twice as hard and pierces. Price: you walk 8% slower.'),'Kuşlar üstüne konuyordu.',{move:-8}],
 ['av_son','avci','ring','Altıncı Ok',{physP:14,crit:1,life:10},T('Her 6. isabet, düşmanın altına küçük bir tuzak bırakır. Bedel: Diken Tuzağı 1,5 sn daha geç dolar.','Every 6th hit leaves a small trap beneath the enemy. Price: Spike Trap recovers 1.5 s slower.'),'Beşini saydılar.'],
 ['ra_kadeh','rahip','amulet','Boş Kadeh',{spellP:12,life:18,regen:2},T('Kan Gölü ayağının altında kalır ve seninle yürür. Bedel: göl %25 daha dar.','Blood Pool stays beneath your feet and walks with you. Price: the pool is 25% narrower.'),'Doldurdu, içti, yine doldurdu.'],
 ['ra_dikis','rahip','gloves','Dikişli El',{physP:14,life:14,aspd:4},T('Ruh yarıdan doluyken Kemik Kesik öne bir hilal fırlatır. Bedel: kesiğin kendisi %25 zayıf.','While Spirit is above half, Bone Slash throws a crescent forward. Price: the slash itself is 25% weaker.'),'Parmaklardan biri onun değil.'],
 ['ra_damar','rahip','ring','İkiz Damar',{physP:12,crit:2,life:10},T('Kan Mızrakları yolun sonunda geri döner ve borcunun %6’sını getirir. Bedel: gidiş vuruşu %25 zayıf.','Blood Spears turn back at the end and return 6% of your debt. Price: the first pass is 25% weaker.'),'Kan yolunu bilir.'],
 ['ra_can','rahip','helm','Çan Kukuleta',{life:24,spellP:10,allRes:6},T('Kan Dalgası üç kez açılır: dar, geniş, daha geniş. Bedel: ilk halka yarı güçte.','Blood Tide opens three times: narrow, wide, wider. Price: the first ring hits at half strength.'),'İlk vuruş yas, ikincisi davet.'],
 ['ra_cenaze','rahip','boots','Cenaze Adımı',{move:6,life:20,eva:12},T('Takla attığın yerde bir beden kalır ve 0,8 sn sonra patlar. Bedel: her takla canının %4’ü.','Your roll leaves a body behind that bursts after 0.8 s. Price: each roll costs 4% life.'),'Onu orada bıraktın. Kendini.'],
 ['ra_yara','rahip','armor','Açık Yara',{life:34,armP:16,regen:3},T('Geri alamadığın kan borcu patlar ve çevrene saçılır. Bedel: borç 2 sn erken düşer.','Blood debt you fail to reap bursts around you. Price: debt expires 2 s sooner.'),'Kapanmasın diye dikmedi.'],
 ['ra_tespih','rahip','belt','Kemik Tespih',{life:18,physP:10,spellP:8},T('Her 5 ölümde bir iskelet kalkar (12 sn). Bedel: canın %8 daha az.','Every 5th kill raises a skeleton for 12 s. Price: 8% less life.'),'Çektikçe uzuyor.',{lifeP:-8}],
 ['ra_kardes','rahip','ring','Kan Kardeşi',{spellP:12,crit:1,life:12},T('Vurduğun son iki düşman kanla bağlanır: birinin yarası ötekine %35 geçer. Bedel: bağsız düşmana %12 az vurursun.','The last two enemies you hit are bound in blood: 35% of one’s wounds pass to the other. Price: you deal 12% less to the unbound.'),'Biri ağladı, ikisi öldü.']];
 const H=new Set();let sig='',zz=null;const has=k=>H.has(k);
 const S={n6:0,mk:null,mn:0,st:0,gizli:0,pool:0,pt:0,rain:0,rt:0,k5:0,l:[null,null],debt:0,ip:0,ipm:null};
 const sub=(s,x)=>Object.assign({},s,{e726:1,call:1},x||{});
 const line=(x0,z0,x1,z1,w,s,m,kb)=>{const L=Math.hypot(x1-x0,z1-z0)||1,fx=(x1-x0)/L,fz=(z1-z0)/L;let n=0;for(const e of Z.enemies.slice()){if(e.dead)continue;const dx=e.x-x0,dz=e.z-z0,a=dx*fx+dz*fz;if(a>-.4&&a<L+e.r&&Math.abs(dx*fz-dz*fx)<w+e.r){dealHit(e,s,m,{fx:x0,fz:z0,kb:kb||1,noLuck:1});n++;}}return n;};
 const traps=()=>Z.allies.filter(a=>a.kind==='trap'&&!a.net);
 function back(s,kind,n,sp,m,delay,len){const x=P.x,z=P.z,f=P.face;after(delay,()=>{if(P.dead)return;for(let i=0;i<n;i++){const a=f+(i-(n-1)/2)*sp,ex=x+Math.sin(a)*len,ez=z+Math.cos(a)*len;if(!losClear(x,z,ex,ez))continue;const g=Math.atan2(P.x-ex,P.z-ez);spawnProj({kind,x:ex,z:ez,y:1.1,ang:g,spd:22,life:Math.hypot(P.x-ex,P.z-ez)/22,own:'p',s:sub(s,{more:s.more*m,d726:kind==='spear'?1:0}),r:.28,pierce:9,bounce:0});}});}
 const F={
  av_tuy:{cast(s){if(s.key==='a_hizli')back(s,'arrow',1,0,.7,.55,9);}},
  av_pence:{cast(s){if(s.key!=='a_coklu')return;const f=P.face;after(.16,()=>{for(let i=0;i<5;i++)spawnProj({kind:'arrow',x:P.x,z:P.z,y:1.1,ang:f+1.4+i*.87,spd:20,life:.6,own:'p',s:sub(s,{more:s.more*.75}),r:.28,pierce:0,bounce:0});});}},
  av_kor:{},av_carik:{},av_ip:{},av_duduk:{},av_dal:{},av_son:{},
  ra_kadeh:{cast(s){if(s.key==='r_kangolu')after(.25,()=>{S.pool=5;S.ps=sub(s);});}},
  ra_dikis:{cast(s){if(s.key!=='r_kesik'||RAHIP711.S.ruh<50)return;const f=P.face;after(.2,()=>{for(let i=-1;i<2;i++)spawnProj({kind:'bone',x:P.x,z:P.z,y:1,ang:f+i*.14,spd:15,life:.55,own:'p',s:sub(s,{more:s.more*.4}),r:.4,pierce:3,bounce:0});sfx('swing');});}},
  ra_damar:{cast(s){if(s.key==='r_kanmizrak')back(s,'spear',3,.2,.55,.6,10);}},
  ra_can:{cast(s){if(s.key!=='r_dalga')return;[[.45,1.25,.55],[.9,1.6,.6]].forEach(([t,k,m])=>after(t,()=>{if(P.dead)return;const r=s.p.r*Math.sqrt(s.area)*k;ringFx(P.x,P.z,0xd01030,.4,r,.45);sfx('bell');hitArea(P.x,P.z,r,sub(s),m,{kb:3});}));}},
  ra_cenaze:{roll(){P.hp=Math.max(1,P.hp-ST.maxHp*.04);const x=P.x,z=P.z,s=skillInst('r_kesik');smoke(x,.3,z,4,[.3,.05,.08]);tele({shape:'circle',x,z,r:2.4,delay:.8,own:'p',s:sub(s),mult:1.3,col:0xd01030});}},
  ra_yara:{},ra_tespih:{kill(e){if(e.summon||++S.k5<5)return;S.k5=0;addAlly({kind:'minion',mk:'skelW',x:e.x,z:e.z,t:12});sfx('summon');}},ra_kardes:{}};
 for(const[k,cls,slot,name,mods,d,fl,st]of D){const id='e726_'+k,B=BASES[slot][k.charCodeAt(3)%6];BUNI.push({id,slot,base:B.n,name,boss:-1,mods,fl,fx:id});UEFF[id]=Object.assign({d,k726:k,cls726:cls},F[k]||{});if(st)UEFF[id].st=st;}
 function refresh(){let s='';for(const sl in P.eq){const it=P.eq[sl];if(!it||it.unid)continue;const k=uEffOf(it),u=k&&UEFF[k];if(u&&u.k726&&u.cls726===P.cls)s+=u.k726+',';}if(s===sig)return;sig=s;H.clear();for(const k of s.split(','))if(k)H.add(k);}
 const ZAY={av_tuy:['a_hizli',.75],av_pence:['a_coklu',.7],av_ip:['a_tuzak',.7],ra_dikis:['r_kesik',.75],ra_damar:['r_kanmizrak',.75],ra_can:['r_dalga',.5]};
 ON.add('preHit',(e,s,C)=>{if(!H.size||!s||s.e726)return;for(const k in ZAY)if(H.has(k)&&s.key===ZAY[k][0])C.m*=ZAY[k][1];if(S.gizli&&s.key){C.m*=2;S.gizli=2;}if(H.has('ra_kardes')&&s.key&&e!==S.l[0]&&e!==S.l[1])C.m*=.88;},0,'esya726');
 ON.add('hit',(e,s,dmg)=>{if(!H.size||!s)return;if(s.d726&&RAHIP711.S.debt>0){const v=Math.min(RAHIP711.S.debt*.06,ST.maxHp-P.hp);if(v>0){P.hp+=v;RAHIP711.S.debt-=v;}}if(s.e726||!s.key)return;
  if(S.gizli===2){S.gizli=0;S.st=0;}
  if(H.has('av_duduk')){if(S.mk===e)S.mn++;else{S.mk=e;S.mn=1;}if(S.mn>=4){S.mn=0;const L=traps();if(L.length&&!e.dead){sfx('arrow');L.forEach((a,i)=>{const p=freeSpot(Z,e.x+Math.sin(i*2)*.5,e.z+Math.cos(i*2)*.5);smoke(a.x,.2,a.z,2);a.x=p.x;a.z=p.z;a.arm=Math.min(a.arm,.15);if(a.g)a.g.position.set(p.x,a.g.position.y,p.z);});}}}
  if(H.has('av_son')&&s.key!=='a_tuzak'&&++S.n6>=6){S.n6=0;addAlly({kind:'trap',x:e.x,z:e.z,t:8,arm:.4,s:(q=>sub(q,{more:q.more*.65}))(skillInst('a_tuzak')),r:.3});}
  if(H.has('ra_kardes')){const o=S.l[0]===e?S.l[1]:S.l[0];if(e!==S.l[0]&&e!==S.l[1]){S.l[1]=S.l[0];S.l[0]=e;}if(o&&o!==e&&!o.dead&&Z.enemies.includes(o)&&dist(o.x,o.z,e.x,e.z)<10&&dmg>0){o.hp-=dmg*.35;boltFx([[e.x,1,e.z],[o.x,1,o.z]],0xd01030);if(o.hp<=0)killEnemy(o,s);}}},0,'esya726');
 ON.add('skill',i=>{if(H.has('av_son')&&P.load[i]==='a_tuzak')after(.05,()=>{if(P.cds.a_tuzak>0)P.cds.a_tuzak+=1.5;});},0,'esya726');
 if(ARCH.rain){const _r=ARCH.rain;ARCH.rain=function(s,t){if(!H.has('av_kor')||s.key!=='a_yagmur')return _r.apply(this,arguments);S.rain=3;S.rs=s;S.rt=0;ringFx(P.x,P.z,0x9fe07a,.3,3,.5);};}
 if(ARCH.ground){const _g=ARCH.ground;ARCH.ground=function(s,t){if(!H.has('ra_kadeh')||s.key!=='r_kangolu')return _g.apply(this,arguments);ringFx(P.x,P.z,0xc02020,.3,2,.5);sfx('slime');};}
 let tt=0;XTICK.push(dt=>{if(!P||MODE!=='play')return;if((tt-=dt)<=0){tt=.5;refresh();}if(!H.size||!inDungeon())return;if(Z!==zz){zz=Z;S.mk=null;S.l[0]=S.l[1]=null;S.pool=S.rain=0;}
  if(S.rain>0){S.rain-=dt;S.rt-=dt;if(S.rt<=0){S.rt=.19;const a=Math.random()*6.28,r=Math.sqrt(Math.random())*3.2;dropStrike(P.x+Math.sin(a)*r,P.z+Math.cos(a)*r,sub(S.rs),1.1,'arrow');}}
  if(S.pool>0){S.pool-=dt;S.pt-=dt;if(S.pt<=0){S.pt=.35;const r=2.6*.87;ringFx(P.x,P.z,0xb01424,r*.7,r,.35);hitArea(P.x,P.z,r,S.ps,.5,{noLuck:1});if(!LOW)blood(P.x,.1,P.z,3);}}
  if(H.has('av_carik'))for(const a of Z.allies)if(a.kind==='trap'&&!a.net){if(a.t>7)a.t=7;if(a.arm<=0){const e=nearestEnemy(a.x,a.z,8);if(e){const d=dist(e.x,e.z,a.x,a.z)||1;moveEnt(a,(e.x-a.x)/d*1.9*dt,(e.z-a.z)/d*1.9*dt,.3);if(a.g)a.g.position.set(a.x,Math.abs(Math.sin(T9()*9))*.06,a.z);}}}
  if(H.has('av_ip')&&(S.ip-=dt)<=0){S.ip=.4;const L=traps();for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],d=dist(a.x,a.z,b.x,b.z);if(d<8&&d>1){boltFx([[a.x,.35,a.z],[b.x,.35,b.z]],0xc8b080);const s=sub(skillInst('a_tuzak'));for(const e of Z.enemies.slice()){if(e.dead||e.ip726>0)continue;const q=clamp(((e.x-a.x)*(b.x-a.x)+(e.z-a.z)*(b.z-a.z))/(d*d),0,1);if(dist(e.x,e.z,a.x+(b.x-a.x)*q,a.z+(b.z-a.z)*q)<.35+e.r){dealHit(e,s,.35,{noLuck:1});if(!e.boss)e.ail.stunned=Math.max(e.ail.stunned||0,.7);e.ip726=2;after(2,()=>{e.ip726=0;});}}}}}
  if(H.has('av_dal')){if(P.moving||P.act)S.st=S.gizli?S.st:0;else S.st+=dt;if(S.st>1.2&&!S.gizli){S.gizli=1;smoke(P.x,.5,P.z,6,[.12,.18,.1]);AVCI710.S.stealth=Math.max(AVCI710.S.stealth,6);msg(T('Kayboldun · sonraki ok iki kat','You vanish · next arrow hits twice'));}if(S.gizli&&P.moving){S.gizli=0;S.st=0;}}
  if(H.has('ra_yara')){const R=RAHIP711.S;if(R.debt>0){S.debt=R.debt;if(!S.kis&&R.t>0){R.t=Math.max(.2,R.t-2);S.kis=1;}if(R.t>S.lt)S.kis=0;S.lt=R.t;}else{if(S.debt>ST.maxHp*.02&&!P.dead&&S.lt<.25){const m=clamp(S.debt/ST.maxHp*10,.5,3);ringFx(P.x,P.z,0xff2040,.4,4,.5);sfx('gib');hitArea(P.x,P.z,4,sub(skillInst('r_dalga')),m,{kb:4});}S.debt=0;S.lt=0;S.kis=0;}}});
 const T9=()=>performance.now()/1000;
 /* düşme: Avcı ve Rahip birinci bölümde kendi eşsizlerini görür */
 const my=()=>D.filter(d=>d[1]===P.cls);
 {const _mu=makeUnique;makeUnique=function(il,slot,forceId){if(!forceId&&P&&(P.cls==='avci'||P.cls==='rahip')&&Z&&Z.kind!=='town'&&(Z.act||0)===0&&chance(.45)){let L=my();if(slot)L=L.filter(d=>d[2]===slot);const g=P.esya726||(P.esya726=[]),y=L.filter(d=>!g.includes(d[0]));if(y.length)L=y;if(L.length){const d=pick(L);if(!g.includes(d[0]))g.push(d[0]);return _mu.call(this,il,null,'e726_'+d[0]);}}return _mu.apply(this,arguments);};}
 PERSIST.push('esya726');
 return{D,H,S,has,refresh,my,count:c=>D.filter(d=>d[1]===c).length+Y493.D.filter(r=>!r[1]||Y493.Y[r[1]].cls===c).length};
})();
