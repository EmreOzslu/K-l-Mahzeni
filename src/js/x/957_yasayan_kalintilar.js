/* 957 · Yaşayan Kalıntılar: keşfedilmiş, halen var olan dünya nesnelerinin
   yanında küçük taş damgası; sakin ve yakın durunca oyunun dünyasında
   bir yazıt. Yeni etkileşim, hikâye penceresi, kayıt, ganimet veya görev yok.
   Tek damga + tek Sprite; mevcut 557 yazıtları ve 811 sahneleri değişmez. */
const KALINTI957=(()=>{
 const off=/(?:^|[?&])c957=0(?:&|$)/.test(location.search);
 const S={z:null,it:null,key:null,a:null,mark:null,card:null,canvas:null,ctx:null,tx:null,lang:'',variant:0,t:1,near:0};
 const D={
  hearth80:{c:0xc5a16c,icon:'fire',tr:['KORUN PAYI','Nöbetçi son korunu bıraktı. Geri dönmedi.'],en:['EMBER SHARE','The watchman left his last ember. He never returned.']},
  kamp912:{c:0xc5a16c,icon:'fire',tr:['YOLCU PAYI','Üç kâse dizilmişti. Yalnız biri ılık.'],en:['WAYFARER’S SHARE','Three bowls stood here. Only one was warm.']},
  shrine:{c:0x9fbbad,icon:'seal',tr:['SESSİZ YEMİN','Yemin kazındı; altındaki isim silindi.'],en:['QUIET VOW','A vow was carved; the name beneath was erased.']},
  pact:{c:0xc0a087,icon:'broken',tr:['BEDEL TAŞI','İlk sözü verenin gölgesi taşta kaldı.'],en:['PRICE OF A VOW','The first speaker’s shadow stayed in the stone.']},
  rest457:{c:0xbca77e,icon:'arch',tr:['DİNLENEN İZ','Yolcu miğferini çıkardı. Yol bitmemişti.'],en:['RESTING TRACE','The traveler took off his helm. The road was not over.']},
  exit:{c:0x99b7aa,icon:'arch',tr:['ALT EŞİK','Son taşıyıcı kafesi bekledi; zincir dönmedi.'],en:['LOWER THRESHOLD','The last porter waited; the chain never turned.']},
  wp:{c:0x99b7aa,icon:'seal',tr:['YOL TAŞI','Üç el bu taşı tuttu. Birinin izi sıcaktı.'],en:['WAYSTONE','Three hands held this stone. One trace was still warm.']}
 };
 /* Her gerçek yer türü için üç ayrı kısa anlatı. Koordinat + kat + seed:
    tekrar ziyaret aynı yazıyı, başka mahzen farklı bir kalıntıyı gösterir. */
 const V={
  hearth80:[
   ['KÜL NÖBETİ','Kalenin çanı sustu. Bu ocak yanmaya devam etti.','ASH WATCH','The keep bell fell silent. This hearth kept burning.'],
   ['KÖZ YATAĞI','Kömürün altından kırık bir mühür çıktı.','EMBER BED','A broken seal emerged from beneath the coal.']],
  kamp912:[
   ['YARIM SEFER','Çadırda iki battaniye, kapıda tek çift ayak izi.','HALF A JOURNEY','Two blankets in the tent, one set of prints outside.'],
   ['KÜL YOLCUSU','Tüccar defterini kapadı. Son ismi yazmadı.','ASH WAYFARER','The trader shut the ledger. The last name went unwritten.']],
  shrine:[
   ['TAŞ DUASI','Mum söndüğünde dua duvarın içinden yankılandı.','STONE PRAYER','When the candle died, the wall echoed the prayer.'],
   ['İSİMSİZ TANIK','Sunakta yalnız eski bir halkaya yer kalmıştı.','NAMELESS WITNESS','Only an empty place for an old ring remained.']],
  pact:[
   ['YANKI MÜHRÜ','Taşa iki ses kazındı. Çıkan yalnız biriydi.','ECHO SEAL','Two voices were carved. Only one came out.'],
   ['KIRIK SÖZ','Yazının son harfi tersine dönmüştü.','BROKEN VOW','The final letter of the inscription was reversed.']],
  rest457:[
   ['PASLI SOLUK','Bir taşıyıcının dinlendiği taş hâlâ sıcaktı.','RUSTED BREATH','A porter’s resting stone was still warm.'],
   ['SESSİZ MOLA','Nöbet değişti. Eski muhafız yerinden kalkmadı.','QUIET REST','The watch changed. The old guard never rose.']],
  exit:[
   ['ZİNCİRİN SONU','Kafes aşağı indi. Yukarı yalnız boş halat döndü.','CHAIN’S END','The cage descended. Only an empty rope came back.'],
   ['EŞİKTEKİ SES','Kapı kapandı; aşağıdan taşa üç kez vuruldu.','THRESHOLD ECHO','The gate shut; three knocks came from below.']],
  wp:[
   ['KOR İZİ','İlk gezgin buraya döndü. Adını taşa bıraktı.','ASH TRACE','The first traveler returned and left a name in stone.'],
   ['YOL HAFIZASI','Taşın yüzündeki son çizgi kaleye bakıyordu.','ROAD MEMORY','The last mark on the stone faced the keep.']]
 };
 function variant(z,it){return ((Math.imul((z.floor|0)+1,0x45d9f3b)^Math.imul(Math.floor(it.x*16),0x27d4eb2d)^Math.imul(Math.floor(it.z*16),0x165667b1)^(z.seed|0))>>>0)%3;}
 function key(it){
  if(it?.kind==='shrine')return it.pactAltar13?'pact':'shrine';
  if(it?.kind==='portal')return it.pk==='exit'||it.pk==='bossexit'?'exit':null;
  return Object.prototype.hasOwnProperty.call(D,it?.kind)?it.kind:null;
 }
 const offsets=[[.96,0],[-.96,0],[0,.96],[0,-.96],[.73,.73],[-.73,.73],[.73,-.73],[-.73,-.73]];
 const ok=()=>!off&&SET.kalinti957!==false&&MODE==='play'&&P&&!P.dead&&Z?.kind==='dungeon'&&!LOW&&FGOV.lv<3&&!PANEL&&!BOON_OPEN;
 function anchor(z,p,it,los,block){
  let bx=0,bz=0,score=-Infinity;
  for(const d of offsets){const x=it.x+d[0],y=it.z+d[1];
   if(!ISARET956.seen(z,x,y)||block(x,y,.24)||!los(p.x,p.z,x,y)||!los(x,y,it.x,it.z))continue;
   let occupied=false;for(const o of z.inter){
    if(o===it||o.hidden||o.used)continue;
    const dx=o.x-x,dz=o.z-y;
    if(dx>-.7&&dx<.7&&dz>-.7&&dz<.7&&Math.hypot(dx,dz)<.7){occupied=true;break;}
   }
   if(occupied)continue;
   /* Yer, nesnenin yanında ve oyuncunun ayakları altında olmasın. */
   const dist=Math.hypot(p.x-x,p.z-y),s=Math.min(3,dist);
   if(s>score){score=s;bx=x;bz=y;}
  }
  return score>-Infinity?{x:bx,z:bz}:null;
 }
 function choose(z,p,los,block){
  let it=null,k=null,a=null,best=4.8;
  for(const o of z.inter){const typ=key(o);
   if(!typ||o.hidden||o.used||!o.g||o.g.visible===false||!ISARET956.seen(z,o.x,o.z))continue;
   const d=Math.hypot(o.x-p.x,o.z-p.z);if(d>=best||!los(p.x,p.z,o.x,o.z))continue;
   const at=anchor(z,p,o,los,block);if(!at)continue;best=d;it=o;k=typ;a=at;
  }
  return it?{it,key:k,a}:null;
 }
 function geometry(icon){
  const a=[];function st(ax,ay,bx,by,w=.025){const dx=bx-ax,dy=by-ay,n=Math.hypot(dx,dy)||1,x=-dy/n*w,y=dx/n*w;
   a.push(ax+x,ay+y,0,ax-x,ay-y,0,bx+x,by+y,0,bx+x,by+y,0,ax-x,ay-y,0,bx-x,by-y,0);}
  for(let i=0;i<8;i++){const p=Math.PI*i/4,q=p+.55;st(.42*Math.cos(p),.42*Math.sin(p),.42*Math.cos(q),.42*Math.sin(q),.018);}
  if(icon==='fire'){st(-.15,-.2,-.02,.2);st(-.02,.2,.12,-.04);st(.12,-.04,.20,.13);st(.20,.13,.20,-.22);st(.2,-.22,-.15,-.2);}
  else if(icon==='seal'||icon==='broken'){st(0,.29,.24,0);st(.24,0,.01,-.27);if(icon==='seal')st(.01,-.27,-.24,0);else st(-.02,-.27,-.10,-.15);st(-.24,0,0,.29);st(0,.29,0,-.27,.017);}
  else{st(-.23,-.24,-.23,.09);st(-.23,.09,0,.26);st(0,.26,.23,.09);st(.23,.09,.23,-.24);st(-.23,-.24,.23,-.24,.017);st(0,-.12,0,.12);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.computeBoundingSphere();return g;
 }
 const G=Object.create(null);
 function init(){if(S.mark)return;seeded(0x957b1,()=>{
  const mat=new THREE.MeshBasicMaterial({color:0xbca77e,side:THREE.DoubleSide,toneMapped:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
  for(const i of ['fire','seal','broken','arch'])G[i]=geometry(i);
  S.mark=new THREE.Mesh(G.seal,mat);S.mark.name='kalintiDamgasi957';S.mark.rotation.x=-Math.PI/2;S.mark.userData.keep12=1;S.mark.visible=false;S.mark.renderOrder=31/* zemin 30'da çizilir */;
  const c=document.createElement('canvas');c.width=768;c.height=256;S.canvas=c;S.ctx=c.getContext('2d');
  S.tx=new THREE.CanvasTexture(c);S.tx.minFilter=THREE.LinearFilter;S.tx.generateMipmaps=false;S.tx.encoding=THREE.sRGBEncoding;
  S.card=new THREE.Sprite(new THREE.SpriteMaterial({map:S.tx,transparent:true,depthWrite:false,depthTest:true,toneMapped:false}));
  S.card.name='kalintiYaziti957';S.card.scale.set(4.1,1.3667,1);S.card.visible=false;S.card.renderOrder=3;S.card.userData.keep12=1;
 });}
 function textFor(k,lang,n=0){if(!D[k])return null;const t=n>0&&V[k]?.[n-1];return t?(lang==='en'?t.slice(2,4):t.slice(0,2)):D[k][lang==='en'?'en':'tr'];}
 function paint(k,lang){
  const a=textFor(k,lang,S.variant),x=S.ctx;if(!x||!a)return;
  x.clearRect(0,0,768,256);x.fillStyle='#171412eb';x.fillRect(18,22,732,210);
  x.strokeStyle='#8c734b';x.lineWidth=3;x.strokeRect(18,22,732,210);
  x.textAlign='center';x.textBaseline='middle';x.fillStyle='#dfc69a';x.font='600 42px Georgia';x.fillText(a[0],384,72,680);
  x.strokeStyle='#6c5b44';x.beginPath();x.moveTo(100,108);x.lineTo(668,108);x.stroke();
  x.font='500 39px Georgia';x.fillStyle='#eee3ce';let lines=[],line='';
  for(const w of a[1].split(' ')){const test=line?line+' '+w:w;if(line&&x.measureText(test).width>648){lines.push(line);line=w;}else line=test;}if(line)lines.push(line);
  if(lines.length>2){x.font='500 33px Georgia';lines=[a[1]];}
  lines.forEach((l,i)=>x.fillText(l,384,lines.length===1?166:145+i*48,675));
  S.tx.needsUpdate=true;
 }
 function clear(){if(S.mark)S.mark.visible=false;if(S.card)S.card.visible=false;S.it=S.key=S.a=null;S.near=0;}
 function leave(){clear();if(S.mark?.parent)S.mark.parent.remove(S.mark);if(S.card?.parent)S.card.parent.remove(S.card);S.z=null;S.t=1;}
 function calm(z,p){
  if(p.act||p.roll||p.dead||(typeof HATIRA811!=='undefined'&&HATIRA811.S.t>=0))return false;
  for(const e of z.enemies){if(e.dead||e.hidden||e.ally)continue;
   const r=e.aggro?9:5,dx=e.x-p.x,dz=e.z-p.z;
   if(dx>-r&&dx<r&&dz>-r&&dz<r&&Math.hypot(dx,dz)<r)return false;
  }
  return true;
 }
 function tick(dt){
  if(!ok()){if(S.it)clear();return;}
  if(S.z!==Z){leave();S.z=Z;}
  if(S.it?.used||S.it?.hidden||S.it?.g?.visible===false)clear();
  S.t+=dt;if(S.t<.15)return;const elapsed=Math.min(.2,S.t);S.t=0;
  let pick=null;
  if(S.it&&Z.inter.includes(S.it)&&!S.it.used&&!S.it.hidden&&S.it.g&&S.it.g.visible!==false&&Math.hypot(P.x-S.it.x,P.z-S.it.z)<5.1&&
   ISARET956.seen(Z,S.it.x,S.it.z)&&S.a&&ISARET956.seen(Z,S.a.x,S.a.z)&&losClear(P.x,P.z,S.it.x,S.it.z)&&losClear(P.x,P.z,S.a.x,S.a.z))
    pick={it:S.it,key:S.key,a:S.a};
  else pick=choose(Z,P,losClear,blocked);
  if(!pick){if(S.it)clear();return;}
  if(!S.mark)init();const lang=LANG12==='en'?'en':'tr',a=pick.a;
  if(S.it!==pick.it){
   S.it=pick.it;S.key=pick.key;S.a=a;S.variant=variant(Z,S.it);S.near=0;
   const y=gY10(a.x,a.z,Z)||0;
   S.mark.geometry=G[D[S.key].icon];S.mark.material.color.setHex(D[S.key].c);S.mark.position.set(a.x,y+.035,a.z);
   S.card.position.set(a.x,y+2.05,a.z);Z.group.add(S.mark,S.card);S.lang='';
  }
  if(S.lang!==lang){paint(S.key,lang);S.lang=lang;}
  S.mark.visible=true;
  const near=Math.hypot(P.x-S.it.x,P.z-S.it.z)<2.8&&P.moving<.35&&calm(Z,P);
  S.near=near?Math.min(2,S.near+elapsed):0;S.card.visible=S.near>=.28;
 }
 if(!off){XTICK.push(tick);ON.add('preFloor',leave,0,'kalinti957-temiz');ON.add('die',leave,0,'kalinti957-olum');}
 return {S,D,key,anchor,choose,variant,textFor,calm,tick,leave};
})();
