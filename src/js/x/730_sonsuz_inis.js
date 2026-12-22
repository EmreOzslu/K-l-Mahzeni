/* 730 · V9-B20 · Sonsuz iniş: 50. kat bitince mahzen dibe doğru sürer. Her 5 katta üç lanetten biri seçilir, koşu bitene kadar kalır.
   Sıralama önce taşınan lanet yüküne, eşitse derinliğe bakar (yük = seçtiğin lanetlerin ağırlıkları toplamı).
   Kale dönüşünde son 5'li dilimden sürer; ölüm koşuyu bitirir ve puanı yazar. Tek kişilik. 1. bölüm sınırı (485) bozulmaz: katlar 1. bölgeden gelir.
   LANET730 ve YOL730 ortaktır: hız koşusu (731) ve haftalık yasa (732) aynı lanetleri ve aynı kat zincirini kullanır. Kapatma: ?c730=0 */
PERSIST.push('son730');
const LANET730=(()=>{const T=(a,b)=>T16(a,b);
 const L={can:{y:2,n:T('Kör Can','Blind Life'),d:T('Canın dörtte üçünden fazla dolmaz.','Your life never fills past three quarters.')},
  deri:{y:3,n:T('İnce Deri','Thin Skin'),d:T('Aldığın her vuruş %25 sert.','Every blow you take lands 25% harder.')},
  ceset:{y:2,n:T('Patlayan Ölü','Bursting Dead'),d:T('Öldürdüğün düşman bir nefes sonra patlar. Durma.','What you kill bursts a breath later. Keep moving.')},
  kalabalik:{y:3,n:T('Kalabalık','The Crowd'),d:T('Her odada fazladan düşman bekler.','More enemies wait in every room.')},
  uyanik:{y:2,n:T('Uykusuz Ölü','Sleepless Dead'),d:T('Altı ölüden biri yarım canla yeniden kalkar.','One in six dead rises again at half life.')},
  hizli:{y:3,n:T('Aç Sürü','Starving Pack'),d:T('Düşmanlar beşte bir daha hızlı yürür.','Enemies move a fifth faster.')},
  av:{y:3,n:T('Av Saati','Hunting Hour'),d:T('Bir katta 90 saniyeden fazla kalırsan avcılar gelir, gelmeye de devam eder.','Stay on a floor past 90 seconds and hunters come, and keep coming.')},
  tas:{y:2,n:T('Taş Et','Stone Flesh'),d:T('Düşmanın canı %35 fazla.','Enemies have 35% more life.')},
  ayak:{y:2,n:T('Ağır Ayak','Heavy Foot'),d:T('Takla iki kat geç toparlanır.','Your roll takes twice as long to recover.')},
  sizinti:{y:1,n:T('Sızıntı','The Leak'),d:T('Yere düşen altının yarısı kül olur.','Half the gold that drops turns to ash.')}};
 const A={L,k:Object.create(null),z:null,t:0,av:0,
  /* katın lanetleri: {anahtar:kaç kat üst üste} */
  kur(list){A.k=Object.create(null);for(const x of list||[])if(L[x])A.k[x]=(A.k[x]||0)+1;},n:x=>(A.z&&A.z===Z?A.k[x]||0:0),yuk:list=>(list||[]).reduce((a,x)=>a+(L[x]?L[x].y:0),0),ad:list=>{const o={};for(const x of list||[])o[x]=(o[x]||0)+1;return Object.keys(o).filter(x=>L[x]).map(x=>L[x].n+(o[x]>1?' ×'+o[x]:'')).join(' · ');}};
 if(acik710(730)){
  ON.add('hurt',(d)=>{const n=A.n('deri');if(n)return d*(1+.25*n);},0,'lanet730');
  ON.add('roll',()=>{const n=A.n('ayak');if(n)after(.03,()=>{if(P.rollCd>0)P.rollCd=.6+.6*n;});},0,'lanet730');
  ON.add('kill',e=>{if(!A.z||A.z!==Z||!e||e.boss||e.summon||e.kalk730)return;const z=Z,x=e.x,y=e.z,n=A.n('ceset');
   if(n)tele({shape:'circle',x,z:y,r:1.5+.3*n,delay:.85,dmg:5*zoneMul(z).dmg,el:'fire',own:'e',src:null,col:0xff6030,onRes:()=>{if(Z===z){ringFx(x,y,0xff7040,.3,1.8,.35);smoke(x,.4,y,5,[.4,.2,.12]);}}});
   if(A.n('uyanik')&&chance(.16*A.n('uyanik'))){const t=e.t||e.type;after(1.1,()=>{if(Z!==z||P.dead)return;const q=spawnEnemy(z,ENEMY[t]?t:'zombie',x,y,0,{aggro:1,hpMul:.5,summon:1});if(q){q.kalk730=1;smoke(x,.4,y,5,[.3,.35,.3]);}});}},0,'lanet730');
  {const _dg=dropGold;dropGold=function(n,x,z){const k=A.n('sizinti');return _dg.call(this,k?Math.max(1,Math.round(n/(1+k))):n,x,z);};}
  XTICK.push(dt=>{if(!A.z||A.z!==Z||P.dead)return;A.t+=dt;const c=A.k.can;if(c){const m=ST.maxHp*(c>1?.6:.75);if(P.hp>m)P.hp=m;}
   if(A.k.av&&A.t>90&&(A.av-=dt)<=0&&!Z.boss){A.av=14/A.k.av;const a=R(0,6.28),p=freeSpot(Z,P.x+Math.cos(a)*7,P.z+Math.sin(a)*7);if(p){let n=0,u=null,ud=18;for(const q of Z.enemies){if(q.dead)continue;n++;const d=dist(q.x,q.z,P.x,P.z);if(!q.aggro&&!q.boss&&!q.neutral&&!q.mid&&d>ud){ud=d;u=q;}}/* kat kalabalıksa yeni düşman eklenmez, en uzaktaki gelir */
     const e=n<60||!u?spawnEnemy(Z,'hound',p.x,p.z,1,{aggro:1,summon:1}):u;if(e){if(e===u){e.x=p.x;e.z=p.z;e.aggro=true;smoke(p.x,.4,p.z,6,[.3,.3,.35]);}e.name=T('Avcı','Hunter');}if(A.t<92)banner(T('Av saati','Hunting hour'),T('Kattan in. Durmuyorlar.','Go down. They will not stop.'));}}});}
 /* kat kurulunca bir kez: hız, can ve kalabalık */
 A.kat=(z,list)=>{A.kur(list);A.z=z;A.t=0;A.av=0;const h=A.k.hizli,s=A.k.tas,k=A.k.kalabalik;
  if(k&&!z.boss){const base=z.enemies.filter(e=>!e.boss&&!e.dead&&!e.neutral),N=Math.min(LOW?10:18,Math.ceil(base.length*.3*k));for(let i=0;i<N&&base.length;i++){const e=base[(i*3+1)%base.length],p=freeSpot(z,e.x+1.2,e.z+.6);if(p)spawnEnemy(z,ENEMY[e.t]?e.t:pick(ACTS[z.act].mobs),p.x,p.z,0,{});}}
  if(h||s)for(const e of z.enemies){if(h)e.spd*=1+.2*h;if(s){e.max*=1+.35*s;e.hp=e.max;}}};
 A.birak=()=>{A.z=null;A.kur([]);};
 return A;})();
/* Kat zinciri: bir koşu kendi katlarını sırayla verir. run={ad,kat(i)->{f,seed,ad},lanet(i)->[],guc(i)->{hp,dmg},girdi(i),bitti(neden),sonraki(i)->bool} */
const YOL730=(()=>{const S={r:null,i:0,z:null,want:null};
 /* enterFloor yükleme kartı yüzünden sonraya kalabilir (297): istek, tohumu tutan kat kurulana kadar bekler */
 let kurulu=0;const git=(r,i)=>{kur();const k=r.kat(i);S.r=r;S.i=i;S.want={r,i,k};enterFloor(k.f,k.seed);return true;};
 const benim=z=>S.want&&z&&z.kind==='dungeon'&&z.seed===S.want.k.seed;
 function kur(){if(kurulu)return;kurulu=1;try{inst485();}catch(e){}const _d=descend;descend=function(){const y=Z&&Z.yol730;if(!y||S.r!==y.r)return _d.apply(this,arguments);if(Z.mid&&!Z.mid.dead||typeof lordStopsDescent46==='function'&&lordStopsDescent46(Z))return _d.apply(this,arguments);
   const r=y.r,i=y.i;if(r.gecti)r.gecti(i);if(r.sonraki&&!r.sonraki(i))return;git(r,i+1);};}
 const son=neden=>{const r=S.r;if(!r)return;S.r=null;S.z=null;S.want=null;LANET730.birak();try{r.bitti&&r.bitti(neden);}catch(e){console.warn('730',e);}};
 if(acik710(730)){
  const _z=zoneMul;zoneMul=function(z){const m=_z.apply(this,arguments);if(benim(z)&&!z.yol730)z.yol730={r:S.want.r,i:S.want.i};const y=z&&z.yol730;if(y&&y.r.guc&&m&&typeof m==='object'){const g=y.r.guc(y.i);m.hp*=g.hp;m.dmg*=g.dmg;}return m;};
  ON.add('floor',()=>{const w=S.want;if(!benim(Z)){if(S.r&&Z!==S.z)son('ayrildi');return;}S.want=null;S.i=w.i;const z=Z;z.yol730={r:w.r,i:w.i};S.z=z;if(w.k.ad)z.name=w.k.ad;LANET730.kat(z,w.r.lanet?w.r.lanet(w.i):[]);try{w.r.girdi&&w.r.girdi(w.i,z);}catch(e){console.warn('730',e);}},-120,'yol730');
  ON.add('die',()=>{if(S.r&&Z===S.z)son('oldu');},0,'yol730');
  /* 485'in kasabaya döndüren kapısının dışında kalsın diye ilk karede kurulur */
  XTICK.push(()=>{kur();
   if(S.r&&S.z&&Z!==S.z&&!S.want)son(Z===TOWN?'kale':'ayrildi');});}
 return{S,git,son,get var(){return S.r;}};})();
/* Ortak tablo: hafta başına konu, tek satır; satırlar 735'in denetiminden geçer */
const TABLO730=(()=>{const c={};const konu=k=>`kulmahzeni/v2/${k}/${weekNo()}/`;
 async function yaz(k,row){if(NET.room||typeof mqConnect!=='function'||!P.lbid)return false;row=Object.assign({n:String(P.name).slice(0,20),c:P.cls,l:P.lvl,w:weekNo()},row);if(typeof DOGRU735!=='undefined'){if(DOGRU735.kirli())return false;row=DOGRU735.imzala(k,row);}
  try{await mqConnect();MQ.onmsg=()=>{};const tb=mqStr(konu(k)+P.lbid),pb=_te.encode(JSON.stringify(row)),b=new Uint8Array(tb.length+pb.length);b.set(tb,0);b.set(pb,tb.length);mqSend(mqPkt(0x31,b));setTimeout(()=>{if(!NET.room)mqClose();},800);return true;}catch(e){return false;}}
 async function oku(k){if(NET.room)return null;const rows={};try{await mqConnect();MQ.onmsg=(t,pl)=>{try{rows[t]=JSON.parse(pl);}catch(e){}};mqSub(konu(k)+'+');await new Promise(r=>setTimeout(r,2200));if(!NET.room)mqClose();}catch(e){return null;}
  let L=Object.values(rows).filter(r=>r&&typeof r==='object');if(typeof DOGRU735!=='undefined')L=L.filter(r=>DOGRU735.satir(k,r));return c[k]=L;}
 return{yaz,oku,c,konu};})();
const SON730=(()=>{const T=(a,b)=>T16(a,b),AK=acik710(730);
 const R0=()=>P.son730||(P.son730={d:0,l:[],s:0,b:{y:0,d:0}});
 /* derinlik → 1. bölgenin katı: her 10 derinlikte 50. katın patronu, arada 27–48 (muhafız katları atlanır) */
 const kat=d=>d%10===0?50:27+(d*7+((d/22)|0)*3)%22;
 const tohum=(s,d)=>(Math.imul(s+d*7919,2654435761)>>>1)%1e9+1;
 const run={ad:'sonsuz',kat:d=>({f:kat(d),seed:tohum(R0().s,d),ad:T('Sonsuz İniş','Endless Descent')+' · '+d}),lanet:()=>R0().l,guc:d=>({hp:Math.pow(1.06,d),dmg:Math.pow(1.035,d)}),
  girdi(d,z){const r=R0();r.d=d;P.floor=FLOORS_PER_ACT;rekor();const l=LANET730.ad(r.l);after(.6,()=>{if(Z===z)banner(T('Sonsuz İniş','Endless Descent')+' · '+d,l||T('Henüz lanet taşımıyorsun','You carry no curse yet'));});save();},
  sonraki(d){if(d%5)return true;sec(()=>YOL730.git(run,d+1));return false;},
  bitti(n){const r=R0();P.floor=FLOORS_PER_ACT;if(n==='oldu'){const y=LANET730.yuk(r.l),d=r.d;r.son={y,d,l:r.l.slice()};r.d=0;r.l=[];r.s=0;after(1.5,()=>msg(`<b style="color:#ff8a5a">${T('Sonsuz iniş bitti','The descent ends')}</b> · ${T('derinlik','depth')} ${d} · ${T('lanet yükü','curse load')} ${y}`));}
   else msg(`${T('Sonsuz iniş bekliyor','The descent waits')} · ${T('derinlik','depth')} ${devam()} ${T('üzerinden sürer','is where you resume')}`);save();}};
 const devam=()=>Math.max(1,Math.floor((Math.max(1,R0().d)-1)/5)*5+1);
 const iyi=(a,b)=>a.y-b.y||a.d-b.d;
 function rekor(){const r=R0(),n={y:LANET730.yuk(r.l),d:r.d};if(iyi(n,r.b)>0){r.b=n;if(n.d%5===0||n.y>0&&n.d%5===1)TABLO730.yaz('sonsuz',{y:n.y,d:n.d,k:r.l.join(',')});}}
 function teklif(){const r=R0(),o={};for(const x of r.l)o[x]=(o[x]||0)+1;const ks=Object.keys(LANET730.L),min=Math.min(...ks.map(k=>o[k]||0));const L=ks.filter(k=>(o[k]||0)===min),D=ks.filter(k=>(o[k]||0)===min+1);while(L.length<3&&D.length)L.push(D.splice(RI(0,D.length-1),1)[0]);for(let i=L.length-1;i>0;i--){const j=RI(0,i);[L[i],L[j]]=[L[j],L[i]];}return L.slice(0,3);}
 function sec(cb){const K=teklif();BOON_OPEN=true;modal(`<div class="rcw iki719" data-dur><small>${T('Sonsuz İniş','Endless Descent')} · ${R0().d}</small><h3>${T('Birini taşı','Carry one')}</h3><p>${T('Lanet koşu bitene kadar seninle kalır. Ağır lanet, tabloda yukarı demek.','The curse stays until the run ends. A heavier curse ranks higher.')}</p><div class="iki719s">${K.map(k=>{const l=LANET730.L[k];return `<button class="iki719o" data-l730="${k}"><b>${l.n}</b><span>${l.d}</span><em>${T('yük','load')} +${l.y}</em></button>`;}).join('')}</div></div>`,o=>{o.querySelectorAll('[data-l730]').forEach(b=>b.onclick=()=>{BOON_OPEN=false;R0().l.push(b.dataset.l730);sfx('b_seal');modalClose();rekor();save();cb&&cb();});});}
 const acikMi=()=>AK&&((P.acts||0)>=1||(P.maxFloor||1)>FLOORS_PER_ACT);
 function basla(yeni){if(!acikMi()){msg(T('Önce 50. katı temizle.','Clear floor 50 first.'));sfx('ui_err');return false;}if(NET.on){msg(T('Sonsuz iniş tek kişiliktir. Önce partiden ayrıl.','The endless descent is solo. Leave the party first.'));return false;}
  const r=R0();if(yeni||!r.s||!r.d){r.s=RI(1,1e8);r.d=0;r.l=[];}return YOL730.git(run,r.d?devam():1);}
 function pano(){const r=R0(),A=acikMi();let rows=(TABLO730.c.sonsuz||[]).filter(x=>x.d>0).sort((a,b)=>iyi(b,a)).slice(0,10);
  modal(`<div class="rcw iki719"><small>${T('50. katın altı','Below floor 50')}</small><h3>${T('Sonsuz İniş','Endless Descent')}</h3><p>${T('Her 5 katta bir lanet seçer, hepsini taşırsın. Tablo lanet yüküne bakar, sonra derinliğe.','Every 5 floors you pick a curse and carry them all. The board ranks curse load, then depth.')}</p>
   <p>${r.d?`<b>${T('Süren koşu','Current run')}</b> · ${T('derinlik','depth')} ${r.d} · ${T('yük','load')} ${LANET730.yuk(r.l)}<br>${LANET730.ad(r.l)}<br>`:''}<b>${T('En iyin','Your best')}</b> · ${T('yük','load')} ${r.b.y} · ${T('derinlik','depth')} ${r.b.d}</p>
   <div class="rkl">${rows.map((x,i)=>`<div class="${x.n===P.name?'me':''}"><span>${i+1}.</span><b>${esc(x.n)}</b><small>${CLASSES[x.c]?CLASSES[x.c].n:''} · ${T('derinlik','depth')} ${x.d}</small><em>${x.y}</em></div>`).join('')}</div>
   <div class="row">${A?`<button class="btn pri" data-s730="go">${r.d?T('Sürdür','Resume')+' · '+devam():T('İn','Descend')}</button>${r.d?`<button class="btn" data-s730="new">${T('Baştan başla','Start over')}</button>`:''}`:`<small>${T('50. katı temizleyince açılır.','Opens when floor 50 is cleared.')}</small>`}<button class="btn" data-s730="tab">${T('Bu haftanın tablosu','This week’s board')}</button><button class="btn" data-s730="x">${T('Kapat','Close')}</button></div></div>`,
   o=>o.querySelectorAll('[data-s730]').forEach(b=>b.onclick=async()=>{const k=b.dataset.s730;if(k==='tab'){b.disabled=true;b.textContent=T('Yükleniyor…','Loading…');const L=await TABLO730.oku('sonsuz');if(!document.body.contains(b))return;modalClose();if(!L)msg(T('Tabloya ulaşılamadı.','The board could not be reached.'));pano();return;}modalClose();if(k==='go')basla();if(k==='new')basla(1);}));}
 /* 50. kat patronu düşünce arenada ikinci yol */
 if(AK){ON.add('kill',e=>{if(!e||!e.boss||e.mid||e.lord||!Z.boss||Z.yol730||!realFloor(Z)||(Z.ff||0)<FLOORS_PER_ACT||guestNet())return;const z=Z;after(3.2,()=>{if(Z!==z)return;const p=freeSpot(z,z.arena.x+3.4,z.arena.z+1)||z.arena,g=new THREE.Group();g.position.set(p.x,0,p.z);
    const m=new THREE.Mesh(KIR718.paint([[RG.box,0,.06,0,2.4,.12,2.4,0x2a2220],[RG.box,0,.13,0,1.7,.06,1.7,0x080606],[RG.box,-1.1,.5,-1.1,.24,1,.24,0x5a4a3a],[RG.box,1.1,.5,-1.1,.24,1,.24,0x5a4a3a],[RG.box,0,1.02,-1.1,2.5,.14,.28,0x6a2a18]]),KIR718.mt());g.add(m);z.group.add(g);
    z.inter.push({kind:'son730',x:p.x,z:p.z,r:1.8,g,label:T('Sonsuz İniş','Endless Descent'),act:pano});z.labels.push({x:p.x,y:2,z:p.z,t:T('Sonsuz İniş','Endless Descent'),sub:T('dibi yok','no bottom')});sfx('bell');});},-10,'son730');
  const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${T('Sonsuz İniş','Endless Descent')}</span><button class="btn sm" data-b730="1">${T('Aç','Open')}</button></div>`;};
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-b730]')){try{closePanel();}catch(_){}setTimeout(pano,250);}});}
 return{run,kat,tohum,rec:R0,devam,basla,pano,sec,teklif,acikMi,iyi};})();
