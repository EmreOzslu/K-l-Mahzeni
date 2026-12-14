// Private web beta only. Roster and avatars never enter NET.remote or party mechanics.
{
 const avatars=Object.create(null), roster=new Map(), names={sovalye:'Kül Şövalyesi',cadi:'Fırtına Cadısı'};
 let socket=null, myId='', connected=false, last=0, next=0, delay=800, opened=0, timer=0, prev='', renew=0, heard=0;
 const release=document.querySelector('meta[name=km-release]')?.content||'';
 const zones={menu:'Menüde',town:'Kül Kalesi',instance:'Mahzende / ayrı oturum'};
 const face=n=>Number.isFinite(n)?Math.atan2(Math.sin(n),Math.cos(n)):0;
 const round=n=>Math.round((Number.isFinite(n)?n:0)*100)/100;
 const cinematic=()=>document.body.classList.contains('cin27')||document.body.classList.contains('shipTake176');
 const town=()=>MODE==='play'&&P&&Z?.kind==='town'&&!cinematic();
 const ident=s=>typeof s==='string'&&/^[a-f0-9-]{36}$/.test(s);
 const ui=document.createElement('section');ui.id='kmBrorestRoster';
 ui.style.cssText='position:fixed;top:max(8px,env(safe-area-inset-top));right:calc(max(8px,env(safe-area-inset-right)) + clamp(68px,17vmin,116px));z-index:94;display:block;pointer-events:auto;max-width:min(270px,49vw);color:#e9dfca;background:#161916e8;border:1px solid #9c83556b;border-radius:6px;font:600 11px/1.35 system-ui,sans-serif;box-shadow:0 3px 16px #0005;';
 const summary=document.createElement('button');summary.type='button';summary.setAttribute('aria-expanded','false');summary.setAttribute('aria-controls','kmBrorestPlayers');summary.style.cssText='display:block;min-height:34px;padding:5px 9px;cursor:pointer;user-select:none;pointer-events:auto;color:inherit;background:none;border:0;font:inherit;white-space:nowrap;';ui.append(summary);
 const list=document.createElement('div');list.id='kmBrorestPlayers';list.hidden=true;list.style.cssText='padding:0 8px 7px;max-height:min(37vh,225px);overflow:auto;overscroll-behavior:contain';ui.append(list);
 document.body.append(ui);
 function redraw(){
  summary.textContent=connected?'Brorest · '+(roster.size+1)+' çevrimiçi':'Brorest · Bağlanıyor';
  if(list.hidden)return;list.replaceChildren();
  if(!connected){list.textContent='Çevrimiçi durum henüz doğrulanmadı.';return;}
  const me=document.createElement('div');me.textContent='Sen';list.append(me);
  for(const r of [...roster.values()].sort((a,b)=>(a.zone!=='town')-(b.zone!=='town')||(a.n||'').localeCompare(b.n||'','tr'))){
   const row=document.createElement('div');row.style.cssText='padding:4px 0;border-top:1px solid #a5916235;overflow-wrap:anywhere';
   const name=document.createElement('b');name.textContent=r.n||'Gezgin';row.append(name);
   const info=document.createElement('div');info.style.opacity='.78';info.textContent=[names[r.c]||CLASSES[r.c]?.n,zones[r.zone]||zones.menu].filter(Boolean).join(' · ');row.append(info);list.append(row);
  }
 }
 summary.addEventListener('click',()=>{list.hidden=!list.hidden;summary.setAttribute('aria-expanded',String(!list.hidden));redraw();});redraw();
 function remove(i){brorestDrop(i,avatars);}
 function setRow(q){
  if(!q||!ident(q.i)||q.i===myId||!Object.hasOwn(zones,q.zone))return false;
  const prior=roster.get(q.i);if(prior&&['n','c','l','zone'].every(k=>prior[k]===q[k]))return false;
  roster.set(q.i,{i:q.i,n:q.n,c:q.c,l:q.l,zone:q.zone});
  if(q.zone!=='town')remove(q.i);return true;
 }
 function usePose(q){
  if(!q||!ident(q.i)||q.i===myId||!CLASSES[q.c]||q.release!==release||!town())return;
  if(Object.values(NET.remote).some(r=>r.brorestId===q.i&&performance.now()-r.t<8000)){remove(q.i);return;}
  if(Math.hypot(q.x-P.x,q.z-P.z)>31){remove(q.i);return;}
  if(!avatars[q.i]&&Object.keys(avatars).length>=12){
   const far=Object.values(avatars).sort((a,b)=>Math.hypot(b.x-P.x,b.z-P.z)-Math.hypot(a.x-P.x,a.z-P.z))[0];
   if(Math.hypot(q.x-P.x,q.z-P.z)+2>=Math.hypot(far.x-P.x,far.z-P.z))return;
   remove(far.i);
  }
  const current=avatars[q.i];if(current&&(q.s<=current.s))return;
  brorestReceive(null,{...q,zk:'town'},avatars);
  const a=avatars[q.i];if(!a?.rig)return;
  a.gear=q.gear;
  if(Array.isArray(q.pose)){a.pose=q.pose;a.poseT=performance.now();}
  const r=a.rig;
  if(!r.kg170&&!r.brorestLoad&&typeof KG170!=='undefined'&&KG170.URL[q.c]&&on170()){
   r.brorestLoad=true;load170(q.c,()=>{if(avatars[q.i]?.rig===r)try{att170(r,q.c);}catch{}});
  }
 }
 function receive(e){
  if(e.currentTarget!==socket)return;
  let m;try{m=JSON.parse(e.data);}catch{return;}
  heard=performance.now();
  if(m.k==='snapshot'&&ident(m.i)){
   myId=m.i;connected=true;delay=800;const keep=new Set(m.rows.map(q=>q.i));
   let change=false;for(const k of roster.keys())if(!keep.has(k)){roster.delete(k);remove(k);change=true;}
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
 function connect(){
  if(socket||document.hidden)return;
  const u=new URL('/api/brorest',location.href);u.protocol=u.protocol==='https:'?'wss:':'ws:';
  try{const s=socket=new WebSocket(u);
   s.addEventListener('open',()=>{if(s===socket){next=0;renew=performance.now()+285000;}});
   s.addEventListener('message',receive);
   s.addEventListener('close',()=>{if(s!==socket)return;socket=null;clear();next=performance.now()+delay;delay=Math.min(16000,delay*2);});
  }catch{next=performance.now()+Math.min(16000,delay*=2);}
 }
 function send(){
  const now=performance.now();if(document.hidden)return;
  if(!socket&&now>=next)connect();
  if(socket?.readyState!==1)return;
  if(connected&&heard&&now-heard>9000){socket.close(1000,'stale');return;}
  if(renew&&now>=renew){socket.close(1000,'renew');return;}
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
  const sig=JSON.stringify(state), others=state.zone==='town'&&[...roster.values()].some(r=>r.zone==='town');
  if(now-last<(state.zone==='town'?120:350)||sig===prev&&!others&&now-last<(state.zone==='town'?850:2600))return;
  if(socket.bufferedAmount>18000)return;
  if(state.zone==='town'){const b=P.rig?.kg170?.bones;if(b?.length&&b.length<=150)state.pose=b.flatMap(e=>e.b.quaternion.toArray().map(n=>Math.round(n*2047)));}
  socket.send(JSON.stringify(state));prev=sig;last=now;
 }
 const target=new THREE.Quaternion(), eqNames=['armor','helm','gloves','boots','weapon','belt','amulet'];
 function paint(dt){
  if(!town()){for(const i in avatars)remove(i);return;}
  const now=performance.now();
  for(const a of Object.values(avatars)){
   if(now-a.t>4200||Math.hypot(a.x-P.x,a.z-P.z)>35||Object.values(NET.remote).some(r=>r.brorestId===a.i&&now-r.t<8000))remove(a.i);
  }
  brorestRender(dt,avatars);
  for(const a of Object.values(avatars)){
   const r=a.rig,K=r?.kg170;if(!K||!r.root.visible)continue;
   hide170(r.root,K,r);
   if(K.gearBrorest!==a.gear){
    const e={};eqNames.forEach((k,i)=>{if(a.gear&(1<<i))e[k]={il:k==='armor'&&a.gear&128?1:2,rar:0};});
    look170(K.parts,K.kafes,e,false);K.gearBrorest=a.gear;if(r.weapon)r.weapon.visible=!!e.weapon;
   }
   if(a.pose?.length===K.bones.length*4&&now-a.poseT<1700){
    const mix=1-Math.exp(-dt*22);
    for(let i=0,j=0;i<K.bones.length;i++,j+=4){
     target.set(a.pose[j]/2047,a.pose[j+1]/2047,a.pose[j+2]/2047,a.pose[j+3]/2047).normalize();
     K.bones[i].b.quaternion.slerp(target,mix);
    }
    K.s.updateMatrixWorld(true);
   }
  }
 }
 // Private party members keep their normal co-op avatar; suppress duplicate town avatar by the same connection ID, never by nickname.
 const oldCast=bcast,oldPS=netPS;
 bcast=function(m,...args){return oldCast(m?.k==='ps'&&myId?{...m,bri:myId}:m,...args);};
 netPS=function(p,m){const result=oldPS(p,m);if(ident(m?.bri)&&NET.remote[m.i])NET.remote[m.i].brorestId=m.bri;return result;};
 XTICK.push(paint);timer=setInterval(send,120);send();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){next=0;send();}});
 window.addEventListener('pagehide',()=>{clearInterval(timer);socket?.close(1000,'left');clear();});
 window.addEventListener('pageshow',e=>{if(e.persisted){timer=setInterval(send,120);next=0;send();}});
}
