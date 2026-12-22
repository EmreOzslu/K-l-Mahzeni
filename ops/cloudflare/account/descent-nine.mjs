// Solo story rooms. All carving is additive, before decoration, without RNG calls.
export const descentThemes=[
 ['Çanlık','Belfry',196,294,0xb8a77b,'Çan çaldığında nöbetçi çoktan gitmişti.','The bell rang long after the watchman left.'],
 ['Su Defteri','Water Ledger',220,165,0x7cb6bd,'Suyun erişmediği son satırda bir isim var.','One name remains above the waterline.'],
 ['Kök Geçidi','Root Passage',147,175,0x93b683,'Kökler kaçış yolunun izini saklamış.','The roots hid the escape route.'],
 ['Soğuk Örs','Cold Anvil',110,220,0xd69365,'Yarım kalan kılıç hâlâ sahibini bekliyor.','An unfinished blade still awaits its owner.'],
 ['Kül Korosu','Ash Choir',247,233,0xb19acc,'Beşinci ses sustuğunda taşlar açıldı.','The stones opened when the fifth voice fell silent.']
];
export function nineSolo(z){
 return z?.kind==='dungeon'&&!NET.on&&!NET.cosm&&!NET.tg&&realFloor(z)&&ashBasicEligible642(z);
}
export function nineShape(z){
 const i=(z.floor-1+z.act)%5;
 z.nineTheme=i;
 return i;
}
// Find a two-wide entrance onto solid, untouched rock. Do not cut pillars, liquid,
// outer boundaries, another chamber or a shortcut to the exit.
export function nineCarve(z){
 const {grid:g,W,H,rooms,pil}=z;
 if(z.boss||z.floor<2||rooms.length<3)return;
 const kind=z.nineTheme,depth=[6,7,6,5,7][kind];
 for(let n=1;n<rooms.length;n++){
  const r=rooms[n];if(r===z.exitRoom||r.pool)continue;
  for(let t=0;t<4;t++){
   const [dx,dy]=[[1,0],[0,1],[-1,0],[0,-1]][(kind+t)%4];
   const index=(u,v)=>(r.cy+dy*u+dx*v)*W+r.cx+dx*u-dy*v;
   let edge=0;
   while(edge<10&&g[index(edge,0)]===0&&g[index(edge,1)]===0)edge++;
   if(edge<2||edge===10)continue;
   const tiles=[];
   let fits=true;
   for(let u=0;u<=depth+1&&fits;u++)for(let v=-3;v<=3;v++){
    const x=r.cx+dx*(edge+u)-dy*v,y=r.cy+dy*(edge+u)+dx*v,k=y*W+x;
    if(x<2||y<2||x>=W-2||y>=H-2||g[k]!==1||pil.has(k)||z.tr9?.[k]||z.hs9?.has(k)||z.gate557?.includes(k)){fits=false;break;}
    if(u>depth)continue;
    const half=kind===0?Math.min(2,u-1):kind===1?1:kind===2?(u%2?2:1):kind===3?2:(u===depth?1:2);
    if(u<2?v===0||v===1:Math.abs(v)<=half)tiles.push(k);
   }
   if(!fits)continue;
   for(const k of tiles)g[k]=0;
   const k=index(edge+depth-1,0);
   return {x:k%W+.5,z:Math.floor(k/W)+.5,dx,dy};
  }
 }
}
export function nineSound(z,won){
 if(z.nineTheme==null||!AU.ctx||!SET.sound||AU.ctx.state!=='running')return;
 const a=descentThemes[z.nineTheme],shift=2**((z.act*2+Math.floor((z.ff||1)/5)%3)/12);
 tone(a[won?3:2]*shift,.33,'sine',.055,undefined,0);
 tone(a[won?2:3]*shift,.45,'sine',.04,undefined,.19);
}
export function nineCheckpoint(){
 if(protected145())advanceCloud145();
 save();
}
// Static silhouettes share the existing box and octahedron geometry.
export function nineMonument(g,i,color,restored){
 const stone=propMats().stoneD,metal=mkMat(color,{e:color,ei:.68,nomap:1});
 const slab=(x,y,w,h,angle=0)=>{const m=mesh(RG.box,stone,g,x,y,0,w,h,.36);m.rotation.z=angle;};
 if(i===0){slab(-.42,.8,.18,1.6);slab(.42,.8,.18,1.6);slab(0,1.6,1.1,.15);}
 if(i===1){slab(0,.32,1.34,.28);slab(-.32,.75,.24,1,.44);slab(.32,.75,.24,1,-.44);}
 if(i===2){slab(0,.48,.3,.96);slab(.28,1.14,.19,.92,-.7);slab(-.28,1,.18,.76,.95);}
 if(i===3){slab(0,.22,1,.44);slab(0,.63,.45,.55);slab(0,1,1.3,.3);}
 if(i===4){for(let j=-1;j<=1;j++)slab(j*.35,.5-j*.15,.24,1-j*.3);}
 const gem=mesh(RG.oct,metal,g,0,restored?1.92:[1.05,.97,1.56,1.4,1.65][i],0,.23,restored ? .23 : .36,.23);
 gem.rotation.z=restored?Math.PI/4:0;
}
export function nineVault(z){
 const loc=z.nineRoom;if(!loc||!nineSolo(z))return;
 const a=descentThemes[z.nineTheme],key=String(z.floor);
 const cleared=()=>Array.isArray(P.nineSeals)&&P.nineSeals.includes(key);
 const name=T16(a[0],a[1]),lore=T16(a[5],a[6]);
 const camp=inter(z,loc.x,loc.z,'nineSeal',name,cleared()?0x78cfac:a[4],function(){
  if(Z!==z||!nineSolo(z)||P.dead||this.used)return;
  if(cleared()){this.used=true;nineSound(z,true);msg(lore);return;}
  if(!this.watch){
   const points=[-1,1].map(v=>({x:this.x-loc.dx*2-loc.dy*v,z:this.z-loc.dy*2+loc.dx*v}));
   if(points.some(p=>blocked(p.x,p.z,.42)||Math.hypot(P.x-p.x,P.z-p.z)<.95)){
    msg(T16('Mühre yaklaş.','Move closer to the seal.'));return;
   }
   const mobs=ACTS[z.act].mobs.filter(k=>ENEMY[k]&&ENEMY[k].ai!=='exploder'&&ENEMY[k].ai!=='summoner');
   if(!mobs.length)return;
   this.watch=[];
   for(let i=0;i<2;i++){
    const p=points[i],id=mobs.find(k=>ashEnemyRole011(ENEMY[k])===i)||mobs[i%mobs.length];
    const e=spawnEnemy(z,id,p.x,p.z,0,{aggro:1});if(e)this.watch.push(e);
   }
   if(!this.watch.length){delete this.watch;return;}
   this.label=T16('Muhafızları yen','Defeat the guards');sfx('unlock');return;
  }
  if(this.watch.some(e=>!e.dead))return;
  if(invCnt()>=INV_MAX){msg(T16('Çantada yer aç.','Make room in your bag.'));return;}
  const reward=ashLegionPrize();reward.nw=1;reward.nineGrant=String(P.createdAt||0)+'/'+key;
  P.inv.push(reward);
  P.nineSeals=[...(Array.isArray(P.nineSeals)?P.nineSeals:[]),key];
  this.used=true;nineCheckpoint();nineSound(z,true);banner(name,lore);sfx('pick');
 },g=>nineMonument(g,z.nineTheme,cleared()?0x78cfac:a[4],cleared()));
 camp.label=cleared()?name+' · '+T16('Hatırayı dinle','Hear the memory'):name+T16(' · İki muhafız · Nadir silah',' · Two guards · Rare weapon');
 z.nineCamp=camp;
}
export function nineRoster(list,foes,theme,k,fallback){
 const row=[[0,1],[1,2],[0,3],[2,0],[3,1]][theme];
 return k<2&&row?list.find(id=>ashEnemyRole011(foes[id])===row[k])||fallback:fallback;
}
// A short grace interval between different wind-ups in the same local fight.
export function nineTurn(last,role,now,x,z,wait){
 if(!last||last.role===role||now<last.t||now-last.t>=.21||(x-last.x)**2+(z-last.z)**2>36)return true;
 return wait!=null&&now-wait>=.52;
}
export function nineStick(l,dz,curve){
 if(!Number.isFinite(l)||l<=dz||dz>=1)return 0;
 const v=Math.min(1,(l-dz)/(1-dz));
 return .16+.84*(curve?v**1.35:v)*Math.min(1,v*5+.35);
}
// Retarget the existing captured animation bank. Normalize int16 quantization
// once at decode, then keep neighbouring keyframes in the same hemisphere.
export function descentDecode(raw,offset,n,m){
 const step=m*4,len=step*n;
 if(!Number.isInteger(offset)||offset<0||n<2||m<1||offset+len>raw.length)throw Error('motion bank bounds');
 const f=new Float32Array(len);
 for(let i=0;i<len;i+=4){
  const j=offset+i,x=raw[j],y=raw[j+1],z=raw[j+2],w=raw[j+3],l=Math.sqrt(x*x+y*y+z*z+w*w);
  if(!l){f[i+3]=1;continue;}
  const b=i-step,k=b>=0&&x*f[b]+y*f[b+1]+z*f[b+2]+w*f[b+3]<0?-1/l:1/l;
  f[i]=x*k;f[i+1]=y*k;f[i+2]=z*k;f[i+3]=w*k;
 }
 return f;
}
// Preserve contact timing. Only blend a direct interruption on the same rig,
// in the same zone, for at most 65 ms before the next impact.
export function descentBlend(K,B,stamp,zone,time,u,duration){
 let state=K.nineBlend;
 if(!state||state.bones!==B){
  state=K.nineBlend={bones:B,stamp,zone,time,previous:B.map(b=>b.quaternion.clone()),from:B.map(b=>b.quaternion.clone()),mix:false};
 }
 if(state.stamp!==stamp){
  state.mix=state.zone===zone&&time>=state.time&&time-state.time<.075;
  if(state.mix)for(let j=0;j<B.length;j++)state.from[j].copy(state.previous[j]);
  state.stamp=stamp;
 }
 const t=Math.min(1,Math.max(0,u*duration/Math.min(.065,duration*.16)));
 if(t>=1||time<state.time||time-state.time>.09||state.zone!==zone)state.mix=false;
 const weight=state.mix?1-t*t*(3-2*t):0;
 for(let j=0;j<B.length;j++){
  const q=B[j].quaternion;
  if(weight)q.slerp(state.from[j],weight);
  state.previous[j].copy(q);
 }
 state.time=time;state.zone=zone;
}
export function descentRadius(width,height){
 const side=Math.min(width,height);
 return Number.isFinite(side)&&side>0?Math.max(38,Math.min(52,Math.round(side*.117))):52;
}
export function descentReplay(peer,seq){
 const hi=peer.hit||0;
 if(seq>hi){
  const step=seq-hi;
  peer.mask=step>=32?1:((peer.mask||0)<<step)|1;
  peer.hit=seq;return true;
 }
 const age=hi-seq;
 if(age>=32||peer.mask&(1<<age))return false;
 peer.mask|=1<<age;return true;
}
export function descentSync(z,m){
 if(!z||z.kind!=='dungeon'||!Number.isSafeInteger(m.nine)||m.nine<1)return;
 // Older clients have no exit flag. Never award items or checkpoints here.
 if(typeof m.gate==='boolean'&&z.exitIt&&!z.exitIt.used&&!!z.exitIt.hidden===m.gate){
  z.exitIt.hidden=!m.gate;
  if(z.exitIt.g)z.exitIt.g.visible=m.gate;
  if(z.seal)z.seal.visible=!m.gate;
 }
}
export function nineFresh(peer,z,kind,n){
 if(n==null)return true; // older clients
 if(!Number.isSafeInteger(n)||n<1)return false;
 let state=peer.nineSeq;
 if(!state||state.z!==z.id)state=peer.nineSeq={z:z.id};
 if(kind==='hit')return descentReplay(state,n);
 const prev=state[kind]||0;
 if(n<=prev)return false;
 state[kind]=n;return true;
}
export function nineInstall(){
 const routes={
  sovalye:['s_yarma','s_hamle','s_alev','s_kasirga','s_hamle'],
  cadi:['c_kivilcim','c_atestopu','c_buzmizrak','c_alevduvar','c_kar'],
  avci:['a_hizli','a_coklu','a_bicak','a_yagmur','a_geri'],
  rahip:['r_kesik','r_mizrak','r_kangolu','r_kemikzirh','r_dalga'],
  arbalet:['b_atis','b_sacma','b_bomba','b_takla','b_harpun'],
  rahibe:['r_kesik','c_atestopu','r_mizrak','c_buzhalka','r_kangolu'],
  bekci:['s_yarma','s_kalkan','s_ezici','s_hamle','s_kalkan'],
  dansci:['y_kesik','y_ayna','y_yay','y_dans','y_bicak']
 };
 const pending=new WeakMap(),lock=new WeakMap(),accepted=new WeakMap();
 ON.add('floor',()=>{if(P)pending.delete(P);},-3,'nine-clear');
 const before=ashGearAccept030;
 ashGearAccept030=function(skill){
  before(skill);
  if(skill&&!skill.call&&!skill.cosm&&!skill.fin436&&P&&routes[P.cls]&&routes[P.cls].includes(skill.key)&&nineSolo(Z))
   accepted.set(skill,{p:P,z:Z,at:T});
 };
 ON.add('hit',(e,s,d,crit,o)=>{
  if(!P||MODE!=='play'||!s||s.call||s.cosm||s.fin436||o?.remote||!(d>0)||!e||e.dead||e.ally||e.puppet||e.pvp!=null||e.dummy||e.dummy10||P.dead)return;
  const cast=accepted.get(s);
  if(!cast||cast.p!==P||cast.z!==Z||T<cast.at||T-cast.at>2.1)return;
  const row=routes[P.cls];
  if(!row||!row.includes(s.key)||!nineSolo(Z)||!P.load.includes(s.key)||T<(lock.get(P)??-1))return;
  if(s.key===row[0]){
   if(!P.load.includes(row[3])&&!P.load.includes(row[4]))return;
   if(pending.get(P)?.source!==s)pending.set(P,{z:Z,e,t:T,weapon:P.eq?.weapon,source:s});return;
  }
  const mark=pending.get(P);
  if(!mark||cast.at<mark.t||mark.z!==Z||mark.e!==e||mark.weapon!==P.eq?.weapon||T<mark.t||T-mark.t>2.1)return;
  const alt=s.key===row[2];if(!alt&&s.key!==row[1])return;
  const target=row[alt?4:3];
  if(!(P.cds[target]>.25)||!P.load.includes(target))return;
  P.cds[target]=Math.max(.25,P.cds[target]-(alt ? .55 : .8));
  pending.delete(P);lock.set(P,T+4);
  dmgNum(e.x,e.z,SKILLS[target].n+' ↻','stun',false,2);
 },-3,'nine-builds');
 ON.add('kill',e=>{
  if(!nineSolo(Z))return;
  const c=Z.nineCamp;
  if(c?.watch?.includes(e)&&c.watch.every(a=>a.dead)){
   c.label=T16('Nadir silahı al','Claim rare weapon');nineSound(Z,true);
  }
  if(Z.floor===1&&e.nineFirst&&!Z.nineWon){
   Z.nineWon=true;nineSound(Z,true);
   ringFx(e.x,e.z,0xc5aa70,.2,1.2,.55);
   if(!P.nineFirst&&invCnt()<INV_MAX){
    const gloves=makeGear(1,1,'gloves');gloves.nw=1;P.inv.push(gloves);P.nineFirst=true;
    nineCheckpoint();sfx('pick');upToast(gloves);
   }
  }
 },-5,'nine-first');
 addEventListener('pagehide',()=>{if(protected145()&&MODE==='play'&&P&&P===cloud145.owner)save();},true);
 const release=()=>{
  if(INP.joy){INP.joy=null;joyEl.style.display='none';}
  INP.hold.fill(false);INP.mDown=INP.rDown=INP.forceAtk=false;
 };
 addEventListener('blur',release);
 addEventListener('pagehide',release);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)release();});
 // The native #touch owner handles lost capture (including recapture).
 // A stale bubbled event must never cancel the next finger.

 return key=>{
  const row=routes[P?.cls];
  if(!row||NET.on||!P.load.includes(row[0]))return '';
  const i=row.indexOf(key);if(i!==1&&i!==2)return '';
  const target=row[i+2];if(!P.load.includes(target))return '';
  return '<p style="white-space:normal;overflow-wrap:anywhere">'+esc(SKILLS[row[0]].n)+
   T16(' sonrası aynı hedefe 2,1 sn içinde vur → ',' → hit the same enemy within 2.1s → ')+
   esc(SKILLS[target].n)+(i===1?' −0.8 s':' −0.55 s')+'</p>';
 };
}

export function patchDescentNine(s){
 function edit(a,b){
  const i=s.indexOf(a);
  if(i<0||s.indexOf(a,i+1)>=0)throw Error('Nine anchor '+a);
  s=s.slice(0,i)+b+s.slice(i+a.length);
 }
 const start='function genDungeon(z){';
 edit(start,'const descentThemes='+JSON.stringify(descentThemes)+';\n'+
 [descentReplay,descentSync,descentDecode,descentBlend,descentRadius,nineSolo,nineShape,nineCarve,nineSound,nineCheckpoint,nineMonument,nineVault,nineRoster,nineTurn,nineStick,nineFresh,nineInstall].join('\n')+
 '\n'+start);
 edit('z.ff=ff;z.tactics026=P.tier;', 'z.ff=ff;z.tactics026=P.tier;if(nineSolo(z))nineShape(z);');
 edit('INP.joy={id:e.pointerId,x:e.clientX,y:e.clientY,vx:0,vy:0};','INP.joy={id:e.pointerId,x:e.clientX,y:e.clientY,vx:0,vy:0,travel:descentRadius(innerWidth,innerHeight)};');
 const radius='const l=Math.hypot(dx,dy),mx=52;';
 if(s.split(radius).length!==4)throw Error('Expected three stick paths');
 s=s.replaceAll(radius,'const l=Math.hypot(dx,dy),mx=j.travel||52;');
 edit('const n=r[4],m=MOCAP455_DATA.bones.length,o=r[5],f=new Float32Array(n*m*4),R=this.raw;\n  for(let i=0;i<f.length;i++)f[i]=R[o+i]/32767;',
 'const n=r[4],m=MOCAP455_DATA.bones.length,f=descentDecode(this.raw,r[5],n,m);');
 const pose='this.qa.slerp(this.qb,t);B[j].quaternion.slerp(this.qa,j>4&&j<9?w*off:w);\n  }';
 edit(pose,pose+"\n  if(!NET.on&&!NET.cosm&&!NET.tg&&!ashPressure.busy&&!KOR182.reduce.matches&&P.actDur>0)descentBlend(K,B,P.actStamp,Z.id,T,u,P.actDur);");
 edit('const PERSIST=[', "const PERSIST=['nineSeals','nineFirst',");
 s=s.replaceAll('w>=9&&h>=9&&chance(.3)','w>=9&&h>=9&&chance(z.nineTheme==null ? .3 : [.12,.55,.28,.08,.68][z.nineTheme])');
 s=s.replaceAll('rooms[i].cx,rooms[i].cy,chance(.4)?4:3','rooms[i].cx,rooms[i].cy,chance(z.nineTheme==null ? .4 : [.33,.75,.2,.87,.47][z.nineTheme])?4:3');
 edit('earlyCryptGallery24(z);seeded(seed+1,()=>decorate(z));','earlyCryptGallery24(z);if(z.nineTheme!=null)z.nineRoom=nineCarve(z);seeded(seed+1,()=>decorate(z));');
 edit('z.netReady=1;z.name=`${ACTS[act].n} · ${boss?', 'if(z.nineRoom)nineVault(z);z.netReady=1;z.name=`${ACTS[act].n} · ${boss?');
 edit('P.ret=null;switchZone(z,z.start);if(ff%5', 'P.ret=null;switchZone(z,z.start);if(z.nineTheme!=null)nineSound(z,false);if(ff%5');
 edit('spawnEnemy(z,chance(.65)?mainT:packPick266(A.mobs,mainT),p.x,p.z,magic?1:0,{aff});',
 `const fallback=chance(.65)?mainT:packPick266(A.mobs,mainT);
 const t9=z.nineTheme==null?fallback:nineRoster(A.mobs,ENEMY,z.nineTheme,k,fallback);
 spawnEnemy(z,t9,p.x,p.z,magic?1:0,{aff});`);
 edit('Z.floor>3||!realFloor(Z)||!ashBasicEligible642(Z))return true;', '!nineSolo(Z))return true;');
 edit('const last=lanes[role],dx=last?',`if(!nineTurn(lanes.recent,role,T,P.x,P.z,e.roleWait011)){
  e.roleWait011??=T;return false;
 }
 const last=lanes[role],dx=last?`);
 edit('e.roleWait011=null;', 'lanes.recent=lanes[role];lanes.recent.role=role;e.roleWait011=null;');
 const wind='function enemyAct(e,act,dur){';
 edit(wind,wind+`
 if(!Z?.nineWon&&Z?.floor===1&&P?.lvl<=4&&!P.nineFirst&&e.rar===0&&e.d?.ai==='melee'&&
    !e.guard&&!e.summon&&!e.boss&&nineSolo(Z)&&(!Z.nineOpening||Z.nineOpening.dead||T-Z.nineAt>6)){
  Z.nineOpening=e;Z.nineAt=T;e.nineFirst=true;dur=Math.max(dur,.9);
  ringFx(e.x,e.z,0xc5aa70,.16,.65,.48);
 }`);
 edit('const dz=DZ[c.dz]??.15;if(l<dz)return [0,0];\n  let k=Math.min(1,(l-dz)/(1-dz));if(c.crv)k=Math.pow(k,1.35);\n  const m=.16+.84*k;',
 'const dz=DZ[c.dz]??.15,m=nineStick(l,dz,c.crv);if(!m)return [0,0];');
 // Only the additive upper-body capture is enabled in dungeons. Never alter
 // the town-only full-body/sword gates, attack poses, collision or root motion.
 edit("gate(r,K,p){\n  return MODE==='play'&&Z?.kind==='town'&&p?.rig===r&&!!K?.s&&!p.act",
 "gate(r,K,p,travel=false){\n  return MODE==='play'&&(Z?.kind==='town'||(travel&&!LOW&&!SET.bat&&!ashPressure.busy&&p===P&&!p.busy&&!PANEL&&nineSolo(Z)))&&p?.rig===r&&!!K?.s&&!p.act");
 edit('let S=K.moc348;\n  if(!this.gate(r,K,p)){','let S=K.moc348;\n  if(!this.gate(r,K,p,true)){');
 // Coalesce pickup bursts into one snapshot per JS task. Native full-bag
 // early returns and consumable orbs do not schedule a write.
 edit('removeGround(i);}\nfunction updatePickups',`removeGround(i);
 if(o.kind!=='orb'&&protected145()&&!cloud145.nineTask&&(o.kind==='item'||!(T<cloud145.nineWait&&T>cloud145.nineWait-.4))){
  cloud145.nineWait=T+.4;
  const owner=P;cloud145.nineTask=true;
  queueMicrotask(()=>{cloud145.nineTask=false;if(P===owner&&MODE==='play')nineCheckpoint();});
 }}
function updatePickups`);
 edit("bcast({k:'es',z:zk,e:out},true);","Z.nineTick=(Z.nineTick||0)+1;bcast({k:'es',z:zk,e:out,nine:Z.kind==='dungeon'?Z.nineTick:undefined,gate:Z.kind==='dungeon'&&Z.exitIt?!Z.exitIt.hidden:undefined},true);");
 edit("case'es':netES(m);break;","case'es':if(m.nine==null)netES(m);else if(!NET.host&&p===NET.peers[0]&&zoneKey()===m.z&&nineFresh(p,Z,'snap',m.nine)){Z.nineAuthority=true;netES(m);descentSync(Z,m);}break;");
 edit("n:e.nid,v:tot});e.flash", "n:e.nid,v:tot,nine:Z.kind==='dungeon'?(Z.nineDmg=(Z.nineDmg||0)+1):undefined});e.flash");
 edit("case'dm':if(NET.host){const e=Z.enemies.find", "case'dm':if(NET.host&&m.z===zoneKey()&&Number.isFinite(m.v)&&m.v>0&&nineFresh(p,Z,'hit',m.nine)){const e=Z.enemies.find");
 edit("e.hp=Math.min(e.hp,Math.max(.01,hr*e.max));","e.hp=m.nine!=null?Math.max(.01,Math.min(1,hr)*e.max):Math.min(e.hp,Math.max(.01,hr*e.max));");
 // A reliable death confirmation complements the lossy position stream.
 edit("case'kl':if(NET.host){",`case'nineFall':{
   if(NET.host||p!==NET.peers[0]||m.z!==zoneKey()||!Number.isSafeInteger(m.n))break;
   const e=Z.enemies.find(o=>o.nid===m.n&&!o.dead);
   if(e){e.nineConfirmed=true;e.hp=0;killEnemy(e);}
   break;}
  case'kl':if(NET.host&&(Z.kind!=='dungeon'||p.nineSeq?.z!==Z.id)){`);
 edit("if(a[7]&&!e.dead){e.hp=0;killEnemy(e);}","if(a[7]&&!e.dead){e.nineConfirmed=true;e.hp=0;killEnemy(e);}");
 edit("if(NET.on&&!NET.host&&e.nid!=null&&NET.peers[0])sendP(NET.peers[0],{k:'kl',",
 `if(NET.on&&NET.host&&e.nid!=null&&Z?.kind==='dungeon')bcast({k:'nineFall',n:e.nid,z:zoneKey()},false);
 if(!e.nineConfirmed&&NET.on&&!NET.host&&e.nid!=null&&NET.peers[0])sendP(NET.peers[0],{k:'kl',`);
 edit("tot=Math.max(1,Math.round(tot));e.hp-=tot;", "tot=Math.max(1,Math.round(tot));e.hp-=tot;if(NET.on&&!NET.host&&Z?.nineAuthority&&Z.kind==='dungeon'&&e.nid!=null&&e.hp<=0)e.hp=.01;");
 edit("ON.add('hit',ashDescent.hit,-2,'ash-descent');","ON.add('hit',ashDescent.hit,-2,'ash-descent');\nconst nineHint=nineInstall();");
 edit('<p>${esc(s.d)}</p><div class="chips">','<p>${esc(s.d)}</p>${nineHint(cur)}<div class="chips">');
 return s;
}
