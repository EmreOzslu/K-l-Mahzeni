/* ================= 1.0.6+ · Yaşayan Kül Kalesi: NPC iş döngüleri + oyuncuya dönme, 3 görev veren (Vardek/Edrun/Mira), 18→30 canlı aktör (muhafız, işçi, sığınmacı, köpek, at, fare, kuzgun), bark balonları, konumsal ses, patron sancakları ================= */
PERSIST.push('tq10');
const TL10={on:false,zid:-1,act:[],npc:[],qg:{},qgWait:[],actWait:[],raven:[],t:0,bark:null,barkT:0,barkCd:0,snd:{fire:0,lute:0},acts:-1,ped:null};
const TLV10=new THREE.Vector3();
function tlDist10(x,z){return Math.abs(x-P.x)+Math.abs(z-P.z);}
/* Only free-standing background actors use reservation checks; quest stations keep their authored positions. */
function tlClear10(z,x,y,gap,stations,actor){const d2=(a,b)=>(a-x)**2+(b-y)**2;
 if(stations){if(d2(P.x,P.z)<2.25)return false;for(const it of z.inter)if(it!==actor?.inter&&!it.hidden&&d2(it.x,it.z)<gap*gap)return false;}
 for(const o of TL10.act){if(o===actor||o.kind==='raven'||o.kind==='rat'||o.hid||o.h29&&!o.vis)continue;
 if(d2(o.x,o.z)<gap*gap)return false;}return true;}
function tlFree10(x,y,reserve=0){const z=TOWN;const ok=(a,b)=>cellAt(z,Math.floor(a),Math.floor(b))===0&&!(cellAt(z,Math.floor(a-.32),Math.floor(b-.32))||cellAt(z,Math.floor(a+.32),Math.floor(b-.32))||cellAt(z,Math.floor(a-.32),Math.floor(b+.32))||cellAt(z,Math.floor(a+.32),Math.floor(b+.32)));
 const free=(x,y)=>ok(x,y)&&(!reserve||tlClear10(z,x,y,reserve,true));
 if(free(x,y))return{x,z:y};for(let r=.5;r<8;r+=.5)for(let a=0;a<6.28;a+=.45){const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(free(px,py))return{x:px,z:py};}if(reserve)return null;const fp=freeSpot(z,x,y);return fp||{x:23,z:22.5};}
/* ---------- 1) mevcut NPC'lerin iş döngüleri ---------- */
const NPCROLE10={smith:{face:[17.5,13.4]},alch:{face:[31.5,13.6]},occ:{face:null},gam:{face:null},stab:{face:[40,27]},kahya:{face:null}};
function tlMapNpcs10(z){TL10.npc.length=0;for(const it of z.inter){let role=null;if(it.kind==='npc'&&NPCROLE10[it.npc])role=it.npc;else if(it.kind==='npc3'&&/^Kâhya/.test(it.label||''))role='kahya';if(!role)continue;
  for(const a of z.anim){if(a.t!=='npc'||!a.r||!a.r.root)continue;const p=a.r.root.position;if(Math.abs(p.x-it.x)<.2&&Math.abs(p.z-it.z)<.2){a.r.role10=role;a.r.ph10=Math.random();a.r.lk10=0;const f=NPCROLE10[role].face;if(f)a.r.yaw.rotation.y=Math.atan2(f[0]-p.x,f[1]-p.z);a.r.y010=a.r.yaw.rotation.y;
    if(role==='occ'&&!a.r.orb10){const o=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),new THREE.MeshBasicMaterial({color:0xb070ff,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));o.position.set(0,1.75,.45);a.r.yaw.add(o);a.r.orb10=o;}
    if(role==='gam'&&!a.r.coin10){const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.012,10),mkMat(0xe0b040,{m:.9,r:.3}));c.position.set(.3,1.3,.35);a.r.yaw.add(c);a.r.coin10=c;}
    TL10.npc.push(a.r);break;}}}}
function tlSfx10(f,d,type,v,x,z){if(!AU.ctx||!SET.sound||panelOpen())return;const k=Math.max(0,1-tlDist10(x,z)/16);if(k<=.02)return;try{tone(f*(1+R(-.06,.06)),d,type,v*k*(typeof DLG!=='undefined'&&DLG.on?.6:1));}catch(e){}}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!r||!r.role10||Z!==TOWN||!dt)return;try{
 const T2=(r.ph10+=dt*.9),ph=T2%1,role=r.role10,p=r.root.position;
 if(role==='smith'){const up=ph<.55?smooth(ph/.55):ph<.64?1-(ph-.55)/.09:0;r.armR.rotation.x=lerp(-.45,-2.5,up);r.chest.rotation.x+=ph>.55&&ph<.75?.18:0;
  const k=Math.floor(T2);if(ph>.62&&r.hk10!==k){r.hk10=k;r.hn10=(r.hn10||0)+1;tlSfx10(1250,.07,'triangle',.05,p.x,p.z);if(r.hn10%3===0&&tlDist10(p.x,p.z)<22)try{sparks(17.4,.95,13.4,[[1,.75,.35],[1,.5,.15]],9,3,.35,.06);}catch(e){}}}
 else if(role==='alch'){const a=T2*2.4;r.armR.rotation.x=-1.05+Math.sin(a)*.18;r.armR.rotation.z=-.25+Math.cos(a)*.22;r.armL.rotation.x=-.5;r.chest.rotation.y+=Math.sin(a)*.12;r.chest.rotation.x+=.18;}
 else if(role==='occ'){r.armL.rotation.x=r.armR.rotation.x=-1.25;r.armL.rotation.z=.35;r.armR.rotation.z=-.35;if(r.orb10){r.orb10.position.y=1.75+Math.sin(T2*2.2)*.06;r.orb10.rotation.y+=dt*2;r.orb10.scale.setScalar(1+Math.sin(T2*5)*.08);}}
 else if(role==='gam'){const q=(T2*.4)%1,fl=q<.18?Math.sin(q/.18*Math.PI):0;r.armR.rotation.x=-1.1-fl*.5;if(r.coin10){r.coin10.position.y=1.3+Math.sin(Math.min(1,q/.5)*Math.PI)*.6;r.coin10.rotation.x+=dt*18;}}
 else if(role==='stab'){r.armR.rotation.x=-.75+Math.sin(T2*3)*.25;r.chest.rotation.x+=.2;}
 else if(role==='kahya'){r.head.rotation.x=.35;r.armR.rotation.x=-.85+Math.sin(T2*7)*.04;r.armR.rotation.z=Math.sin(T2*3.1)*.08;r.armL.rotation.x=-.7;}
 /* oyuncuya dön: 4 birim içinde baş ve üst gövde yumuşakça */
 const d=Math.hypot(P.x-p.x,P.z-p.z);const want=d<4?clamp(angDiff(Math.atan2(P.x-p.x,P.z-p.z),r.yaw.rotation.y),-1.1,1.1):0;r.lk10+=(want-r.lk10)*(1-Math.exp(-dt*4));r.chest.rotation.y+=r.lk10*.55;r.head.rotation.y=r.lk10*.45;
 }catch(e){if(!r.err98){r.err98=1;console.warn('town98',e);}}};}
/* ---------- 2) görev verenler ---------- */
const QG10={
 barlas:{n:'Sur Komutanı Vardek',sub:'Sur Nöbeti',col:0x3a3e48,skin:0xb08868,helm:0x5a5a62,pads:0x6a6a72,wpn:'sword',x:30,y:46.5,need:p=>5+Math.min(10,p.n*2),goal:'elit ya da şampiyon devir',ev:'elite',
  intro:['Surlar dayanıyor ama içeri sızanlar var. Mahzenden çıkan seçkinleri biz değil, sen durdurursun.'],run:['Seçkinleri say, asker. Ben de sayıyorum.'],end:['İyi iş. Nöbetçiler bu gece biraz daha rahat uyuyacak.']},
 ilyas:{n:'Kör Ozan Edrun',sub:'Ateş başında',col:0x4a3020,skin:0xc8a080,cloak:0x3a2414,x:34.2,y:29.5,need:p=>1,goal:'Kat Lordu ya da patron devir',ev:'boss',
  intro:['Gözüm görmez ama kulağım duyar: aşağıda bir lord daha uyandı. Dev onu, ben de şarkısını yazayım.'],run:['Şarkının sonu yazılmadı. Hâlâ nefes alıyor.'],end:['İşte şarkının son dizesi. Kül bile bu gece dinleyecek.']},
 mira:{n:'Yaralı İzci Myrwen',sub:'Kervan Kapısı',col:0x3a4a2a,skin:0xc89a78,hood:0x2e3a22,x:54,y:22,need:p=>3,goal:'yeni kat in (keşif)',ev:'floor',
  intro:['Keşif ekibim mahzende kayboldu. İzlerini sürmem lazım ama bu bacakla olmaz. Aşağıya in, gördüklerini anlat.'],run:['Her kat bir iz. Devam et.'],end:['Bu izler… ekibimden biri hâlâ yaşıyor olabilir. Teşekkürler.']}};
function tq10(){if(!P.tq10)P.tq10={};for(const k in QG10)if(!P.tq10[k])P.tq10[k]={s:0,c:0,n:0};return P.tq10;}
function qgReward10(k){const q=tq10()[k];const g=Math.round((80+P.lvl*30)*(1+Math.min(20,q.n)*.15)*(k==='ilyas'?1.8:1));P.gold+=g;try{dropItem(makeGear(Math.max(2,P.lvl),2),P.x+R(-.8,.8),P.z+1);}catch(e){}msg(`<span style="color:#ffe0a8">${QG10[k].n}: +${g} altın</span>`);try{sfx('uiOk');}catch(e){}}
function qgTalk10(k){const Q=QG10[k],q=tq10()[k];
 if(q.s===0){q.s=1;q.c=0;say(Q.n,Q.intro.concat([`Görev: ${Q.need(q)} ${Q.goal}.`]),'#e8c890');}
 else if(q.s===1)say(Q.n,[Q.run[0]+` (${q.c}/${Q.need(q)})`],'#e8c890');
 else{say(Q.n,Q.end,'#7fe0ff');qgReward10(k);q.s=0;q.n++;}
 qgIcons10();try{save();}catch(e){}}
function qgEvent10(ev,n){if(!P)return;const T=tq10();for(const k in QG10){const Q=QG10[k],q=T[k];if(q.s!==1||Q.ev!==ev)continue;q.c+=n||1;if(q.c>=Q.need(q)){q.s=2;msg(`<span style="color:#7fe0ff">${Q.n}: görev tamam · Kül Kalesi'ne dön</span>`);}}qgIcons10();}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&e.dead&&Z&&Z.kind!=='town'&&!e.pvp){if(e.boss||e.lord)qgEvent10('boss');else if((e.rar||0)>=1)qgEvent10('elite');}}catch(x){}return r;};}
{const _ef=enterFloor;enterFloor=function(f){const b=Z;const r=_ef.apply(this,arguments);try{if(Z!==b&&Z&&Z.kind==='dungeon'&&kesif996(Z.floor))qgEvent10('floor');}catch(e){}return r;};}
const QIC10={};
function qIcon10(s){const k=s===0?'n':s===1?'p':'d';if(QIC10[k])return QIC10[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='bold 54px Cinzel, Georgia, serif';x.textAlign='center';x.textBaseline='middle';
 x.lineWidth=7;x.strokeStyle='rgba(0,0,0,.85)';const t=s===0?'!':'?';x.strokeText(t,32,35);x.fillStyle=s===0?'#ffd040':s===1?'#c8c8d0':'#7fe0ff';x.fillText(t,32,35);
 const m=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false});QIC10[k]=m;return m;}
function qgIcons10(){if(!P)return;const T=tq10();for(const k in TL10.qg){const g=TL10.qg[k];if(g&&g.icon)g.icon.material=qIcon10(T[k].s);}}
/* Etkileşim/işaret ilk karede hazır; pahalı rig bir sonraki bütçeli dilimde eklenir. */
function qgSpawn10(z,key){
 if(key!==undefined){const g=TL10.qg[key],Q=QG10[key];if(!g||g.rig||!Q)return;
  const rig=buildRig({rig:'hum',col:Q.col,skin:Q.skin,eye:0x222222,hood:Q.hood||null,cloak:Q.cloak||null,helm:Q.helm||null,pads:Q.pads||null,wpn:Q.wpn||null});
  rig.yaw.rotation.y=Math.atan2(30-g.x,26-g.z);rig.role10=key==='ilyas'?'lute':'qg';rig.ph10=Math.random();rig.lk10=0;
  rig.root.position.set(g.x,0,g.z);z.group.add(rig.root);g.it.g=rig.root;z.anim.push({t:'npc',r:rig});g.rig=rig;
  return;
 }
 for(const k in QG10){if(TL10.qg[k])continue;const Q=QG10[k],fp=tlFree10(Q.x,Q.y);
  const icon=new THREE.Sprite(qIcon10(0));icon.scale.set(.55,.55,1);icon.position.set(fp.x,2.75,fp.z);z.group.add(icon);
  const g={rig:null,icon,x:fp.x,z:fp.z,it:null};
  g.it={kind:'npc3',x:fp.x,z:fp.z,r:1.8,label:Q.n+' · konuş',g:icon,act(){if(g.rig)npcFace144(g.rig,P.x-g.it.x,P.z-g.it.z);try{sfx('ui_tab');}catch(e){}qgTalk10(k);}};
  z.labels.push({x:fp.x,y:2.3,z:fp.z,t:Q.n,sub:Q.sub});z.inter.push(g.it);TL10.qg[k]=g;TL10.qgWait.push(k);
 }
 TL10.qgWait.sort((a,b)=>{const x=TL10.qg[a],y=TL10.qg[b];return (x.x-P.x)**2+(x.z-P.z)**2-((y.x-P.x)**2+(y.z-P.z)**2);});
 qgIcons10();
}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!r||Z!==TOWN||!dt)return;try{if(r.role10==='lute'){const T2=(r.ph10+=dt);r.armL.rotation.x=-.9;r.armL.rotation.z=.3;r.armR.rotation.x=-.75+Math.sin(T2*9)*.12;r.head.rotation.x=-.12+Math.sin(T2*.7)*.05;
   if(T2%2.6<dt&&tlDist10(r.root.position.x,r.root.position.z)<9){const b=[196,233,262,294,349][RI(0,4)];for(let i=0;i<3;i++)setTimeout(()=>tlSfx10(b*[1,1.25,1.5][i],.5,'triangle',.035,r.root.position.x,r.root.position.z),i*90);}}
  else if(r.role10==='qg'){r.chest.rotation.x+=-.04;r.head.rotation.y=Math.sin((r.ph10+=dt)*.3)*.3;}
  if(r.role10==='lute'||r.role10==='qg'){const p=r.root.position,d=Math.hypot(P.x-p.x,P.z-p.z);const want=d<4?clamp(angDiff(Math.atan2(P.x-p.x,P.z-p.z),r.yaw.rotation.y),-1.1,1.1):0;r.lk10+=(want-r.lk10)*(1-Math.exp(-dt*4));r.chest.rotation.y+=r.lk10*.55;r.head.rotation.y+=r.lk10*.45;}}catch(e){}};}
/* ---------- 3) canlı aktörler ---------- */
const POI10=[[30,34.5,'fire'],[21,26,'fire'],[39,26,'fire'],[20,18.5,'stall'],[40,18.5,'stall'],[20,34,'stall'],[40,34,'stall'],[18.5,26,'board'],[48,26,'stable'],[41,15,'work'],[19,41,'work'],[42,41,'work'],[80,27,'market'],[74,23,'market'],[24,66,'grave'],[78,68,'dock'],[60,44,'work']];
const ACTDEF10=[
 /* öncelik sırası: ilk 18 bölüm 1'de; ilerledikçe 30'a çıkar */
 ['guard','post',26.5,47],['guard','post',33.5,47],['guard','patrol'],['guard','patrol'],['work'],['work'],['work'],['work'],['work'],['ref'],['ref'],['ref'],['dog','roam'],['dog','sleep',22,16.8],['horse',0],['horse',1],['rat'],['raven'],
 ['guard','post',56,23],['guard','patrol'],['work'],['work'],['work'],['ref'],['ref'],['ref'],['dog','gate',30,45],['horse',2],['rat'],['raven']];
const PAL10={guard:[[0x3a3e48,0x5a5a62],[0x30343c,0x6a6a72],[0x403830,0x5a5048]],work:[[0x5a4630,0],[0x4a3a2a,0],[0x3a4a3a,0],[0x5a3a2a,0],[0x46402e,0]],ref:[[0x3a3440,0],[0x4a4038,0],[0x2e3238,0],[0x4a3030,0]]};
const PATROL10=[[18,45],[41,45],[41,16],[18,16]];
function tlActorCount10(){let n=18+Math.min(12,(P.acts||0)*3);if(LOW||SET.bat||SET.q==='low')return Math.min(n,16);return n;}
function tlMk10(def,i,z){const kind=def[0];const o={kind,i,mode:def[1],x:0,z:0,tx:0,tz:0,st:'go',t:0,spd:1.2,ph:hash2(i,3,1)*6,stuck:0,rig:null,g:null,lod:0,acc:0,wag:0};
 const hx=def[2],hz=def[3],p=POI10[(i*5)%POI10.length];
 const sp=kind==='horse'?tlFree10(49+def[1]*2.6,37.5,1.5):kind==='raven'?{x:30,z:26}:
  tlFree10(hx??p[0]+Math.sin(o.ph)*1.2,hz??p[1]+Math.cos(o.ph)*1.2,1.15);
 if(!sp)return null;
 if(kind==='guard'||kind==='work'||kind==='ref'){const pal=PAL10[kind][i%PAL10[kind].length];const rig=buildRig({rig:'hum',col:pal[0],skin:[0xc89a78,0xb08060,0xd8b090,0x9a7050][i%4],eye:0x222222,hood:kind==='ref'&&i%2?pal[0]:null,cloak:kind==='ref'?pal[0]:kind==='guard'?0x4a1a14:null,helm:kind==='guard'?pal[1]:null,pads:kind==='guard'?pal[1]:null,wpn:kind==='guard'?'sword':null});
  rig.root.scale.setScalar(.92+hash2(i,11,2)*.16);o.rig=rig;o.spd=kind==='guard'?1.25:kind==='work'?1.45:.95;o.spd*=.9+hash2(i,5,3)*.2;
  if(kind==='work'&&i%3!==2){const box=new THREE.Mesh(RG.box,mkMat(i%2?0x6a4a2a:0x5a5a62));box.scale.set(.3,.22,.24);box.position.set(0,-.62,.12);rig.handR.add(box);o.carry=1;}}
 else if(kind==='dog'){o.rig=buildRig({rig:'beast',col:[0x5a4632,0x2a2420,0x8a7a62][i%3],eye:0x222222,sc:.55});o.spd=1.9;}
 else if(kind==='horse'){o.rig=buildMount(Object.keys(MOUNTS)[0]);o.spd=0;}
 else if(kind==='rat'){o.g=new THREE.Group();const b=new THREE.Mesh(RG.box,mkMat(0x3a3030));b.scale.set(.1,.07,.2);b.position.y=.05;o.g.add(b);try{placeGLB(o.g,'street_rat',{h:.12},()=>{b.visible=false;});}catch(e){}o.spd=3.2;o.mode='rat';}
 else if(kind==='raven'){o.g=new THREE.Group();const m=mkMat(0x101014,{r:.6});const b=new THREE.Mesh(RG.sph,m);b.scale.set(.12,.1,.24);o.g.add(b);o.wl=new THREE.Mesh(RG.box,m);o.wl.scale.set(.34,.015,.14);o.wl.position.x=-.17;o.wr=o.wl.clone();o.wr.position.x=.17;
  const L=new THREE.Group(),Rw=new THREE.Group();L.add(o.wl);Rw.add(o.wr);o.g.add(L,Rw);o.L=L;o.R=Rw;o.cx=30+R(-5,5);o.cz=26+R(-5,5);o.rad=R(10,16);o.h=R(7.5,10.5);o.a=R(0,6.28);o.va=R(.25,.4)*(i%2?1:-1);}
 o.x=sp.x;o.z=sp.z;o.tx=o.x;o.tz=o.z;o.hx=o.x;o.hz=o.z;const root=o.rig?o.rig.root:o.g;root.position.set(o.x,0,o.z);z.group.add(root);o.root=root;
 /* paylaşımlı temas gölgesi */if(o.rig&&TEX&&TEX.dot){if(!TL10.shM)TL10.shM=new THREE.MeshBasicMaterial({map:TEX.dot,color:0x000000,transparent:true,opacity:.45,depthWrite:false});const sh=new THREE.Mesh(FXG.plane,TL10.shM);sh.rotation.x=-Math.PI/2;sh.position.y=.03;sh.scale.setScalar(kind==='horse'?1.6:kind==='dog'?.7:.9);root.add(sh);}
 if(kind==='dog'&&o.mode==='roam'){const it={kind:'npc3',x:o.x,z:o.z,r:1.4,label:'Köpeği sev',g:root,act(){o.wag=3;o.st='pet';o.t=2.5;try{sparks(o.x,.8,o.z,[[1,.5,.6]],6,1.2,.6,.06);}catch(e){}msg('Köpek kuyruğunu sallıyor.');}};z.inter.push(it);o.inter=it;}
 if(kind==='guard'&&o.mode==='patrol'){o.pi=i%PATROL10.length;}
 if(kind==='guard'&&o.mode==='post'){o.st='post';o.postYaw=o.hz>40?0:Math.PI/2;o.rig.yaw.rotation.y=o.postYaw;}
 if(kind==='raven')root.position.set(o.cx+Math.cos(o.a)*o.rad,o.h,o.cz+Math.sin(o.a)*o.rad);
 return o;}
function tlPick10(o){/* bir sonraki hedef: aynı mahallede, düz yolda (duvar yok) ulaşılabilir ilgi noktası */
 const tags=o.kind==='guard'?['board','fire','stable','work']:o.kind==='work'?['work','stall','market','dock','stable']:o.kind==='ref'?['fire','fire','board','stall','grave']:['fire','stall','work','board'];
 for(let t=0;t<8;t++){const p=POI10[RI(0,POI10.length-1)];if(tags.indexOf(p[2])<0)continue;const x=p[0]+R(-1.2,1.2),z=p[1]+R(-1.2,1.2);if(dist(o.x,o.z,x,z)<2||dist(o.x,o.z,x,z)>32)continue;if(!blocked(x,z,.3)&&tlClear10(TOWN,x,z,.85,false,o)&&losClear(o.x,o.z,x,z)){o.tx=x;o.tz=z;o.tag=p[2];o.poi=p;return true;}}
 for(let t=0;t<6;t++){const a=R(0,6.28),d=R(2,6),x=o.x+Math.cos(a)*d,z=o.z+Math.sin(a)*d;if(!blocked(x,z,.3)&&tlClear10(TOWN,x,z,.85,false,o)&&losClear(o.x,o.z,x,z)){o.tx=x;o.tz=z;o.tag='';return true;}}return false;}
function tlSync10(z,n){const lim=Math.min(n,ACTDEF10.length),existing=new Set();
 for(let i=TL10.act.length-1;i>=0;i--){const o=TL10.act[i];if(o.h29)continue;if(o.i<lim){existing.add(o.i);continue;}
  z.group.remove(o.root);if(o.inter){const j=z.inter.indexOf(o.inter);if(j>=0)z.inter.splice(j,1);}TL10.act.splice(i,1);}
 TL10.actWait.length=0;for(let i=0;i<lim;i++)if(!existing.has(i))TL10.actWait.push(i);
 TL10.n=n;}
function tlFill10(z){if(TL10.qgWait.length){const k=TL10.qgWait.shift();try{qgSpawn10(z,k);}catch(e){console.warn('town98 görevli',e);}return;}
 for(let n=0;n<2&&TL10.actWait.length;n++){const i=TL10.actWait.shift();try{const o=tlMk10(ACTDEF10[i],i,z);if(o)TL10.act.push(o);}catch(e){console.warn('town98 aktör',e);}}}
function tlBuild10(z){TL10.zid=z.id;TL10.act.length=0;TL10.qg={};TL10.qgWait.length=0;TL10.acts=-1;TL10.ped=null;tlSync10(z,tlActorCount10());}
function tlPedestals10(z){const n=Math.min(ACTS.length,P.acts||0);if(TL10.acts===n)return;TL10.acts=n;if(TL10.ped){z.group.remove(TL10.ped);}const g=new THREE.Group();const M=propMats();
 for(let a=0;a<n;a++){const sp=tlFree10(17.5,19+a*2.8),x=sp.x,y=sp.z;const p=new THREE.Group();p.position.set(x,0,y);p.rotation.y=Math.PI/2;
  mesh(RG.box,M.stoneD,p,0,.3,0,.7,.6,.7);mesh(RG.cyl,M.woodD,p,0,1.5,0,.04,2.2,.04);const cl=mkMat(parseInt((ACTS[a].ban||'#6a1a14').slice(1),16),{ds:1});mesh(RG.box,cl,p,0,2.0,.03,.45,.75,.02);g.add(p);}
 z.group.add(g);TL10.ped=g;}
/* bark balonları: oyuncunun durumuna tepki veren kısa replikler; en fazla 1 balon, 12–18 sn soğuma, panel açıkken gizli */
function barkLine10(o){const L=['Kül yine kalınlaştı bu sabah…','Ocak sönmesin, gece uzun.','Surlar dayanır mı dersin?','Ekmek bile kül tadında artık.','Kül Yağmurları başladığından beri kimse rahat uyumuyor.'];
 if(P.lvl<10)L.push('Yeni gelmişsin, değil mi? Gözünde hâlâ yol tozu var.');if(P.lvl>=30)L.push('Adını meyhanede duydum. Mahzenden dönen az olur.');
 if((P.acts||0)>0){const a=ACTS[Math.min(ACTS.length-1,P.acts-1)];L.push(`${a.n} sustu… senin işin mi o?`,'Meydandaki sancakları gördün mü? Her biri bir lanetin sonu.');}
 if(P.mythic)L.push('O eşyadaki ışık… gözlerimi alıyor.');
 if(o.kind==='guard')L.push('Kapıda sıra var, ama sana değil.','Nöbetin ortası en uzunu.');if(o.kind==='work')L.push('Yol ver, sırtım kırılacak!','Bu sandıklar kendi kendine taşınmıyor.');if(o.kind==='ref')L.push('Köyümüz yandı… burası son sığınak.','Ateşin başına gel, ısın biraz.');
 return L[RI(0,L.length-1)];}
function barkShow10(o){if(!TL10.bark){const d=document.createElement('div');d.id='bark10';document.body.appendChild(d);TL10.bark=d;}TL10.bark.textContent=barkLine10(o);TL10.bark.style.display='block';TL10.barkO=o;TL10.barkT=3.6;TL10.barkCd=R(12,18);}
function barkTick10(dt){const b=TL10.bark;TL10.barkCd-=dt;if(TL10.barkT>0){TL10.barkT-=dt;const o=TL10.barkO;if(TL10.barkT<=0||panelOpen()||!o){if(b)b.style.display='none';TL10.barkT=0;return;}
  TLV10.set(o.x,2.35*(o.root.scale.y||1),o.z).project(camera);b.style.left=((TLV10.x+1)/2*innerWidth)+'px';b.style.top=((1-TLV10.y)/2*innerHeight)+'px';return;}
 if(TL10.barkCd>0||panelOpen()||!(P.moving>.1))return;for(const o of TL10.act){if(o.kind!=='guard'&&o.kind!=='work'&&o.kind!=='ref')continue;if(Math.abs(o.x-P.x)<3.2&&Math.abs(o.z-P.z)<3.2){barkShow10(o);return;}}TL10.barkCd=1.5;}
/* tek aktör adımı (sıfır tahsis) */
function tlStep10(o,dt){const k=o.kind;
 if(k==='raven'){o.a+=o.va*dt;o.x=o.cx+Math.cos(o.a)*o.rad;o.z=o.cz+Math.sin(o.a)*o.rad;o.root.position.set(o.x,o.h+Math.sin(o.a*3)*.3,o.z);o.root.rotation.y=Math.atan2(-Math.sin(o.a)*o.va,Math.cos(o.a)*o.va);const f=Math.sin(T*9+o.ph)*.7;o.L.rotation.z=f;o.R.rotation.z=-f;return;}
 if(k==='horse'){animRig(o.rig,dt,{spd:0,act:null,hurt:0,T});if(o.rig.head)o.rig.head.rotation.x=.35+Math.sin(T*.8+o.ph)*.25;if(o.rig.tail)o.rig.tail.rotation.y=Math.sin(T*3+o.ph)*.5;return;}
 let spd=0;const dP=Math.hypot(P.x-o.x,P.z-o.z);
 if(k==='rat'){if(dP<3.5){const ax=(o.x-P.x)/(dP||1),az=(o.z-P.z)/(dP||1);if(!blocked(o.x+ax*.6,o.z+az*.6,.1)){o.tx=o.x+ax*3;o.tz=o.z+az*3;}}else if(o.st!=='go'&&(o.t-=dt)<=0){o.st='go';tlPick10(o);}}
 else if(k==='dog'){if(o.mode==='sleep'){if(o.rig.q12){o.rig.q12.lie=1;animRig(o.rig,dt,{spd:0,act:null,hurt:0,T});return;}/* V6-12 dört ayaklı: gerçek yatış pozu */o.rig.body.rotation.z=.9;o.rig.root.position.y=-.08;animRig(o.rig,0,{spd:0,act:null,hurt:0,T});return;}
  if(o.mode==='roam'&&o.cd>0)o.cd-=dt;if(o.mode==='roam'&&o.st!=='pet'&&dP<3.2&&!(o.cd>0)){o.cur=(o.cur||0)+dt;if(o.cur>4){o.cur=0;o.cd=25;o.tx=o.x;o.tz=o.z;o.st='idle';o.t=.3;}else if(dP>1.3){o.tx=P.x;o.tz=P.z;o.st='go';o.wag=Math.max(o.wag,.5);}}else if(o.mode==='roam'&&dP>=3.2&&o.cur>0){o.cur=Math.max(0,o.cur-dt);}else if(o.mode==='gate'&&dist(o.x,o.z,o.hx,o.hz)>4){o.tx=o.hx;o.tz=o.hz;o.st='go';}}
 else if(k==='guard'&&o.mode==='post'){o.tx=o.hx;o.tz=o.hz;}
 else if(k==='guard'&&o.mode==='patrol'&&o.st==='idle'&&o.t<=0){o.pi=(o.pi+1)%PATROL10.length;const p=PATROL10[o.pi];const fp=tlFree10(p[0],p[1]);if(losClear(o.x,o.z,fp.x,fp.z)){o.tx=fp.x;o.tz=fp.z;o.st='go';}else{o.t=.2;}}
 if(o.st==='go'){const dx=o.tx-o.x,dz=o.tz-o.z,d=Math.hypot(dx,dz);
  if(d<.25){o.st=(k==='guard'&&o.mode==='post')?'post':'idle';o.t=k==='rat'?R(1,3):k==='dog'?R(2,5):R(6,16);}
  else{let vx=dx/d,vz=dz/d;/* koşan oyuncuya yol ver */if(dP<1.4&&dP>.12&&k!=='dog'&&(P.x-o.x)*vx+(P.z-o.z)*vz>0){const sx=-vz,sz=vx,sd=(P.x-o.x)*sx+(P.z-o.z)*sz>0?-1:1;vx+=sx*sd*1.2;vz+=sz*sd*1.2;const l=Math.hypot(vx,vz)||1;vx/=l;vz/=l;}
   const x0=o.x,z0=o.z,step=Math.min(d,o.spd*dt);
   moveEnt(o,vx*step,vz*step,k==='rat'?.12:.28);
   const mx=o.x-x0,mz=o.z-z0,mv=Math.hypot(mx,mz);
   if(mv<step*.3){if((o.stuck+=dt)>1.2){o.stuck=0;o.st='idle';o.t=.7;}}else o.stuck=0;
   if(mv>.001){spd=mv/dt;const yw=Math.atan2(mx,mz);if(o.rig)o.rig.yaw.rotation.y+=angDiff(yw,o.rig.yaw.rotation.y)*(1-Math.exp(-dt*6));else o.root.rotation.y=yw;}}}
 else if(o.st==='idle'||o.st==='pet'){if((o.t-=dt)<=0){if(k==='guard'&&o.mode==='patrol'){o.t=0;}else{o.st='go';if(!tlPick10(o))o.st='idle',o.t=2;}}}
 else if(o.st==='post'){if(dist(o.x,o.z,o.hx,o.hz)>.4)o.st='go';else if(o.rig){const yy=o.rig.yaw;yy.rotation.y+=angDiff(o.postYaw,yy.rotation.y)*(1-Math.exp(-dt*4));}}
 if(o.inter){o.inter.x=o.x;o.inter.z=o.z;}
 o.root.position.x=o.x;o.root.position.z=o.z;
 if(o.rig){animRig(o.rig,dt,{spd:spd*1.6,act:null,hurt:0,T});const r=o.rig;
  if(k==='dog'&&r.tail){o.wag=Math.max(0,o.wag-dt*.3);r.tail.rotation.y=Math.sin(T*(o.wag>0?22:6))*(o.wag>0?.9:.35);}
  else if(spd===0&&o.st==='idle'&&r.armR){/* POI'ye özgü iş: ateşte el ısıtma, iş başında kazma/süpürme, tezgâhta bakınma */
   if(o.tag==='fire'&&o.poi){r.armL.rotation.x=r.armR.rotation.x=-1.05;r.armL.rotation.z=.25;r.armR.rotation.z=-.25;const f=Math.atan2(o.poi[0]-o.x,o.poi[1]-o.z);r.yaw.rotation.y+=angDiff(f,r.yaw.rotation.y)*Math.min(1,dt*3);}
   else if(o.tag==='work'||o.tag==='dock'){const c=(T*1.3+o.ph)%1;r.armR.rotation.x=r.armL.rotation.x=c<.5?lerp(-.3,-2.3,c*2):lerp(-2.3,-.3,(c-.5)*2);r.chest.rotation.x+=c>.5?.3:0;}
   else if(o.tag==='stall'||o.tag==='market'||o.tag==='board'){r.head.rotation.y=Math.sin(T*.6+o.ph)*.5;r.armR.rotation.x=-.4;}}}}
XTICK.push(dt=>{if(!P||!TOWN||Z!==TOWN){if(TL10.bark&&TL10.barkT>0){TL10.bark.style.display='none';TL10.barkT=0;}return;}
 if(TL10.zid!==TOWN.id){tlBuild10(TOWN);tlMapNpcs10(TOWN);qgSpawn10(TOWN);}
 else if(TL10.n!==tlActorCount10())tlSync10(TOWN,tlActorCount10());
 tlFill10(TOWN);tlPedestals10(TOWN);
 /* LOD: 20+ birim gizli ve 5 Hz; 12–20 arası 20 Hz; 12 içi her kare */
 for(const o of TL10.act){const d=Math.abs(o.x-P.x)+Math.abs(o.z-P.z)*.8;const de=Math.hypot(o.x-P.x,o.z-P.z),far=o.kind!=='raven'&&(o.far10?de>25:de>28);/* sis 15–31: 28 m ötesi zaten sisle örtülü; histerezis kıpırtıyı önler */o.far10=far;if(!o.h29)o.root.visible=!far;const hz=far?.2:d>14?.05:0;o.acc+=dt;if(o.acc<hz)continue;const sdt=Math.min(.25,o.acc);o.acc=0;tlStep10(o,sdt);}
 barkTick10(dt);
 /* ortam sesi: ateş çıtırtısı (yakındaysa) */TL10.snd.fire-=dt;if(TL10.snd.fire<=0){TL10.snd.fire=R(.5,1.3);if(AU.ctx&&SET.sound&&!panelOpen()&&tlDist10(30,26)<12)try{nz(.04,R(1800,3200),.025*(1-tlDist10(30,26)/12),2);}catch(e){}}});
