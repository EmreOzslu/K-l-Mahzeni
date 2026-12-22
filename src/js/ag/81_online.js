/* ================= 0.9.8 ONLINE: kalıcı oda oturumu, otomatik yeniden bağlanma, açık oda listesi, sağlam bulut kaydı ================= */
const RM9K='km_room9';
const RM9={retry:0,timer:0,busy:0,userLeave:false,hb:0,lastList:[],listT:0};
function rm9Get(){try{const d=JSON.parse(localStorage.getItem(RM9K)||'null');if(d&&Date.now()-d.t<3*3600e3)return d;}catch(e){}return null;}
function rm9Set(host){try{localStorage.setItem(RM9K,JSON.stringify({code:NET.code,host:!!host,t:Date.now()}));}catch(e){}}
function rm9Clear(){try{localStorage.removeItem(RM9K);}catch(e){}}
/* 1) Oda sahibi aynı kodla odayı yeniden açabilir (uygulama kapanıp açılınca kod değişmez) */
roomHost=async function(fixed){if(NET.on)netLeave();let code=fixed&&/^[A-Z]{4}[1-9]$/.test(fixed)?fixed:'';const bi=await mqConnect(code?(+code[4])-1:undefined);
 if(!code){for(let i=0;i<4;i++)code+=RCH[Math.random()*RCH.length|0];code+=String(bi+1);}
 NET.on=true;NET.host=true;NET.pid=0;NET.room=code.slice(0,4);NET.code=code;NET.peers=[];MQ.cid='h';
 MQ.onmsg=(t,pl)=>{let o;try{o=JSON.parse(pl);}catch(e){return;}if(!o||!o.c)return;let p=NET.peers.find(q=>q.cid===o.c);
  if(o.j){if(!p){const vardi=KOLTUK733.H.has(o.c),yer=KOLTUK733.al(o.c);/* 733: kopan 60 sn yerini korur */if(yer<0||NET.peers.length>=3){mqPub(roomTopic('g/'+o.c),JSON.stringify({k:'full'}));return;}p={mq:1,cid:o.c,pid:yer,open:true,last:performance.now()};NET.peers.push(p);onPeerOpen(p);KOLTUK733.dondu(p,vardi);setTimeout(()=>p2pOffer(p),300);}else{p.last=performance.now();p.bye733=0;if(p.pc){try{p.pc.close();}catch(e){}p.pc=p.rel=p.st=null;p.p2p=false;}try{onPeerOpen(p);}catch(e){}setTimeout(()=>p2pOffer(p),300);}return;}
  if(!p)return;p.last=performance.now();if(o.m)netRecv(p,o.m);};
 mqSub(roomTopic('h'));mqPub(roomTopic('b'),JSON.stringify({k:'hostback'}));rm9Set(true);RM9.retry=0;rm9Pub();return code;};
{const _rj=roomJoin;roomJoin=async function(code){const r=await _rj.apply(this,arguments);try{mqSub(roomTopic('b'));rm9Set(false);RM9.retry=0;}catch(e){}return r;};}
/* 2) Bilinçli ayrılma ile kopmayı ayır: kullanıcı "ayrıl" derse oturum silinir, kopmada saklanır */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-net="leave"]');if(b){RM9.userLeave=true;rm9Clear();rm9Unpub();}},true);
{const _rl=roomLost;roomLost=function(){const s=rm9Get();const r=_rl.apply(this,arguments);if(s&&!RM9.userLeave){llPush('⏚ Oda bağlantısı koptu · yeniden bağlanılıyor…');rm9Schedule(1500);}return r;};}
function rm9Schedule(ms){clearTimeout(RM9.timer);RM9.timer=setTimeout(rm9Reconnect,ms);}
async function rm9Reconnect(){const s=rm9Get();if(!s||RM9.userLeave||RM9.busy||(NET.on&&NET.room===s.code.slice(0,4)))return;if(MODE!=='play'){rm9Schedule(3000);return;}if(document.hidden){rm9Schedule(4000);return;}
 RM9.busy=1;try{if(s.host)await roomHost(s.code);else{await roomJoin(s.code);const t0=performance.now();while(performance.now()-t0<9500){if(NET.on&&NET.peers[0]&&NET.peers[0].open)break;await new Promise(r=>setTimeout(r,300));}if(!(NET.on&&NET.peers[0]&&NET.peers[0].open))throw new Error('oda sahibi yok');}llPush(`∞ Odaya ${s.host?'yeniden açıldı':'yeniden bağlanıldı'} · ${s.code}`);try{renderPanelIf('net');}catch(e){}}
 catch(e){RM9.retry++;const wait=Math.min(60000,2000*Math.pow(1.7,RM9.retry));if(RM9.retry<=14){llPush(`⏚ Bağlanamadı (${RM9.retry}/14) · ${Math.round(wait/1000)} sn sonra tekrar`);rm9Schedule(wait);}else{llPush('⏚ Odaya ulaşılamadı; parti panelinden yeniden deneyebilirsin');}}
 RM9.busy=0;}
/* misafir: oda sahibi sessizleşirse ya da oda kapanırsa bekle ve tekrar dene (sahip uygulamayı yeniden açabilir) */
setInterval(()=>{try{if(!NET.on||NET.host||!NET.peers[0])return;const hp=NET.peers[0];if(hp.open&&performance.now()-(hp.last||0)>15000&&!RM9.busy){llPush('⧗ Oda sahibinden ses yok · bekleniyor');hp.last=performance.now();const s=rm9Get();if(s){netLeave();rm9Schedule(3000);}}}catch(e){}},4000);
/* uygulama açılınca / sekmeye dönünce oturumu sürdür */
setInterval(()=>{const s=rm9Get();if(s&&!RM9.userLeave&&MODE==='play'&&!NET.on&&!RM9.busy&&!RM9.timer)rm9Schedule(800);},5000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){const s=rm9Get();if(s&&!NET.on&&!RM9.userLeave)rm9Schedule(600);}else if(NET.on){const s=rm9Get();if(s)s.t=Date.now(),localStorage.setItem(RM9K,JSON.stringify(s));}});
{const _t=rm9Reconnect;rm9Reconnect=async function(){RM9.timer=0;return _t.apply(this,arguments);};}
/* 3) AÇIK ODALAR: hesabı olan oda sahipleri odayı listeye koyar (Firestore), herkes listeden tek dokunuşla katılır */
async function rm9Pub(){try{if(!NET.on||!NET.host||!accOn()||!accReady()||SET.rpub9===false)return;const t=await accTok();const f={code:{stringValue:NET.code},uid:{stringValue:ACC.uid},n:{stringValue:String(P.name||'').slice(0,20)},u:{stringValue:String(ACC.user||'').slice(0,20)},c:{stringValue:P.cls},l:{integerValue:String(P.lvl)},fl:{integerValue:String(Z&&Z.floor||0)},cnt:{integerValue:String(partyN())},t:{integerValue:String(Date.now())}};
 await fetch(`https://firestore.googleapis.com/v1/projects/${FB5.projectId}/databases/(default)/documents/rooms/${NET.code}`,{method:'PATCH',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:f})});}catch(e){}}
async function rm9Unpub(){try{if(!NET.code||!accOn()||!accReady())return;const t=await accTok();await fetch(`https://firestore.googleapis.com/v1/projects/${FB5.projectId}/databases/(default)/documents/rooms/${NET.code}`,{method:'DELETE',headers:{'Authorization':'Bearer '+t}});}catch(e){}}
setInterval(()=>{if(NET.on&&NET.host)rm9Pub();},20000);
async function rm9List(){if(!accOn()||!accReady())return[];if(Date.now()-RM9.listT<8000)return RM9.lastList;RM9.listT=Date.now();try{const t=await accTok();
 const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB5.projectId}/databases/(default)/documents:runQuery`,{method:'POST',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'rooms'}],where:{fieldFilter:{field:{fieldPath:'t'},op:'GREATER_THAN',value:{integerValue:String(Date.now()-45000)}}},limit:20}})});
 const j=await r.json();RM9.lastList=(Array.isArray(j)?j:[]).filter(x=>x.document).map(x=>{const F=x.document.fields;const g=k=>F[k]&&(F[k].stringValue!=null?F[k].stringValue:+F[k].integerValue);return{code:g('code'),n:g('n'),u:g('u'),c:g('c'),l:g('l'),fl:g('fl'),cnt:g('cnt'),uid:g('uid')};}).filter(o=>o.code&&o.uid!==ACC.uid);}catch(e){}return RM9.lastList;}
{const _nh=netHTML;netHTML=function(){let h=_nh.apply(this,arguments);try{const s=rm9Get();const L=RM9.lastList||[];
 const box=`<div class="rm9"><div class="rm9h"><b>Açık odalar</b><button class="btn sm" data-r9="ref">⟳ Yenile</button></div>${!accOn()?'<small>Listeyi görmek ve odanı listeye koymak için Hesap ile giriş yap.</small>':L.length?L.map(o=>`<div class="rm9r"><span><b>${esc(o.n||'?')}</b> <em>${esc((CLASSES[o.c]||{}).n||'')} · Sv ${o.l} · ${o.fl?o.fl+'. kat':'kasaba'} · ${o.cnt}/4</em></span><button class="btn sm pri" data-r9="j:${esc(o.code)}">Katıl</button></div>`).join(''):'<small>Şu an açık oda yok. Kendi odanı açarsan burada görünür.</small>'}
 ${s?`<small class="rm9s">Kayıtlı oturum: <b>${esc(s.code)}</b> (${s.host?'sahip':'misafir'}) · kapanıp açılınca otomatik bağlanır</small>`:''}</div>`;h=box+h;}catch(e){}return h;};}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-r9]');if(!b)return;const k=b.dataset.r9;
 if(k==='ref'){RM9.listT=0;await rm9List();try{renderPanelIf('net');}catch(x){}return;}
 if(k.startsWith('j:')){RM9.userLeave=false;try{NETUI.busy=true;renderPanelIf('net');await roomJoin(k.slice(2));}catch(x){NETUI.err=x.message;}NETUI.busy=false;try{renderPanelIf('net');}catch(x){}}},true);
{const _tp=togglePanel;togglePanel=function(k){const r=_tp.apply(this,arguments);if(k==='net'){RM9.userLeave=false;rm9List().then(()=>renderPanelIf('net'));}return r;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-net="rhost"],[data-net="rjoin"]');if(b)RM9.userLeave=false;},true);
/* 4) Bulut kaydı: arka plana geçerken/kapanırken son yükleme keepalive ile gider; oyunda 2 dakikada bir güvenlik yüklemesi */
{const _put=accPut;accPut=async function(i){if(!document.hidden)return _put.apply(this,arguments);try{const k=slotKey(i);const s=localStorage.getItem(k);if(!s)return _put.apply(this,arguments);const p=await gz5(s);const body={fields:{t:{integerValue:String(slotT(s)||Date.now())},del:{booleanValue:false},...(p.z?{z:{bytesValue:p.z}}:{s:{stringValue:p.s}})}};const js=JSON.stringify(body);
 const t=await accTok();await fetch(FS5()+'/slots/'+i,{method:'PATCH',keepalive:js.length<63000,headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:js});}catch(e){return _put.apply(this,arguments);}};}
setInterval(()=>{try{if(MODE==='play'&&accOn()&&accReady()&&!document.hidden){try{window.__saveNow&&window.__saveNow();}catch(e){}accQueue(SLOT);}}catch(e){}},120000);
