// Private web beta only. Roster and avatars never enter NET.remote or party mechanics.
{
 const avatars=Object.create(null), roster=new Map(), names={sovalye:'Kül Şövalyesi',cadi:'Fırtına Cadısı'};
 let socket=null, myId='', connected=false, last=0, next=0, delay=800, opened=0, pending=null, timer=0, prev='', renew=0, heard=0;
 const release=document.querySelector('meta[name=km-release]')?.content||'';
 const zones={menu:'Menüde',town:'Kül Kalesi',instance:'Mahzende / ayrı oturum'};
 const face=n=>Number.isFinite(n)?Math.atan2(Math.sin(n),Math.cos(n)):0;
 const round=n=>Math.round((Number.isFinite(n)?n:0)*100)/100;
 const cinematic=()=>document.body.classList.contains('cin27')||document.body.classList.contains('shipTake176');
 const town=()=>MODE==='play'&&P&&Z?.kind==='town'&&!cinematic();
 const partyHas=i=>Object.values(NET.remote).some(r=>r.brorestId===i&&r.zk==='town'&&r.rig?.root.parent&&performance.now()-r.t<2000);
 const ident=s=>typeof s==='string'&&/^[a-f0-9-]{36}$/.test(s);
 const ui=document.createElement('section');ui.id='kmBrorestRoster';
 ui.style.cssText='position:fixed;top:max(0px,calc(env(safe-area-inset-top) - 5.5px));right:calc(max(8px,env(safe-area-inset-right)) + clamp(68px,17vmin,116px) + 12.9px);z-index:94;pointer-events:none;width:86px;color:#e9dfca;font:600 11px/1.35 system-ui,sans-serif;';
 const summary=document.createElement('button');summary.id='kmBrorestToggle';summary.type='button';
 summary.setAttribute('aria-expanded','false');summary.setAttribute('aria-controls','kmBrorestPlayers');
 summary.style.cssText='display:grid;place-items:center;width:86px;height:44px;padding:0;cursor:pointer;user-select:none;pointer-events:auto;color:inherit;background:transparent;border:0;font:inherit;';
 const badge=document.createElement('span');badge.id='kmBrorestBadge';
 badge.style.cssText='opacity:.85;box-sizing:border-box;width:86px;height:22px;border:1px solid #9c83556b;border-radius:6px;background:#161916ee;display:flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;box-shadow:0 2px 9px #0006;pointer-events:none;';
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
 list.style.cssText='position:absolute;top:41px;right:0;box-sizing:border-box;width:min(162px,48vw);padding:7px 9px;max-height:min(37vh,188px);overflow:auto;overscroll-behavior:contain;pointer-events:auto;background:#161916f5;border:1px solid #9c835580;border-radius:6px;box-shadow:0 5px 16px #0008;';
 ui.append(list);document.body.append(ui);
 function redraw(){
  const status=connected?(roster.size+1)+' çevrimiçi':'Bağlanıyor';
  summary.setAttribute('aria-label','Sosyal · Brorest · '+status);summary.title='Brorest · '+status;
  dot.style.backgroundColor=connected?'#6ed58b':'#a69c88';
  dot.style.boxShadow=connected?'0 0 6px #6ed58b66':'none';dot.dataset.online=connected?'1':'0';
  if(list.hidden)return;list.replaceChildren();
  const heading=document.createElement('b');heading.textContent='Brorest · '+status;list.append(heading);
  if(!connected){const note=document.createElement('div');note.textContent='Çevrimiçi durum henüz doğrulanmadı.';list.append(note);return;}
  const me=document.createElement('div');me.textContent='Sen';list.append(me);
  for(const r of [...roster.values()].sort((a,b)=>(a.zone!=='town')-(b.zone!=='town')||(a.n||'').localeCompare(b.n||'','tr'))){
   const row=document.createElement('div');row.style.cssText='padding:4px 0;border-top:1px solid #a5916235;overflow-wrap:anywhere';
   const name=document.createElement('b');name.textContent=r.n||'Gezgin';row.append(name);
   const info=document.createElement('div');info.style.opacity='.78';info.textContent=[names[r.c]||CLASSES[r.c]?.n,zones[r.zone]||zones.menu].filter(Boolean).join(' · ');row.append(info);list.append(row);
  }
 }
 function openSocial(open){list.hidden=!open;summary.setAttribute('aria-expanded',String(open));redraw();}
 summary.addEventListener('click',()=>openSocial(list.hidden));
 document.addEventListener('pointerdown',e=>{if(!list.hidden&&!ui.contains(e.target))openSocial(false);});
 ui.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();openSocial(false);summary.focus();}});
 redraw();
 function remove(i){brorestDrop(i,avatars);}
 function setRow(q){
  if(!q||!ident(q.i)||q.i===myId||!Object.hasOwn(zones,q.zone))return false;
  const prior=roster.get(q.i);if(prior&&['n','c','l','zone'].every(k=>prior[k]===q[k]))return false;
  roster.set(q.i,{i:q.i,n:q.n,c:q.c,l:q.l,zone:q.zone});
  if(q.zone!=='town')remove(q.i);return true;
 }
 function usePose(q){
  if(!q||!ident(q.i)||q.i===myId||!CLASSES[q.c]||q.release!==release||!town())return;
  if(partyHas(q.i)){remove(q.i);return;}
  if(!AshSync.within(Math.hypot(q.x-P.x,q.z-P.z),!!avatars[q.i])){remove(q.i);return;}
  if(!avatars[q.i]&&Object.keys(avatars).length>=18){
   const far=Object.values(avatars).sort((a,b)=>Math.hypot(b.x-P.x,b.z-P.z)-Math.hypot(a.x-P.x,a.z-P.z))[0];
   if(Math.hypot(q.x-P.x,q.z-P.z)+2>=Math.hypot(far.x-P.x,far.z-P.z))return;
   remove(far.i);
  }
  const current=avatars[q.i];if(current&&(q.s<=current.s))return;
  brorestReceive(null,{...q,zk:'town'},avatars);

 }
 function receive(e){
  if(e.currentTarget!==socket)return;
  let m;try{m=JSON.parse(e.data);}catch{return;}
  heard=performance.now();
  if(m.k==='snapshot'&&ident(m.i)){
   myId=m.i;connected=true;delay=800;const keep=new Set(m.rows.map(q=>q.i));
   let change=false;for(const k of roster.keys())if(!keep.has(k)){roster.delete(k);change=true;}
   for(const q of m.rows)change=setRow(q)||change;
   for(const q of m.poses)usePose(q);
   if(change||!opened)redraw();opened=1;
  }else if(m.k==='pose'){if(setRow(m.q))redraw();usePose(m.q);}
  else if(m.k==='person'){if(setRow(m.q))redraw();}
  else if(m.k==='gone'){if(roster.delete(m.i)){remove(m.i);redraw();}}
 }
 function clear(){
  connected=false;myId='';opened=0;roster.clear();prev='';last=0;for(const i in avatars)remove(i);redraw();
 }
 function connect(replace=false){
  if(pending||socket&&!replace||document.hidden)return;
  const u=new URL('/api/brorest',location.href);u.protocol=u.protocol==='https:'?'wss:':'ws:';
  try{
   const s=new WebSocket(u);pending=s;
   s.addEventListener('open',()=>{
    if(pending!==s)return;const old=socket;pending=null;socket=s;prev='';last=0;
    next=0;renew=performance.now()+270000;heard=performance.now();
    if(old&&old!==s&&old.readyState===1)old.close(1000,'renew');
   });
   s.addEventListener('message',receive);
   s.addEventListener('close',()=>{
    if(pending===s)pending=null;
    else if(s===socket){socket=null;connected=false;opened=0;redraw();}
    else return;
    next=performance.now()+delay+Math.floor(Math.random()*250);delay=Math.min(16000,delay*2);
   });
  }catch{next=performance.now()+Math.min(16000,delay*=2);}
 }

 function send(){
  const now=performance.now();if(document.hidden)return;
  if(!socket&&now>=next)connect();
  if(socket?.readyState!==1)return;
  if(connected&&heard&&now-heard>9000){socket.close(1000,'stale');return;}
  if(renew&&now>=renew&&now>=next)connect(true);
  const play=MODE==='play'&&P&&CLASSES[P.cls]&&!cinematic();
  const state=!play?{zone:'menu'}:{zone:town()?'town':'instance',n:P.name,c:P.cls,l:P.lvl};
  if(state.zone!=='town')for(const i in avatars)remove(i);
  if(state.zone==='town'){
   const v=P.rig?.vA;
   Object.assign(state,{release,x:round(P.x),z:round(P.z),f:round(face(P.rig?.yaw?.rotation.y??P.face)),y:round(Math.max(0,P.rig?.root.position.y||0)),
    a:P.act,as:P.actStamp||0,t:P.act?Math.min(1,Math.max(0,(P.actT||0)/(P.actDur||1))):0,d:P.actDur||.45,h:Math.min(1,Math.max(0,P.hp/(ST.maxHp||1))),
    ro:P.roll>0?Math.max(0,Math.min(1,1-P.roll/.34)):0,w:P.whirl?1:0,dead:P.dead?1:0,va:v?v.n+'|'+round(v.d)+'|'+(P.rig.vAs||0):'',
    lk:netLook(),gear:['armor','helm','gloves','boots','weapon','belt','amulet'].reduce((n,k,i)=>n+(P.eq?.[k]?1<<i:0),0)+(P.eq?.armor?.il===1&&P.eq.armor.rar===0?128:0)});
  }
  if(state.zone==='town'){state.mt=AshSync.source(P,'town',false).mt;}
  const sig=JSON.stringify(state), others=state.zone==='town'&&[...roster.values()].some(r=>r.zone==='town');
  if(now-last<(state.zone==='town'?120:350)||sig===prev&&!others&&now-last<(state.zone==='town'?850:2600))return;
  if(socket.bufferedAmount>18000)return;
  if(state.zone==='town'){Object.assign(state,AshSync.source(P,'town'));state.ts=Math.round(now*10)/10;}
  socket.send(JSON.stringify(state));prev=sig;last=now;
 }
 function paint(dt){
  if(!town()){for(const i in avatars)remove(i);return;}
  const now=performance.now();
  for(const a of Object.values(avatars)){
   if(now-a.t>8000||!AshSync.within(Math.hypot(a.tx-P.x,a.tz-P.z),true)||partyHas(a.i))remove(a.i);
  }
  brorestRender(dt,avatars);
  for(const p of Object.values(NET.remote))if(p.brorestId&&avatars[p.brorestId]?.rig?.root.visible&&p.rig){p.rig.root.visible=false;if(p.el)p.el.style.display='none';}
 }
 // Private party members keep their normal co-op avatar; suppress duplicate town avatar by the same connection ID, never by nickname.
 const oldCast=bcast,oldPS=netPS;
 bcast=function(m,...args){return oldCast(m?.k==='ps'&&myId?{...m,bri:myId}:m,...args);};
 netPS=function(p,m){const result=oldPS(p,m);if(ident(m?.bri)&&NET.remote[m.i])NET.remote[m.i].brorestId=m.bri;return result;};
 XTICK.push(dt=>{if(P&&(NET.peers.some(p=>p.open)||town()&&connected&&Object.keys(avatars).length))AshSync.localFx(P,zoneKey());});
 XTICK.push(paint);timer=setInterval(send,120);send();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){next=0;send();}});
 window.addEventListener('pagehide',()=>{clearInterval(timer);pending?.close(1000,'left');socket?.close(1000,'left');clear();});
 window.addEventListener('pageshow',e=>{if(e.persisted){timer=setInterval(send,120);next=0;send();}});
}
