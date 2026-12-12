/* ===== x78 · FAZ 3 · Kasaba ve dünya =====
   1) Kül Kuyusu: kuyu ağzında nefes alan sarı ışıma; iki derinlikte katman (yakın/uzak) → kamerayla doğal paralaks. Işık kaynağı YOK, 3 çizim.
   2) 37. Singvar heykeli: kuyunun batısında, kuyuya bakar; taş kaide + figür + kılıç. Tek birleşik mesh (Bag21).
   3) Kuzeyde Konsey Sarayı cephesi (arka plan), sağ altta Kapakçılar üssü (çadır, sancak, sandık); birleşik mesh.
   4) Kasaba ilerlemeyle değişir: 10. katta kuyu çevresine 4 mangal, 25. katta 8; 35. kattan sonra kuyu ışığı turkuaza (Kefaret Kuyusu) döner.
   5) NPC alt yazıları ilerlemeye göre değişen kısa, gri cümleler.
   6) Düşman–taş: düşmanlar duvara biraz daha geniş yarıçapla çarpar (görsel taşın içine gömülmez); içine düşmüşse en yakın boş noktaya kayarak çıkar.
   60 FPS: tüm yapı açılışta bir kez kurulur; kare başına 2 malzeme opaklığı yazılır. */
Object.assign(T76D,{
 statue:['37 Singvar','The 37th Singvar'],statued:['Kuyuya ilk inen. Dönen olmadı.','First to descend. None returned.'],
 council:['Konsey Sarayı','Council Palace'],kap:['Kapakçılar Üssü','Lidkeepers Camp'],kapd:['Kuyunun kapağını onlar bekler','They guard the lid of the well']});
const F78={glow:[],t:0,built:null,tier:-1};
function f78Tier(){const f=(P&&P.maxFloor)||0;return f>=35?3:f>=25?2:f>=10?1:0;}
/* ---------- 1) kuyu ışıması ---------- */
function wellGlow78(z){if(typeof K21==='undefined'||!K21.cx)return;const cx=K21.cx,cz=K21.cz,r=(K21.hole||2.2)*.92;
 const mk=(y,rad,op)=>{const m=new THREE.MeshBasicMaterial({color:0xffc870,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false});
  const o=new THREE.Mesh(new THREE.CircleGeometry(rad,28),m);o.rotation.x=-Math.PI/2;o.position.set(cx,y,cz);o.renderOrder=2;z.group.add(o);F78.glow.push({m,o,base:op});return o;};
 mk(-1.1,r,.30);mk(-3.6,r*.8,.45);
 const sh=new THREE.Mesh(new THREE.CylinderGeometry(r*.85,r*.95,3.2,24,1,true),new THREE.MeshBasicMaterial({color:0xffb050,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 sh.position.set(cx,.4,cz);z.group.add(sh);F78.glow.push({m:sh.material,o:sh,base:.07});}
/* ---------- 2–4) yapılar ---------- */
function free78(z,x,y){try{return cellAt(z,Math.floor(x),Math.floor(y))===0;}catch(e){return false;}}
function solid78(z,x0,y0,x1,y1){for(let y=Math.floor(y0);y<=Math.floor(y1);y++)for(let x=Math.floor(x0);x<=Math.floor(x1);x++)if(x>=0&&y>=0&&x<z.W&&y<z.H)z.grid[y*z.W+x]=1;}
/* 37. Singvar: önceki heykelin boyu ×1,20. Kaide aynı geçiş alanında,
   yüzey ve oyma ayrıntıları tek statik taş örgüsünde. */
function statue78(S,x,z,face){
 const c=Math.cos(face),s=Math.sin(face),K=1.3*1.2,st=0x9c9486,dk=0x5b5750,lt=0xbfb19a,ash=0x777363;
 const L=(a,b)=>[x+(a*c+b*s)*K,z+(-a*s+b*c)*K];
 const B=(dx,y,dz,w,h,d,col)=>{const p=L(dx,dz);S.box(p[0],y*K,p[1],w*K,h*K,d*K,col,face);};
 const G=(geo,dx,y,dz,w,h,d,col,rx=0,rz=0)=>{
  const p=L(dx,dz);S.add(geo,p[0],y*K,p[1],w*K,h*K,d*K,col,rx,face,rz);
 };
 const taper=new THREE.CylinderGeometry(.5,.64,1,8);
 function stone(points,depth,bevel,dx,y,dz,col){
  const sh=new THREE.Shape();points.forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1});
  g.translate(0,0,-depth/2);G(g,dx,y,dz,1,1,1,col);g.dispose();
 }
 // Dar kaide, katmanlı silme ve yüzünde kabartma taş plaka.
 B(0,.22,0,1.28,.44,1.66,dk);B(0,.48,0,1.24,.10,1.54,lt);
 B(0,.70,0,1.08,.34,1.35,ash);B(0,.92,0,1.22,.105,1.51,st);B(0,1.00,0,1.09,.06,1.27,dk);
 B(0,.72,.683,.66,.24,.025,dk);B(0,.72,.702,.61,.195,.022,lt);
 for(let i=-1;i<=1;i++)B(i*.105,.72,.72,.023,.114- Math.abs(i)*.025,.01,ash);
 // Yük taşıyan bacak önde; dizlikler, göğüslük, kemer ve kıvrımlı pelerin.
 G(taper,-.24,1.54,.14,.30,.98,.27,st,-.08,.035);G(taper,.25,1.53,-.13,.29,.96,.26,ash,.11,-.06);
 B(-.25,1.09,.23,.27,.15,.42,dk);B(.26,1.09,-.025,.27,.15,.40,dk);
 B(-.24,1.66,.279,.23,.22,.11,lt);B(.25,1.63,.013,.23,.21,.10,st);
 B(0,2.08,0,.63,.24,.41,dk);B(0,2.08,.219,.15,.115,.04,lt);
 G(taper,0,2.55,0,.59,.82,.38,st,0,Math.PI);
 B(0,2.83,.215,.56,.16,.09,lt);B(0,2.92,0,.86,.15,.44,st);
 for(let i=-1;i<=1;i++)G(taper,i*.246,2.28,-.26,.27,1.40,.091,i===0?ash:dk,-.12,i*.062);
 B(0,3.10,0,.20,.14,.20,ash);G(taper,0,3.34,0,.33,.39,.35,st,0,Math.PI);
 B(0,3.50,.024,.35,.07,.37,lt);B(0,3.36,.197,.25,.052,.025,dk);
 G(taper,.48,3.13,0,.215,.66,.22,ash,-.06,-.14);B(.54,3.54,0,.19,.30,.18,st);
 // Kırık uçlu değil: tek keskin siluet, oyulu oluk ve ağır taş kılıç kabzası.
 B(.54,3.72,0,.52,.10,.16,lt);
 stone([[-.079,0],[.079,0],[.057,1.24],[0,1.635],[-.057,1.24]],.073,.012,.54,3.758,0,lt);
 B(.54,4.45,.05,.025,1.16,.007,ash);
 G(taper,-.47,2.67,.14,.22,.59,.21,ash,.26,.06);
 stone([[-.32,.37],[.32,.37],[.28,-.16],[0,-.48],[-.28,-.16]],.11,.028,-.57,2.56,.33,dk);
 stone([[-.27,.31],[.27,.31],[.23,-.14],[0,-.40],[-.23,-.14]],.035,.012,-.57,2.56,.414,st);
 stone([[0,.22],[.14,.025],[0,-.19],[-.14,.025]],.032,.008,-.57,2.56,.445,lt);
 taper.dispose();
}
function build78(z){if(!z||z.f78||typeof K21==='undefined'||typeof Bag21==='undefined'||typeof mats21!=='function')return;z.f78=1;const M=mats21();
 const S=new Bag21(),Wd=new Bag21(),Cl=new Bag21(),Mt=new Bag21(),Gl=new Bag21();
 /* heykel: kuyunun batısı, kuyuya bakar */
 let sx=K21.cx-(K21.hole||2.2)-6.2,sz=K21.cz;const HS=new Bag21();for(let k=0;k<6&&!(free78(z,sx,sz)&&free78(z,sx-.8,sz)&&free78(z,sx+.8,sz));k++)sx+=.6;
 if(free78(z,sx,sz)){statue78(HS,sx,sz,Math.PI/2);solid78(z,sx-1,sz-1,sx+1,sz+1);
  /* heykel = Dünya Kademesi: ayrı sunak etiketi kalkar, etkileşim heykelde */
  z.labels=z.labels.filter(l=>!/^(Dünya Kademesi|World Tier)$/.test(l.t||''));
  const ti=z.inter.find(i=>i.kind==='tier');if(ti){ti.x=sx+1.25;ti.z=sz;ti.r=2.2;ti.label=T76('statue')+' · '+(typeof t27==='function'?t27('Dünya Kademesi','World Tier'):'Dünya Kademesi');}
  else z.inter.push({kind:'tier',x:sx+1.25,z:sz,r:2.2,label:T76('statue'),act:()=>openNpc('tier')});
  z.labels.push({x:sx,y:8.75,z:sz,t:T76('statue'),sub:(typeof t27==='function'?t27('Dünya Kademesi','World Tier'):'Dünya Kademesi')+' · '+T76('statued')});}
 /* konsey sarayı cephesi (kuzey, arka plan) */
 const px=23,pz=-4.5;S.box(px,.6,pz+2.2,20,1.2,2.6,0x5a554e);S.box(px,1.3,pz+1.4,18,.3,1.2,0x6a655e);S.box(px,4.6,pz,18,8.4,3,0x4e4a44);
 for(let i=0;i<8;i++){const x=px-7.7+i*2.2;S.cyl(x,4.2,pz+1.75,.32,6.8,0x7a756d);S.box(x,7.75,pz+1.75,.8,.3,.8,0x6a655e);}
 S.box(px,8.5,pz+.4,19,.7,3.6,0x5a554e);S.box(px,10.2,pz,12,2.4,3,0x4e4a44);S.cyl(px,11.8,pz,2.4,1.4,0x5e5a53);
 Cl.box(px-4.4,6.4,pz+1.8,.9,3.4,.05,0x4a5a5c);Cl.box(px+4.4,6.4,pz+1.8,.9,3.4,.05,0x4a5a5c);
 z.labels.push({x:px,y:9.5,z:pz+2,t:T76('council'),sub:''});
 /* Kapakçılar üssü (sağ alt) */
 let n=0;const tents=[[42.6,36.6],[40.4,38.2],[43.6,38.6]];for(const t of tents){if(!free78(z,t[0],t[1]))continue;n++;
  Cl.add(new THREE.ConeGeometry(1,1.6,6),t[0],.8,t[1],1.2,1,1.2,0x5a4a3a,0,0,0);Wd.cyl(t[0],.9,t[1],.05,1.9,0x3a2a1e);solid78(z,t[0]-.6,t[1]-.6,t[0]+.6,t[1]+.6);}
 if(n){const bx=41.5,bz=36.8;if(free78(z,bx,bz)){Wd.cyl(bx,1.8,bz,.06,3.6,0x3a2a1e);Cl.box(bx+.42,3,bz,.8,1.1,.03,0x2A6F75);Wd.box(bx+1,.3,bz+.9,.7,.6,.6,0x5a4030);Wd.box(bx+1.1,.82,bz+.9,.5,.44,.5,0x6a4a34);}
  z.labels.push({x:42,y:2.8,z:37.4,t:T76('kap'),sub:T76('kapd')});}
 /* mangallar (ilerleme) */
 const tr=f78Tier(),nb=tr>=2?8:tr>=1?4:0;for(let i=0;i<nb;i++){const a=i/nb*Math.PI*2+Math.PI/8,x=K21.cx+Math.cos(a)*4.4,y=K21.cz+Math.sin(a)*4.4;if(!free78(z,x,y))continue;
  Mt.cyl(x,.45,y,.08,.9,0x3a3632);Mt.add(new THREE.CylinderGeometry(.32,.18,.22,8),x,.98,y,1,1,1,0x4a4540,0,0,0);Gl.add(new THREE.SphereGeometry(.2,8,6),x,1.1,y,1,.6,1,0xc8803a,0,0,0);}
 const ud={f78:1};S.build(M.stone,z.group,ud);
 /* heykel: dokusuz açık mermer + hafif kenar parlaması, tepeden insan silueti okunsun */
 if(HS.L.length){if(!F78.hm){let mp=null,nm=null;try{mp=pbr('sx_rock_face_0','diff');nm=pbr('sx_rock_face_0','nor');}catch(e){}
  F78.hm=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,map:mp,normalMap:LOW?null:nm,roughness:.95,metalness:0,emissive:0x1c1a17,emissiveIntensity:.12});if(F78.hm.normalScale)F78.hm.normalScale.set(1,1);};HS.build(F78.hm,z.group,ud);}Wd.build(M.wood,z.group,ud);Cl.build(M.cloth,z.group,ud);Mt.build(M.metal,z.group,ud);Gl.build(M.glow,z.group,ud);
 wellGlow78(z);F78.tier=tr;}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='town'){if(z.f78&&F78.tier!==f78Tier()){/* ilerleme değişti: yalnız yeniden kurulumda yeni mangallar */}build78(z);npcLines78(z);}}catch(e){console.warn('faz3',e);}return r;};}
setTimeout(()=>{try{if(Z&&Z.kind==='town'){build78(Z);npcLines78(Z);}}catch(e){}},2500);
XTICK.push(()=>{if(!F78.glow.length||!Z||Z.kind!=='town')return;const t=performance.now()*.0011,b=.72+.28*Math.sin(t);const tq=f78Tier()>=3;
 for(let i=0;i<F78.glow.length;i++){const g=F78.glow[i];g.m.opacity=g.base*(i===1?(.8+.2*Math.sin(t*.7+1)):b);}
 if(tq!==F78.tq){F78.tq=tq;for(const g of F78.glow)g.m.color.setHex(tq?0x4A9BA1:(g.base<.1?0xffb050:0xffc870));}});
/* ---------- 5) NPC gri cümleleri ---------- */
const NL78={
 0:[['Kuyu ses vermiyor. İyi bir işaret değil.','The well gives no sound. Not a good sign.'],['Ekmek yok, haber yok. Sen in bari.','No bread, no news. You go down then.'],['Kapakçılar yine ücret istedi.','The Lidkeepers asked for their fee again.']],
 1:[['Aşağıdan döndün. Herkes bunu söyleyemez.','You came back up. Not everyone can say that.'],['Mangalları yaktık; kül sana yol göstersin.','We lit the braziers; let the ash guide you.'],['Fiyatlar düştü mü? Hayır. Ama umut biraz arttı.','Prices fell? No. But hope rose a little.']],
 2:[['Konsey adını anmaya başladı. Bu iyi mi, bilmiyorum.','The council has begun speaking your name. Good or bad, I can not tell.'],['Derinlik insanı değiştirir. Seni de değiştirdi.','Depth changes people. It changed you.']],
 3:[['Su artık başka renk. Kefaret Kuyusu diyorlar.','The water is another colour now. They call it the Well of Atonement.'],['Singvar seni bekliyor mu, yoksa sen mi onu?','Is Singvar waiting for you, or you for him?']]};
function npcLines78(z){try{const tr=f78Tier(),L=NL78[tr]||NL78[0],en=typeof LANG12!=='undefined'&&LANG12==='en';let i=0;
 for(const lb of z.labels){if(!lb||!lb.t||lb.f78n)continue;for(const k in NPCS){if(NPCS[k].n===lb.t){lb.sub=L[(i++)%L.length][en?1:0];break;}}}}catch(e){}}
/* ---------- 6) düşman–taş çakışması ---------- */
const DIR78=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];
{const _me=moveEnt;moveEnt=function(o,dx,dz,r){if(o===P||!o||o.fly||!Z||Z.kind!=='dungeon')return _me.apply(this,arguments);r=Math.min(.45,(r||.3)+.08);const hit=_me.call(this,o,dx,dz,r);
 try{if(blocked(o.x,o.z,r*.7)){for(let s=.3;s<=1.5;s+=.3){let ok=false;for(const d of DIR78){const x=o.x+d[0]*s,y=o.z+d[1]*s;if(!blocked(x,y,r)){o.x=x;o.z=y;ok=true;break;}}if(ok)break;}}}catch(e){}return hit;};}
