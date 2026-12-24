/* ================= ONLINE CO-OP (up to 4) — WebRTC P2P, serverless copy-paste invite codes =================
   host-authoritative enemies; every client simulates the same seeded floor, loot is personal (each client rolls its own) */
/* daha çok STUN → farklı ağlarda P2P (düşük ping) kurulma şansı artar; TURN yok, simetrik NAT'ta röle kullanılır */
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun2.l.google.com:19302']},{urls:['stun:stun.cloudflare.com:3478']},{urls:['stun:global.stun.twilio.com:3478']}];
function partyN(){if(!NET.on)return 1;let n=1;for(const k in NET.remote)if(NET.remote[k].alive)n++;return Math.min(4,n);}
function partyMul(){return[1,1,1.8,2.5,3.1][partyN()];}/* denge-15 · 15: önce 1,5 / 1,75 / 2 */
function zoneKey(z){z=z||Z;return!z?'':z.kind==='dungeon'?'f'+z.floor+':'+(z.seed||0):z.kind==='town'?'town':'x'+z.id;}
/* seeded RNG for identical floors on every client */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function seeded(seed,fn){const mr=Math.random;Math.random=mulberry(seed);try{return fn();}finally{Math.random=mr;}}
/* ---- signalling: compact codes ---- */
async function z64(str){try{if(typeof CompressionStream!=='undefined'){const cs=new Blob([str]).stream().pipeThrough(new CompressionStream('deflate-raw'));const buf=new Uint8Array(await new Response(cs).arrayBuffer());let s='';for(const b of buf)s+=String.fromCharCode(b);return 'Z'+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}}catch(e){}
 return 'B'+btoa(unescape(encodeURIComponent(str))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
async function u64(code){code=(code||'').trim().replace(/\s+/g,'');const t=code[0],b=code.slice(1).replace(/-/g,'+').replace(/_/g,'/');const pad=b+'==='.slice((b.length+3)%4);const raw=atob(pad);
 if(t==='Z'){const u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return await new Response(ds).text();}
 return decodeURIComponent(escape(raw));}
function waitIce(pc){return new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const t=setTimeout(r,3500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r();}});});}
function mkPeer(pc){const p={pc,rel:null,st:null,pid:0,open:false};pc.onconnectionstatechange=()=>{if(['failed','closed','disconnected'].includes(pc.connectionState))peerGone(p);};return p;}
function wireDC(p,dc){if(dc.label==='rel')p.rel=dc;else p.st=dc;dc.onmessage=ev=>{try{netRecv(p,JSON.parse(ev.data));}catch(e){console.error(e);}};
 dc.onopen=()=>{if(p.rel&&p.rel.readyState==='open'&&!p.open){p.open=true;onPeerOpen(p);}};}
async function hostInvite(){if(!NET.on){NET.on=true;NET.host=true;NET.pid=0;}if(NET.peers.length>=3){msg('Parti dolu (4 kişi)');return null;}
 const pc=new (window.RTCPeerConnection||window.webkitRTCPeerConnection)({iceServers:ICE});const p=mkPeer(pc);wireDC(p,pc.createDataChannel('rel',{ordered:true}));wireDC(p,pc.createDataChannel('st',{ordered:false,maxRetransmits:0}));
 await pc.setLocalDescription(await pc.createOffer());await waitIce(pc);NET.pend=p;return await z64(JSON.stringify({t:'o',s:pc.localDescription.sdp}));}
async function hostAccept(code){const p=NET.pend;if(!p)throw new Error('Önce davet kodu oluştur');const d=JSON.parse(await u64(code));if(d.t!=='a')throw new Error('Bu bir cevap kodu değil');
 await p.pc.setRemoteDescription({type:'answer',sdp:d.s});NET.pend=null;NET.peers.push(p);p.pid=[1,2,3].find(i=>!NET.peers.some(q=>q!==p&&q.pid===i));}
async function guestJoin(code){const d=JSON.parse(await u64(code));if(d.t!=='o')throw new Error('Bu bir davet kodu değil');
 NET.on=true;NET.host=false;const pc=new (window.RTCPeerConnection||window.webkitRTCPeerConnection)({iceServers:ICE});const p=mkPeer(pc);pc.ondatachannel=ev=>wireDC(p,ev.channel);NET.peers=[p];
 await pc.setRemoteDescription({type:'offer',sdp:d.s});await pc.setLocalDescription(await pc.createAnswer());await waitIce(pc);return await z64(JSON.stringify({t:'a',s:pc.localDescription.sdp}));}
/* ---- transport ---- */
/* gönderim aralığı: P2P'de arena 30 Hz, zindan 20 Hz, kale 10 Hz; rölede arena 20 Hz, diğerleri 12 Hz */
function isP2P10(p){return!!p&&(!!p.p2p||(!p.mq&&!!p.rel&&p.rel.readyState==='open'));}
function netHz10(){const p2p=NET.peers.some(isP2P10);if(Z&&Z.pvp)return p2p?33:50;if(Z&&Z.kind==='town')return 100;return p2p?50:83;}
function sendP(p,m,un){if(p.mq&&!(p.rel&&p.rel.readyState==='open')){mqPeerSend(p,typeof m==='string'?m:JSON.stringify(m));return;}const c=un&&p.st&&p.st.readyState==='open'?p.st:p.rel;if(c&&c.readyState==='open')try{c.send(typeof m==='string'?m:JSON.stringify(m));}catch(e){}}
function bcast(m,un,except){let s,encoded=false;for(const p of NET.peers)if(p!==except&&p.open){if(!encoded){s=JSON.stringify(m);encoded=true;}sendP(p,s,un);}}
function toPid(pid,m){if(NET.host){const p=NET.peers.find(q=>q.pid===pid);if(p)sendP(p,m);}else{m.to=pid;sendP(NET.peers[0],m);}}
function onPeerOpen(p){if(NET.host){sendP(p,{k:'wel',pid:p.pid,n:P.name});if(Z.kind==='dungeon')sendP(p,{k:'fl',f:Z.floor,seed:Z.seed,lead:P.name});msg(`<b style="color:#7fe0ff">Partiye biri katıldı</b> · ${partyN()} kişi · zorluk +%${Math.round((partyMul()-1)*100)}`);}
 else msg('<b style="color:#7fe0ff">Lidere bağlandın</b>');sfx('bell');renderPanelIf('net');}
function peerGone(p){if(p.gone)return;p.gone=true;NET.peers=NET.peers.filter(q=>q!==p);for(const k in NET.remote)if(NET.remote[k].via===p||(+k===p.pid&&NET.host))dropRemote(k);
 msg('<span style="color:#ff8a6a">Bir oyuncu ayrıldı</span>');if(!NET.host&&!NET.peers.length){NET.on=false;msg('Lider bağlantısı koptu · tek başınasın');}renderPanelIf('net');}
function netLeave(){bcast({k:'bye',i:NET.pid});for(const p of NET.peers)try{p.pc&&p.pc.close();}catch(e){}if(NET.room){mqClose();NET.room='';NET.code='';}NET.peers=[];for(const k in NET.remote)dropRemote(k);NET.on=false;NET.host=false;NET.pend=null;renderPanelIf('net');}
function renderPanelIf(k){if(PANEL===k)renderPanel();}
/* ---- receive ---- */
function netRecv(p,m){
 if(NET.host&&m.to!=null&&m.to!==0){const q=NET.peers.find(x=>x.pid===m.to);if(q)sendP(q,m);return;}
 if(NET.host&&['ps','sk','bye'].includes(m.k))bcast(m,m.k==='ps',p);
 if(m.k==='sdp'){p2pRecv(p,m);return;}if(rcRecv(p,m))return;
 switch(m.k){
  case'wel':NET.pid=m.pid;break;
  case'ps':netPS(p,m);break;
  case'bye':if(NET.host&&p&&p.pid===m.i)p.bye733=1;dropRemote(m.i);break;
  case'fl':if(!NET.host){NET.hostKey='f'+m.f+':'+m.seed;if(P.dead)return;if(!(Z.kind==='dungeon'&&Z.floor===m.f&&Z.seed===m.seed)){NET.lock=1;enterFloor(m.f,m.seed);NET.lock=0;banner('Parti',esc(m.lead||'Lider')+' seni '+floorFF(m.f)+'. kata götürdü');}}break;
  case'rq':if(NET.host&&Z.kind==='dungeon'&&Z.exitIt&&!Z.exitIt.hidden)descend();else if(NET.host)msg('Bir parti üyesi aşağı inmek istiyor · önce kat mührünü kır');break;
  case'es':netES(m);break;
  case'sp':if(!NET.host&&zoneKey()===m.z){if(Z.enemies.some(e=>e.nid===m.n))break;const e=spawnEnemy(Z,m.t,m.x,m.y,m.r,m.o||{});if(e){e.nid=m.n;}}break;
  case'dm':if(NET.host){const e=Z.enemies.find(x=>x.nid===m.n&&!x.dead);if(e&&zoneKey()===m.z&&!(e.shieldT>0)){e.hp-=m.v;e.flash=.11;aggro(e);if(e.hp<=0)killEnemy(e);}}break;
  case'kl':if(NET.host){const e=Z.enemies.find(x=>x.nid===m.n&&!x.dead);if(e&&zoneKey()===m.z)killEnemy(e);}break;
  case'hit':if(m.z&&m.z!==zoneKey())break;if(m.n!=null){const e=Z.enemies.find(x=>x.nid===m.n&&!x.dead);if(!e||Math.hypot(e.x-P.x,e.z-P.z)>(e.boss?14:e.d&&(e.d.ai==='ranged'||e.d.ai==='summoner'||e.d.ai==='blink')?18:e.d&&(e.d.ai==='leaper'||e.d.ai==='charger')?10:7))break;}if(m.to===NET.pid||m.to==null)enemyHitPlayer({name:m.nm||'Düşman',d:{el:m.el},x:P.x,z:P.z,net:1},m.d,m.el,m.kd||'attack');break;
  case'fx':if(!NET.host&&zoneKey()===m.z)netFX(m);break;
  case'sk':netSkill(m);break;
 }}
/* ---- player avatars ---- */
function netPS(p,m){if(m.i===NET.pid)return;let r=NET.remote[m.i];
 if(!r){r=NET.remote[m.i]={i:m.i,via:p,x:m.x,z:m.z,f:m.f,vf:m.f,alive:true,rig:null,cls:null,el:null,sig:'',y:0};setTimeout(()=>renderPanelIf('net'),50);}
 if(m.s!=null){if(r.s!=null&&m.s<=r.s&&r.s-m.s<5000)return;r.s=m.s;}
 r.via=p;snapPush(r,m);r.tx=m.x;r.tz=m.z;r.tf=m.f;r.hp=m.h;r.zk=m.zk;r.name=m.n;r.lvl=m.l;r.cls=m.c;r.myt=m.my;r.mv=m.mv;r.t=performance.now();r.alive=!m.dead;r.dead=!!m.dead;r.ty=m.y||0;r.wh=!!m.w;r.v2=m.s!=null;
 if(m.lk&&typeof m.lk==='object'){const js=JSON.stringify(m.lk);if(js!==r.lkS){r.lkS=js;r.lk=m.lk;}}
 /* saldırı: damga değişince baştan başlat, aynı damgada sadece büyük kaymayı düzelt */
 if(m.a){const st=m.as!=null?m.as:null;if(st!=null){if(st!==r.las||!r.la){if(st!==r.las){r.la=m.a;r.lt=m.t||0;r.ld=m.d||.45;}r.las=st;}else if(r.la===m.a&&Math.abs((m.t||0)-r.lt)>.35)r.lt=m.t||0;}
  else if(m.a!==r.la||(m.t||0)<(r.lt0||0)-.05){r.la=m.a;r.lt=m.t||0;r.ld=m.d||.45;}r.lt0=m.t||0;}
 else if(r.la&&!r.sk9&&(r.lt||0)>.6)r.la=null;
 if(m.ro>0&&!(r.rl>0)&&!r.rlDone){r.rl=.34*(1-m.ro);}if(!(m.ro>0))r.rlDone=0;
 if(m.va&&m.va!==r.va0){r.va0=m.va;const[vn,vd]=m.va.split('|');if(r.rig&&typeof vPlay==='function')try{vPlay(r.rig,vn,+vd||.5,true);}catch(e){}}else if(!m.va)r.va0='';
 const sig=r.lkS||(m.c+'|'+m.q);if(r.sig!==sig&&CLASSES[m.c]){const now=performance.now();if(!r.rig||now-(r.rb||0)>700){r.sig=sig;r.rb=now;netBuildRemote(r,m);}}
 if(!r.el){r.el=document.createElement('div');r.el.className='lbl npc pl';LBL.appendChild(r.el);}
 const lh=(m.n||'Oyuncu')+'|'+m.l+'|'+Math.round((m.h||0)*50);if(r.lh!==lh){r.lh=lh;r.el.innerHTML=`${esc(m.n||'Oyuncu')} <small>Sv ${m.l}</small><i style="width:${Math.round((m.h||0)*100)}%"></i>`;}}
function netBuildRemote(r,m){const C=CLASSES[m.c];const L=C.look;let o;
 if(r.lk&&typeof r.lk==='object'){o=Object.assign({},r.lk);delete o.wm;delete o.wc;}else o={rig:'hum',col:L.col,skin:L.skin,eye:0x202020,cloak:L.cloak,hood:L.hood,pads:L.pads,helm:L.helm};
 o.hero=1;o.cls=m.c;o.rig='hum';let rig;try{rig=buildRig(o);}catch(e){console.warn('remote rig',e);return;}
 try{setWeapon(rig,(r.lk&&r.lk.wm)||C.wpn[0],(r.lk&&r.lk.wc)||0xffd090);}catch(e){}
 const ring=new THREE.Mesh(FXG.ring,fadeMat(0x7fe0ff,.35));ring.rotation.x=-Math.PI/2;ring.position.y=.03;ring.scale.setScalar(.55);rig.root.add(ring);
 const old=r.rig;rig.root.position.set(r.x,0,r.z);rig.yaw.rotation.y=r.vf!=null?r.vf:(m.f||0);scene.add(rig.root);r.rig=rig;r.rl=0;r.rlDone=1;r.va0='';
 if(old){scene.remove(old.root);try{disposeRig(old);}catch(e){}}}
function remReset(r){const B=r.rig&&r.rig.body,Y=r.rig&&r.rig.yaw;if(!B)return;B.rotation.x=0;B.rotation.z=0;B.scale.set(1,1,1);Y.position.set(0,0,0);r.rl=0;}
function dropRemote(i){const r=NET.remote[i];if(!r)return;if(r.rig){scene.remove(r.rig.root);disposeRig(r.rig);}if(r.el)r.el.remove();delete NET.remote[i];}
function updateRemotes(dt){const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];const here=r.zk===zk;/* fps25: 30 m'den uzak iskelet çizilmez; DOM yalnız değişince */const far=here&&P&&Math.hypot(r.x-P.x,r.z-P.z)>30;if(r.rig&&r.rig.root.visible!==(here&&!far))r.rig.root.visible=here&&!far;{const _d=here&&!far?'block':'none';if(r.el&&r.el.style.display!==_d)r.el.style.display=_d;}if(!r.rig)continue;
  if(!here){if(r.rl>0||r.lay)remReset(r);r.lay=0;continue;}
  try{
  const ox=r.x,oz=r.z;const sn=snapAt(r);const tx=sn?sn.x:r.tx,tz=sn?sn.z:r.tz;
  if(Math.hypot(tx-r.x,tz-r.z)>9){r.x=tx;r.z=tz;}else{const kx=1-Math.exp(-dt*(sn?25:12));r.x=lerp(r.x,tx,kx);r.z=lerp(r.z,tz,kx);}
  r.vf=sn?sn.f:r.tf;const sp=Math.hypot(r.x-ox,r.z-oz)/Math.max(dt,.001);r.spS=lerp(r.spS||0,Math.min(sp,8),1-Math.exp(-dt*10));
  const R=r.rig;R.root.position.set(r.x,0,r.z);r.y=lerp(r.y||0,r.ty||0,1-Math.exp(-dt*18));R.root.position.y=r.y;
  if(r.wh)R.yaw.rotation.y+=dt*18;else R.yaw.rotation.y+=angDiff(r.vf||0,R.yaw.rotation.y)*Math.min(1,dt*16);
  if(r.la){r.lt=(r.lt||0)+dt/(r.ld||.45);if(r.lt>=1){r.la=null;r.lt=0;r.sk9=0;}}
  const ld=r.ld||.45;
  if(r.dead){if(!r.lay){r.lay=1;r.la=null;r.el.style.opacity='.5';}animRig(R,0,{spd:0,act:null,actT:0,actDur:1,hurt:0,T});R.body.rotation.x=lerp(R.body.rotation.x,-1.45,1-Math.exp(-dt*8));R.root.position.y=.05;}
  else{if(r.lay){r.lay=0;remReset(r);r.el.style.opacity='';}
   animRig(R,dt,{spd:r.rl>0?0:Math.min(4,r.spS),act:r.la||null,actT:r.la?Math.min(.999,r.lt)*ld:0,actDur:ld,hurt:r.hurt9>0?1:0,T});
   if(r.hurt9>0)r.hurt9-=dt;
   const B=R.body,Y=R.yaw;if(r.rl>0){r.rl-=dt;const rk=clamp(1-r.rl/.34,0,1),a=rk*Math.PI*2,tk=Math.sin(rk*Math.PI);B.rotation.x=a;B.scale.set(1,1-.22*tk,1-.12*tk);const f=-.72*Math.sin(a),yr=Y.rotation.y;Y.position.set(Math.sin(yr)*f,tk*.25,Math.cos(yr)*f);if(r.rl<=0){r.rlDone=1;remReset(r);}}
   else if(B.rotation.x&&!(r.ty>.05)){B.rotation.x=0;}
  }
  }catch(e){if(!r.err9){r.err9=1;console.warn('remote',e);}}
  const[sx,sy,v]=toScreen(r.x,2.3+(r.y||0),r.z);/* 39: etiket yalnız piksel değişince yazılır (her kare DOM yazımı yok) */if(v){const ix=sx|0,iy=sy|0;if(ix!==r.lx39||iy!==r.ly39){r.lx39=ix;r.ly39=iy;r.el.style.transform=`translate(${ix}px,${iy}px) translate(-50%,-100%)`;}}}}
function netLook(){try{const o=eqLook();const w=P.eq.weapon;o.wm=w?(w.m||(baseOf(w.base)||{}).m||'sword'):(CLASSES[P.cls]?CLASSES[P.cls].wpn[0]:'sword');o.wc=w?[0xa8a8b0,0x9a9aff,0xffe060,0xff8a24,0xd4a35a,0x3dffd0][w.rar]:0xa8a8b0;return o;}catch(e){return null;}}
function nearestPlayerFor(e){let best=null,bd=Math.hypot(P.x-e.x,P.z-e.z)+(P.dead?999:0);const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];if(r.zk!==zk||!r.alive)continue;const d=Math.hypot(r.x-e.x,r.z-e.z);if(d<bd-.5){bd=d;best=r;}}return best;}
/* ---- enemies: host snapshots, guest puppets ---- */
const ACTC=[null,'swing','claw','slam','cast','shoot','bite'];
/* Receive-only scratch: one packet owns it. A reentrant game hook gets its own
   index, and finally releases references even on a malformed snapshot. */
const ESBase12={map:new Map(),seen:new Set(),busy:false};
function netES(m){if(NET.host)return;NET.hostKey=m.z;if(zoneKey()!==m.z)return;const now=performance.now(),s=ESBase12.busy?{map:new Map(),seen:new Set()}:ESBase12;s.busy=true;const map=s.map,seen=s.seen;try{for(const e of Z.enemies)if(e.nid!=null)map.set(e.nid,e);
 for(const a of m.e){const id=a[0];seen.add(id);const e=map.get(id);if(!e)continue;e.netT=now;e.nx=a[1]/10;e.nz=a[2]/10;e.nf=a[3]/100;const hr=a[4]/1000;if(!e.dead){e.hp=Math.min(e.hp,Math.max(.01,hr*e.max));if(hr<1)aggro(e);}
  const ac=ACTC[a[5]]||null;if(ac!==e.act){e.act=ac;e.actT=0;e.actDur=a[6]/100||.6;}if(a[7]&&!e.dead){e.hp=0;killEnemy(e);}}
 for(const e of Z.enemies){if(e.nid==null||e.dead)continue;if(seen.has(e.nid)){e.miss=0;continue;}if(Math.hypot(e.x-P.x,e.z-P.z)<22){e.miss=(e.miss||0)+1;if(e.miss>=14){e.dead=3.9;e.hp=0;if(e.bar)e.bar.visible=false;if(e.rig)e.rig.root.visible=false;}}}}finally{map.clear();seen.clear();s.busy=false;}}
function puppetStep(e,dt){if(e.nx==null)return 0;const k=1-Math.exp(-dt*10);const ox=e.x,oz=e.z;e.x=lerp(e.x,e.nx,k);e.z=lerp(e.z,e.nz,k);e.face=e.nf;if(e.act){e.actT+=dt;if(e.actT>=e.actDur)e.act=null;}return Math.min(4,Math.hypot(e.x-ox,e.z-oz)/Math.max(dt,.001));}
function hostHere(){const h=NET.remote[0];return!!(h&&h.zk===zoneKey()&&performance.now()-h.t<4000);}
function isPuppet(e){return NET.on&&!NET.host&&e.nid!=null&&(hostHere()||(e.netT&&performance.now()-e.netT<1200));}
function netSnap(){const zk=zoneKey();const out=[];const pts=[[P.x,P.z]];for(const k in NET.remote){const r=NET.remote[k];if(r.zk===zk)pts.push([r.x,r.z]);}
 for(const e of Z.enemies){if(e.nid==null)continue;if(e.dead&&e.dead>.6)continue;let near=false;for(let i=0;i<pts.length;i++){const p=pts[i];if(Math.abs(p[0]-e.x)<30&&Math.abs(p[1]-e.z)<30){near=true;break;}}if(!near)continue;
  const qx=Math.round(e.x*10),qz=Math.round(e.z*10);
  out.push([e.nid,qx,qz,Math.round(e.face*100),Math.round(Math.max(0,e.hp/e.max)*1000),Math.max(0,ACTC.indexOf(e.act)),Math.round((e.actDur||.6)*100),e.dead?1:0,Math.round(e.x*100)-qx*10,Math.round(e.z*100)-qz*10]);}
 bcast({k:'es',z:zk,e:out},true);}
function netOnSpawn(z,e){if(z.nidC==null)z.nidC=0;if(!z.netReady){e.nid=z.nidC++;return;}if(NET.on&&NET.host){e.nid=10000+(z.nidC++);bcast({k:'sp',z:zoneKey(z),n:e.nid,t:e.t,x:e.x,y:e.z,r:e.rar,o:{boss:e.boss,summon:e.summon,aggro:1,breach:e.breach}});}}
function netFX(m){const o=m.o;o.own='e';o.src=null;o.net=1;if(m.t==='tele')tele(o);else if(m.t==='proj')spawnProj(o);}
function netEmitFX(t,o){if(!NET.on||!NET.host||o.net||o.own!=='e'||NET.cosm)return;const c={};for(const k in o){const v=o[k];if(v==null||typeof v==='function'||typeof v==='object'&&!Array.isArray(v))continue;c[k]=v;}bcast({k:'fx',z:zoneKey(),t,o:c});}
/* ---- remote skills: cosmetic replay ---- */
function netSkill(m){if(m.i===NET.pid)return;const r=NET.remote[m.i];if(!r||r.zk!==zoneKey()||!SKILLS[m.key])return;const sk=SKILLS[m.key];if(['dash','leap','whirl','buff'].includes(sk.a)){if(r.rig)ringFx(r.x,r.z,remCol429(r),.3,1.6,.35);return;}
 if(!r.v2){r.la=sk.anim||'cast';r.lt=0;r.ld=.45;}if(r.rig)flashFx(r.x,1,r.z,remCol429(r),.8,.12);const sv={x:P.x,z:P.z,f:P.face};P.x=r.x;P.z=r.z;P.face=m.f;NET.cosm=true;try{const s=skillInst(m.key);s.cosm=1;ARCH[sk.a](s,{x:m.tx,z:m.tz});}catch(e){}finally{NET.cosm=false;P.x=sv.x;P.z=sv.z;P.face=sv.f;}}
function netUseSkill(key,t){if(!NET.on)return;bcast({k:'sk',i:NET.pid,key,f:P.face,tx:t?t.x:P.x+Math.sin(P.face)*4,tz:t?t.z:P.z+Math.cos(P.face)*4});}
/* ---- per-frame ---- */
function netTick(dt){partyFrames(dt);if(!NET.on)return;updateRemotes(dt);rcTick(dt);pingTick();const now=performance.now();
 if(now-NET.tps>netHz10()){NET.tps=now;NET.seq=(NET.seq||0)+1;const sg=eqSig();const lkNeed=sg!==NET.lkS||now-(NET.lkT||0)>4000;if(lkNeed){NET.lkS=sg;NET.lkT=now;}const pm={k:'ps',s:NET.seq,as:P.actStamp||0,y:P.rig?Math.round(Math.max(0,P.rig.root.position.y)*100)/100:0,w:P.whirl?1:0,lk:lkNeed?netLook():undefined,i:NET.pid,x:Math.round(P.x*100)/100,z:Math.round(P.z*100)/100,f:Math.round(P.face*100)/100,a:P.act,t:P.act?clamp(P.actT/(P.actDur||1),0,1):0,iv:P.ifr>0&&P.roll>0?1:0,ro:P.roll>0?Math.round(clamp(1-P.roll/.34,0,1)*100)/100:0,va:P.rig&&P.rig.vA?P.rig.vA.n+'|'+P.rig.vA.d+'|'+(P.rig.vAs||0):'',h:Math.round(P.hp/ST.maxHp*100)/100,
  d:P.act?(P.actDur||.45):0,zk:zoneKey(),n:P.name,l:P.lvl,c:P.cls,q:sg,my:P.mythic?1:0,dead:P.dead?1:0};bcast(pm,true);}
 if(NET.host&&Z.kind==='dungeon'&&now-NET.tsnap>(NET.peers.some(p=>p.p2p)?50:83)){NET.tsnap=now;netSnap();}
 for(const k in NET.remote)if(now-NET.remote[k].t>8000)dropRemote(k);/* Normal frame: no list copy. At the first expired peer, snapshot the remaining list before callbacks can replace it. */for(let i=0,peers=NET.peers;i<peers.length;i++){const p=peers[i];if(p.mq&&p.open&&now-p.last>12000){for(const q of peers.slice(i))if(q.mq&&q.open&&now-q.last>12000)peerGone(q);break;}}}
/* ---- panel ---- */
let NETUI={code:'',ans:'',err:'',busy:false};
function netHTML(){const n=partyN(),mul=Math.round((partyMul()-1)*100);
 let h=`<div class="net5"><div class="nhd"><div class="nslots">${[0,1,2,3].map(i=>{const r=i===0?{name:P.name,lvl:P.lvl,cls:P.cls,me:1}:Object.values(NET.remote)[i-1];return `<div class="nsl${r?' on':''}">${r?`<b>${esc(r.name||'Oyuncu')}${r.me?' (sen)':''}</b><small>${CLASSES[r.cls]?CLASSES[r.cls].n:''} · Sv ${r.lvl||'?'}</small>`:'<small>Boş yuva</small>'}</div>`;}).join('')}</div>
  <div class="nmul"><b>${n} oyuncu</b><span>Zindan zorluğu ${mul?'+%'+mul:'normal'}</span><small>2 kişi +%50 · 3 kişi +%75 · 4 kişi +%100</small></div></div>`;
 if(NETUI.err)h+=`<div class="nerr">${esc(NETUI.err)}</div>`;
 if(!NET.on){h+=`<div class="nsteps"><div class="nst room"><b>Oda kur</b><small>Sana 5 haneli bir oda kodu verilir. Kodu arkadaşlarına söyle, yeter.</small><button class="btn pri big" data-net="rhost">⚑ Oda kur</button></div>
  <div class="nst room"><b>Odaya katıl</b><small>Arkadaşının söylediği oda kodunu yaz.</small><input id="nCode" maxlength="5" placeholder="ör. KXQP1" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go"><button class="btn pri big" data-net="rjoin">➜ Katıl</button></div></div>`;}
 else if(NET.room){h+=`<div class="nroom"><small>ODA KODU</small><b>${esc(NET.code)}</b><div class="row" style="justify-content:center"><button class="btn" data-net="rcopy">Kopyala</button><button class="btn" data-net="rshare">Paylaş</button></div><span>${NET.host?(NET.peers.length?NET.peers.length+' arkadaşın bağlı · zindana indiğinde seninle iner':'Arkadaşların bu kodla katılsın… (panel kapansa da oda açık kalır)'):(NET.peers[0]&&NET.peers[0].open?'Odaya bağlandın! Lider zindana indiğinde seninle birlikte inersin.':'Odaya bağlanılıyor…')}</span></div>`;}
 else if(NET.host){h+=`<div class="nsteps"><div class="nst"><b>1 · Davet kodu</b>${NETUI.code?`<textarea readonly id="nOut">${NETUI.code}</textarea><div class="row"><button class="btn" data-net="copy">Kopyala</button></div>`:`<button class="btn pri" data-net="host">Yeni davet kodu oluştur</button>`}</div><div class="nst"><b>2 · Cevap kodu</b><textarea id="nIn"></textarea><button class="btn pri" data-net="accept">Bağla</button></div></div>`;}
 else{h+=`<div class="nsteps"><div class="nst"><b>Cevap kodun</b>${NETUI.ans?`<textarea readonly id="nOut">${NETUI.ans}</textarea><div class="row"><button class="btn" data-net="copy">Kopyala</button></div>`:'<small>Bekleniyor…</small>'}</div></div>`;}
 if(NETUI.busy)h+=`<div class="nbusy">Odaya bağlanılıyor…</div>`;
 if(NET.on)h+=`<div class="row" style="justify-content:center;margin-top:8px"><button class="btn" data-net="leave">Partiden ayrıl</button></div>`;
 h+=`<div class="nnote">Oda kodu ücretsiz bir genel röle sunucusu üzerinden çalışır; hesap ya da kurulum gerekmez. Herkes oyunun aynı sürümünü açmalı. Ganimet herkese ayrı düşer, sandıklar kişiye özeldir.</div></div>`;return h;}
function bindNet(){$$('[data-net]').forEach(b=>b.onclick=async()=>{const k=b.dataset.net;NETUI.err='';
 try{if(k==='host'){NETUI.busy=true;renderPanel();NETUI.code=await hostInvite()||'';}
  else if(k==='accept'){const v=$('#nIn').value;await hostAccept(v);NETUI.code='';msg('Bağlanılıyor…');}
  else if(k==='join'){const v=$('#nIn').value;NETUI.busy=true;renderPanel();NETUI.ans=await guestJoin(v);}
  else if(k==='copy'){const t=$('#nOut');t.select();try{await navigator.clipboard.writeText(t.value);msg('Kopyalandı');}catch(e){document.execCommand&&document.execCommand('copy');msg('Kopyalandı');}}
  else if(k==='share'){const t=$('#nOut').value;if(navigator.share)navigator.share({text:t}).catch(()=>{});else{try{await navigator.clipboard.writeText(t);msg('Kopyalandı');}catch(e){}}}
  else if(k==='rhost'){NETUI.busy=true;renderPanel();await roomHost();sfx('bell');}
  else if(k==='rjoin'){const v=($('#nCode')||{}).value;NETUI.busy=true;renderPanel();await roomJoin(v);}
  else if(k==='rcopy'||k==='rshare'){const t=NET.code;if(k==='rshare'&&navigator.share)navigator.share({text:'Ashbelow oda kodu: '+t}).catch(()=>{});else{try{await navigator.clipboard.writeText(t);msg('Kopyalandı: '+t);}catch(e){msg('Kod: '+t);}}}
  else if(k==='leave'){netLeave();NETUI={code:'',ans:'',err:'',busy:false};}}
 catch(e){NETUI.err=(e.message||String(e));}NETUI.busy=false;renderPanel();});const ci=$('#nCode');if(ci){ci.addEventListener('input',()=>{ci.value=ci.value.toUpperCase().replace(/[^A-Z0-9]/g,'');});ci.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const b=$('[data-net=rjoin]');b&&b.click();}});}}
