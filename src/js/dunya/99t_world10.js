/* ================= 1.0.7+ · Açık dünya: Kül Kalesi'nden 4 yöne çıkış (her yön ayrı seed + bölge paleti) ve her açık dünyada Büyük Mahzen girişi ================= */
const WDIR10={p:null,list:{
 kuzey:{n:'Kurşun Dağları',act:4,seed:7100,col:0xc0a0ff,x:40,y:5,t:'Kuzey Kapısı'},
 dogu:{n:'Yanık Topraklar',act:3,seed:7200,col:0xff8a40,x:74,y:34,t:'Doğu Kapısı'},
 bati:{n:'Kurumuş Ovalar',act:0,seed:7300,col:0xd0b080,x:5,y:34,t:'Batı Kapısı'}}};
{const _nz=newZone;newZone=function(kind,o){if(WDIR10.p&&kind==='dungeon'&&o&&o.floor===0)o=Object.assign({},o,{act:WDIR10.p.act});return _nz.call(this,kind,o);};}
{const _sd=seeded;seeded=function(seed,fn){if(WDIR10.p&&seed>=9091&&seed<=9095)seed=seed-9091+WDIR10.p.seed;return _sd.call(this,seed,fn);};}
function enterDir10(k){const D=WDIR10.list[k];if(!D)return enterWorld();WDIR10.p=D;try{enterWorld();}finally{WDIR10.p=null;}if(Z&&Z.world){Z.name=D.n;Z.dir10=k;Z.seed=D.seed;banner(D.n.toUpperCase(),'Kül Kalesi\'nin '+D.t.split(' ')[0].toLowerCase()+'i · açık dünya');}}
for(const k in WDIR10.list){const D=WDIR10.list[k];try{townStation('w10'+k,D.x,D.y,D.col,D.t,D.n+' · açık dünya',()=>enterDir10(k));}catch(e){console.warn('w10',e);}}
/* Büyük Mahzen: açık dünyada uzak bir noktada giriş → açılmış en derin "devasa" kat (5'in katı) */
function vaultFloor10(){const top=Math.max(1,P.maxFloor||1);let f=Math.floor(top/5)*5;if(f<5)f=5;return Math.min(f,MAXFLOOR);}
{const _ew=enterWorld;enterWorld=function(){const r=_ew.apply(this,arguments);try{const z=Z;if(!z||!z.world||z.vault10)return r;z.vault10=1;let best=null,bd=0;for(let t=0;t<60;t++){const x=RI(4,z.W-5),y=RI(4,z.H-5);if(cellAt(z,x,y)!==0)continue;const d=Math.hypot(x-z.start.x,y-z.start.z);if(d>bd){bd=d;best={x:x+.5,z:y+.5};}}
  if(best){const g=new THREE.Group();g.position.set(best.x,0,best.z);const M=propMats();mesh(RG.box,M.stoneD,g,-1,1,0,.5,2,.5);mesh(RG.box,M.stoneD,g,1,1,0,.5,2,.5);mesh(RG.box,M.stoneD,g,0,2.1,0,2.6,.4,.6);mesh(RG.box,new THREE.MeshBasicMaterial({color:0x05030a}),g,0,.9,0,1.5,1.8,.2);z.group.add(g);
   z.lights.push({x:best.x,y:1.2,z:best.z,c:0x9070ff,i:1.6,r:6,fl:1});z.labels.push({x:best.x,y:2.8,z:best.z,t:'Büyük Mahzen',sub:vaultFloor10()+'. kat · devasa'});
   z.inter.push({kind:'npc3',x:best.x,z:best.z,r:2,label:'Büyük Mahzen · in',g,act(){if(typeof guestNet==='function'&&guestNet()){msg('Partide lider girer');return;}enterFloor(vaultFloor10());}});}}catch(e){console.warn('vault10',e);}return r;};}
