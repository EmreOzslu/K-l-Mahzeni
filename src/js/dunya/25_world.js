/* ================= AÇIK DÜNYA: KÜL BOZKIRI =================
   kasabanın dışında, atla ~10 dakikada turlanan bölge. seviye ile ölçeklenen canavarlar, 10 önemli yer, nehir, göl, yollar, gece-gündüz. */
PERSIST.push('wpoi','mountLend');
const WW=190;
const WPOI=[
 {k:'gate',n:'Bozkır Kapısı',x:8,y:95,r:6},
 {k:'bandit',n:'Haydut Kampı',x:45,y:40,r:9,mobs:['cultist','brute','archer'],lead:'brute',ch:2},
 {k:'chapel',n:'Harabe Şapel',x:96,y:24,r:10,mobs:['knight','caster','wraith'],lead:'knight',ch:1,cursed:1},
 {k:'wolf',n:'Kurt İni',x:40,y:152,r:8,mobs:['wolf','wolf','gravedog'],lead:'wolf',ch:1},
 {k:'tree',n:'Yaşlı Ağaç',x:58,y:120,r:7,mobs:['treant','dryad','spore'],lead:'treant',ch:1},
 {k:'circle',n:'Taş Çember',x:130,y:98,r:8,shrine:1},
 {k:'tower',n:'Gözcü Kulesi',x:150,y:160,r:9,mobs:['archer','huntress','archer'],lead:'huntress',ch:2},
 {k:'lake',n:'Göl Adası',x:150,y:42,r:4,vault:1},
 {k:'village',n:'Terk Edilmiş Köy',x:96,y:166,r:12,mobs:['zombie','ghoul','bomber'],lead:'ghoul',ch:3},
 {k:'crater',n:'Cam Krateri',x:172,y:100,r:11,mobs:['imp','golem','smelter','slag'],lead:'golem',ch:1,wboss:1},
 {k:'hub',n:'Yol Ağzı',x:92,y:96,r:5,merchant:1}];
const WREG=[{x:30,y:95,mobs:['zombie','ghoul','gravedog','bomber']},{x:96,y:30,mobs:['knight','caster','shade','wraith']},{x:45,y:150,mobs:['wolf','charger','stag','huntress']},{x:60,y:60,mobs:['cultist','fiend','brute']},
 {x:150,y:50,mobs:['drowned','leech','siren','eel']},{x:165,y:110,mobs:['imp','hound','golem','smelter']},{x:140,y:160,mobs:['archer','dryad','spore','treant']},{x:100,y:150,mobs:['zombie','ghoul','necro']}];
function wRegion(x,y){let b=WREG[0],bd=1e9;for(const r of WREG){const d=(r.x-x)**2+(r.y-y)**2;if(d<bd){bd=d;b=r;}}return b.mobs.filter(m=>ENEMY[m]);}
function riverX(y){return 92+Math.sin(y/15)*9+Math.sin(y/37)*4;}
/* Sabit kare orman örnekleminde her oktavın aynı hash köşelerini bir kez üret.
   Float64 ve vnoise/fbm işlem sırası korunur (aynı grid ve seed). */
function worldFbm25(W,scale,o,s){const P=[];let amp=.5,f=1;
 for(let i=0;i<o;i++){const n=Math.floor((W-1)/scale*f)+2,ix=new Int32Array(W),u=new Float64Array(W),h=new Float64Array(n*n);
  for(let x=0;x<W;x++){const v=x/scale*f,k=Math.floor(v),d=v-k;ix[x]=k;u[x]=d*d*(3-2*d);}
  const seed=s+i*17;for(let y=0;y<n;y++)for(let x=0;x<n;x++)h[y*n+x]=hash2(x,y,seed);
  P.push({n,ix,u,h,amp});f*=2;amp*=.5;}
 return(x,y)=>{let t=0;for(let i=0;i<P.length;i++){const p=P[i],n=p.n,h=p.h,k=p.ix[y]*n+p.ix[x],u=p.u[x],v=p.u[y],a=h[k],b=h[k+1],c=h[k+n],d=h[k+n+1];t+=(a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v)*p.amp;}return t;};}
function genWorld(z){const W=WW;z.W=W;z.H=W;const g=new Uint8Array(W*W);z.grid=g;const set=(x,y,v)=>{if(x>=0&&y>=0&&x<W&&y<W)g[y*W+x]=v;};
 const road=new Uint8Array(W*W),near=(x,y,r)=>WPOI.some(p=>(p.x-x)**2+(p.y-y)**2<(p.r+r)**2);
 /* orman gürültüsü */
 const forest=worldFbm25(W,24,3,77),detail=worldFbm25(W,7,2,13);for(let y=0;y<W;y++)for(let x=0;x<W;x++){const f=forest(x,y)+detail(x,y)*.18;if(f>.6)g[y*W+x]=1;if(x<3||y<3||x>W-4||y>W-4)g[y*W+x]=1;}
 /* nehir + göl */
 for(let y=3;y<W-3;y++){const rx=riverX(y),w=3.4+Math.sin(y/9)*.8;for(let x=Math.floor(rx-w);x<=rx+w;x++)set(x,y,2);}
 const L=WPOI.find(p=>p.k==='lake');for(let y=L.y-16;y<=L.y+16;y++)for(let x=L.x-18;x<=L.x+18;x++){const d=((x-L.x)/17)**2+((y-L.y)/13)**2;if(d<1+fbm(x/5,y/5,2,4)*.25)set(x,y,2);}
 /* yollar */
 const paint=(x1,y1,x2,y2)=>{const n=Math.ceil(Math.hypot(x2-x1,y2-y1));for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t+Math.sin(t*9+x1)*1.5,y=y1+(y2-y1)*t+Math.cos(t*7+y1)*1.5;const ry0=Math.round(y-1),ry1=Math.round(y+0),ry2=Math.round(y+1);for(let a=-1;a<=1;a++){const cx=Math.round(x+a);for(let b=-1;b<=1;b++){const cy=b===-1?ry0:b===0?ry1:ry2;if(cx<3||cy<3||cx>W-4||cy>W-4)continue;road[cy*W+cx]=1;set(cx,cy,0);}}}};
 const P_=k=>WPOI.find(p=>p.k===k);const J1={x:58,y:95},HB=P_('hub'),J2={x:128,y:100};
 paint(P_('gate').x,P_('gate').y,J1.x,J1.y);paint(J1.x,J1.y,HB.x,HB.y);paint(HB.x,HB.y,J2.x,J2.y);paint(J2.x,J2.y,P_('crater').x,P_('crater').y);
 paint(J1.x,J1.y,P_('bandit').x,P_('bandit').y);paint(J1.x,J1.y,P_('tree').x,P_('tree').y);paint(P_('tree').x,P_('tree').y,P_('wolf').x,P_('wolf').y);
 paint(HB.x,HB.y,P_('chapel').x,P_('chapel').y);paint(HB.x,HB.y,P_('village').x,P_('village').y);paint(J2.x,J2.y,140,58);paint(J2.x,J2.y,P_('tower').x,P_('tower').y);
 /* önemli yerlerde açıklık */
 for(const p of WPOI){if(p.k==='lake')continue;for(let y=p.y-p.r;y<=p.y+p.r;y++)for(let x=p.x-p.r;x<=p.x+p.r;x++)if((x-p.x)**2+(y-p.y)**2<=p.r*p.r&&g[y*W+x]===1)set(x,y,0);}
 /* göl adası + geçit */for(let y=L.y-4;y<=L.y+4;y++)for(let x=L.x-4;x<=L.x+4;x++)if((x-L.x)**2+(y-L.y)**2<=16)set(x,y,0);for(let y=L.y+4;y<=L.y+16;y++)for(let a=0;a<2;a++)if(g[y*W+L.x+a]===2)set(L.x+a,y,0);
 /* kenar */for(let y=0;y<W;y++)for(let x=0;x<W;x++)if(x<3||y<3||x>W-4||y>W-4)g[y*W+x]=1;
 /* ulaşılamayanı ormana çevir */const st=[P_('gate').y*W+P_('gate').x],seen=new Uint8Array(W*W);seen[st[0]]=1;while(st.length){const c=st.pop(),x=c%W,y=(c/W)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+b)*W+x+a;if(!seen[n]&&g[n]===0){seen[n]=1;st.push(n);}}}
 for(let i=0;i<W*W;i++)if(g[i]===0&&!seen[i])g[i]=1;
 /* harabe duvarları (taş sütun) */
 const pil=(x,y)=>{if(g[y*W+x]===0&&!road[y*W+x]){g[y*W+x]=1;z.pil.add(y*W+x);}};
 const C=P_('chapel');for(let x=C.x-6;x<=C.x+6;x++){if(chance(.75))pil(x,C.y-5);if(chance(.6)&&Math.abs(x-C.x)>2)pil(x,C.y+5);}for(let y=C.y-5;y<=C.y+5;y++){if(chance(.7))pil(C.x-6,y);if(chance(.7))pil(C.x+6,y);}
 const T=P_('tower');for(let i=0;i<16;i++){const a=i/16*6.283;if(i!==4&&i!==5)pil(Math.round(T.x+Math.cos(a)*4),Math.round(T.y+Math.sin(a)*4));}
 const S=P_('circle');for(let i=0;i<9;i++){const a=i/9*6.283;pil(Math.round(S.x+Math.cos(a)*5.5),Math.round(S.y+Math.sin(a)*5.5));}
 const V=P_('village');[[-8,-6],[3,-8],[-9,4],[4,5]].forEach(([ox,oy])=>{const hx=V.x+ox,hy=V.y+oy;for(let x=0;x<5;x++)for(let y=0;y<4;y++){if(x===0||y===0||x===4||y===3){if(!(x===2&&y===3))pil(hx+x,hy+y);}}});
 /* kayalar */for(let k=0;k<70;k++){const x=RI(6,W-7),y=RI(6,W-7);if(g[y*W+x]===0&&!road[y*W+x]&&!near(x,y,3))pil(x,y);}
 z.road=road;const rooms=WPOI.map(p=>({x:p.x-4,y:p.y-4,w:8,h:8,cx:p.x,cy:p.y,poi:p}));z.rooms=rooms;z.exitRoom=rooms[0];z.start={x:P_('gate').x+2.5,z:P_('gate').y+.5};z.seen=new Uint8Array(W*W);}
/* görsel: yollar, su, orman zemini, GLB dekor, önemli yer objeleri */
function decorateWorld(z){const W=z.W,M=propMats();
 /* yol şeridi (tek mesh) */
 {const pos=[],uv=[];for(let y=0;y<W;y++)for(let x=0;x<W;x++){if(!z.road[y*W+x]||z.grid[y*W+x]!==0)continue;pos.push(x,0,y,x+1,0,y+1,x+1,0,y,x,0,y,x,0,y+1,x+1,0,y+1);const u=(x%4)/4,v=(y%4)/4,d=.25;uv.push(u,v,u+d,v+d,u+d,v,u,v,u,v+d,u+d,v+d);}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.computeVertexNormals();
  const mt=new (HIGH?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial)({map:LOW?null:pbr('dirt_floor','diff'),normalMap:LOW||!HIGH?null:pbr('dirt_floor','nor'),color:0xa08a6a,polygonOffset:true,polygonOffsetFactor:-2});const m=new THREE.Mesh(G,mt);m.position.y=.012;z.group.add(m);}
 /* orman zemini */
 {const pos=[],uv=[];for(let y=0;y<W;y++)for(let x=0;x<W;x++){if(z.grid[y*W+x]!==1)continue;pos.push(x,0,y,x+1,0,y+1,x+1,0,y,x,0,y,x,0,y+1,x+1,0,y+1);const u=(x%3)/3,v=(y%3)/3,d=1/3;uv.push(u,v,u+d,v+d,u+d,v,u,v,u,v+d,u+d,v+d);}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.computeVertexNormals();z.group.add(new THREE.Mesh(G,new THREE.MeshLambertMaterial({color:0x4a5038,map:LOW?null:pbr('brown_mud_leaves_01','diff')})));}
 /* su */
 {const mat=new THREE.MeshStandardMaterial({map:TEX.water.clone(),color:0x3c474d,transparent:true,opacity:.9,roughness:.15,metalness:.35,emissive:0x041616});mat.map.needsUpdate=true;mat.map.wrapS=mat.map.wrapT=THREE.RepeatWrapping;mat.map.repeat.set(W/4,W/4);
  const pl=new THREE.Mesh(FXG.plane,mat);pl.rotation.x=-Math.PI/2;pl.position.set(W/2,-.18,W/2);pl.scale.set(W,W,1);z.group.add(pl);z.anim.push({t:'liquid',o:mat.map,s:.03});
  const dk=new THREE.Mesh(FXG.plane,new THREE.MeshBasicMaterial({color:0x031010}));dk.rotation.x=-Math.PI/2;dk.position.set(W/2,-.6,W/2);dk.scale.set(W,W,1);z.group.add(dk);}
 /* köprüler: nehir üstünde yol */
 for(let y=3;y<W-3;y++){const rx=Math.round(riverX(y));if(z.road[y*W+rx]){const g=new THREE.Group();g.position.set(rx+.5,0,y+.5);mesh(RG.box,M.wood,g,0,.04,0,9,.12,3.2);for(let i=-4;i<=4;i+=2){mesh(RG.box,M.woodD,g,i,.3,1.55,.12,.6,.12);mesh(RG.box,M.woodD,g,i,.3,-1.55,.12,.6,.12);}mesh(RG.box,M.woodD,g,0,.58,1.55,9,.08,.1);mesh(RG.box,M.woodD,g,0,.58,-1.55,9,.08,.1);z.group.add(g);y+=6;}}
 /* dağınık doğa GLB */
 const nat=[['dead_tree_trunk_02',1.0],['dead_quiver_trunk',2.1],['tree_stump_01',.55],['root_cluster_01',.9],['namaqualand_boulder_02',.9],['single_root',.22],['pine_roots',.16],['dead_tree_trunk',.35]];
 for(let k=0;k<110;k++){const x=RI(5,W-6),y=RI(5,W-6);if(z.grid[y*W+x]!==0||z.road[y*W+x])continue;const g=new THREE.Group();g.position.set(x+.5,0,y+.5);z.group.add(g);const[n,h]=pick(nat);placeGLB(g,n,{h:h*R(.8,1.3),ry:R(0,6.28)});}
 /* önemli yerler */
 for(const p of WPOI){z.labels.push({x:p.x+.5,y:3.2,z:p.y+.5,t:p.n,sub:p.k==='gate'?'Kasabaya dönüş':p.mobs?'Tehlike':'Keşif'});
  const g=new THREE.Group();g.position.set(p.x+.5,0,p.y+.5);z.group.add(g);
  if(p.k==='gate'){addExit(z,p.x+.5,p.y+.5,'town');brazier(z,p.x+.5,p.y-2.5,0xffa040);brazier(z,p.x+.5,p.y+3.5,0xffa040);}
  if(p.k==='bandit'){const f=new THREE.Group();f.position.set(p.x+.5,0,p.y+.5);z.group.add(f);placeGLB(f,'stone_fire_pit',{h:.35});z.lights.push({x:p.x+.5,y:.8,z:p.y+.5,c:0xff8a3a,i:2.2,r:9,fl:1});z.emit.push({x:p.x+.5,y:.35,z:p.y+.5,k:'flame',c:hexArr(0xff8a3a),a:0});
   for(let i=0;i<4;i++){const a=i/4*6.28+.4,tx=p.x+Math.cos(a)*5.5,ty=p.y+Math.sin(a)*5.5;const t=new THREE.Group();t.position.set(tx,0,ty);t.rotation.y=-a;mesh(new THREE.ConeGeometry(1.2,1.6,4,1,true),mkMat(pick([0x6a5a3a,0x5a3a2a,0x4a4a3a]),{ds:1}),t,0,.8,0);z.group.add(t);}
   for(let i=0;i<5;i++){const q=new THREE.Group();q.position.set(p.x+R(-4,4),0,p.y+R(-4,4));z.group.add(q);placeGLB(q,pick(['Barrel_01','wooden_crate_01','wooden_crate_02','wine_barrel_01']),{h:R(.5,.8),ry:R(0,6)});}}
  if(p.k==='chapel'){const q=new THREE.Group();q.position.set(p.x+.5,0,p.y-3.2);z.group.add(q);placeGLB(q,'gothic_statue',{h:2});for(let i=0;i<3;i++)propMesh('candles',z,p.x-2+i*2,p.y-2);}
  if(p.k==='tree'){const q=new THREE.Group();q.position.set(p.x+.5,0,p.y+.5);z.group.add(q);placeGLB(q,'dead_quiver_trunk',{h:5.5});z.lights.push({x:p.x+.5,y:2,z:p.y+.5,c:0x9fe07a,i:1.5,r:8});}
  if(p.k==='wolf')for(let i=0;i<5;i++)propMesh('bones',z,p.x+R(-4,4),p.y+R(-4,4));
  if(p.k==='circle'){addShrine(z,p.x+.5,p.y+.5);z.lights.push({x:p.x+.5,y:1.5,z:p.y+.5,c:0x7fe0ff,i:1.6,r:8});}
  if(p.k==='lake'){addVault(z,p.x+.5,p.y+.5);}
  if(p.k==='village'){for(let i=0;i<6;i++){const q=new THREE.Group();q.position.set(p.x+R(-9,9),0,p.y+R(-9,9));z.group.add(q);placeGLB(q,pick(['Barrel_02','wooden_bucket_01','wicker_basket_01','wooden_crate_02']),{h:R(.4,.7),ry:R(0,6)});}}
  if(p.k==='crater'){for(let i=0;i<10;i++)decal(TEX.scorch,p.x+R(-8,8),p.y+R(-8,8),R(2,4),0xffffff,.8,1e9,false,z);z.lights.push({x:p.x+.5,y:1,z:p.y+.5,c:0xff4a10,i:2.4,r:12,fl:1});z.emit.push({x:p.x+.5,y:.2,z:p.y+.5,k:'lava',w:5,h:5,a:0});}
  if(p.k==='hub'){const rig=buildRig({hero:1,cls:'merc',rig:'hum',col:0x4a3a22,skin:0xc89a78,eye:0x222222,cloak:0x3a2a14});rig.root.position.set(p.x+2.5,0,p.y-2);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});
   const c=new THREE.Group();c.position.set(p.x+3.5,0,p.y-3);z.group.add(c);placeGLB(c,'wooden_barrels_01',{h:.8});
   z.inter.push({kind:'npc',x:p.x+2.5,z:p.y-2,r:2.2,label:'Seyyar Tüccar',act:()=>openNpc('alch')});z.labels.push({x:p.x+2.5,y:2.3,z:p.y-2,t:'Seyyar Tüccar',sub:'İksir · takas'});}
  if(p.ch)for(let i=0;i<p.ch;i++){const fp=freeSpot(z,p.x+R(-p.r*.6,p.r*.6),p.y+R(-p.r*.6,p.r*.6));addChest(z,fp.x,fp.z,!!p.cursed&&i===0);}}
 /* gömülü sandıklar + sunaklar */
 for(let k=0;k<14;k++){const x=RI(8,W-9),y=RI(8,W-9);if(z.grid[y*W+x]!==0)continue;addChest(z,x+.5,y+.5,chance(.2));}
 for(let k=0;k<5;k++){const x=RI(10,W-11),y=RI(10,W-11);if(z.grid[y*W+x]!==0||z.road[y*W+x])continue;addShrine(z,x+.5,y+.5);}}
/* POI bekçileri */
function wGuards(z,p){if(!p.mobs)return;const n=RI(5,8);p.alive=[];for(let i=0;i<n;i++){const fp=freeSpot(z,p.x+R(-p.r*.7,p.r*.7),p.y+R(-p.r*.7,p.r*.7));const e=spawnEnemy(z,pick(p.mobs.filter(m=>ENEMY[m])),fp.x,fp.z,i<2?1:0,{});if(e){e.poi=p.k;p.alive.push(e);}}
 const fp=freeSpot(z,p.x+.5,p.y+.5);const L=spawnEnemy(z,ENEMY[p.lead]?p.lead:p.mobs[0],fp.x,fp.z,2,{hpMul:2});if(L){L.poi=p.k;L.name=p.n+' Lideri · '+L.name;L.rig.root.scale.setScalar(1.25);p.alive.push(L);}
 if(p.wboss&&chance(.5)){const bk=pick(ACTS.map(a=>a.boss).filter(b=>BOSS[b]));const fp2=freeSpot(z,p.x+.5,p.y+3);const b=spawnEnemy(z,bk,fp2.x,fp2.z,3,{boss:true,hpMul:.6});if(b){b.poi=p.k;b.wboss=1;b.name='Bozkır Tiranı · '+(b.name||b.d.n);p.alive.push(b);msg('<b style="color:#ff5a3a">Cam Krateri\'nde bir tiran uyandı</b>');}}
 p.cleared=false;p.resp=0;}
function enterWorld(){if(guestNet()&&!NET.lock){msg('Partide lider girer');return;}const z=newZone('dungeon',{act:2,alvl:Math.max(1,P.lvl),floor:0});z.world=1;z.seed=9091;z.ff=1;z.depth=1;z.name='Yel Bozkırı';z.labels=z.labels||[];
 seeded(9091,()=>genWorld(z));seeded(9092,()=>decorateWorld(z));buildTiles(z);z.netReady=1;for(const p of WPOI){p.alive=null;p.found=false;}seeded(9093,()=>WPOI.forEach(p=>wGuards(z,p)));
 if(DZ)disposeZone(DZ);DZ=z;switchZone(z,z.start);P.wpoi=P.wpoi||{};
 if(!P.mount){P.mount='at';P.mountLend=1;msg('Bozkır için ödünç <b>Kömürcü Atı</b> verildi · binmek için binek tuşu');}
 banner('Yel Bozkırı','Açık dünya · canavarlar seviyene göre güçlenir');sfx('portal');WT.t=WT.t||60;}
{const _sz5=switchZone;switchZone=function(z,p){const was=Z&&Z.world;_sz5(z,p);if(was&&!(z&&z.world)&&P.mountLend){if(P.riding)dismount();P.mount=null;P.mountLend=0;}};}
setTimeout(()=>{if(P&&P.mountLend&&!(Z&&Z.world)){P.mount=null;P.mountLend=0;}},4000);
/* dinamik doğma / temizleme / keşif / gece-gündüz */
const WT={t:60,sp:0,night:0};
XTICK.push(dt=>{if(!Z||!Z.world)return;const z=Z;WT.t+=dt;WT.sp-=dt;
 /* seviye takibi */if(z.alvl!==Math.max(1,P.lvl))z.alvl=Math.max(1,P.lvl);
 /* keşif */for(const p of WPOI){if(!p.found&&Math.hypot(P.x-p.x,P.z-p.y)<p.r+3){p.found=true;P.wpoi=P.wpoi||{};if(!P.wpoi[p.k]){P.wpoi[p.k]=1;gainXp(Math.round(40*Math.pow(1.12,P.lvl)));bigMsg('KEŞFEDİLDİ · '+p.n,'#e0c890');sfx('lvl');save();}else msg('⌖ '+p.n);}
  if(p.alive&&!p.cleared&&p.alive.every(e=>e.dead)){p.cleared=true;p.resp=300;bigMsg(p.n+' TEMİZLENDİ','#9fe07a');sfx('vo_win');for(let i=0;i<3;i++)after(.2*i,()=>dropLoot(p.x+.5,p.y+.5,2,false));dropGold(Math.round(80*(1+P.lvl*.6)),p.x+.5,p.y+1);}
  if(p.cleared&&p.resp>0){p.resp-=dt;if(p.resp<=0&&Math.hypot(P.x-p.x,P.z-p.y)>30)wGuards(z,p);}}
 if(WT.sp>0)return;WT.sp=1.2;
 /* uzaktakileri sil */for(let i=z.enemies.length-1;i>=0;i--){const e=z.enemies[i];if(e.poi||e.dead||e.aggro)continue;if(Math.hypot(e.x-P.x,e.z-P.z)>55){z.group.remove(e.rig.root);disposeRig(e.rig);z.enemies.splice(i,1);}}
 /* yakına sürü doğur */let near=0;for(const e of z.enemies)if(!e.dead&&!e.poi&&Math.hypot(e.x-P.x,e.z-P.z)<32)near++;const night=WT.night>.5;const target=(P.riding?8:12)+(night?6:0);if(near>=target||z.enemies.length>(LOW?60:90))return;
 for(let t=0;t<20;t++){const a=R(0,6.283),d=R(20,30),x=P.x+Math.cos(a)*d,y=P.z+Math.sin(a)*d;const cx=Math.floor(x),cy=Math.floor(y);if(cellAt(z,cx,cy)!==0)continue;if(Math.hypot(x-WPOI[0].x,y-WPOI[0].y)<14)continue;
  const types=wRegion(cx,cy);if(!types.length)continue;const n=RI(3,5)+(night?1:0),magic=chance(.15+(night?.1:0)),main=pick(types);for(let k=0;k<n;k++){const fp=freeSpot(z,x+R(-1.5,1.5),y+R(-1.5,1.5));spawnEnemy(z,chance(.7)?main:pick(types),fp.x,fp.z,magic?1:0,{aff:magic?[pick(['vamp','hiz','ates','dirc','kalkan'])]:null});}
  if(chance(.08+(night?.06:0))){const fp=freeSpot(z,x,y);const e=spawnEnemy(z,main,fp.x,fp.z,2,{});if(e)e.name='Gezgin '+e.name;}break;}});
/* gece-gündüz (8 dk döngü) + ateşböcekleri + kuşlar */
const BIRDS=[];
/* Optimizasyon: gece-gündüz rengi her karede iki yeni THREE.Color kuruyordu; aynı iki renk nesnesi yeniden kullanılır. */
const WTC25={d:new THREE.Color(),n:new THREE.Color(0x060a18)};
XTICK.push(dt=>{if(!Z||!Z.world)return;const ph=(WT.t%480)/480;const n=clamp((Math.cos(ph*6.283)+.2)/1.2,0,1);WT.night=n;const A=ACTS[2];
 hemi.intensity=A.hemi[2]*lerp(1.15,.42,n);const c=WTC25.d.set(A.fog).lerp(WTC25.n,n*.85);scene.fog.color.copy(c);scene.background.copy(c);
 if(n>.5&&chance(dt*8))PA.emit(P.x+R(-9,9),R(.4,1.6),P.z+R(-9,9),R(-.3,.3),R(-.1,.2),R(-.3,.3),2.2,.07,[[.8,1,.3],[1,.9,.4]],0,1,0);
 if(BIRDS.length<3&&chance(dt*.2)&&n<.6){const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0x101010,side:THREE.DoubleSide});for(let i=0;i<RI(4,7);i++){const b=new THREE.Mesh(new THREE.PlaneGeometry(.35,.12),m);b.position.set(R(-2,2),R(-.4,.4),R(-2,2));g.add(b);}
  const a=R(0,6.28);g.position.set(P.x-Math.cos(a)*30,R(5,8),P.z-Math.sin(a)*30);Z.group.add(g);BIRDS.push({g,vx:Math.cos(a)*6,vz:Math.sin(a)*6,t:0,z:Z});}
 for(let i=BIRDS.length-1;i>=0;i--){const b=BIRDS[i];b.t+=dt;b.g.position.x+=b.vx*dt;b.g.position.z+=b.vz*dt;b.g.rotation.y=Math.atan2(b.vx,b.vz);b.g.children.forEach((c,k)=>{c.rotation.z=Math.sin(b.t*14+k)*.6;});if(b.t>12||b.z!==Z){b.z.group.remove(b.g);BIRDS.splice(i,1);}}});
/* kasabada giriş taşı */
townStation('world',17,36,0x9fe07a,'Bozkır Kapısı','Açık dünya · atla gez',()=>enterWorld());
SYSL.push(['♞','Yel Bozkırı','Kasabanın güneyindeki Bozkır Kapısı: açık dünya, 10 önemli yer, nehir, göl, gece-gündüz, seviyene göre canavarlar.',null]);
window.__w={enterWorld,WPOI,WT};
window.__dbg=()=>{try{renderer.render(scene,camera);return 'ok'}catch(e){return String(e.stack).slice(0,900)}};
window.__dbg2=()=>{const bad=[];scene.traverse(o=>{if(!o.geometry)return;const a=o.geometry.attributes;for(const k in a)if(!a[k])bad.push([o.type,o.geometry.type,k]);if(o.geometry.attributes.position&&!o.geometry.attributes.position.count)bad.push(['empty',o.type,o.geometry.type]);if(o.isInstancedMesh&&!o.count)bad.push(['inst0',o.geometry.type]);});return bad.slice(0,10);};
/* r128: aynı malzemeyi renkli ve renksiz InstancedMesh paylaşınca çöküyor → hepsine renk ver */
{const _bt=buildTiles;buildTiles=function(z){_bt(z);const w=new THREE.Color(1,1,1);z.group.traverse(o=>{if(o.isInstancedMesh&&!o.instanceColor&&o.count){for(let i=0;i<o.count;i++)o.setColorAt(i,w);o.instanceColor.needsUpdate=true;}});};}
