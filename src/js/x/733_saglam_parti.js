/* 733 · V9-B23 · Sağlam parti.
   Yer tutma   Bağlantısı kopan oyuncunun numarası 60 sn boş tutulur; aynı cihaz dönünce aynı numarayla, aynı kata geri girer. Bilerek ayrılan yer tutmaz.
   Ganimet     Herkes kendi zarını atar (düşman her ekranda ayrı düşürür). Koptuğun sırada ölen muhafız ve patronların payı dönünce verilir.
   Kaldırma    Yerdeki dostun yanında duran her ek kişi kaldırmayı hızlandırır; birlikte kaldırılan daha çok canla kalkar.
   Aynı harita Diyar zemini (75_biomes) z.id ile çekiliyordu; z.id oturum sayacıdır, bu yüzden aynı tohumda iki oyuncunun duvarı farklıydı.
               Kat kurulurken kimlik tohumdan gelir, sonra eski değerine döner.
   Kimlik: oda koduna bağlı, sekme başına kalıcı kimlik (cid733). 81_online ve 12b_room bu işlevleri çağırır. Kapatma: ?c733=0 */
const KOLTUK733=(()=>{const T=(a,b)=>T16(a,b),AK=acik710(733),SN=60000,K='km_cid733';
 const H=new Map();const pay=new Map();let waterIntent=()=>false;
 const sil=()=>{const n=Date.now();for(const[c,s]of H)if(s.t<n){H.delete(c);pay.delete(s.pid);}};
 const bos=()=>{sil();return[1,2,3].find(i=>!NET.peers.some(q=>q.pid===i)&&![...H.values()].some(s=>s.pid===i))||-1;};
 function al(cid){sil();const s=AK&&H.get(cid);if(s){H.delete(cid);s.don=1;return s.pid;}return AK?bos():([1,2,3].find(i=>!NET.peers.some(q=>q.pid===i))||-1);}
 function tut(p){if(!AK||!NET.host||!p||!p.cid||p.bye733||!p.pid)return;const r=NET.remote[p.pid];H.set(p.cid,{pid:p.pid,n:(r&&r.name)||T('Oyuncu','Player'),t:Date.now()+SN});pay.set(p.pid,0);
  msg(`<b style="color:#e8c890">${esc((r&&r.name)||T('Oyuncu','Player'))}</b> ${T('koptu · yeri 60 sn tutuluyor','dropped · seat held for 60 s')}`);}
 function dondu(p,vardi){const n=pay.get(p.pid)||0;pay.delete(p.pid);if(!vardi)return;msg(`<b style="color:#9fd88a">${T('Geri döndü','Back in the party')}</b>`);if(n)setTimeout(()=>{if(NET.host&&NET.peers.includes(p))sendP(p,{k:'pay733',n});},1500);/* karşı taraf karşılama paketini işlesin */}
 if(AK){{const _gd=genDungeon;genDungeon=function(z){if(!z||!z.seed||z.kind!=='dungeon')return _gd.apply(this,arguments);const o=z.id;z.id=1+z.seed%99991;try{return _gd.apply(this,arguments);}finally{z.id=o;}};}
  /* 43_world2 çukur ve sahanlıkları tohumsuz seçip duvar koyuyordu; düşük kalitede hiç koymuyordu */
  /* three.js her nesnenin kimliği için de Math.random çeker; önbelleğe göre sayısı değişir ve tohumlu katı kaydırırdı.
     Parti ve yarış katı kurulurken kimlikler ayrı akıştan gelir (vendor/three: __uid733). */
  {const r0=Math.random,kos=()=>NET.on||typeof YOL730!=='undefined'&&YOL730.S.want||typeof KALICI1105!=='undefined'&&KALICI1105.on()/* kalıcı kat her dönüşte aynı kurulur */;
   ON.add('preFloor',()=>{if(kos()){globalThis.__uid733=r0;setTimeout(()=>{globalThis.__uid733=null;},0);}return undefined;},1e6,'uid733');
   /* model inmeden kurulan süs ve düşman başka sayıda rastgele çeker: her biri kendi tohumunda kurulur, ana akış kaymaz */
   const ayir=f=>function(){if(!globalThis.__uid733)return f.apply(this,arguments);const a=arguments;return seeded((Math.random()*1e9)|0,()=>f.apply(this,a));};
   propMesh=ayir(propMesh);brazier=ayir(brazier);spawnEnemy=ayir(spawnEnemy);buildTiles=ayir(buildTiles);addVault=ayir(addVault);w3Ledge=ayir(w3Ledge);w3Crack=ayir(w3Crack);w3Secrets=ayir(w3Secrets);w3Seal=ayir(w3Seal);fevRoll=ayir(fevRoll);}
  {const _w=w5Dress;w5Dress=function(z){return z&&z.seed?seeded(z.seed+5,()=>_w(z)):_w(z);};ON.add('floor',()=>{if(NET.on&&Z&&!Z.w5&&Z.kind==='dungeon')try{w5Dress(Z);}catch(e){}},-140,'koltuk733');}
  /* The host publishes only existing gate state; the guest never creates a lord,
     an interactive bossdoor, an arena or any reward. Its route is local to its position. */
  {let sig='',seq=0,lastGate=0,packet=null,pending=null,preview=null,poolZone=null,poolSeq=0,poolPending=null,routeMemo=null,reactionPending=null,reactionZone=null,reactionSeq=0,reactionSig='',reactionPacket=null,waterOffer=null;
   let waterOffers=new WeakMap(),waterSent=new WeakMap();
   const validPoint=(z,a)=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)&&a[0]>=0&&a[0]<z.W&&a[1]>=0&&a[1]<z.H;
   function gateState(){const z=Z,l=z?.lord;if(!z||z.kind!=='dungeon')return null;const zone=zoneKey(z);
    if(!l||l.dead||z.lordArena)return packet?.zone===zone&&packet.phase==='none'?packet:{zone,phase:'none'};
    const door=l.doorIt,hasDoor=!!(door&&!door.hidden&&!door.used),gx=l.x,gy=l.z;
    let phase='gate',t=l;
    /* The unopened chest has priority; do not scan guard enemies unless no chest exists. */
    if(z.exitIt?.hidden){const chest=z.inter.find(i=>i.kind==='gchest'&&!i.used&&!i.hidden),guard=chest?null:z.enemies.find(e=>e.guard&&!e.dead&&!e.hidden&&!e.gone);
     t=chest||guard;phase=chest?'chest':guard?'sword':'waiting';}
    else if(hasDoor)t=door;
    const hostCanEnter=hasDoor&&!z.lordEnter57&&!P.dead,color=l.L.c,tx=t?.x,ty=t?.z;
    /* Packet fields are immutable on this path after publishing. Reuse the
       saved state for identical polls; fallback JSON comparison handles odd
       values exactly as before. */
    if(Number.isFinite(gx)&&Number.isFinite(gy)&&Number.isFinite(color)&&(!t||Number.isFinite(tx)&&Number.isFinite(ty))&&
       packet?.zone===zone&&packet.phase===phase&&packet.gate?.[0]===gx&&packet.gate?.[1]===gy&&
       (t?packet.target?.[0]===tx&&packet.target?.[1]===ty:packet.target===null)&&packet.door===hasDoor&&packet.hostCanEnter===hostCanEnter&&packet.color===color)return packet;
    return {zone,phase,gate:[gx,gy],target:t?[tx,ty]:null,door:hasDoor,hostCanEnter,color};
   }
   function syncGate(peer){if(!NET.on||!NET.host)return;const state=gateState();if(!state)return;
    if(state===packet){if(peer)sendP(peer,packet);return;}
    const key=JSON.stringify(state);if(key!==sig){sig=key;packet={k:'gate733',seq:++seq,...state};bcast(packet);}
    else if(peer&&packet)sendP(peer,packet);
   }
   function syncPool(peer){if(!NET.on||!NET.host||!Z||Z.kind!=='dungeon'||(!peer&&poolZone===Z))return;
    const data=TEP764.partyLayout(Z);if(!data)return;
    const m={k:'pool733',zone:zoneKey(),seq:++poolSeq,waterIntent:1,...data};
    const offer=q=>waterOffers.set(q,{z:Z,seq:m.seq,last:-Infinity});
    if(poolZone!==Z){poolZone=Z;for(const q of NET.peers)if(q.open)offer(q);bcast(m);}
    else if(peer){offer(peer);sendP(peer,m);}
   }
   function receivePool(p,m){if(!guestNet()||p!==NET.peers[0]||!p.open||typeof m.zone!=='string'||!Number.isSafeInteger(m.seq)||m.seq<1||
      (m.zone!==zoneKey()&&m.zone!==NET.hostKey)||!TEP764.partyLayoutValid(m.zone===zoneKey()?Z:null,m))return;
    if(poolPending?.peer===p&&poolPending.zone===m.zone&&poolPending.seq>=m.seq)return;
    poolPending={...m,peer:p};applyPool();
   }
   function applyPool(){const m=poolPending;if(!m||!guestNet()||m.peer!==NET.peers[0]||m.zone!==zoneKey()||Z.kind!=='dungeon')return;
    if(TEP764.S.z!==Z||!TEP764.S.m)return;
    poolPending=null;TEP764.partyApply(Z,m);
    if(Z.partySync764&&(!waterOffer||waterOffer.peer!==m.peer||waterOffer.z!==Z||m.seq>waterOffer.seq))
      waterOffer=m.waterIntent===1?{peer:m.peer,z:Z,seq:m.seq}:null;
   }
   // This is a near-water interaction, not proof of a combat hit. Remote
   // positions are the existing peer pose protocol, not a server attestation.
   const waterNear=(x,y,b)=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&y>=0&&x<Z.W&&y<Z.H&&
    cellAt(Z,Math.floor(x),Math.floor(y))===0&&Math.hypot(x-b.x,y-b.z)<2&&losClear(x,y,b.x,b.z);
   waterIntent=b=>{
    const p=NET.peers[0],m=waterOffer;
    if(!guestNet()||!m||m.peer!==p||m.z!==Z||!p?.open||p.gone||!P||P.dead||b?.k!=='su'||b.dead||
       !Z.partySync764||!waterNear(P.x,P.z,b))return false;
    const now=performance.now(),last=waterSent.get(b);
    if(last==null||now-last>=500){waterSent.set(b,now);sendP(p,{k:'water733',zone:zoneKey(),layout:m.seq,jar:[b.x,b.z,'su']});}
    return true; // wait for host reaction; no speculative local break
   };
   function receiveWater(p,m){
    if(!NET.on||!NET.host||!p||!NET.peers.includes(p)||!p.open||p.gone||!Number.isInteger(p.pid)||p.pid<1||p.pid>3||!Z||Z.kind!=='dungeon'||
       Object.keys(m).sort().join(',')!=='jar,k,layout,zone'||m.zone!==zoneKey()||!Number.isSafeInteger(m.layout)||
       !Array.isArray(m.jar)||m.jar.length!==3||m.jar[2]!=='su'||!m.jar.slice(0,2).every(Number.isFinite))return;
    const o=waterOffers.get(p),r=NET.remote[p.pid],now=performance.now();
    if(!o||o.z!==Z||o.seq!==m.layout||!r||r.via!==p||r.i!==p.pid||r.zk!==m.zone||r.alive!==true||r.dead||
       !Number.isFinite(r.t)||now-r.t<0||now-r.t>1000||now-o.last<150)return;
    o.last=now;const b=Z.brk.find(b=>b.kind==='testi764'&&b.k==='su'&&!b.dead&&b.x===m.jar[0]&&b.z===m.jar[1]);
    if(!b||!waterNear(r.tx,r.tz,b))return;
    TEP764.partyWater(Z,b);
   }
   /* 764 produces bounded ordered primitive tuples. Compare the existing
      packet directly for unchanged polls, keeping the original serialized
      fallback for every changed/malformed/non-primitive shape. */
   function reactionRowsEqual(a,b){if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length)return false;
    for(let i=0;i<a.length;i++){const x=a[i],y=b[i];if(!Array.isArray(x)||!Array.isArray(y)||x.length!==y.length)return false;
     for(let j=0;j<x.length;j++){const v=x[j];if(v!==y[j]||(v!==null&&(typeof v==='object'||typeof v==='function')))return false;}}
    return true;
   }
   function reactionSame(a,b){if(!b||typeof a.version!=='number'||a.version!==b.version)return false;let n=0;
    for(const k in a){if(!Object.hasOwn(a,k))continue;if(k!=='version'&&k!=='pools'&&k!=='dead'&&k!=='steam')return false;n++;}
    if(n!==4)return false;for(const k in b)if(Object.hasOwn(b,k)&&k!=='k'&&k!=='zone'&&k!=='seq'&&k!=='version'&&k!=='pools'&&k!=='dead'&&k!=='steam')return false;
    return reactionRowsEqual(a.pools,b.pools)&&reactionRowsEqual(a.dead,b.dead)&&reactionRowsEqual(a.steam,b.steam);
   }
   function syncReaction(peer){if(!NET.on||!NET.host||!NET.peers.some(p=>p.open)||!Z||Z.kind!=='dungeon')return;
    const data=TEP764.partyReaction(Z);if(!data)return;
    if(reactionZone===Z&&reactionSame(data,reactionPacket)){if(peer)sendP(peer,reactionPacket);return;}
    const key=JSON.stringify(data);
    if(reactionZone!==Z||key!==reactionSig){reactionZone=Z;reactionSig=key;reactionPacket={k:'react733',zone:zoneKey(),seq:++reactionSeq,...data};bcast(reactionPacket);}
    else if(peer&&reactionPacket)sendP(peer,reactionPacket);
   }
   function receiveReaction(p,m){if(!guestNet()||p!==NET.peers[0]||!p.open||typeof m.zone!=='string'||!Number.isSafeInteger(m.seq)||m.seq<1||
      (m.zone!==zoneKey()&&m.zone!==NET.hostKey)||!TEP764.partyReactionValid(m.zone===zoneKey()?Z:null,m))return;
    const old=reactionPending?.peer===p&&reactionPending.zone===m.zone?reactionPending:Z?.partyReaction733;
    if(old?.peer===p&&old.zone===m.zone&&old.seq>=m.seq)return;
    reactionPending={peer:p,zone:m.zone,seq:m.seq,version:m.version,pools:m.pools,dead:m.dead,steam:m.steam};applyReaction();
   }
   function applyReaction(){const m=reactionPending;if(!m)return;
    if(!guestNet()||m.peer!==NET.peers[0]||(m.zone!==zoneKey()&&m.zone!==NET.hostKey)){reactionPending=null;return;}
    if(m.zone!==zoneKey()||Z.kind!=='dungeon'||!Z.partySync764||TEP764.S.z!==Z||!TEP764.S.m)return;
    reactionPending=null;if(TEP764.partyReactionApply(Z,m))Z.partyReaction733={peer:m.peer,zone:m.zone,seq:m.seq};
   }
   function removePreview(){if(!preview)return;const {z,g,label}=preview;g.parent?.remove(g);
    const i=z.labels.indexOf(label);if(i>=0)z.labels.splice(i,1);
    preview=null;
   }
   function receiveGate(p,m){if(!guestNet()||p!==NET.peers[0]||!p.open||typeof m.zone!=='string'||!Number.isSafeInteger(m.seq)||m.seq<1)return;
    if(m.zone!==zoneKey()&&m.zone!==NET.hostKey)return;
    if(!['none','gate','chest','sword','waiting'].includes(m.phase))return;
    const point=a=>Array.isArray(a)&&a.length===2&&a.every(v=>Number.isFinite(v)&&v>=0)&&(m.zone!==zoneKey()||validPoint(Z,a));
    if(m.phase!=='none'&&(!point(m.gate)||(m.phase==='waiting'?m.target!==null:!point(m.target))||
      typeof m.door!=='boolean'||typeof m.hostCanEnter!=='boolean'||(m.hostCanEnter&&!m.door)||
      !Number.isSafeInteger(m.color)||m.color<0||m.color>0xffffff))return;
    const old=pending?.peer===p&&pending.zone===m.zone?pending:Z?.partyGate733;
    if(old?.peer===p&&old.zone===m.zone&&old.seq>=m.seq)return;
    pending={peer:p,zone:m.zone,seq:m.seq,phase:m.phase,gate:m.gate,target:m.target,door:m.door,hostCanEnter:m.hostCanEnter,color:m.color};
    applyGate();
   }
   function applyGate(){const z=Z,m=pending;
    if(preview&&(!guestNet()||preview.z!==z||preview.peer!==NET.peers[0]))removePreview();
    if(!m||!guestNet()||m.peer!==NET.peers[0]||m.zone!==zoneKey(z)||z.kind!=='dungeon')return;
    pending=null;
    if(m.phase!=='none'&&(!validPoint(z,m.gate)||(m.target!==null&&!validPoint(z,m.target))))return;
    z.partyGate733=m;
    if(preview&&(!m.door||preview.z!==z||preview.x!==m.gate?.[0]||preview.y!==m.gate?.[1]||preview.color!==m.color))removePreview();
    if(m.phase!=='none'&&m.door&&!preview){
     const [x,y]=m.gate,L=lordOf(z.act,z.ff),g=seeded(z.seed^733,()=>makePortal(m.color,true));
     g.position.set(x,0,y);g.scale.setScalar(1.25);z.group.add(g);
     const label={x,y:3.2,z:y,t:T('MÜHÜRLÜ KAPI','SEALED DOOR'),sub:L?.n||''};z.labels.push(label);
     preview={z,g,label,x,y,color:m.color,peer:m.peer};
    }
   }
   const _open=onPeerOpen;onPeerOpen=function(p){const r=_open.apply(this,arguments);syncGate(p);syncPool(p);syncReaction(p);return r;};
   const _nr=netRecv;netRecv=function(p,m){if(m?.k==='water733'){receiveWater(p,m);return;}if(m?.k==='gate733'){receiveGate(p,m);return;}if(m?.k==='pool733'){receivePool(p,m);return;}if(m?.k==='react733'){receiveReaction(p,m);return;}return _nr.apply(this,arguments);};
   const _ng=navGoal11;navGoal11=function(z){if(guestNet()&&z===Z){applyGate();applyPool();applyReaction();const m=z.partyGate733;
     if(m?.peer===NET.peers[0]&&m.zone===zoneKey(z)&&m.phase!=='none'){
      if(!m.target||!P||P.dead)return null;
      const now=performance.now(),old=routeMemo;
      if(old?.m===m&&old.owner===P&&now<old.until&&Math.hypot(P.x-old.x,P.z-old.y)<.75)return old.pin;
      let [x,y]=m.target,pin=null;
      if(!walkLine(P.x,P.z,x,y)){const next=astar(P.x,P.z,x,y)?.[0];if(next&&walkLine(P.x,P.z,next.x,next.z)){x=next.x;y=next.z;}else x=null;}
      if(x!==null){const name=m.phase==='chest'?T('Bekçi Sandığı','Guard Chest'):m.phase==='sword'?T('Kat Bekçisi','Floor Guard'):T('Mühürlü Kapı','Sealed Door');
       pin={x,z:y,name,marker:m.phase,lordRoute11:true,guide96:1};}
      routeMemo={m,owner:P,until:now+520,x:P.x,y:P.z,pin};return pin;
     }}return _ng.apply(this,arguments);};
   XTICK.push(()=>{if(NET.on&&NET.host){const now=performance.now();if(now-lastGate>=250){lastGate=now;syncGate();syncPool();syncReaction();}}
    else{if(pending||preview)applyGate();if(poolPending)applyPool();if(reactionPending)applyReaction();}});
   const _leave=netLeave;netLeave=function(){pending=null;poolPending=null;poolZone=null;routeMemo=null;reactionPending=null;reactionZone=null;reactionSig='';reactionPacket=null;waterOffer=null;waterOffers=new WeakMap();waterSent=new WeakMap();removePreview();sig='';packet=null;return _leave.apply(this,arguments);};
  }
  const _pg=peerGone;peerGone=function(p){if(p&&!p.gone)tut(p);return _pg.apply(this,arguments);};
  const _nl=netLeave;netLeave=function(){H.clear();pay.clear();return _nl.apply(this,arguments);};
  ON.add('kill',e=>{if(!NET.host||!H.size||!e||e.summon||!(e.boss||e.mid||e.rar>=2))return;sil();for(const s of H.values())pay.set(s.pid,Math.min(4,(pay.get(s.pid)||0)+(e.boss?2:1)));},0,'koltuk733');
  const _rr=rcRecv;rcRecv=function(p,m){if(m.k==='pay733'){if(!NET.host&&m.n>0){const n=Math.min(4,m.n|0);for(let i=0;i<n;i++){const it=makeGear(Math.max(1,Z.alvl||P.lvl),i?2:3);if(invCnt()<INV_MAX)P.inv.push(it);else dropItem(it,P.x+R(-1.2,1.2),P.z+R(-1.2,1.2));}msg(T('Yokluğunda düşen payın çantanda.','Your share from while you were away is in your bag.'));}return true;}
   if(m.k==='rev'&&m.y>1&&(m.to===NET.pid||(NET.host&&m.to===0)))after(.05,()=>{if(!P.dead)P.hp=Math.max(P.hp,ST.maxHp*Math.min(.9,.4+.2*(m.y-1)));});return _rr.apply(this,arguments);};
  const kac=t=>{let n=0;const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];if(r!==t&&r.alive&&r.zk===zk&&Math.hypot(r.x-t.x,r.z-t.z)<2.4)n++;}return n;};
  /* 13_content'in kaldırma sayacına ek hız; gönderim hâlâ oradan çıkar */
  XTICK.push(dt=>{if(!NET.on||P.dead||!(REV.t>0))return;const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];if(r.zk===zk&&!r.alive&&Math.hypot(r.x-P.x,r.z-P.z)<2.2){const n=kac(r);REV.y=1+n;if(n&&(P.moving||0)<.2)REV.t+=dt*n*.8;return;}}});}
 return{H,pay,al,tut,dondu,bos,AK,waterIntent:b=>waterIntent(b)};})();
/* sekme başına kimlik: yeniden yüklemede sürer (sessionStorage); uygulama öldürülürse localStorage'dan, başka sekme onu kullanmıyorsa */
function cid733(code){if(!KOLTUK733.AK)return'';try{const K='km_cid733',n=Date.now();let o=JSON.parse(sessionStorage.getItem(K)||'null');if(!o||o.code!==code){const l=JSON.parse(localStorage.getItem(K)||'null');o=l&&l.code===code&&n-l.t>25000&&n-l.t<3*36e5?l:{code,cid:Math.random().toString(36).slice(2,9)};}
 o.t=n;sessionStorage.setItem(K,JSON.stringify(o));localStorage.setItem(K,JSON.stringify(o));return o.cid;}catch(e){return'';}}
if(KOLTUK733.AK){addEventListener('pagehide',()=>{try{const o=JSON.parse(sessionStorage.getItem('km_cid733')||'null');if(o&&NET.on&&!NET.host){o.t=Date.now()-26000;localStorage.setItem('km_cid733',JSON.stringify(o));}}catch(e){}});setInterval(()=>{try{if(NET.on&&!NET.host&&NET.room){const o=JSON.parse(sessionStorage.getItem('km_cid733')||'null');if(o){o.t=Date.now();localStorage.setItem('km_cid733',JSON.stringify(o));}}}catch(e){}},4000);}
