/* KASABA148 · Kül Kalesi malzeme çeşitliliği: (1) 17 dış ev: tohumlu 6 duvar + 4 çatı + üst kat (cumba) + taş taban/köşe taşı, (2) 6 ana bina: koyu taş taban, köşe taşları, üst kat kaplaması, iç zemin dokusu, (3) zemin: meydan arnavut kaldırımı, kuyu döşemesi, bina önleri/avlular, dış mahalle toprak-kül, kenarlarda ağır kenar geçişi.
   Kale21'den ÖNCE yüklenir (dosya sırası): yalnız sarmalar; çizim çağrısı +~25 (tekrar eden dekor birleşik torba / InstancedMesh), yeni ışık yok, malzemeler önbellekli. Harita üretimi/tohum değişmez (yalnız görünüş; seçim hash2 ile sabit). */
const T148={},PBR148={};
let PB148=null,FL148B=null,CATM148=null;
/* köşeli (vertexColors) doku malzemesi: duvar/çatı/zemin; ad+opsiyon başına bir kez */
function tm148(n,nor){const k=n+(nor?'n':'');if(T148[k])return T148[k];const SM=HIGH?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial;
 const o={map:pbr(n,'diff'),vertexColors:true};if(HIGH){o.roughness=.92;o.metalness=0;}
 const m=new SM(o);if(HIGH&&nor&&!LOW&&SET.q!=='low'){try{m.normalMap=pbr(n,'nor');m.normalScale=new THREE.Vector2(1,1);}catch(e){}}return T148[k]=m;}
const WS148=[/* duvar stilleri: doku, UV ölçeği, taban ton, tür */
 ['sx_castle_wall_1',.3,0xb4aca0,'s'],['medieval_wall_02',.34,0xe2d2b2,'p'],['old_stone_wall',.4,0xc6baa8,'s'],
 ['nw_brick_0',.45,0xd49a80,'b'],['nw_dbrick_0',.4,0xa4a6a4,'s'],['old_planks_02',.5,0xb69674,'w']];
const RS148=[/* çatı stilleri: doku, UV, renk, eğim, kalınlık */
 ['nr_slate_0',.35,0xa0a0a2,.56,.18],['nr_slate_0',.35,0xdc8260,.6,.18],['nf_straw_0',.3,0xf0d89c,.78,.3],['nr_wood_0',.35,0xb09070,.5,.2]];
const DOOR148=[0x3a2414,0x2a3a3a,0x4a2a20,0x34302a],SHUT148=[0x5a4a3a,0x2e4a4a,0x4a3236,0x4a4a3a],BEAM148=[0x4a3424,0x3a2a1e,0x5a4430];
const TINT148=[0xd8b090,0x9ca8b0,0xb0b098];
/* ---------- (1) dış mahalle evleri ---------- */
{const _hr=houseRoofs21;houseRoofs21=function(z){if(!z||z.hr21)return;z.hr21=1;const M=mats21(),Wd=new Bag21(),G=new Bag21(),P=new Bag21(),WB={},RB={};
 for(const o of z.group.children.slice())if(o.userData&&o.userData.n3h)z.group.remove(o);
 const wb=k=>WB[k]||(WB[k]=new Bag21()),rb=k=>RB[k]||(RB[k]=new Bag21());let i=0;
 for(const hs of z.houses){if(!hs.n3)continue;const cx=hs.cx!=null?hs.cx:hs.x+hs.w/2,cz=hs.cz!=null?hs.cz:hs.y+hs.h/2,ry=hs.ry!=null?hs.ry:Math.atan2(K21.cx-cx,K21.cz-cz);
  const sn=Math.sin(ry),cs=Math.cos(ry),w=hs.w,d=hs.h,qx=Math.round(cx*3),qz=Math.round(cz*3),h1=hash2(qx,qz,148),h2=hash2(qz,qx,149),h3=hash2(qx+7,qz,150),h4=hash2(qx,qz+9,151);
  const ws=(i*5+((h1*2)|0))%6,two=h3>.42,up=two?(ws+1+((h2*5)|0))%6:ws,rs=(i*3+((h4*3)|0))%4,S0=WS148[ws],S1=WS148[up],R0=RS148[rs];
  const hh=3.5+(i%3)*.45+(two?.9:0),y0=.56,split=two?2.5:hh;
  const jit=.86+h1*.26,c0=mix21(dim21(S0[2],jit),TINT148[(h2*3)|0],.1),c1=mix21(dim21(S1[2],.86+h2*.26),TINT148[(h3*3)|0],.1),rc=mix21(dim21(R0[2],.84+h4*.3),TINT148[(h1*3)|0],.06);
  const BE=BEAM148[(h2*3)|0],DR=DOOR148[(h3*4)|0],SH=SHUT148[(h4*4)|0];
  const wp=(lx,ly,lz)=>[cx+lx*cs+lz*sn,ly,cz-lx*sn+lz*cs];
  const bx=(bag,lx,ly,lz,sx,sy,sz,col,u)=>{const p=wp(lx,ly,lz);bag.add(G21.box,p[0],p[1],p[2],sx,sy,sz,col,0,ry,0,u);};
  /* katman 1: koyu taş taban (kademeli) + giriş basamağı */
  bx(P,0,.14,0,w+1.1,.28,d+1.1,0x5a5650,.4);bx(P,0,.42,0,w+.6,.32,d+.6,0x6c6862,.4);bx(P,0,.18,d/2+.65,2.4,.36,.95,0x726e66,.4);
  /* katman 2: alt kat duvarı */
  bx(wb(ws),0,y0+split/2,0,w-.15,split,d-.15,c0,S0[1]);
  /* katman 3: üst kat (cumba: .14 taşkın, ayrı malzeme) + kat kirişi */
  if(two){const uh=hh-split;bx(wb(up),0,y0+split+uh/2,0,w+.14,uh,d+.14,c1,S1[1]);bx(Wd,0,y0+split+.05,0,w+.3,.16,d+.3,BE);
   for(const kx of[-w/2+1.2,w/2-1.2]){bx(Wd,kx,y0+split-.22,d/2+.02,.2,.42,.28,BE);}}
  /* saçak kuşağı + köşe: taş/tuğla = köşe taşları (açık), sıva/tahta = ahşap dikme */
  bx(Wd,0,y0+hh+.08,0,w+.35+(two?.14:0),.22,d+.35+(two?.14:0),BE);
  for(const sx of[-1,1])for(const sz of[-1,1]){const px=sx*(w/2-.05),pz=sz*(d/2-.05);
   if(S0[3]==='p'||S0[3]==='w')bx(Wd,px,y0+split/2,pz,.32,split+.08,.32,BE);
   else for(let k=0;k<Math.floor(split/.5);k++)bx(P,px,y0+.25+k*.5,pz,k%2?.46:.62,.5,k%2?.62:.46,k%2?0x8a867c:0x9a968c,.5);}
  /* sıva: ahşap çatkı (ön+arka, dikme + ara kuşak) */
  if(S0[3]==='p'){for(const sz of[-1,1]){for(let t=-w/2+1.1;t<w/2-.5;t+=1.55)bx(Wd,t,y0+split/2,sz*(d/2-.05)+sz*.04,.14,split-.1,.07,BE);bx(Wd,0,y0+split*.55,sz*(d/2-.05)+sz*.04,w-.5,.12,.07,BE);}}
  if(two&&S1[3]==='p'){for(const sz of[-1,1])for(let t=-w/2+1.1;t<w/2-.5;t+=1.55)bx(Wd,t,y0+split+(hh-split)/2,sz*(d/2+.07)+sz*.04,.14,hh-split-.1,.07,BE);}
  /* kapı + çerçeve + iki pencere (kapı/panjur rengi tohumlu) */
  bx(Wd,0,y0+1.1,d/2-.02,1.25,2.2,.14,DR);bx(Wd,0,y0+2.28,d/2+.02,1.55,.16,.2,BE);
  const wy=two?y0+split+(hh-split)*.5:y0+1.69,wf=two?d/2+.1:d/2-.02;
  for(const kx of[-1,1]){const px=kx*Math.min(w/2-1.15,2.5);bx(G,px,wy,wf,.7,.85,.08,0xffb860);bx(Wd,px,wy-.5,wf+.1,.9,.1,.18,BE);
   for(const sx of[-.46,.46])bx(Wd,px+sx,wy,wf+.06,.18,.9,.05,SH);}
  /* çatı */
  const ov=.45,half=d/2+ov,rh=half*R0[3],L=Math.hypot(half,rh)+.08,a=Math.atan2(rh,half),yy=y0+hh+.18+(two?.07:0),RB0=rb(rs),th=R0[4];
  let p=wp(0,yy+rh/2,-half/2);addYX21(RB0,G21.box,p[0],p[1],p[2],w+ov*2,th,L,rc,-a,ry);
  p=wp(0,yy+rh/2,half/2);addYX21(RB0,G21.box,p[0],p[1],p[2],w+ov*2,th,L,rc,a,ry);
  p=wp(0,yy+rh+.05,0);RB0.add(G21.box,p[0],p[1],p[2],w+ov*2+.12,.22,.26,dim21(rc,.7),0,ry,0);
  for(const gx of[-w/2+.22,w/2-.22]){p=wp(gx,yy-.02,0);wb(up).add(G21.tri,p[0],p[1],p[2],(half-ov)*2,rh*(half-ov)/half,.32,dim21(c1,.78),0,ry+Math.PI/2,0);}
  if(i%2===0){p=wp(w*.24,yy+rh*.7,-d*.15);P.add(G21.box,p[0],p[1],p[2],.7,rh*1.3,.7,0x6a625c,0,ry,0);}
  /* köşe yığını: odun ya da fıçı (tohumlu) */
  if(h1>.5){bx(Wd,-w/2-.45,y0+.2,d*.2,.5,.4,1.4,0x4a3222);bx(Wd,-w/2-.45,y0+.55,d*.2,.5,.3,1.2,0x5a3e2a);}
  i++;}
 P.build(tm148('nw_dbrick_0'),z.group);Wd.build(M.wood,z.group);G.build(M.glow,z.group);
 for(const k in WB)WB[k].build(tm148(WS148[k][0],1),z.group);for(const k in RB)RB[k].build(tm148(RS148[k][0],1),z.group);};}
/* ---------- (2) ana binalar: köşe taşı, taban bandı, üst kat kaplaması, iç zemin ---------- */
const SK148={han:['medieval_wall_02',.4,0xd8c8a8],simya:['medieval_wall_02',.4,0xb2c0aa],carsi:['old_planks_02',.5,0xa08462],muhur:['sx_castle_wall_1',.3,0xaaa6b4],demir:['metal_plate',.5,0x7a6254]};
const IF148={han:['old_planks_02',.45,0x8a6a4c],carsi:['old_planks_02',.5,0x9a7a58],demir:['nf_stonecut_0',.3,0x6a6460],muhur:['monastery_stone_floor',.3,0x8a8090],simya:['nf_mosaic_0',.17,0xb0b0a0],talim:['nf_dirt_0',.3,0x9a8a6a]};
function sides148(b,fn){const[x0,y0,x1,y1]=b.r,X0=x0,X1=x1+1,Z0=y0,Z1=y1+1,K=cor21(b),[ds,da,dc]=b.door;
 const trim=s=>{if(!K)return null;if((s==='s'&&K.sz>0)||(s==='n'&&K.sz<0))return K.sx>0?[X0,K.ax]:[K.ax,X1];if((s==='e'&&K.sx>0)||(s==='w'&&K.sx<0))return K.sz>0?[Z0,K.cz-K.sz*K.m]:[K.cz-K.sz*K.m,Z1];return null;};
 for(const s of['n','s','w','e']){const horiz=s==='n'||s==='s',fixed=s==='n'?Z0+.5:s==='s'?Z1-.5:s==='w'?X0+.5:X1-.5,out=s==='n'||s==='w'?-1:1,tr=trim(s),st=tr?tr[0]:horiz?X0:Z0,en=tr?tr[1]:horiz?X1:Z1;
  const segs=ds===s?[[st,da],[dc+1,en]]:[[st,en]];for(const[a,c] of segs)if(c-a>.3)fn(s,horiz,fixed,out,a,c);}}
{const _sh=shell21;shell21=function(b,S,W,Cl,Gl,Mt,fadeS,fadeR,WB){const r=_sh.apply(this,arguments);try{
 const H=WALLH21,K=cor21(b),[x0,y0,x1,y1]=b.r,X0=x0,X1=x1+1,Z0=y0,Z1=y1+1;const sk=SK148[b.id],SKB=sk?new Bag21():null;
 /* taban bandı: koyu taş, her kenarda; kapı boşluğu bırakılır */
 sides148(b,(s,horiz,fixed,out,a,c)=>{const m=(a+c)/2,l=c-a,fo=fixed+out*.02;
  if(horiz)PB148.add(G21.box,m,.22,fixed,l,.44,1.27,0x5e5a54,0,0,0,.4);else PB148.add(G21.box,fixed,.22,m,1.27,.44,l,0x5e5a54,0,0,0,.4);
  if(sk){const th=.07,y=(2.45+H)/2,hh=H-2.45;if(horiz)SKB.add(G21.box,m,y,fixed+out*(.5+th/2),l-.1,hh,th,sk[2],0,0,0,sk[1]);else SKB.add(G21.box,fixed+out*(.5+th/2),y,m,th,hh,l-.1,sk[2],0,0,0,sk[1]);}});
 /* köşe taşları: dört köşede dönüşümlü uzun/kısa blok */
 for(const[px,pz] of [[X0,Z0],[X1,Z0],[X0,Z1],[X1,Z1]]){if(K&&((px===X1)===(K.sx>0))&&((pz===Z1)===(K.sz>0)))continue;const ox=px===X0?.1:-.1,oz=pz===Z0?.1:-.1;
  for(let k=0;k<8;k++)PB148.add(G21.box,px+ox,.3+k*.5,pz+oz,k%2?.6:.84,.48,k%2?.84:.6,k%2?0x8a867e:0xa09c92,0,0,0,.5);}
 if(sk){const m=tm148(sk[0],1).clone();m.transparent=true;m.opacity=1;const ws=SKB.build(m,TOWN.group);if(ws)K21.fade.push({b,ws,rf:null,mS:m,mR:null,dd:null,mD:null,o:1,ow:1});}
 }catch(e){console.warn('kasaba148 shell',e);}return r;};}
{const _b=build21;build21=function(z){PB148=new Bag21();FL148B={};try{return _b.apply(this,arguments);}finally{try{const P=PB148;PB148=null;P.build(tm148('nw_dbrick_0',1),z.group);const F=FL148B;FL148B=null;for(const k in F)F[k].build(tm148(k,1),z.group);}catch(e){console.warn('kasaba148 build',e);}}};}
/* iç zemin: bina başına doku (build21 içinden çağrılır); torbalar doku başına ortak */
function floor148(b,W){const f=IF148[b.id],K=cor21(b),[x0,y0,x1,y1]=b.r,a0=x0+.5,a1=x1+.5,b0=y0+.5,b1=y1+.5;
 /* pah kesiği: zemin kutusu kapı sundurmasına taşmasın (taşınca koyu zemin + üst üste binme titremesi); kutu iki parçaya bölünür */
 const parts=[];if(K){const m=K.m,xa=K.sx>0?a1-m:a0+m,za=K.sz>0?b1-m:b0+m;
  if(K.sx>0)parts.push([a0,xa,b0,b1]);else parts.push([xa,a1,b0,b1]);
  if(K.sz>0)parts.push([K.sx>0?xa:a0,K.sx>0?a1:xa,b0,za]);else parts.push([K.sx>0?xa:a0,K.sx>0?a1:xa,za,b1]);}else parts.push([a0,a1,b0,b1]);
 for(const[xa,xb,za,zb] of parts){if(xb-xa<.05||zb-za<.05)continue;
  if(!f||!FL148B)W.box((xa+xb)/2,.025,(za+zb)/2,xb-xa,.05,zb-za,b.floor);else(FL148B[f[0]]||(FL148B[f[0]]=new Bag21())).add(G21.box,(xa+xb)/2,.025,(za+zb)/2,xb-xa,.05,zb-za,f[2],0,0,0,f[1]);}}
/* ---------- (3) zemin: kategori haritası + ayrı InstancedMesh'ler ---------- */
/* [doku, UV ölçeği, renk, normal?, ikinci doku (leke)] */
const FC148=[
 ['cobblestone_floor_04',.5,0xaaa49a,1,'nf_dirt_0'],/*0 meydan arnavut kaldırımı*/
 ['tw_flag_1',.3,0xa8a49c,1,'nf_dirt_0'],/*1 kuyu çevresi geniş döşeme*/
 ['nf_ash_0',.22,0x76726c,0,'nf_dirt_0'],/*2 demirhane külü*/
 ['nf_stonecut_0',.3,0xb4b0a4,1,'nf_dirt_0'],/*3 han düz taş*/
 ['nf_dirt_0',.3,0x8a7c68,0,'nf_ash_0'],/*4 simya toprak bahçe*/
 ['nf_stonecut_0',.3,0xa09cac,1,'nf_dirt_0'],/*5 mühür döşeme (koyu tuğla görünümlü tw_flag_0 bırakıldı)*/
 ['nf_sand_0',.25,0xa08e70,0,'nf_dirt_0'],/*6 çarşı tozlu zemin*/
 ['nf_straw_0',.3,0x9a8a60,0,'nf_dirt_0'],/*7 talim samanlı avlu*/
 ['burned_ground_01',.2,0xa09888,0,'nf_ash_0'],/*8 dış mahalle yanık toprak*/
 ['nf_dirt_0',.22,0xa89880,0,'burned_ground_01'],/*9 dış mahalle toprak yol*/
 ['monastery_stone_floor',.3,0xaaa092,1,'nf_dirt_0'],/*10 sokak büyük çatlak taş*/
 ['nf_stonecut_0',.34,0x8a8478,0,'nf_ash_0'],/*11 ev avlusu taş patika*/
 ['tw_cobble',.45,0xb8b2a6,1,'nf_dirt_0']/*12 sokak küçük kaldırım*/];
const RING148={demir:2,han:3,simya:4,muhur:5,carsi:6,talim:7};
/* parlaklık dengeleme: dokuların ortalama parlaklığı (0.25-0.57) çok farklıydı -> koyu/açık yamalar bloklaşıyordu; hepsi aynı ton bandına (hedef ~0.27) çekilir, renk tonu korunur */
const TL148={cobblestone_floor_04:.494,tw_flag_1:.256,nf_ash_0:.395,nf_stonecut_0:.412,nf_dirt_0:.466,tw_flag_0:.263,nf_sand_0:.565,nf_straw_0:.313,burned_ground_01:.345,monastery_stone_floor:.348,tw_cobble:.253};
function eq148(k){const f=FC148[k],c=new THREE.Color(f[2]),l=.299*c.r+.587*c.g+.114*c.b||1,tl=TL148[f[0]]||.35,T=(k===0?.27:.265)*(tl<.3?1.6:1)/tl,s=T/l,g=v=>Math.min(1.7,Math.max(.2,(v/l*.55+.45)*l*s));return new THREE.Color(g(c.r),g(c.g),g(c.b));}
function fmat148(k){if(CATM148&&CATM148[k])return CATM148[k];CATM148=CATM148||{};const f=FC148[k];
 const o={map:pbr(f[0],'diff'),color:eq148(k)};let m;if(HIGH){o.roughness=.92;o.metalness=0;m=new THREE.MeshStandardMaterial(o);}else{o.shininess=6;o.specular=0x111111;m=new THREE.MeshPhongMaterial(o);}
 if(f[3]&&!LOW&&SET.q!=='low'){m.normalMap=pbr(f[0],'nor');m.normalScale=new THREE.Vector2(1.2,1.2);}
 try{wuv12(m,f[1],pbr(f[4],'diff'),[.9,.86,.8],0);}catch(e){}return CATM148[k]=m;}
function catGrid148(z){const W=z.W,H=z.H,g=new Int8Array(W*H).fill(-1);const cx=K21.cx,cz=K21.cz;
 const nz=(x,y,s)=>{const X=x*s,Y=y*s,ix=Math.floor(X),iy=Math.floor(Y),fx=X-ix,fy=Y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);const h=(a,b)=>hash2(a,b,148);return h(ix,iy)*(1-u)*(1-v)+h(ix+1,iy)*u*(1-v)+h(ix,iy+1)*(1-u)*v+h(ix+1,iy+1)*u*v;};
 const voidC=(x,y)=>{/* ev/bina gövdesi içindeki hücre: zemin gerekmez; pah kesiği ve açık alandaki boş hücre: gerekir */
  for(const b of KB21){const[x0,y0,x1,y1]=b.r;if(x>=x0&&x<=x1&&y>=y0&&y<=y1){const K=cor21(b);if(K){const px=x+.5,py=y+.5;if(K.sx*(px-K.cx)+K.sz*(py-K.cz)>-K.m+.3)return true;}return false;}}
  for(const h of z.houses){if(h.n3&&x+.5>h.x-.3&&x+.5<h.x+h.w+.3&&y+.5>h.y-.3&&y+.5<h.y+h.h+.3)return false;}return true;};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(Math.hypot(x+.5-cx,y+.5-cz)<K21.hole+.4)continue;/* kuyu ağzı: zemin kapatmasın */if(z.grid[y*W+x]!==0){if(x<1||y<1||x>=W-1||y>=H-1||!voidC(x,y))continue;}const wx=(nz(x+.5,y+.5,.45)-.5)*3.4,wy=(nz(x+9.5,y+3.5,.45)-.5)*3.4,X=x+.5+wx,Y=y+.5+wy,dc=Math.hypot(X-cx,Y-cz);let c=-1;
  /* bina önleri / avlular: en yakın ana bina çevresi (2,8 hücre) */
  let bb=null,bd=99;for(const b of KB21){const[x0,y0,x1,y1]=b.r;const dx=Math.max(x0-X,0,X-(x1+1)),dy=Math.max(y0-Y,0,Y-(y1+1)),d=Math.hypot(dx,dy);if(d<bd){bd=d;bb=b;}}
  if(bd<2.8&&bb&&RING148[bb.id]!=null)c=RING148[bb.id];
  else if(dc<6.6)c=1;else if(dc<12.5)c=0;
  else if(x<60&&y<52){c=nz(X,Y,.11)>.5?10:12;}
  else{/* dış mahalle: ev çevresi taş patika, geri kalan yanık toprak / toprak yol */
   let hd=99;for(const h of z.houses){if(!h.n3)continue;const dx=Math.max(h.x-X,0,X-(h.x+h.w)),dy=Math.max(h.y-Y,0,Y-(h.y+h.h));hd=Math.min(hd,Math.hypot(dx,dy));}
   c=hd<2.2?(nz(X,Y,.3)>.5?11:9):(nz(X,Y,.09)>.5?8:9);}
  g[y*W+x]=c;}
 /* kenar geçişi: iki tur, 8 komşu; sınırdaki hücre ~%40, bir sonraki halka ~%25 komşu malzemeye geçer (geniş, tırtıklı-yumuşak sınır) */
 for(let pass=0;pass<2;pass++){const o=g.slice(),pr=pass?.24:.42;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;const c=o[i];if(c<0)continue;const nb=[o[i-1],o[i+1],o[i-W],o[i+W],o[i-W-1],o[i-W+1],o[i+W-1],o[i+W+1]];const d=nb.filter(v=>v>=0&&v!==c);
  if(d.length&&hash2(x,y,z.id*7+3+pass*11)<pr){g[i]=d[(hash2(x,y,5+pass)*d.length)|0];}}}
 return g;}
/* ---------- (3b) zemin v2: hücre başına doku YOK. Tek InstancedMesh + tek malzeme; 3 ilgili doku (kaldırım / yıpranmış taş / toprak) dünya koordinatlı yumuşak ağırlık haritası + düşük frekanslı gürültüyle shader'da harmanlanır ---------- */
const ZT148=[['nf_stonecut_0',.3,3],['nf_stonecut_0',.17,3],['nf_dirt_0',.3,9]];let ZM148=null;const NF148=!LOW&&SET.q!=='low';
function zsm148(a,b,x){const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);}
/* bölge kimliği: meydan/kuyu -> kaldırım; bina ve ev önleri -> yıpranmış taş; dış mahalle -> toprak; sonra geniş bulanıklaştırma (yumuşak, kenarsız) */
let DR148=[];
function zw148(z,mask){DR148=KB21.map(b=>{const[sd,a,c]=b.door,[x0,y0,x1,y1]=b.r,dm=(a+c+1)/2,KQ=cor21(b);return KQ?[KQ.mx,KQ.mz]:[sd==='e'?x1+1:sd==='w'?x0:dm,sd==='s'?y1+1:sd==='n'?y0:dm];});const W=z.W,H=z.H,cx=K21.cx,cz=K21.cz,n=W*H,A=new Float32Array(n),Bw=new Float32Array(n),C=new Float32Array(n);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+.5,Y=y+.5,dc=Math.hypot(X-cx,Y-cz);let bd=99;for(const b of KB21){const[x0,y0,x1,y1]=b.r;const dx=Math.max(x0-X,0,X-(x1+1)),dy=Math.max(y0-Y,0,Y-(y1+1));bd=Math.min(bd,Math.hypot(dx,dy));}
  let hd=99;for(const h of z.houses){if(!h.n3)continue;const dx=Math.max(h.x-X,0,X-(h.x+h.w)),dy=Math.max(h.y-Y,0,Y-(h.y+h.h));hd=Math.min(hd,Math.hypot(dx,dy));}
  let rd=99;for(const q of DR148){const vx=q[0]-cx,vz=q[1]-cz,t=Math.min(1,Math.max(0,((X-cx)*vx+(Y-cz)*vz)/(vx*vx+vz*vz)));rd=Math.min(rd,Math.hypot(X-cx-vx*t,Y-cz-vz*t));}
  const ro=1-zsm148(.6,3.4,rd),a=(1-zsm148(6.5,15,dc))*(1-.55*ro),nb=Math.max(.55*(1-zsm148(.8,3.2,bd)),.5*(1-zsm148(.5,2.8,hd)),.95*ro*(1-zsm148(24,34,dc))),c=zsm148(16,32,dc)*(1-.8*nb);
  let b=Math.max(0,1-a-c)*.45+nb*(1-a*.5);const i=y*W+x;A[i]=a+.05;Bw[i]=b+.04;C[i]=c+.03;}
 const bl=(s)=>{for(let p=0;p<4;p++){const o=s.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){let t=0,k=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const xx=x+i,yy=y+j;if(xx<0||yy<0||xx>=W||yy>=H)continue;t+=o[yy*W+xx];k++;}s[y*W+x]=t/k;}}};bl(A);bl(Bw);bl(C);
 const d=new Uint8Array(n*4);for(let i=0;i<n;i++){const t=A[i]+Bw[i]+C[i]||1;d[i*4]=Math.round(255*A[i]/t);d[i*4+1]=Math.round(255*Bw[i]/t);d[i*4+2]=Math.round(255*C[i]/t);// Protect the inner square; fade the perimeter finish over 14 world units.
  d[i*4+3]=Math.round(255*zsm148(16,30,Math.hypot(i%W+.5-cx,Math.floor(i/W)+.5-cz)));}
 const tx=new THREE.DataTexture(d,W,H,THREE.RGBAFormat);tx.magFilter=tx.minFilter=THREE.LinearFilter;tx.wrapS=tx.wrapT=THREE.ClampToEdgeWrapping;tx.generateMipmaps=false;tx.needsUpdate=true;return tx;}
function zmat148(z,wt){const T=ZT148.map(t=>{const x=pbr(t[0],'diff');try{x.anisotropy=Math.max(x.anisotropy||1,HIGH?8:4);}catch(e){}return x;}),col=ZT148.map(t=>eq148(t[2])),o={map:T[0],roughness:.92,metalness:0};let m;
 if(HIGH)m=new THREE.MeshStandardMaterial(o);else{m=new THREE.MeshPhongMaterial({map:T[0],shininess:6,specular:0x111111});}
 const U={uW:{value:wt},uWs:{value:new THREE.Vector2(z.W,z.H)},m2:{value:T[1]},m3:{value:T[2]},nA:{value:NF148?pbr(ZT148[0][0],'nor'):null},uS:{value:new THREE.Vector3(ZT148[0][1],ZT148[1][1],ZT148[2][1])},uCa:{value:new THREE.Vector3(col[0].r,col[0].g,col[0].b)},uCb:{value:new THREE.Vector3(col[1].r,col[1].g,col[1].b)},uCc:{value:new THREE.Vector3(col[2].r,col[2].g,col[2].b)}};
 m.onBeforeCompile=function(sh){Object.assign(sh.uniforms,U);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vZ148;').replace('#include <begin_vertex>',`#include <begin_vertex>
  {vec4 w=vec4(position,1.0);
   #ifdef USE_INSTANCING
   w=instanceMatrix*w;
   #endif
   vZ148=(modelMatrix*w).xz;}`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec2 vZ148;uniform sampler2D uW,m2,m3,nA;float zX148=0.,zE148=0.;vec2 zP148=vec2(0.);uniform vec2 uWs;uniform vec3 uS,uCa,uCb,uCc;
vec3 zl148(vec4 c){return pow(c.rgb,vec3(2.2));}
float zh148(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float zn148(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(zh148(i),zh148(i+vec2(1.,0.)),f.x),mix(zh148(i+vec2(0.,1.)),zh148(i+vec2(1.,1.)),f.x),f.y);}`)
  .replace('#include <map_fragment>',`{vec2 p=vZ148;vec4 mask=texture2D(uW,p/uWs);vec3 w=mask.rgb;zE148=mask.a;
   w+=(vec3(zn148(p*.17),zn148(p*.17+vec2(7.3,2.1)),zn148(p*.17+vec2(3.7,9.4)))-.5)*mix(.5,.21,zE148);w=max(w,vec3(.001));
   vec3 ca=zl148(texture2D(map,p*uS.x))*uCa,cb=zl148(texture2D(m2,p*uS.y+vec2(.31,.17)))*uCb,cc=zl148(texture2D(m3,p*uS.z+vec2(.57,.11)))*uCc;
   w*=vec3(.7)+vec3(dot(ca,vec3(.3,.59,.11)),dot(cb,vec3(.3,.59,.11)),dot(cc,vec3(.3,.59,.11)))*1.2;w/=(w.x+w.y+w.z);
   vec3 zc=ca*w.x+cb*w.y+cc*w.z;zX148=w.x;zP148=p;
   // A quiet, slightly cool ash underneath worn masonry. Keep texture detail
   // but move high-contrast pits and repeated grids back in the visual hierarchy.
   float ash=zn148(p*.09+vec2(5.,1.));
   vec3 bed=mix(vec3(.034,.031,.027),vec3(.052,.046,.038),ash);
   zc=mix(zc,bed,zE148*.43);
   zc*=8.0*mix(.9,1.08,ash)*mix(1.,mix(.96,1.04,zn148(p*.45)),1.-zE148*.70);
   diffuseColor.rgb*=zc;}`).replace('#include <normal_fragment_maps>',NF148?`{vec3 zn=texture2D(nA,zP148*uS.x).xyz*2.-1.;vec3 zv=mat3(viewMatrix)*vec3(zn.x,0.,-zn.y);normal=normalize(normal+zv*mix(.2,.072,zE148)*zX148);}`:'');

  if(HIGH)sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>',
   '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.995,zE148);');
 };m.customProgramCacheKey=()=>HIGH?'town-ground148-ash-standard':'town-ground148-ash-phong';
 return m;}
{const _bt=buildTiles;buildTiles=function(z){_bt.apply(this,arguments);try{if(!z||z.kind!=='town'||!z.k21rb)return;
  for(const o of z.group.children.slice())if(o.userData&&o.userData.fl148){z.group.remove(o);}
  const M=actMats('town'),fl=M.floor,g=catGrid148(z),W=z.W,H=z.H,mt=[];const seen=new Uint8Array(W*H);let tpl=null,geo=null,rs=false;
  for(const o of z.group.children.slice()){if(!o.isInstancedMesh||fl.indexOf(o.material)<0)continue;const A=o.instanceMatrix.array,C=o.instanceColor?o.instanceColor.array:null;let keep=0;
   for(let i=0;i<o.count;i++){const x=A[i*16+12],zz=A[i*16+14],cx=Math.floor(x),cy=Math.floor(zz),k=g[cy*W+cx];
    if(k<0||k===undefined){if(keep!==i){A.copyWithin(keep*16,i*16,i*16+16);if(C)C.copyWithin(keep*3,i*3,i*3+3);}keep++;continue;}
    seen[cy*W+cx]=1;mt.push(A.subarray(i*16,i*16+16).slice());}
   if(!tpl&&o.count)tpl=A.slice(0,16);
   o.count=keep;o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true;geo=o.geometry;rs=o.receiveShadow;}
  if(tpl)for(let cy=0;cy<H;cy++)for(let cx=0;cx<W;cx++){if(g[cy*W+cx]<0||seen[cy*W+cx])continue;const m=tpl.slice();m[12]=cx+.5;m[14]=cy+.5;mt.push(m);}
  if(!mt.length||!geo)return;const im=new THREE.InstancedMesh(geo,zmat148(z,zw148(z,g)),mt.length);
  for(let i=0;i<mt.length;i++)im.instanceMatrix.array.set(mt[i],i*16);
  im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;im.receiveShadow=rs;im.userData.fl148=1;z.group.add(im);
 }catch(e){console.warn('kasaba148 zemin',e);}};}
/* ---------- (4) zindan: yumuşak kaya + yuvarlak havuz ---------- */
/* biyom duvarı 'rock': 12 yüzlü (düz gölgeli, altıgen prizma gibi) yerine, köşeleri hafif oynatılmış 20 yüzlü, küresel (yumuşak) normalli kaya; üçgen sayısı 36 -> 20 (önbellekli) */
let ROCK148=null,DISC148=null;
function rock148(){if(ROCK148)return ROCK148;const g=new THREE.IcosahedronGeometry(.8,1),p=g.attributes.position,n=g.attributes.normal,v=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+(hash2(Math.round(v.x*40),Math.round(v.y*40),Math.round(v.z*40)+148)-.5)*.26;v.multiplyScalar(k);const nx=v.x,ny=v.y,nz=v.z;if(v.y>.42)v.y=.42+(v.y-.42)*.25;if(v.y<-.5)v.y=-.5;p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,nx*.6,ny>.42?ny*1.6:ny,nz*.6);}
for(let i=0;i<n.count;i++){v.fromBufferAttribute(n,i).normalize();n.setXYZ(i,v.x,v.y,v.z);}
 return ROCK148=g;}
function disc148(){return DISC148||(DISC148=new THREE.CircleGeometry(.5,28));}
