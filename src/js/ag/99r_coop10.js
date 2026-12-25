/* ================= 1.0.7+ · Co-op etkinlikleri: Lanetli Sunak (çemberde kalan oyuncu sayısıyla hızlanan savunma) ve Kül Yarığı (30 sn gölge akını);
   parti yakınlık bonusu (yakındaki her üye için +%15 tecrübe). Etkinlikler oda sahibinde (ya da tek başına) çalışır; düşmanlar mevcut senkronla konuklara gider ================= */
const COOP10={list:[]};
function partyNear10(x,z,r){let n=P&&!P.dead&&Math.hypot(P.x-x,P.z-z)<r?1:0;if(typeof NET!=='undefined'&&NET.on){const zk=zoneKey();for(const k in NET.remote){const q=NET.remote[k];if(q.zk===zk&&q.alive&&Math.hypot(q.x-x,q.z-z)<r)n++;}}return n;}
function coopMsg10(t,col){try{msg(`<b style="color:${col||'#ffb060'}">${t}</b>`);if(NET.on&&NET.host)bcast({k:'cm10',t,c:col||'#ffb060',zk:zoneKey()});}catch(e){}}
{const _nr=netRecv;netRecv=function(p,m){if(m&&m.k==='cm10'){if(m.zk===zoneKey())try{msg(`<b style="color:${m.c}">${m.t}</b>`);}catch(e){}return true;}return _nr.apply(this,arguments);};}
function coopReward10(x,z,mul){const n=Math.max(1,partyNear10(x,z,14));for(let i=0;i<1+Math.round(mul*(1+n*.5));i++){try{dropItem(makeGear(Math.max(1,Z.alvl||P.lvl),i===0&&mul>=2?3:2),x+R(-1.5,1.5),z+R(-1.5,1.5));}catch(e){}}
 try{dropGold(Math.round((40+P.lvl*12)*mul*n),x,z);dropCur(rollCurrency(),x+R(-1,1),z+R(-1,1));}catch(e){}try{sfx('qdone');}catch(e){}}
EV.altar10=function(z,x,y){const g=new THREE.Group();g.position.set(x,0,y);const M=propMats();mesh(RG.box,M.stoneD,g,0,.45,0,1,.9,1);const gl=mesh(RG.sph,new THREE.MeshBasicMaterial({color:0xff3a5a,transparent:true,opacity:.8}),g,0,1.15,0,.22);z.group.add(g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(3.7,4,56),new THREE.MeshBasicMaterial({color:0xff3a5a,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.06,y);z.group.add(ring);
 const fill=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshBasicMaterial({color:0xff3a5a,transparent:true,opacity:.18,depthWrite:false}));fill.rotation.x=-Math.PI/2;fill.position.set(x,.05,y);fill.scale.setScalar(.01);z.group.add(fill);
 COOP10.list.push({k:'altar',z,x,y,g,gl,ring,fill,p:0,on:false,wave:0,done:false,last:0});z.labels.push({x,y:1.8,z:y,t:'Lanetli Sunak',sub:'çemberde kal, savun'});coopMsg10('⛧ Lanetli Sunak uyandı · partiyle çemberi savun','#ff6a8a');};
EV.breach10=function(z,x,y){const g=new THREE.Group();g.position.set(x,0,y);const m=new THREE.Mesh(new THREE.TorusGeometry(.9,.12,8,32),new THREE.MeshBasicMaterial({color:0xb070ff,transparent:true,opacity:.9}));m.position.y=1.3;g.add(m);z.group.add(g);
 COOP10.list.push({k:'breach',z,x,y,g,m,on:false,t:0,kills:0,done:false,sp:0});z.labels.push({x,y:2.5,z:y,t:'Kuyu Yarığı',sub:'dokun, aç'});
 z.inter.push({kind:'npc3',x,z:y,r:1.8,label:'Kuyu Yarığı · aç',g,act(){const b=COOP10.list.find(o=>o.g===g);if(b&&!b.on&&!b.done){b.on=true;b.t=30;coopMsg10('◈ Kuyu Yarığı açıldı · 30 sn','#c890ff');try{sfx('portal');}catch(e){}}}});coopMsg10('◈ Bu katta bir Kuyu Yarığı var','#c890ff');};
function coopMob10(z,x,y,list){const a=R(0,6.28),d=R(2.5,5),fp=freeSpot(z,x+Math.cos(a)*d,y+Math.sin(a)*d);if(!fp)return null;const e=spawnEnemy(z,pick(list),fp.x,fp.z,chance(.12)?1:0,{aggro:1});return e;}
XTICK.push(dt=>{if(!Z||!COOP10.list.length)return;const host=!(typeof guestNet==='function'&&guestNet());
 for(const o of COOP10.list){if(o.z!==Z||o.done)continue;
  if(o.k==='altar'){o.gl.position.y=1.15+Math.sin(T*3)*.08;const n=partyNear10(o.x,o.y,4);if(!host)continue;
   if(n>0){if(!o.on){o.on=true;coopMsg10('⛧ Savunma başladı','#ff6a8a');}o.p+=dt*(.5+.5*n)/40;o.last-=dt;if(o.last<=0){o.last=6;o.wave++;for(let i=0;i<2+Math.min(4,o.wave);i++)coopMob10(Z,o.x,o.y,ACTS[Z.act].mobs);}}
   else if(o.on)o.p=Math.max(0,o.p-dt*.012);
   o.fill.scale.setScalar(Math.max(.01,4*Math.min(1,o.p)));const q=Math.floor(o.p*4);if(q>(o.q||0)&&q<4){o.q=q;coopMsg10('⛧ Sunak %'+q*25,'#ff6a8a');}
   if(o.p>=1){o.done=true;o.ring.material.color.setHex(0x7fe0ff);o.gl.material.color.setHex(0x7fe0ff);coopMsg10('⛧ Sunak arındı · ödül!','#7fe0ff');coopReward10(o.x,o.y,2);}}
  else if(o.k==='ambush'){if(!host)continue;if(partyNear10(o.x,o.y,6)>0){o.done=true;for(const e of o.es){if(e.dead)continue;e.aggro=true;e.spd=e.spd0||2;}coopMsg10('⚔ PUSU · iki seçkin!','#ff5a3a');try{shake(.25);sfx('roar');}catch(x){}}}
  else if(o.k==='breach'){o.m.rotation.y+=dt*(o.on?6:1.2);o.m.scale.setScalar(o.on?1.4+Math.sin(T*8)*.1:1);if(!o.on||!host)continue;o.t-=dt;o.sp-=dt;
   if(o.sp<=0){o.sp=1.1;for(let i=0;i<2;i++){const e=coopMob10(Z,o.x,o.y,['shade','wraith','fiend']);if(e)e.br10=o;}}
   if(o.t<=0){o.done=true;o.on=false;o.g.visible=false;coopMsg10('◈ Yarık kapandı · '+o.kills+' gölge','#c890ff');coopReward10(o.x,o.y,1+o.kills/12);}}}});
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&e.dead&&e.br10)e.br10.kills++;}catch(x){}return r;};}
/* elit pusu: iki seçkin gizlice bekler; biri 6 birim içine girince birlikte saldırır */
EV.ambush10=function(z,x,y){const es=[];for(let i=0;i<2;i++){const fp=freeSpot(z,x+(i?1.6:-1.6),y);const e=spawnEnemy(z,pick(ACTS[z.act].mobs),fp.x,fp.z,2,{});if(e){e.aggro=false;e.amb10=1;e.spd0=e.spd;e.spd=0;es.push(e);}}COOP10.list.push({k:'ambush',z,x,y,es,done:false});};
/* etkinlik zarı: katta %22 (partide %50) bir co-op etkinliği */
{const _er=evRoll;evRoll=function(){const r=_er.apply(this,arguments);try{if(!inDungeon()||(typeof guestNet==='function'&&guestNet())||Z.boss||Z.pvp||Z.prolog10)return r;const z=Z;const pr=NET.on?.5:.22;
  after(2,()=>{if(Z!==z||!chance(pr))return;const rooms=z.rooms.slice(2);if(!rooms.length)return;const rm=pick(rooms);const p=randIn(z,rm,2);if(!p)return;(chance(.4)?EV.altar10:chance(.55)?EV.breach10:EV.ambush10)(z,p.x,p.z);});}catch(e){}return r;};}
{const _ef=enterFloor;enterFloor=function(){COOP10.list=COOP10.list.filter(o=>o.z===Z&&!o.done);return _ef.apply(this,arguments);};}
/* parti yakınlık bonusu */
{const _gx=gainXp;gainXp=function(n){try{if(NET.on&&P&&Z){const k=partyNear10(P.x,P.z,16)-1;if(k>0)n=Math.round(n*(1+.15*k));}}catch(e){}return _gx.call(this,n);};}
