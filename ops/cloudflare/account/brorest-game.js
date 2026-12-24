// Private web beta only. Roster and avatars never enter NET.remote or party mechanics.
function syncAshSocialMode({compact,wasCompact,summary,badge,list,hasFocus}){
 if(compact===wasCompact)return wasCompact;
 if(compact&&!list.hidden){
  list.hidden=true;summary.setAttribute('aria-expanded','false');
  if(hasFocus)summary.focus({preventScroll:true});
 }
 summary.style.justifyItems=compact?'start':'center';
 badge.style.width=compact?'58px':'86px';
 return compact;
}
{
 const avatars=Object.create(null), roster=new Map();
 const classLabel=c=>Object.hasOwn(CLASSES,c)?CLASSES[c].n||'':'';
 let socket=null, myId='', connected=false, last=0, next=0, delay=800, pending=null, pendingAt=0, timer=0, prev='', renew=0, heard=0, sentZone='';
 const tr=(a,b)=>T16(a,b), life=()=>navigator.onLine===false?'offline':connected?'live':last||myId?'retry':'initial';
 const release=document.querySelector('meta[name=km-release]')?.content||'';
 const zones={town:['Kül Kalesi','Ash Keep'],instance:['Özel mahzen','Private dungeon'],menu:['Menüde','In menu']};
 const validZone=z=>typeof z==='string'&&Object.hasOwn(zones,z);
 const rank={town:0,instance:1,menu:2};
 const fold=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
 const face=n=>Number.isFinite(n)?Math.atan2(Math.sin(n),Math.cos(n)):0;
 const round=n=>Math.round((Number.isFinite(n)?n:0)*100)/100;
 const cinematic=()=>document.body.classList.contains('cin27')||document.body.classList.contains('shipTake176');
 const town=()=>MODE==='play'&&P&&Z?.kind==='town'&&!cinematic();
 const partyLive=(r,i)=>!!r&&r.brorestId===i&&r.zk==='town'&&!!r.rig?.root?.parent&&performance.now()-r.t<2000;
 const partyHas=i=>{for(const k in NET.remote)if(Object.hasOwn(NET.remote,k)&&partyLive(NET.remote[k],i))return true;return false;};
 /* One synchronous paint owns this index; duplicate identities use the
    original ordered test, and time/rig validity is checked at lookup. */
 const paintPartyIds=new Map();
 const partyAtPaint=i=>{const r=paintPartyIds.get(i);return r===null?partyHas(i):partyLive(r,i);};
 const hasAvatars=()=>{for(const i in avatars)return true;return false;};
 const avatarLimit=()=>{let n=0;for(const i in avatars)if(++n>=18)return true;return false;};
 const ident=s=>typeof s==='string'&&/^[a-f0-9-]{36}$/.test(s);
 const ui=document.createElement('section');ui.id='kmBrorestRoster';
 ui.style.cssText='position:fixed;top:max(0px,calc(env(safe-area-inset-top) - 16.5px));right:calc(max(8px,env(safe-area-inset-right)) + clamp(68px,17vmin,116px) + 38.7px);z-index:94;pointer-events:none;width:86px;color:#e9dfca;font:600 11px/1.35 system-ui,sans-serif;';
 const summary=document.createElement('button');summary.id='kmBrorestToggle';summary.type='button';
 summary.setAttribute('aria-expanded','false');summary.setAttribute('aria-controls','kmBrorestPlayers');
 summary.style.cssText='display:grid;place-items:center;width:86px;height:44px;padding:0;cursor:pointer;user-select:none;pointer-events:auto;color:inherit;background:transparent;border:0;font:inherit;';
 const badge=document.createElement('span');badge.id='kmBrorestBadge';
 badge.style.cssText='opacity:.85;transform:translateY(-11px);box-sizing:border-box;width:86px;height:22px;border:1px solid #9c83556b;border-radius:6px;background:#161916ee;display:flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;box-shadow:0 2px 9px #0006;pointer-events:none;';
 const dot=document.createElement('i');dot.id='kmBrorestDot';dot.setAttribute('aria-hidden','true');
 dot.style.cssText='width:6px;height:6px;border-radius:50%;background:#a69c88;flex:none;';
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
 for(const [k,v] of Object.entries({viewBox:'0 0 24 24',width:'14',height:'14',fill:'none',stroke:'currentColor','stroke-width':'1.7','stroke-linecap':'round','aria-hidden':'true'}))icon.setAttribute(k,v);
 const strokes=document.createElementNS('http://www.w3.org/2000/svg','path');
 strokes.setAttribute('d','M14.3 19.5v-1.4c0-2-1.8-3.4-4-3.4H7c-2.2 0-4 1.4-4 3.4v1.4M10.5 8.4a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm9.1 11.1v-1.4c0-1.7-1.3-2.8-2.9-3.1m.1-9.1a2.5 2.5 0 1 1 0 5');
 icon.append(strokes);
 const word=document.createElement('span');word.textContent='Sosyal';
 badge.append(dot,icon,word);summary.append(badge);ui.append(summary);
 const list=document.createElement('div');list.id='kmBrorestPlayers';list.hidden=true;
 list.style.cssText='position:absolute;top:35px;right:0;box-sizing:border-box;width:min(244px,62vw);padding:9px;max-height:min(65vh,330px);overflow:auto;overscroll-behavior:contain;pointer-events:auto;background:#161916f5;border:1px solid #9c835580;border-radius:6px;box-shadow:0 5px 16px #0008;';
 const make=(tag,style='')=>{const e=document.createElement(tag);e.style.cssText=style;return e;};
 const header=make('b','display:block;font-size:13px;color:#f7ead2;margin-bottom:4px');
 const desc=make('p','margin:4px 0 7px;color:#d6c6a9;font-weight:400');
 const controls=make('div','display:grid;gap:5px;grid-template-columns:1fr 1fr;margin-bottom:5px');
 const query=make('input','grid-column:1/-1;min-width:0;width:100%;height:32px;box-sizing:border-box;background:#201d17;color:#f2e3c6;border:1px solid #9c83556b;border-radius:4px;padding:0 5px');
 query.type='search';query.autocomplete='off';
 const scope=make('select','min-width:0;height:32px;color:#f2e3c6;border:1px solid #9c83556b;border-radius:4px;background:#201d17');
 const any=make('option');any.value='all';scope.append(any);
 for(const z of Object.keys(zones)){const o=make('option');o.value=z;scope.append(o);}scope.value='all';
 const party=make('button','min-height:32px;color:#f2e3c6;border:1px solid #9c83556b;border-radius:4px;background:#28221a;cursor:pointer');
 party.type='button'; controls.append(query,scope,party);
 const statusLine=make('div','min-height:16px;color:#d6c6a9'),results=make('div');
 statusLine.setAttribute('role','status');statusLine.setAttribute('aria-live','polite');
 list.append(header,desc,controls,statusLine,results);ui.append(list);document.body.append(ui);
 let drawn='',uiFrame=0,compactSocial=null,paintedState=null,rosterRev=0,view=null;
 const setText=(e,v)=>{if(e.textContent!==v)e.textContent=v;};
 const setAria=(e,v)=>{if(e.getAttribute('aria-label')!==v)e.setAttribute('aria-label',v);};
 const shouldCompact=()=>MODE==='play'&&!!P&&Z?.kind==='dungeon'&&(typeof SET==='undefined'||SET.detailedHUDAsh!==true)&&!cinematic();
 function updateSocialShape(){
  const compact=shouldCompact();if(compact===compactSocial)return false;
  compactSocial=syncAshSocialMode({compact,wasCompact:compactSocial,summary,badge,list,hasFocus:list.contains(document.activeElement)});return true;
 }
 function redraw(){
  updateSocialShape();
  const state=life(),live=state==='live';
  const total=roster.size+1;
  const status=live?total+tr(' çevrimiçi',' online'):state==='offline'?tr('İnternet yok','Offline'):state==='retry'?tr('Yeniden bağlanıyor','Reconnecting'):tr('Bağlanıyor','Connecting');
  const buttonText=compactSocial?(live?String(total):''):live?tr('Sosyal ','Social ')+total:tr('Sosyal','Social');
  if(word.textContent!==buttonText)word.textContent=buttonText;
  if(summary.getAttribute('aria-label')!==tr('Sosyal','Social')+' · Brorest · '+status)summary.setAttribute('aria-label',tr('Sosyal','Social')+' · Brorest · '+status);
  if(summary.title!=='Brorest · '+status)summary.title='Brorest · '+status;
  const online=live?'1':'0';
  if(paintedState!==state){dot.style.backgroundColor=live?'#6ed58b':state==='offline'?'#cb8870':'#a69c88';dot.style.boxShadow=live?'0 0 6px #6ed58b66':'none';dot.dataset.online=online;paintedState=state;}
  if(list.hidden)return;
  const self=MODE==='play'&&P?(town()?'town':'instance'):'menu',myName=self==='menu'?'':P?.name||'',myCls=P?.cls,myLvl=P?.lvl,lang=tr('tr','en');
  /* Cache only the derived open-list view. Membership, poses and transport
     remain authoritative in roster; locale and own row invalidate eagerly. */
  if(!view||view.rev!==rosterRev||view.size!==roster.size||view.self!==self||view.n!==myName||view.c!==myCls||view.l!==myLvl||view.lang!==lang||view.state!==state||view.mode!==MODE){
   const counts={town:0,instance:0,menu:0};counts[self]++;
   for(const r of roster.values())counts[r.zone]++;
   view={rev:rosterRev,size:roster.size,self,n:myName,c:myCls,l:myLvl,lang,state,mode:MODE,counts,q:null,choice:null};
  }
  if(view.q===''&&!query.value.trim()&&view.choice===scope.value)return;
  const counts=view.counts;
  setText(header,'Brorest · '+status);
  setText(desc,tr('Kasaba ortak. Mahzenler parti kurana kadar özeldir.','Town is shared. Dungeons stay private until you join a party.'));
  const place=tr('Oyuncu veya sınıf ara','Find a player or class');if(query.placeholder!==place)query.placeholder=place;setAria(query,place);
  setAria(scope,tr('Bölgeye göre filtrele','Filter by area'));setText(any,tr('Tüm bölgeler','All areas'));
  for(const o of scope.options)if(o!==any)setText(o,tr(...zones[o.value])+(live?' · '+counts[o.value]:''));
  setText(party,tr('Parti','Party'));if(party.disabled!==(MODE!=='play'))party.disabled=MODE!=='play';
  const q=fold(query.value.trim()), choice=scope.value;
  view.q=q;view.choice=choice;
  const rows=live?[{n:myName,c:myCls,l:myLvl,zone:self,me:true},...roster.values()]
   .filter(r=>(choice==='all'||choice===r.zone)&&(!q||fold((r.n||'')+' '+classLabel(r.c)+' '+(r.me?tr('Sen','You'):'')).includes(q)))
   .sort((a,b)=>rank[a.zone]-rank[b.zone]||Number(!!b.me)-Number(!!a.me)||(a.n||'').localeCompare(b.n||'','tr')):[];
  const note=!live?tr('Durum doğrulanana kadar oyuncu listesi gösterilmez.','Roster appears after the connection is verified.'):
   rows.length?rows.length+tr(' oyuncu gösteriliyor',' players shown'):tr('Bu aramada oyuncu yok.','No players match.');
  if(statusLine.textContent!==note)statusLine.textContent=note;
  const sig=JSON.stringify([live,rows.map(r=>[r.zone,r.n||'',r.c||'',r.l||0,!!r.me]),tr('tr','en')]);
  if(sig===drawn)return;drawn=sig;
  const frag=document.createDocumentFragment();let zone='';
  for(const r of rows){
   if(r.zone!==zone){zone=r.zone;const h=make('b','display:block;padding:6px 0 3px;border-top:1px solid #a591624b;color:#e4cca0');h.textContent=tr(...zones[zone]);frag.append(h);}
   const row=make('div','padding:3px 0;overflow-wrap:anywhere'),n=make('b');
   n.textContent=r.me?(r.n?r.n+' · ':'')+tr('Sen','You'):r.n||tr('Gezgin','Traveler');row.append(n);
   const info=make('div','opacity:.78');
   info.textContent=[classLabel(r.c),Number.isInteger(r.l)?tr('Sv ','Lv ')+r.l:''].filter(Boolean).join(' · ');
   if(info.textContent)row.append(info);frag.append(row);
  }
  results.replaceChildren(frag);
 }
 function queueDraw(){if(!uiFrame)uiFrame=requestAnimationFrame(()=>{uiFrame=0;redraw();});}
 function openSocial(open){list.hidden=!open;summary.setAttribute('aria-expanded',String(open));redraw();}
 summary.addEventListener('click',()=>openSocial(list.hidden));
 query.addEventListener('input',queueDraw);scope.addEventListener('change',queueDraw);
 party.addEventListener('click',()=>{if(MODE==='play'){openSocial(false);hubOpen26('net');}});
 document.addEventListener('pointerdown',e=>{if(!list.hidden&&!ui.contains(e.target))openSocial(false);});
 ui.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();openSocial(false);summary.focus();}});
 redraw();
 function remove(i){brorestDrop(i,avatars);}
 let ghostUntil=0;
 function holdRemote(){if(connected)ghostUntil=performance.now()+1600;connected=false;}
 function expireRemote(now){if(ghostUntil&&now>=ghostUntil){ghostUntil=0;if(!connected)for(const i in avatars)remove(i);}}
 function setRow(q){
  if(!q||!ident(q.i)||q.i===myId||!validZone(q.zone))return false;
  const n=typeof q.n==='string'?q.n.slice(0,64):'',c=typeof q.c==='string'&&Object.hasOwn(CLASSES,q.c)?q.c:'',l=Number.isInteger(q.l)&&q.l>=1&&q.l<=999?q.l:null;
  const prior=roster.get(q.i);if(prior&&prior.n===n&&prior.c===c&&prior.l===l&&prior.zone===q.zone)return false;
  roster.set(q.i,{i:q.i,n,c,l,zone:q.zone});rosterRev++;
  if(q.zone!=='town')remove(q.i);return true;
 }
 function usePose(q){
  if(!q||!ident(q.i)||q.i===myId||!Object.hasOwn(CLASSES,q.c)||q.zone!=='town'||q.release!==release||!town())return;
  if(!Number.isFinite(q.x)||!Number.isFinite(q.z)||!Number.isSafeInteger(q.s))return;
  if(partyHas(q.i)){remove(q.i);return;}
  const distance=Math.hypot(q.x-P.x,q.z-P.z);
  if(!AshSync.within(distance,!!avatars[q.i])){remove(q.i);return;}
  if(!avatars[q.i]&&avatarLimit()){
   let far=null,dist=-Infinity;for(const i in avatars){const a=avatars[i],d=Math.hypot(a.x-P.x,a.z-P.z);if(!far||d>dist){far=a;dist=d;}}
   if(distance+2>=dist)return;
   remove(far.i);
  }
  const current=avatars[q.i];if(current&&(q.s<=current.s))return;
  brorestReceive(null,{...q,zk:'town'},avatars);

 }
 function receive(e){
  const source=e.currentTarget;
  if(source!==socket&&source!==pending||typeof e.data!=='string'||e.data.length>150000)return;
  let m;try{m=JSON.parse(e.data);}catch{return;}
  if(!m||typeof m!=='object')return;
  if(m.k==='snapshot'&&ident(m.i)&&Array.isArray(m.rows)&&m.rows.length<=100&&Array.isArray(m.poses)&&m.poses.length<=20){
   if(source===pending){const old=socket;socket=source;pending=null;pendingAt=0;prev='';sentZone='';last=0;renew=performance.now()+270000;
    if(old&&old!==source&&old.readyState===1)old.close(1000,'renew');
   }
   heard=performance.now();myId=m.i;connected=true;ghostUntil=0;delay=800;next=0;
   const keep=new Set();for(const q of m.rows)if(q&&ident(q.i)&&q.i!==myId&&validZone(q.zone))keep.add(q.i);
   for(const k of roster.keys())if(!keep.has(k)){roster.delete(k);rosterRev++;remove(k);}
   for(const q of m.rows)setRow(q);
   for(const q of m.poses)if(q&&roster.get(q.i)?.zone==='town')usePose(q);
   queueDraw();
  }else if(source===socket&&(m.k==='pose'||m.k==='person')&&m.q&&ident(m.q.i)&&validZone(m.q.zone)){
   heard=performance.now();if(setRow(m.q))queueDraw();if(m.k==='pose')usePose(m.q);
  }else if(source===socket&&m.k==='gone'&&ident(m.i)){
   heard=performance.now();if(roster.delete(m.i)){rosterRev++;remove(m.i);queueDraw();}
  }
 }
 function clear(){
  connected=false;ghostUntil=0;myId='';roster.clear();prev='';sentZone='';last=0;for(const i in avatars)remove(i);queueDraw();
 }
 // Detach before close: native WebSocket close events are asynchronous. An
 // old event must not reset backoff or clear a newer verified connection.
 function detach(reason){
  const old=socket,opening=pending;socket=null;pending=null;pendingAt=0;renew=0;
  for(const s of [old,opening])if(s&&s.readyState<2)try{s.close(1000,reason);}catch{}
 }
 function fail(){
  next=performance.now()+delay+Math.floor(Math.random()*250);delay=Math.min(16000,delay*2);
 }
 function connect(replace=false){
  if(pending||socket&&!replace||document.hidden||navigator.onLine===false)return;
  const u=new URL('/api/brorest',location.href);u.protocol=u.protocol==='https:'?'wss:':'ws:';
  try{
   const s=new WebSocket(u);pending=s;pendingAt=performance.now();
   s.addEventListener('message',receive);
   s.addEventListener('close',e=>{
    if(pending===s){pending=null;pendingAt=0;renew=performance.now()+16000;if(!socket)holdRemote();}
    else if(s===socket){socket=null;if(!(pending&&e.reason==='replaced'))holdRemote();}
    else return;
    fail();queueDraw();
   });
  }catch{fail();}
 }

 function send(){
  const now=performance.now();if(document.hidden||navigator.onLine===false)return;
  if(pending&&now-pendingAt>10000){const old=pending;pending=null;pendingAt=0;if(!socket){holdRemote();queueDraw();}try{old.close();}catch{}fail();renew=now+16000;}
  if(!socket&&now>=next)connect();
  if(socket?.readyState!==1)return;
  if(connected&&now-heard>9000){socket.close(1000,'stale');return;}
  if(renew&&now>=renew&&now>=next)connect(true);
  const play=MODE==='play'&&P&&CLASSES[P.cls]&&!cinematic();
  const zone=play?(town()?'town':'instance'):'menu',zoneChanged=zone!==sentZone;
  if(zone!=='town')for(const i in avatars)remove(i);
  if(!zoneChanged&&now-last<(zone==='town'?120:350)){/* source(false) advances action stamps even if wire throttles; preserve the transition. */if(zone==='town')AshSync.source(P,'town',false);return;}
  const state=!play?{zone}:{zone,n:P.name,c:P.cls,l:P.lvl};
  if(state.zone==='town'){
   const v=P.rig?.vA;
   Object.assign(state,{release,x:round(P.x),z:round(P.z),f:round(face(P.rig?.yaw?.rotation.y??P.face)),y:round(Math.max(0,P.rig?.root.position.y||0)),
    a:P.act,as:P.actStamp||0,t:P.act?Math.min(1,Math.max(0,(P.actT||0)/(P.actDur||1))):0,d:P.actDur||.45,h:Math.min(1,Math.max(0,P.hp/(ST.maxHp||1))),
    ro:P.roll>0?Math.max(0,Math.min(1,1-P.roll/.34)):0,w:P.whirl?1:0,dead:P.dead?1:0,va:v?v.n+'|'+round(v.d)+'|'+(P.rig.vAs||0):'',
    lk:netLook(),gear:(P.eq?.armor?1:0)+(P.eq?.helm?2:0)+(P.eq?.gloves?4:0)+(P.eq?.boots?8:0)+(P.eq?.weapon?16:0)+(P.eq?.belt?32:0)+(P.eq?.amulet?64:0)+(P.eq?.armor?.il===1&&P.eq.armor.rar===0?128:0)});
  }
  if(state.zone==='town'){state.mt=AshSync.source(P,'town',false).mt;}
  const sig=JSON.stringify(state);
  if(!zoneChanged&&sig===prev){let others=false;if(zone==='town')for(const r of roster.values())if(r.zone==='town'){others=true;break;}
   if(now-last<(others?420:zone==='town'?850:2600))return;}
  if(socket.bufferedAmount>(zoneChanged?48000:18000)){if(zoneChanged&&now-last>1600)try{socket.close(1000,'stale');}catch{}return;}
  if(state.zone==='town'){Object.assign(state,AshSync.source(P,'town'));state.ts=Math.round(now*10)/10;}
  /* The motion source/timestamp mutates town packets after the signature.
     Menu/instance state with ordinary primitive fields is already the wire. */
  const plainWire=zone==='menu'||(zone==='instance'&&typeof state.n==='string'&&typeof state.c==='string'&&Number.isFinite(state.l));
  try{socket.send(plainWire?sig:JSON.stringify(state));}catch{try{socket.close(1000,'stale');}catch{}return;}
  prev=sig;last=now;sentZone=state.zone;if(zoneChanged)queueDraw();
 }
 function paint(dt){
  if(updateSocialShape())queueDraw();
  if(!town()){for(const i in avatars)remove(i);return;}
  const now=performance.now();expireRemote(now);
  let avatarCount=0;for(const i in avatars)if(++avatarCount>=2)break;
  if(avatarCount)try{
   /* A lone avatar is cheaper with the direct check; with no party IDs
      an indexed paint avoids even the per-avatar lookup. */
   if(avatarCount>1)for(const k in NET.remote)if(Object.hasOwn(NET.remote,k)){const r=NET.remote[k],id=r?.brorestId;if(typeof id==='string')paintPartyIds.set(id,paintPartyIds.has(id)?null:r);}
   const indexed=paintPartyIds.size>0;
   for(const i in avatars){const a=avatars[i];
    if(now-a.t>8000||!AshSync.within(Math.hypot(a.tx-P.x,a.tz-P.z),true)||(avatarCount===1?partyHas(a.i):indexed&&partyAtPaint(a.i)))remove(a.i);}
  }finally{if(avatarCount>1)paintPartyIds.clear();}
  if(connected)brorestRender(dt,avatars);
  for(const k in NET.remote)if(Object.hasOwn(NET.remote,k)){const p=NET.remote[k];
   if(p?.brorestId&&avatars[p.brorestId]?.rig?.root?.visible&&p.rig?.root){
    if(p.rig.root.visible!==false)p.rig.root.visible=false;if(p.el&&p.el.style.display!=='none')p.el.style.display='none';}}
 }
 // Private party members keep their normal co-op avatar; suppress duplicate town avatar by the same connection ID, never by nickname.
 const oldCast=bcast,oldPS=netPS;
 bcast=function(m,...args){return oldCast(m?.k==='ps'&&myId?{...m,bri:myId}:m,...args);};
 netPS=function(p,m){
  const prior=m&&NET.remote[m.i],stamp=m?.s,oldStamp=prior?.s;
  /* Same stale window as the underlying netPS. It may reject a pose while
     returning normally; a rejected pose must not replace the identity. */
  const stale=stamp!=null&&oldStamp!=null&&stamp<=oldStamp&&oldStamp-stamp<5000;
  const result=oldPS(p,m);if(!stale&&m?.i!==NET.pid&&ident(m?.bri)&&NET.remote[m.i])NET.remote[m.i].brorestId=m.bri;return result;};
 XTICK.push(dt=>{if(P&&(NET.peers.some(p=>p.open)||town()&&connected&&hasAvatars()))AshSync.localFx(P,zoneKey());});
 XTICK.push(paint);timer=setInterval(send,120);send();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){next=0;send();queueDraw();}});
 window.addEventListener('offline',()=>{holdRemote();detach('stale');queueDraw();});
 window.addEventListener('online',()=>{next=0;delay=800;send();queueDraw();});
 window.addEventListener('pagehide',()=>{if(timer)clearInterval(timer);timer=0;detach('left');clear();next=0;delay=800;});
 window.addEventListener('pageshow',e=>{if(e.persisted){if(!timer)timer=setInterval(send,120);next=0;delay=800;send();queueDraw();}});
}
