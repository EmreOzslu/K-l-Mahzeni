const classes=new Set(['sovalye','cadi','bekci','avci','arbalet','rahibe','dansci','rahip']);
const colorKeys=['col','skin','eye','cloak','hood','pads','helm','helmE','gloves','boots','beltC','amulet','wc'];
const weapon=new Set('sword axe mace staff wand dagger greatsword bow crossbow spear scythe blade hammer flail shield rapier katana fist'.split(' '));
const bounded=(n,l,h)=>typeof n==='number'&&Number.isFinite(n)&&n>=l&&n<=h;
const flag=v=>v===1?1:0;
const text=(v,n)=>typeof v==='string'?Array.from(v.replace(/[\p{C}]/gu,'').trim()).slice(0,n).join(''):'';
export function cleanPresence(m){
 if(!m||typeof m!=='object'||Array.isArray(m))return;
 if(m.zone==='menu')return {zone:'menu'};
 if(!['town','instance'].includes(m.zone)||!classes.has(m.c))return;
 const out={zone:m.zone,n:text(m.n,28)||'Gezgin',c:m.c,l:bounded(m.l,1,999)?Math.floor(m.l):1};
 if(m.zone!=='town')return out;
 if(!bounded(m.x,-512,512)||!bounded(m.z,-512,512)||!bounded(m.f,-7,7))return;
 const lk={}; if(m.lk&&typeof m.lk==='object'){
  for(const k of colorKeys)if(bounded(m.lk[k],0,0xffffff))lk[k]=Math.floor(m.lk[k]);
  if(weapon.has(m.lk.wm))lk.wm=m.lk.wm;
  if(['horn','crest'].includes(m.lk.helmS))lk.helmS=m.lk.helmS;
  if(m.lk.padsBig===true)lk.padsBig=true;
 }
 const action=(typeof m.a==='string'&&/^[a-zA-Z0-9_]{1,32}$/.test(m.a))?m.a:null;
 const va=typeof m.va==='string'&&/^[a-zA-Z0-9_]{1,36}\|[0-9.]{1,8}\|[0-9]{1,12}$/.test(m.va)?m.va:'';
 Object.assign(out,{release:typeof m.release==='string'&&/^[a-f0-9]{40}$/.test(m.release)?m.release:'',x:m.x,z:m.z,f:m.f,y:bounded(m.y,0,8)?m.y:0,h:bounded(m.h,0,1)?m.h:1,lk,a:action,va,
   as:bounded(m.as,0,1e12)?m.as:0,t:bounded(m.t,0,1)?m.t:0,d:bounded(m.d,.05,8)?m.d:.45,
   ro:bounded(m.ro,0,1)?m.ro:0,w:flag(m.w),dead:flag(m.dead),gear:bounded(m.gear,0,255)?m.gear|0:0});
 if(Array.isArray(m.mt)&&m.mt.length===5&&Number.isInteger(m.mt[0])&&bounded(m.mt[0],0,5)&&Number.isSafeInteger(m.mt[1])&&bounded(m.mt[1],0,2147483647)&&bounded(m.mt[2],0,1)&&bounded(m.mt[3],.08,2)&&bounded(m.mt[4],0,1))out.mt=m.mt;
 if(bounded(m.ts,0,2147483647))out.ts=m.ts;
 if(bounded(m.gb,0,255))out.gb=m.gb|0;
 if(Array.isArray(m.pg)&&m.pg.length===3&&m.pg.every(n=>bounded(n,-3,3)))out.pg=m.pg;
 if(Array.isArray(m.pose)&&m.pose.length>=16&&m.pose.length<=600&&m.pose.length%4===0&&m.pose.every(x=>Number.isInteger(x)&&bounded(x,-2047,2047)))out.pose=m.pose;
 return out;
}
const TTL=12000, CAP=100;
export class BrorestPresence {
 constructor(ctx){this.ctx=ctx;this.poses=new Map();this.retained=new Map();}
 sockets(){return this.ctx.getWebSockets();}
 near(a,b){return a.state&&b.state&&a.zone==='town'&&b.zone==='town'&&Math.hypot(a.state.x-b.state.x,a.state.z-b.state.z)<=58;}
 send(ws,o){try{ws.send(JSON.stringify(o));}catch{}}
 active(ws,now){const a=ws.deserializeAttachment();return a&&a.exp>now&&now-a.last<TTL?a:null;}
 publish(ws,a,changed){
  const now=Date.now();
  for(const peer of this.sockets()){
   if(peer===ws)continue;
   const p=this.active(peer,now);if(!p)continue;
   if(this.near(p,a)){
    const q={...a.state,pose:this.poses.get(a.id),i:a.id,s:a.seq};
    this.send(peer,{k:'pose',q});continue;
   }
   if(changed)this.send(peer,{k:'person',q:this.public(a)});
  }
 }
 public(a){const {n,c,l}=a.state||{};return {i:a.id,zone:a.zone,n,c,l};}
 snapshot(ws,a){
  const rows=[],poses=[],now=Date.now();
  for(const peer of this.sockets()){
   if(peer===ws)continue;const p=this.active(peer,now);if(!p)continue;
   rows.push(this.public(p));
   if(this.near(a,p))poses.push({...p.state,pose:this.poses.get(p.id),i:p.id,s:p.seq});
  }
  for(const v of this.retained.values()){
   if(rows.length>=CAP)break;
   if(now-v.left<=6500&&v.state.id!==a.id)rows.push(this.public(v.state));
  }
  poses.sort((p,q)=>Math.hypot(p.x-a.state.x,p.z-a.state.z)-Math.hypot(q.x-a.state.x,q.z-a.state.z));
  this.send(ws,{k:'snapshot',i:a.id,rows,poses:poses.slice(0,20)});
 }
 gone(ws,a){if(!a)return;this.poses.delete(a.id);for(const peer of this.sockets())if(peer!==ws&&this.active(peer,Date.now()))this.send(peer,{k:'gone',i:a.id});}
 async fetch(req){
  const key=req.headers.get('x-brorest-private-id'), exp=Number(req.headers.get('x-brorest-lease'));
  if(req.headers.get('Upgrade')?.toLowerCase()!=='websocket'||!key||!Number.isFinite(exp)||exp<=Date.now())return new Response(null,{status:403});
  const now=Date.now(),all=this.sockets();
  // Expire before looking up a returning player. Never revive an old pose.
  this.prune(now);
  let last=this.retained.get(key)?.state;

  for(const ws of all){
   const a=ws.deserializeAttachment();
   if(a?.key===key){
    if(now-a.last<TTL)last=a;
    ws.serializeAttachment(null);try{ws.close(1000,'replaced');}catch{}
   }else if(!this.active(ws,now)){
    this.gone(ws,a);ws.serializeAttachment(null);try{ws.close(1000,'stale');}catch{}
   }
  }
  if(all.filter(ws=>this.active(ws,now)).length>=CAP)return new Response(null,{status:503});
  const [client,ws]=Object.values(new WebSocketPair());
  const a=last?{...last,key,exp,last:now,lastSnap:0}:{key,id:crypto.randomUUID(),exp,last:now,zone:'menu',seq:0};
  this.retained.delete(key);
  this.ctx.acceptWebSocket(ws);ws.serializeAttachment(a);
  this.snapshot(ws,a);this.publish(ws,a,true);
  return new Response(null,{status:101,webSocket:client});
 }
 prune(now){
  for(const [key,v] of this.retained)if(now-v.left>6500){
   this.retained.delete(key);this.gone(null,v.state);
  }
 }
 webSocketMessage(ws,message){
  const a=ws.deserializeAttachment(), now=Date.now();if(!a)return;
  if(now>=a.exp){this.webSocketClose(ws,1000,'renew');ws.close(1000,'renew');return;}
  if(typeof message!=='string'||message.length>5520||now-a.last<70&&a.seq>0)return;
  let m;try{m=cleanPresence(JSON.parse(message));}catch{return;}if(!m)return;
  const changed=a.zone!==m.zone||a.state?.n!==m.n||a.state?.c!==m.c||a.state?.l!==m.l,zone=a.zone!==m.zone;
  a.last=now;a.zone=m.zone;
  if(m.pose)this.poses.set(a.id,m.pose);else this.poses.delete(a.id);
  delete m.pose;a.state=m;a.seq++;
  ws.serializeAttachment(a);
  if(zone||a.seq===1||now-(a.lastSnap||0)>2500){this.prune(now);a.lastSnap=now;ws.serializeAttachment(a);this.snapshot(ws,a);}
  this.publish(ws,a,changed);
 }
 webSocketClose(ws,code,reason){
  const a=ws.deserializeAttachment();if(!a)return;ws.serializeAttachment(null);
  if(reason==='renew'||reason==='stale'||code===1006){
   this.prune(Date.now());
   if(this.retained.size>=CAP){const k=this.retained.keys().next().value;this.gone(null,this.retained.get(k).state);this.retained.delete(k);}
   this.retained.set(a.key,{state:a,left:Date.now()});
   return;
  }
  this.gone(ws,a);
 }
 webSocketError(ws){this.webSocketClose(ws);try{ws.close(1011,'disconnected');}catch{}}
}
