/* ================= KAT499 · Kat tasarımı: 30 önerinin eksik kalanları =================
 Var olanlar dokunulmadan kalır (24_layouts şablonları, 37/38/39 dalga odaları, 82 yağ/su, 266 rol karışımı, 268 dönüm katı).
 Bu modül eksikleri ekler:
  Katların dili  · 1 diyar kimliği (5 kat aynı biyom + aynı düşman ailesi) · 2 kırık zincir yol işaretleri · 3 yükseklik avantajı (+%15)
                   4 eşik kemerleri (dar koridordan geniş odaya) · 6 dönüm odasına mangal halkası
  Prosedürel     · 8 kural tabanlı yerleşim (çıkmaz oda → kafesli hazine, dar geçit → tuzak, geniş oda → pusu) · 10 derinlik ağırlığı
                   11 kat kodu paylaşımı (Geçit Taşı paneli) · 12 ulaşılamayan oda denetçisi (genDungeon sonunda koridor açar)
  Etkileşimli    · 13 devrilen sütun (düşmanı ezer) · 14 buz ve zehir birikintisi (82'deki yağ/suya ek) · 15 düşmanı da vuran tuzaklar
                   16 çöken zemin (alt kata kestirme) · 17 karanlık oda (meşale / cadı ışığı) · 18 kol, basınç levhası, zamanlı kapı
  Keşif          · 19 gizli oda ipucu (39'un gizli duvarına toz ve tok ses) · 20 kestirme kolu (her diyarın 3. katı) · 21 kapanan arena (isteğe bağlı)
                   22 yazıt ve maceracı kalıntısı (lore defteri) · 23 nadir kat olayı (terk edilmiş kamp, kayıp maceracı) · 24 görünür ama kafesli ödül
  Düşman         · 26 uyuyan / devriye / pusu (uyuyana sessiz vuruş x2) · 27 bekçi ve patronda faz zemini · 28 kapanan dalga odası
                   29 yükselen kül sisi (katta oyalanınca sis + güçlü düşman) · 30 parti ölçeği (oda başına ek düşman, 3+ kişide ek seçkin)
 Çevrimiçi: plan ve görseller tohumla (seed+4990) her istemcide aynı kurulur; düşman çıkarma, uyuyan/devriye seçimi ve dalgalar yalnız
 lidere aittir (sp ile yayılır). Kol, kapı, sütun, çöküntü, dalga mühürü 'lv499' iletisiyle eşlenir; lider ayarları katla birlikte gönderir.
 60 FPS: yeni dinamik ışık yok, kemer ve zincirler kat başına tek InstancedMesh, tuzaklar yalnız oyuncuya 14 birim yakınken çalışır,
 kare başına iş 0,1 sn aralıklı denetimdir. Ayarlar: SET.kat499 (hepsi), SET.sis499 (kül sisi), SET.karanlik499 (karanlık oda). */
const KAT499=(()=>{
 let NETC=null;const S={t:0,pz:null,dark:0,fog:0,tc:0,wv:null,seal:null,ft:0,fsp:0,fmsg:0,hmsg:0};
 const def=()=>({on:SET.kat499!==false,sis:SET.sis499!==false,kar:SET.karanlik499!==false});
 const cfg=()=>guestNet()&&NETC?NETC:def();
 const kc=z=>(z&&z.k499)||cfg();
 const ok=z=>!!(z&&z.kind==='dungeon'&&!z.boss&&z.rooms&&z.grid&&realFloor(z)&&kc(z).on);
 const realm=z=>Math.floor(((z.ff||1)-1)/5);
 const gdep=z=>Math.min(1,Math.max(0,((z.floor||1)-1)/249));
 const inR=(r,x,y,m)=>x>r.x+m&&x<r.x+r.w-m&&y>r.y+m&&y<r.y+r.h-m;
 const D4=[[1,0],[-1,0],[0,1],[0,-1]];
 const T=(tr,en)=>typeof T16==='function'?T16(tr,en):tr;
 const players=()=>{const L=[];if(!P.dead)L.push({x:P.x,z:P.z,me:1});if(NET.on&&NET.remote){const k=zoneKey();for(const id in NET.remote){const o=NET.remote[id];if(o&&o.alive&&o.zk===k)L.push({x:o.x,z:o.z});}}return L;};
 const near=(x,y,d)=>players().some(p=>dist(p.x,p.z,x,y)<d);
 const fam=z=>{const m=ACTS[z.act]&&ACTS[z.act].mobs;if(!m||m.length<4)return m||[];const k=Math.max(3,Math.ceil(m.length*.6)),st=(realm(z)*3)%m.length,o=[];for(let i=0;i<k;i++)o.push(m[(st+i)%m.length]);return o;};

 /* ---------- 12 · ulaşılabilirlik denetçisi ---------- */
 function fixReach(z){const W=z.W,H=z.H,g=z.grid,R0=z.rooms[0];if(!R0)return 0;const seen=new Uint8Array(W*H),queue=[];
  const cellIn=r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)if(x>0&&y>0&&x<W-1&&y<H-1&&g[y*W+x]===0)return y*W+x;return -1;};
  const bfs=s=>{seen.fill(0);if(s<0)return;const q=queue;q.length=0;q.push(s);seen[s]=1;while(q.length){const c=q.pop(),x=c%W,y=(c/W)|0;for(const[a,b]of D4){const nx=x+a,ny=y+b;if(nx<1||ny<1||nx>W-2||ny>H-2)continue;const n=ny*W+nx;if(!seen[n]&&g[n]===0){seen[n]=1;q.push(n);}}}};
  const reach=r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)if(x>=0&&y>=0&&x<W&&y<H&&seen[y*W+x])return true;return false;};
  const carve=(x,y)=>{for(let a=0;a<2;a++)for(let b=0;b<2;b++){const cx=x+a,cy=y+b;if(cx<1||cy<1||cx>W-2||cy>H-2)continue;const i=cy*W+cx;g[i]=0;if(z.pil&&z.pil.delete)z.pil.delete(i);}};
  const s0=cellIn(R0);let fixed=0;
  for(let it=0;it<12;it++){bfs(s0);const bad=z.rooms.find(r=>r!==R0&&cellIn(r)>=0&&!reach(r));if(!bad)break;const c=cellIn(bad),cx=c%W,cy=(c/W)|0;
   let best=-1,bd=1e9;for(let i=0;i<W*H;i++)if(seen[i]){const d=Math.abs(i%W-cx)+Math.abs(((i/W)|0)-cy);if(d<bd){bd=d;best=i;}}if(best<0)break;
   const tx=best%W,ty=(best/W)|0;for(let x=cx;x!==tx;x+=Math.sign(tx-cx))carve(x,cy);for(let y=cy;y!==ty+Math.sign(ty-cy||1);y+=Math.sign(ty-cy)||1){carve(tx,y);if(y===ty)break;}fixed++;}
  z.fix499=fixed;return fixed;}
 {const _gd=genDungeon;genDungeon=function(z){if(z&&z.kind==='dungeon')z.k499=Object.assign({},cfg());const r=_gd.apply(this,arguments);try{if(ok(z))fixReach(z);}catch(e){console.warn('kat499 denetçi',e);}return r;};}

 /* ---------- 1 · diyar kimliği: 5 kat boyunca aynı biyom ve aynı düşman ailesi ---------- */
 {const _b=biomeOf;biomeOf=function(z){try{if(z&&z.reg9&&ok(z)){const Tm=z.reg9.T;if(Tm&&Tm.bio&&Tm.bio.length&&!Tm.out&&!z.big9&&!(ACTS[z.act]&&ACTS[z.act].outdoor))return BIOMES[Tm.bio[(z.act*7+realm(z))%Tm.bio.length]];}}catch(e){}return _b.apply(this,arguments);};}
 {const _sz=spawnZone;spawnZone=function(z){if(!ok(z))return _sz.apply(this,arguments);const A=ACTS[z.act],m0=A&&A.mobs,f=fam(z);if(!m0||f===m0||!f.length)return _sz.apply(this,arguments);A.mobs=f;try{return _sz.apply(this,arguments);}finally{A.mobs=m0;}};}

 /* ---------- oda çözümlemesi ---------- */
 function openings(z,r){const W=z.W,H=z.H,g=z.grid,segs=[];let cur=null,first=true,fx,fy,lx,ly;
  const visit=(x,y)=>{if(first){fx=x;fy=y;first=false;}lx=x;ly=y;const f=x>0&&y>0&&x<W-1&&y<H-1&&g[y*W+x]===0;if(f){if(!cur){cur={n:0,sx:0,sy:0};segs.push(cur);}cur.n++;cur.sx+=x;cur.sy+=y;}else cur=null;};
  for(let x=r.x-1;x<=r.x+r.w;x++)visit(x,r.y-1);for(let y=r.y;y<r.y+r.h;y++)visit(r.x+r.w,y);for(let x=r.x+r.w;x>=r.x-1;x--)visit(x,r.y+r.h);for(let y=r.y+r.h-1;y>=r.y;y--)visit(r.x-1,y);
  if(segs.length>1){const fa=g[fy*W+fx]===0,fb=g[ly*W+lx]===0;if(fa&&fb){const s=segs.shift(),l=segs[segs.length-1];l.n+=s.n;l.sx+=s.sx;l.sy+=s.sy;}}
  return segs.map(s=>{const x=s.sx/s.n+.5,y=s.sy/s.n+.5,cx=r.x+r.w/2,cy=r.y+r.h/2,nx=Math.sign(Math.round(x-cx)),ny=Math.sign(Math.round(y-cy));const hz=Math.abs(x-cx)/r.w>Math.abs(y-cy)/r.h;return{x,y,n:s.n,ox:hz?nx:0,oy:hz?0:ny};});}
 function distField(z,sx,sy){const W=z.W,H=z.H,g=z.grid,d=new Int32Array(W*H).fill(-1),ix=Math.floor(sx),iy=Math.floor(sy);
  if(!(ix>=0&&ix<W&&iy>=0&&iy<H))return d;
  const s=iy*W+ix;if(g[s]!==0)return d;
  const q=[s];d[s]=0;let h=0;
  /* Dikdörtgen tamsayı grid: yön sırası aynı, satır taşmasını kontrol et ve indeks farkıyla yürü. */
  if(Number.isSafeInteger(W)&&Number.isSafeInteger(H)){while(h<q.length){const c=q[h++],x=c%W,v=d[c]+1;
   let n;if(x<W-1){n=c+1;if(d[n]<0&&g[n]===0){d[n]=v;q.push(n);}}
   if(x>0){n=c-1;if(d[n]<0&&g[n]===0){d[n]=v;q.push(n);}}
   if(c+W<d.length){n=c+W;if(d[n]<0&&g[n]===0){d[n]=v;q.push(n);}}
   if(c>=W){n=c-W;if(d[n]<0&&g[n]===0){d[n]=v;q.push(n);}}
  }return d;}
  while(h<q.length){const c=q[h++],x=c%W,y=(c/W)|0;
   for(const[a,b]of D4){const nx=x+a,ny=y+b;if(nx<0||nx>=W||ny<0||ny>=H)continue;
    const n=ny*W+nx;if(d[n]<0&&g[n]===0){d[n]=d[c]+1;q.push(n);}
   }
  }
  return d;
 }

 /* ---------- seeded plan (her istemcide aynı) ---------- */
 function plan(z){const gd=gdep(z),c=kc(z),ex=new Set([z.rooms[0],z.exitRoom,z.safe268&&z.safe268.r,z.donum268&&z.donum268.r].filter(Boolean));
  const L=[];for(let i=0;i<z.rooms.length;i++){if(!(i in z.rooms))continue;const r=z.rooms[i];if(r==null){openings(z,r);continue;}if(i===0||ex.has(r))continue;const op=openings(z,r);if(op.length)L.push({r,i,op,a:r.w*r.h});}
  const p={L,cages:[],traps:[],pools:[],pil:[],arch:[],chain:[],amb:[],sleep:[],patrol:[],wave:null,risk:null,dark:null,col:null,lore:null,ev:null,kis:null,gd};const used=new Set();const take=o=>{used.add(o.i);return o;};
  const free=f=>L.filter(o=>!used.has(o.i)&&(!f||f(o)));
  /* 8+18+24: çıkmaz oda → kafesli hazine */
  for(const o of free(o=>o.op.length===1&&o.a<=110).slice(0,1+(gd>.5?1:0)))if(chance(.75)){take(o);const kind=pick(['iki','uzak','zaman']);p.cages.push({o,kind});}
  /* geniş odalar: pusu, sütun, kemer */
  const wide=free(o=>o.r.w>=11&&o.r.h>=11);
  for(const o of wide){if(p.amb.length<2&&chance(.3+.3*gd))p.amb.push(take(o));if(p.pil.length<3&&chance(.55)){const q=randIn(z,o.r,2.2);if(q)p.pil.push({x:q.x,y:q.z,i:p.pil.length});}
   for(const d of o.op)if(d.n<=4&&p.arch.length<6&&chance(.6))p.arch.push(d);}
  /* 4: geniş odaya açılan dar kapılara eşik */
  /* 15: dar geçitlere tuzak */
  const doors=[];for(const o of L)for(const d of o.op)if(d.n<=3)doors.push(d);
  const nt=Math.min(doors.length,2+Math.round(gd*3));for(let i=0;i<nt;i++){const d=doors.splice(RI(0,doors.length-1),1)[0];if(!d)break;const k=pick(gd<.2?['diken','diken','izgara']:['diken','izgara','sarkac']);p.traps.push({x:d.x+d.ox*.6,y:d.y+d.oy*.6,k,a:d.ox?0:Math.PI/2,t:R(0,3)});}
  /* 14: buz ve zehir */
  const np=1+Math.round(gd*2);for(let i=0;i<np&&L.length;i++){const o=pick(L),q=randIn(z,o.r,1.6);if(q)p.pools.push({x:q.x,y:q.z,r:R(1.3,1.9),k:chance(.5)?'buz':'zehir'});}
  /* 17: karanlık oda */
  if(c.kar&&chance(.2+.35*gd)){const o=free(o=>o.a>=40&&o.a<=220)[0];if(o){take(o);const d=o.op[0];p.dark={o,tx:d.x+d.ox*1.6,ty:d.y+d.oy*1.6};}}
  /* 26: uyuyanlar ve devriye (seçim burada, uygulama liderde) */
  for(const o of free())if(chance(.28))p.sleep.push(o);
  let patrolCandidates=0;for(const o of L){if(used.has(o.i)||o.op.length<2)continue;if(chance(.5))p.patrol.push(o);if(++patrolCandidates===2)break;}
  /* 5+28+21: ağır olaylar arka arkaya gelmesin; katta en çok bir tane */
  const heavy=(z.ff||1)%3!==0;
  if(heavy&&chance(.25+.2*gd)){const o=free(o=>o.a>=60)[0];if(o)p.wave=take(o);}
  else if(chance(.2+.15*gd)){const o=free(o=>o.a>=60)[0];if(o){take(o);const q=randIn(z,o.r,2)||{x:o.r.cx+.5,z:o.r.cy+.5};p.risk={o,x:q.x,y:q.z};}}
  /* 16: çöken zemin */
  if((z.ff||1)<FLOORS_PER_ACT-1&&(z.floor||1)<MAXFLOOR&&chance(.08+.12*gd)){const o=free(o=>o.a>=36)[0];if(o){take(o);const q=randIn(z,o.r,2);if(q)p.col={x:q.x,y:q.z};}}
  /* 22: yazıt */
  if(chance(.45)){const o=pick(L);const q=o&&edgeSpot(z,o.r);if(q)p.lore={x:q.x,y:q.z,n:RI(0,999)};}
  /* 23: nadir kat olayı */
  if((z.ff||1)%5!==0&&chance(.05+.07*gd)){const o=free(o=>o.a>=40)[0];if(o){take(o);const q=randIn(z,o.r,2);if(q)p.ev={k:chance(.5)?'kamp':'kayip',x:q.x,y:q.z};}}
  /* 20: kestirme kolu */
  if((z.ff||1)%5===3){const q=edgeSpot(z,z.exitRoom)||randIn(z,z.exitRoom,1.5);if(q)p.kis={x:q.x,y:q.z};}
  /* 2: kırık zincir · her odanın çıkışa en yakın kapısı */
  const ex2=z.exitRoom;if(ex2){const df=distField(z,ex2.cx+.5,ex2.cy+.5);for(const o of L){if(o.op.length<2||p.chain.length>=10)continue;let b=null,bd=1e9;for(const d of o.op){const v=df[Math.floor(d.y)*z.W+Math.floor(d.x)];if(v>=0&&v<bd){bd=v;b=d;}}if(b)p.chain.push(b);}}
  /* kafes kolları */
  for(const cg of p.cages){const r=cg.o.r,q=randIn(z,r,1.6)||{x:r.cx+.5,z:r.cy+.5};cg.x=q.x;cg.y=q.z;cg.lv=[];
   const others=L.filter(o=>o!==cg.o);const far=others.slice().sort((a,b)=>dist(b.r.cx,b.r.cy,r.cx,r.cy)-dist(a.r.cx,a.r.cy,r.cx,r.cy));
   if(cg.kind==='iki'){for(const o of others.slice(0,8).sort(()=>R(-1,1)).slice(0,2)){const s=edgeSpot(z,o.r);if(s)cg.lv.push({x:s.x,y:s.z});}}
   else if(cg.kind==='uzak'){const o=far[0];const s=o&&edgeSpot(z,o.r);if(s)cg.lv.push({x:s.x,y:s.z});}
   else{const d=cg.o.op[0];cg.pl={x:d.x+d.ox*2.4,y:d.y+d.oy*2.4};}
   if(cg.kind!=='zaman'&&!cg.lv.length){cg.kind='zaman';const d=cg.o.op[0];cg.pl={x:d.x+d.ox*2.4,y:d.y+d.oy*2.4};}}
  return p;}

 /* ---------- görsel yardımcılar ---------- */
 const MC={};const mat=(k,col,o)=>MC[k]||(MC[k]=mkMat(col,o||{}));
 function inst(z,list,mk,m){if(!list.length)return;const geo=new THREE.BoxGeometry(1,1,1),parts=[];for(const d of list)mk(d,parts);const im=new THREE.InstancedMesh(geo,m,parts.length),o=new THREE.Object3D();
  parts.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(0,q[6]||0,q[7]||0);o.scale.set(q[3],q[4],q[5]);o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.instanceMatrix.needsUpdate=true;z.group.add(im);}
 function lever(g){mesh(RG.box,propMats().stoneD,g,0,.35,0,.5,.7,.5);const h=new THREE.Group();h.position.y=.7;g.add(h);mesh(RG.cyl,propMats().metal,h,0,.35,0,.06,.7,.06);mesh(RG.sph,propMats().rune,h,0,.72,0,.11);h.rotation.z=.7;g.userData.h=h;}
 function pullAnim(it){const h=it&&it.g&&it.g.userData.h;if(h)addFx(new THREE.Object3D(),.35,(o,k)=>{h.rotation.z=.7-1.4*k;});}

 /* 14 · havuz lekesi (KM-457-MOBIL). Emre: "mahzene alakasız yeşil doku atmışsın halı gibi o uyumsuz".
    Eski çizim TEX.water'ı (köşeleri tam opak 128 px kare) yeşile boyuyordu: zeminde kare yeşil halı. Şimdi düzensiz,
    kenarı yumuşak bir sızıntı: zehir taş çatlağından sızan koyu safra ve kül tozu, buz kırağı ve ince çatlak.
    Tür başına bir kez çizilen 128 px tuval, oyunda ek nesne ya da kare başı iş yok. */
 const PT499={};
 function poolTex(k){if(PT499[k])return PT499[k];const S=128,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');
  const rnd=mulberry(k==='buz'?4991:4992),rr=(a,b)=>a+rnd()*(b-a),ph=[rr(0,6),rr(0,6),rr(0,6)],N=40,rad=[];
  for(let i=0;i<N;i++){const t=i/N*Math.PI*2;rad.push(1+.13*Math.sin(3*t+ph[0])+.08*Math.sin(5*t+ph[1])+.05*Math.sin(9*t+ph[2])+rr(-.03,.03));}
  const shape=(sc)=>{x.beginPath();for(let i=0;i<=N;i++){const t=i/N*Math.PI*2,r=38*sc*rad[i%N];i?x.lineTo(64+Math.cos(t)*r,64+Math.sin(t)*r):x.moveTo(64+Math.cos(t)*r,64+Math.sin(t)*r);}x.closePath();};
  const blob=(col,n,r0,r1,a0,a1,sp)=>{for(let i=0;i<n;i++){const an=rr(0,6.28),d=rr(0,sp),px=64+Math.cos(an)*d,py=64+Math.sin(an)*d,r=rr(r0,r1),g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,col+rr(a0,a1)+')');g.addColorStop(1,col+'0)');x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2);}};
  /* yumuşak kenar: iç içe yedi saydam katman */
  x.fillStyle=k==='buz'?'rgb(118,128,134)':'rgb(20,21,14)';x.globalAlpha=.2;for(let i=0;i<7;i++){shape(1.12-i*.04);x.fill();}x.globalAlpha=1;
  x.globalCompositeOperation='source-atop';
  if(k==='buz'){
   blob('rgba(196,210,218,',9,8,22,.35,.6,30);blob('rgba(232,240,244,',6,3,9,.4,.7,34);
   x.strokeStyle='rgba(60,72,82,.55)';x.lineCap='round';for(let i=0;i<6;i++){x.lineWidth=rr(.6,1.3);x.beginPath();let px=64+rr(-14,14),py=64+rr(-14,14);x.moveTo(px,py);for(let j=0;j<4;j++){px+=rr(-12,12);py+=rr(-12,12);x.lineTo(px,py);}x.stroke();}
   x.lineWidth=2;x.strokeStyle='rgba(225,235,240,.35)';shape(.93);x.stroke();
  }else{
   blob('rgba(44,52,22,',8,10,26,.45,.7,26);blob('rgba(8,8,6,',6,6,16,.5,.8,18);
   {const g=x.createRadialGradient(64,64,18,64,64,50);g.addColorStop(0,'rgba(88,102,46,0)');g.addColorStop(.72,'rgba(88,102,46,.3)');g.addColorStop(1,'rgba(88,102,46,0)');x.fillStyle=g;x.fillRect(0,0,S,S);}
   for(let i=0;i<5;i++){const an=rr(0,6.28),d=rr(4,26),r=rr(1.6,3.6);x.strokeStyle='rgba(120,130,84,'+rr(.25,.45)+')';x.lineWidth=.9;x.beginPath();x.arc(64+Math.cos(an)*d,64+Math.sin(an)*d,r,0,7);x.stroke();}
   for(let i=0;i<22;i++){const an=rr(0,6.28),d=rr(0,32);x.fillStyle='rgba(150,146,134,'+rr(.15,.35)+')';x.fillRect(64+Math.cos(an)*d,64+Math.sin(an)*d,rr(.8,1.8),rr(.8,1.8));}
  }
  x.globalCompositeOperation='source-over';
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return PT499[k]=t;}

 /* ---------- kurulum (her istemcide, tohumlu) ---------- */
 function build(z){const p=z.p499,M=propMats(),gd=p.gd;
  /* 4 eşik kemerleri + 2 kırık zincir: tek InstancedMesh */
  inst(z,p.arch,(d,a)=>{const al=d.ox?Math.PI/2:0,w=1.5,sx=d.ox?0:w,sz=d.ox?w:0;a.push([d.x+sx,1.2,d.y+sz,.35,2.4,.35],[d.x-sx,1.2,d.y-sz,.35,2.4,.35],[d.x,2.45,d.y,d.ox?.4:3.4,.35,d.ox?3.4:.4,0]);},M.stoneD);
  inst(z,p.chain,(d,a)=>{for(let i=0;i<4;i++)a.push([d.x+d.ox*.3+(i-1.5)*.18*(d.oy?1:0),.05,d.y+d.oy*.3+(i-1.5)*.18*(d.ox?1:0),.12,.05,.07,i*.9]);},mat('chain',0xa0a8b0,{e:0x40e0ff,ei:.35,nomap:1}));
  /* 6 dönüm odası mangalları */
  if(z.donum268&&z.donum268.r&&!z.d499){z.d499=1;const r=z.donum268.r;for(const[a,b]of[[1.5,1.5],[r.w-1.5,1.5],[1.5,r.h-1.5],[r.w-1.5,r.h-1.5]]){const x=r.x+a,y=r.y+b;if(cellAt(z,Math.floor(x),Math.floor(y))===0)try{brazier(z,x,y,0xff8a30);}catch(e){}}}
  /* 13 çatlak sütunlar */
  for(const q of p.pil){const g=new THREE.Group();g.position.set(q.x,0,q.y);mesh(RG.cyl,M.stone,g,0,1.4,0,.42,2.8,.42);mesh(RG.box,M.stoneD,g,0,2.9,0,1,.25,1);mesh(RG.box,M.stoneD,g,0,.12,0,1,.25,1);z.group.add(g);try{decal(TEX.crack,q.x,q.y,1.6,0xffffff,.55,1e9,false,z);}catch(e){}
   z.brk.push({x:q.x,z:q.y,r:.5,g,kind:'sutun499',i499:q.i});}
  /* 14 buz ve zehir */
  for(const q of p.pools)try{decal(poolTex(q.k),q.x,q.y,q.r*3.2,0xffffff,q.k==='buz'?.82:.92,1e9,false,z);}catch(e){}
  /* 15 tuzak plakaları */
  for(const t of p.traps){const g=new THREE.Group();g.position.set(t.x,0,t.y);mesh(RG.box,t.k==='izgara'?M.metal:M.stoneD,g,0,.03,0,t.k==='sarkac'?.5:1.4,.06,t.k==='sarkac'?2.6:1.4);if(t.k==='sarkac')g.rotation.y=t.a;z.group.add(g);}
  /* 18+24 kafesler */
  p.cages.forEach((cg,ci)=>{addChest(z,cg.x,cg.y,false);const it=z.inter[z.inter.length-1];cg.it=it;const orig=it.act;it.label=T('Kafesli sandık','Caged chest');it.act=function(){if(!cg.open){msg(cg.kind==='zaman'?T('Parmaklıklar kapalı · basınç levhasına bas, sonra koş','Bars are shut · step on the plate, then run'):T('Parmaklıklar kapalı · kolu bul','Bars are shut · find the lever'));sfx('clang');return;}return orig.apply(this,arguments);};
   const b=new THREE.Group();b.position.set(cg.x,0,cg.y);for(let i=0;i<10;i++){const an=i/10*6.283;mesh(RG.cyl,M.metal,b,Math.cos(an)*.95,1,Math.sin(an)*.95,.05,2,.05);}mesh(RG.cyl,M.metal,b,0,2,0,.98,.08,.98);z.group.add(b);cg.bars=b;
   cg.lv.forEach((l,li)=>{l.it=inter(z,l.x,l.y,'kol499',T('Kolu çek','Pull lever'),0x40e0ff,function(){if(l.on)return;pullLever(ci,li,1);},lever);});
   if(cg.pl){const g=new THREE.Group();g.position.set(cg.pl.x,0,cg.pl.y);mesh(RG.box,M.metal,g,0,.04,0,1.2,.08,1.2);mesh(RG.box,mat('plate',0x40e0ff,{e:0x40e0ff,ei:.8,nomap:1}),g,0,.09,0,.5,.02,.5);z.group.add(g);}});
  /* 17 karanlık odanın meşalesi */
  if(p.dark){const d=p.dark;inter(z,d.tx,d.ty,'mesale499',T('Meşale al','Take torch'),0xff9a40,function(){S.tc=45;sfx('buff');msg(T('Meşale elinde · 45 sn karanlığı iter','Torch in hand · pushes back darkness for 45 s'));},g=>{mesh(RG.cyl,M.wood,g,0,.7,0,.06,1.4,.06);mesh(RG.sph,mat('flame',0xff8a30,{e:0xff8a30,ei:2,nomap:1}),g,0,1.48,0,.14,.22,.14);});}
  /* 16 çöken zemin işareti */
  if(p.col)try{decal(TEX.crack,p.col.x,p.col.y,3.2,0xffffff,.7,1e9,false,z);}catch(e){}
  /* 21 kapanan arena sancağı */
  if(p.risk){const q=p.risk;q.it=inter(z,q.x,q.y,'arena499',T('Lanetli sancak · arenayı başlat','Cursed banner · start the arena'),0xff3030,function(){if(S.wv||S.seal)return;modalAsk(q);},g=>{mesh(RG.cyl,M.woodD,g,0,1.3,0,.06,2.6,.06);mesh(RG.box,mat('banner',0x6a1010,{e:0x400000,ei:.6,nomap:1}),g,.32,1.9,0,.6,.9,.03);});}
  /* 22 yazıt */
  if(p.lore){const q=p.lore;inter(z,q.x,q.y,'yazit499',T('Duvar yazısını oku','Read the inscription'),0xc8a060,function(){readLore(q.n);},g=>{mesh(RG.box,M.stone,g,0,.6,0,.9,1.2,.2);mesh(RG.box,mat('runeL',0xc8a060,{e:0x806030,ei:.6,nomap:1}),g,0,.7,.11,.6,.5,.02);});}
  /* 23 nadir olay */
  if(p.ev){const q=p.ev;if(q.k==='kamp'){try{brazier(z,q.x,q.y,0xff9a40);}catch(e){}mesh(RG.box,M.woodD,z.group,q.x+1.2,.08,q.y,1.6,.16,.8);
    q.it=inter(z,q.x-1.2,q.y,'kamp499',T('Terk edilmiş kampta dinlen','Rest at the abandoned camp'),0xffd080,function(){if(this.used)return;this.used=true;try{P.hp=ST.maxHp;}catch(e){}dropGold(R(30,60)*(1+Z.alvl*.4),this.x,this.z+.8);if(chance(.6))dropItem(makeGear(Z.alvl,rollRarity(.5)),this.x+.6,this.z);msg(T('Kampta dinlendin · canın doldu','You rested · life restored'));sfx('shrine');});}
   else q.it=inter(z,q.x,q.y,'kayip499',T('Kayıp maceracıyla konuş','Talk to the lost adventurer'),0x80c0ff,function(){if(this.used)return;this.used=true;say(T('Kayıp maceracı','Lost adventurer'),[T('Grubumdan ayrıldım, ışığı izledim ve buraya düştüm.','I lost my party, followed the light and ended up here.'),T('Al şunu, bana artık bir işe yaramaz. Çatlak duvarları dinle: boş taş başka öter.','Take this, it is no use to me now. Listen to cracked walls: hollow stone sounds different.')],'#80c0ff');dropItem(makeGear(Z.alvl,rollRarity(.6)),this.x+.6,this.z);sfx('coins');});}
  /* 20 kestirme kolu */
  if(p.kis){const q=p.kis,f=z.floor;q.it=inter(z,q.x,q.y,'kis499',T('Kestirme kolunu çek','Pull the shortcut lever'),0x7fe0ff,function(){P.kis499=P.kis499||{};if(P.kis499[f]){msg(T('Kestirme zaten açık','Shortcut already open'));return;}P.kis499[f]=1;pullAnim(this);sfx('unlock');msg(T('<b style="color:#7fe0ff">Kestirme açıldı</b> · Geçit Taşı\'ndan bu kata dönebilirsin','<b style="color:#7fe0ff">Shortcut opened</b> · return here from the Waystone'));save();},lever);}
  /* dalga / arena mühürü için kapı çizgileri hazır */
 }

 /* ---------- kol, kapı, sütun ---------- */
 function pullLever(ci,li,local){const z=Z,p=z&&z.p499;const cg=p&&p.cages[ci];if(!cg)return;const l=cg.lv[li];if(!l||l.on)return;l.on=1;if(l.it){l.it.used=true;pullAnim(l.it);}sfx('door');
  const n=cg.lv.filter(v=>v.on).length;if(local){send({o:'lv',c:ci,l:li});msg(n<cg.lv.length?T('Bir kol çekildi · bir tane daha var','One lever pulled · one more remains'):T('Uzakta parmaklıklar kalktı','Far away, the bars rose'));}
  if(n>=cg.lv.length)openCage(ci,0,0);}
 function openCage(ci,tmo,local){const p=Z&&Z.p499,cg=p&&p.cages[ci];if(!cg||(cg.open&&!tmo))return;cg.open=1;cg.tmo=tmo||0;if(cg.bars)cg.bars.visible=false;sfx('unlock');try{sparks(cg.x,1,cg.y,[[.5,.9,1]],14,3,.5,.1);}catch(e){}if(local)send({o:'g',c:ci,t:tmo||0});}
 function closeCage(cg){cg.open=0;cg.tmo=0;if(cg.bars)cg.bars.visible=true;sfx('slam');}
 function colFall(b,a,dmg){const z=Z,x=b.x,y=b.z;const g=new THREE.Group();g.position.set(x,0,y);g.rotation.y=a;const c=mesh(RG.cyl,propMats().stone,g,0,1.4,0,.42,2.8,.42);const pv=new THREE.Group();g.add(pv);pv.add(c);c.position.set(0,1.4,0);Z.group.add(g);
  addFx(new THREE.Object3D(),.5,(o,k)=>{pv.rotation.x=easeOut(k)*Math.PI/2;});
  after(.5,()=>{if(Z!==z)return;try{shake(.35);smoke(x+Math.sin(a)*2.5,.3,y+Math.cos(a)*2.5,10,[.35,.32,.28],1,1.2);sfx('boom');}catch(e){}
   if(!dmg)return;const s=uS();if(!s)return;for(const e of z.enemies.slice()){if(e.dead)continue;const dx=e.x-x,dz=e.z-y,al=dx*Math.sin(a)+dz*Math.cos(a),pe=Math.abs(dx*Math.cos(a)-dz*Math.sin(a));if(al>-.4&&al<5.2&&pe<.9+e.r)dealHit(e,Object.assign({},s,{call:1}),2.4,{fx:x,fz:y,kb:7});}});}
 {const _bp=breakProp;breakProp=function(b){const was=b&&b.dead;const r=_bp.apply(this,arguments);try{if(!was&&b&&b.kind==='sutun499'&&Z){const a=Math.atan2(b.x-P.x,b.z-P.z);colFall(b,a,1);send({o:'col',i:b.i499,a:+a.toFixed(2)});}}catch(e){}return r;};}

 /* ---------- 21 arena onayı ---------- */
 function modalAsk(q){if(typeof modal!=='function'){startWave(q.o,'risk');return;}
  modal(`<div class="rcw"><h3>${T('Kapanan Arena','Sealed Arena')}</h3><p>${T('Kapılar kapanır, dört dalga gelir; düşmanlar daha güçlüdür. Hepsini yenersen ödül daha iyidir. Başlatılsın mı?','Doors seal and four harder waves come. Win and the reward is better. Start?')}</p><div class="row"><button class="btn pri" data-ar499="1">${T('Başlat','Start')}</button><button class="btn" data-ar499="0">${T('Vazgeç','Cancel')}</button></div></div>`);}
 document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-ar499]');if(!t)return;try{modalClose();}catch(e){}if(t.dataset.ar499!=='1')return;const p=Z&&Z.p499;if(!p||!p.risk)return;if(guestNet())send({o:'wq',w:'risk'});else startWave(p.risk.o,'risk');});

 /* ---------- 28+21 dalgalar (lider) ---------- */
 function waveCanSeal499(o){
  return !sealParty57()&&o.op.length>0&&!P.dead&&inR(o.r,P.x,P.z,.52)&&!blocked(P.x,P.z,.32);
 }
 function startWave(o,kind){
  if(S.wv||!Z||!Z.p499)return;
  const risk=kind==='risk',closed=waveCanSeal499(o);
  S.wv={z:Z,o,risk,w:0,n:risk?4:3,t:1.2,L:[],tt:0,closed,check:0};
  if(risk&&Z.p499.risk&&Z.p499.risk.it)Z.p499.risk.it.used=true;
  if(closed)setSeal(o,1,risk);
  else msg(T('Geçit açık · dalgaları yen','Passage open · beat the waves'));
  send({o:'ws',on:1,open:closed?0:1,r:o.i,risk:risk?1:0});
 }
 function releaseWave499(){
  const W=S.wv;if(W)W.closed=false;
  if(!S.seal)return;
  if(W&&!guestNet())send({o:'ws',on:0,r:W.o.i,won:0,risk:W.risk?1:0});
  setSeal(S.seal.o,0);
 }
 function waveTick(dt){
  const W=S.wv;if(!W)return;
  if(Z!==W.z||!Z?.p499){S.wv=null;return;}
  W.t-=dt;W.tt+=dt;
  if(W.tt>240){endWave(0);return;}
  W.check-=dt;
  if(W.check<=0){
   W.check=.30;
   if(W.L.some(e=>!e.dead&&!Z.enemies.includes(e))){endWave(0);return;}
   if(W.closed&&(sealParty57()||W.L.some(e=>!e.dead&&(
    !inR(W.o.r,e.x,e.z,0)||!sealRoute57(Z,null,P.x,P.z,e.x,e.z,.32)))))releaseWave499();
  }
  if(W.t>0||W.L.some(e=>!e.dead))return;
  if(W.w>=W.n){endWave(1);return;}
  W.w++;W.t=1;W.L.length=0;const fm=fam(Z),r=W.o.r,n=4+Math.round(3*Z.p499.gd)+partyN()+(W.risk?2:0);
  for(let i=0;i<n;i++){
   const q=randIn(Z,r,1.2);if(!q)continue;
   const el=W.risk&&chance(.25)?1:0;
   const e=spawnEnemy(Z,pick(fm),q.x,q.z,el,{aggro:true,hpMul:W.risk?1.35:1});
   if(e){W.L.push(e);try{smoke(q.x,.3,q.z,4,[.3,.25,.22],.6,.6);}catch(x){}}
  }
  // A wave that failed to spawn grants no victory or loot.
  if(!W.L.length){endWave(0);return;}
  bigMsg(T(`Dalga ${W.w} / ${W.n}`,`Wave ${W.w} / ${W.n}`),'#ff8a3c');sfx('bell');send({o:'wm',w:W.w,n:W.n});
 }
 function endWave(won){
  const W=S.wv;S.wv=null;if(!W||W.z!==Z)return;
  if(S.seal)setSeal(W.o,0);
  send({o:'ws',on:0,r:W.o.i,won:won?1:0,risk:W.risk?1:0});
  if(won)reward(W.o,W.risk);
 }
 // The normal after() timer keeps original order/RNG, but zone switches clear TIMERS.
 // Keep only already-earned gear pending on its original floor object; a portal return re-arms it.
 const pendingGear=new WeakMap();
 function armGear(z,q,wait){after(wait,()=>{
  const list=pendingGear.get(z),i=list?.indexOf(q)??-1;
  if(Z!==z||i<0)return;
  list.splice(i,1);if(!list.length)pendingGear.delete(z);
  dropItem(makeGear(z.alvl,rollRarity(q.risk?.9:.5)),q.x+R(-1,1),q.y+R(-1,1));
 });}
 {const old=switchZone;switchZone=function(){
  const result=old.apply(this,arguments),z=Z,list=z&&pendingGear.get(z);
  if(list)for(const q of list)armGear(z,q,q.wait);
  return result;
 };}
 function reward(o,risk){const z=Z,x=o.r.cx+.5,y=o.r.cy+.5;bigMsg(T('Oda temizlendi','Room cleared'),'#ffd080');sfx('unique');dropGold(R(25,50)*(1+z.alvl*.4)*(risk?2:1),x,y);
  const n=risk?2:1,list=pendingGear.get(z)||[];pendingGear.set(z,list);
  for(let i=0;i<n;i++){const q={x,y,risk,wait:.2*i+.2};list.push(q);armGear(z,q,q.wait);}
  if(risk&&chance(.5))dropCur(rollCurrency(),x,y+1);
 }
 function setSeal(o,on,risk){if(!Z)return;if(S.seal&&S.seal.g){Z.group.remove(S.seal.g);S.seal=null;}if(!on){msg(T('Kapılar açıldı','The doors open'));sfx('door');return;}
  const oy=typeof ISCILIK990!=='undefined'&&ISCILIK990.AK,g=oy?ISCILIK990.engel(o.op):new THREE.Group();if(!oy){const m=mat('seal',0xff3020,{e:0xff3020,ei:1.4,nomap:1,t:1,op:.45});for(const d of o.op){const w=Math.max(1.4,d.n+.6);mesh(RG.box,m,g,d.x,1.1,d.y,d.ox?.15:w,2.2,d.ox?w:.15);}}Z.group.add(g);
  S.seal={o,g,t:0,inside:inR(o.r,P.x,P.z,.2)};sfx('slam');shake(.25);msg(risk?T('<b style="color:#ff5040">Arena mühürlendi</b>','<b style="color:#ff5040">Arena sealed</b>'):T('<b style="color:#ff5040">Kapılar kapandı</b> · dalgaları yen','<b style="color:#ff5040">Doors sealed</b> · beat the waves'));}

 /* ---------- 29 · yükselen kül sisi + 30 parti ölçeği + 26 uyuyan/devriye (lider) ---------- */
 function aliveCount499(list,fogOnly=false){let count=0;for(const e of list)if(!e.dead&&(!fogOnly||e.fog499))count++;return count;}
 function hostFloor(z){const p=z.p499,fm=fam(z),n=partyN(),live=()=>aliveCount499(z.enemies),cap=LOW?60:90;
  /* 12b: boş kat denetimi */
  if(live()<8){for(const o of p.L.slice(0,3)){for(let k=0;k<4;k++){const q=randIn(z,o.r);if(q)spawnEnemy(z,pick(fm),q.x,q.z,0);}}}
  /* 30: oyuncu sayısına göre ek düşman */
  if(n>=2)for(const o of p.L){if(live()>=cap)break;if(o.r.w1k)continue;for(let k=0;k<n-1;k++){const q=randIn(z,o.r);if(q)spawnEnemy(z,pick(fm),q.x,q.z,0);}if(n>=3&&o.r.w>=11&&o.r.h>=11){const q=randIn(z,o.r);if(q)spawnEnemy(z,pick(fm),q.x,q.z,1,{aff:['hiz']});}}
  /* 26: uyuyanlar */
  const sl=[];for(const o of p.sleep){if(o.r.w1k)continue;for(const e of z.enemies)if(!e.dead&&!e.aggro&&!e.boss&&!e.guard&&inR(o.r,e.x,e.z,0)){e.sl499=1;e.sp499=[e.x,e.z];if(e.nid!=null)sl.push(e.nid);}}
  if(sl.length)send({o:'sl',n:sl});
  /* devriye: iki düşman odadan komşu kapıya gidip gelir */
  for(const o of p.patrol){let assigned=0;for(const e of z.enemies){if(e.dead||e.boss||e.sl499||!inR(o.r,e.x,e.z,0))continue;e.pt499={a:[o.r.cx+.5,o.r.cy+.5],b:[o.op[0].x+o.op[0].ox*3,o.op[0].y+o.op[0].oy*3],k:0};if(++assigned===2)break;}}
  if(n>=2)msg(T(`Parti ölçeği · ${n} kişi · odalarda ek düşman`,`Party scaling · ${n} players · extra enemies per room`));}
 function hostTick(dt){const z=Z,p=z.p499,c=kc(z);
  /* pusu */
  for(const o of p.amb){if(o.done||o.r.w1k)continue;const pl=players().find(q=>inR(o.r,q.x,q.z,1.5));if(!pl)continue;o.done=1;const fm=fam(z),n=3+Math.round(3*p.gd)+(partyN()-1);
   for(let i=0;i<n;i++){const q=randIn(z,o.r,1);if(!q)continue;const e=spawnEnemy(z,pick(fm),q.x,q.z,i===0&&p.gd>.4?1:0,{aggro:true});if(e)try{smoke(q.x,.4,q.z,5,[.2,.18,.16],.7,.7);}catch(x){}}
   ambushFx();send({o:'am'});}
  /* 28 kapanan oda */
  if(p.wave&&!p.wave.done&&!S.wv&&players().some(q=>inR(p.wave.r,q.x,q.z,1.5))){p.wave.done=1;startWave(p.wave,'kapan');}
  /* devriye ve uyuyanların gezinmesini durdur */
  for(const e of z.enemies){if(e.dead)continue;if(e.aggro){if(e.sl499)e.sl499=0;continue;}if(e.sl499){e.tm.w=9;e.tm.wa=null;continue;}const pt=e.pt499;if(pt){const w=pt.k?pt.b:pt.a;if(dist(e.x,e.z,w[0],w[1])<.8)pt.k^=1;e.tm.w=9;e.tm.wa=Math.atan2(w[0]-e.x,w[1]-e.z);}}
  /* 29 kül sisi: süre aşılınca güçlü düşman */
  if(c.sis&&S.fog>=.5){S.fsp-=dt;if(S.fsp<=0){S.fsp=35;const n=aliveCount499(z.enemies,true);const pl=players()[0];if(n<6&&pl){for(let t=0;t<8;t++){const a=R(0,6.28),x=pl.x+Math.sin(a)*7,y=pl.z+Math.cos(a)*7;if(cellAt(z,Math.floor(x),Math.floor(y))!==0)continue;const e=spawnEnemy(z,pick(fam(z)),x,y,1,{aggro:true,hpMul:1.5,aff:['ates']});if(e){e.fog499=1;e.name=T('Kül Doğmuş · ','Ash-born · ')+e.name;try{smoke(x,.5,y,8,[.25,.22,.2],1,1);}catch(q){}}break;}}}}
 }
 /* 26: uyuyan yalnız çok yakından ya da vurulunca uyanır (yakındaki uyanan sürünün sesi de uyandırır) */
 {const _ag=aggro;aggro=function(e){if(e&&e.sl499&&!guestNet()&&dist(e.x,e.z,P.x,P.z)>3.2&&!(e.hp<e.max))return;if(e&&e.sl499)e.sl499=0;return _ag.apply(this,arguments);};}
 function ambushFx(){bigMsg(T('Pusu!','Ambush!'),'#ff5040');sfx('roar');try{shake(.3);}catch(e){}}

 /* ---------- 27 · faz zemini (bekçi ve patron) ---------- */
 ON.add('hit',(e,s)=>{if(!Z||guestNet()||!(e&&(e.boss||e.bekci268))||e.dead||!kc(Z).on||Z.kind!=='dungeon')return;const k=e.hp/(e.max||e.hp);const ph=k<.34?2:k<.67?1:0;if(ph<=(e.ph499||0))return;e.ph499=ph;const pts=[];for(let i=0;i<5+ph*2;i++){const a=R(0,6.28),d=R(2,8);const x=e.x+Math.sin(a)*d,y=e.z+Math.cos(a)*d;if(cellAt(Z,Math.floor(x),Math.floor(y))===0)pts.push([+x.toFixed(1),+y.toFixed(1)]);}phase(pts);send({o:'ph',p:pts});},-20,'kat499faz');
 function phase(pts){msg(T('<b style="color:#ff8a3c">Zemin değişiyor</b> · kızaran yerlerden çekil','<b style="color:#ff8a3c">The floor shifts</b> · step off the glowing spots'));sfx('phase');for(const[x,y]of pts)tele({shape:'circle',x,z:y,r:1.7,own:'e',dmg:(ST.maxHp||100)*.14,el:'fire',delay:1.5,col:0xff6020,net:1});}

 /* ---------- 3 yükseklik, 26 sessiz vuruş, 14 buz ---------- */
 ON.add('preHit',(e,s,C)=>{if(!Z||!Z.p499)return;
  if(e.sl499){e.sl499=0;C.crit=1;C.m*=2;try{ringFx(e.x,e.z,0xc0d0ff,.2,1.4,.35);}catch(x){}if(!S.smsg){S.smsg=1;msg(T('<b>Sessiz vuruş</b> · uyuyan düşmana iki kat hasar','<b>Silent strike</b> · double damage on a sleeping enemy'));}}
  if(Z.h10&&typeof gY10==='function'&&gY10(P.x,P.z)-gY10(e.x,e.z)>.45){C.m*=1.15;if(!S.hmsg){S.hmsg=1;msg(T('Yükseklik avantajı · +%15 hasar','High ground · +15% damage'));}}
  for(const q of Z.p499.pools)if(q.k==='buz'&&dist(q.x,q.y,e.x,e.z)<q.r){C.m*=1.2;break;}},-20,'kat499vur');

 /* ---------- 22 yazıtlar ---------- */
 const LORE=[
  ['Kaynak\'a inen her basamak bir isim siler. Benimkini buraya kazıyorum, unutmasın diye.','Every step toward the Source erases a name. I carve mine here so it is not forgotten.'],
  ['Kül unutturur. Bunu yazan el, yarın ne yazdığını hatırlamayacak.','Ash makes you forget. The hand writing this will not remember it tomorrow.'],
  ['Antlaşma bozulmadı. Yalnızca imzalayanlar unuttu.','The Pact was never broken. Only those who signed it forgot.'],
  ['Taşkın Gecesi\'nden kalan tek iz bu çamur çizgisi. Su buraya kadar çıkmış.','The only trace of the Night of the Flood is this mud line. The water rose this high.'],
  ['Kolu çektim, hiçbir şey olmadı. Demek bir kol daha var.','I pulled the lever and nothing happened. So there is another one.'],
  ['Çatlak duvarı dinle. Boş taş başka öter.','Listen to the cracked wall. Hollow stone sounds different.'],
  ['Karanlık odaya meşalesiz girme. İçeride gözler var ve onlar ışığa alışık değil.','Do not enter the dark room without a torch. There are eyes inside, unused to light.'],
  ['Uyuyanı uyandırma. Uyandıracaksan da tek vuruşta bitir.','Do not wake the sleeper. If you must, finish it in one blow.'],
  ['Burada oyalanma. Kül yükselir ve yükselen kül yalnız gelmez.','Do not linger here. Ash rises, and rising ash never comes alone.'],
  ['Aşağısı yukarıdan daha eski. Taşlar bunu biliyor.','Below is older than above. The stones know it.']];
 function readLore(n){const i=n%LORE.length,l=LORE[i];say(T('Duvar yazısı','Inscription'),[T(l[0],l[1])],'#c8a060');P.lore499=P.lore499||[];if(!P.lore499.includes(i)){P.lore499.push(i);msg(T(`Kalıntı deftere eklendi · ${P.lore499.length}/${LORE.length}`,`Remnant added to the journal · ${P.lore499.length}/${LORE.length}`));save();}}
 if(typeof PERSIST!=='undefined')PERSIST.push('kis499','lore499');

 /* ---------- kat girişi ---------- */
 ON.add('preFloor',()=>{if(NET.on&&NET.host)try{bcast({k:'lv499',o:'cfg',c:def()});}catch(e){}return undefined;},-50,'kat499cfg');
 ON.add('floor',()=>{const z=Z;S.wv=null;S.seal=null;S.dark=0;S.fog=0;S.ft=0;S.flim=0;S.pt=0;S.zt=0;acc=0;S.fsp=10;S.fmsg=0;S.tc=0;S.smsg=0;S.hmsg=0;S.cl=0;S.pz=z;
  if(z&&z.kind==='dungeon'&&realFloor(z))P.ls499={f:z.floor,s:z.seed||0};
  if(!ok(z)||z.p499)return;try{z.p499=seeded((z.seed||1)+4990,()=>{const p=plan(z);z.p499=p;build(z);return p;});}catch(e){console.warn('kat499 plan',e);z.p499=null;return;}
  const p=z.p499;S.flim=Math.max(180,Math.min(420,z.rooms.length*22));if(!guestNet())try{hostFloor(z);}catch(e){console.warn('kat499 lider',e);}},-10,'kat499');

 /* ---------- kare denetimi (0,1 sn) ---------- */
 let acc=0;
 XTICK.push(dt=>{const z=Z;if(!z||!z.p499||z!==S.pz||MODE!=='play')return;const p=z.p499,c=kc(z);
  /* Clamp normal steps against the seal, never into solid terrain or across a room. */
  if(S.seal){
   const r=S.seal.o.r;S.seal.t+=dt;
   if(P.dead||sealParty57()||!inR(r,P.x,P.z,-.9)||S.seal.t>260)releaseWave499();
   else if(S.seal.inside){
    const x=Math.min(r.x+r.w-.45,Math.max(r.x+.45,P.x)),y=Math.min(r.y+r.h-.45,Math.max(r.y+.45,P.z));
    if(x!==P.x||y!==P.z){
     if(blocked(x,y,.32))releaseWave499();
     else{P.x=x;P.z=y;}
    }
   }
  }
  if(S.tc>0)S.tc-=dt;
  /* 29 sis zamanlayıcı (yerel görsel; lider düşmanı çıkarır) */
  if(c.sis&&!z.safe268){S.ft+=dt;const lim=S.flim||300;if(S.ft>lim-60&&!S.fmsg){S.fmsg=1;msg(T('<b style="color:#c0a080">Kül sisi yükselmeye başladı</b> · katta fazla oyalanma','<b style="color:#c0a080">Ash fog is rising</b> · do not linger on this floor'));}if(S.ft>lim)S.fog=Math.min(1,(S.ft-lim)/60);}
  if(!guestNet())waveTick(dt);
  acc+=dt;if(acc<.1)return;const st=acc;acc=0;
  try{if(!guestNet())hostTick(st);}catch(e){}
  /* 17 karanlık oda */
  const dk=!!(p.dark&&c.kar&&inR(p.dark.o.r,P.x,P.z,0));if(dk&&!S.dark){if(P.cls==='cadi')msg(T('Cadı ışığı karanlığı itiyor','Witch light pushes back the dark'));else if(S.tc<=0&&!MES999.yanan())msg(T('Zifiri karanlık · girişteki meşale yolu açar','Pitch dark · the torch by the entrance lights the way'));}S.dark=dk;
  /* 15 tuzaklar */
  const host=!guestNet();for(const t of p.traps){t.t-=st;if(t.t>0)continue;t.t=3.4;const me=dist(P.x,P.z,t.x,t.y)<14;if(!me&&!(host&&near(t.x,t.y,14)))continue;const fire=t.k==='izgara';
   const o=t.k==='sarkac'?{shape:'line',x:t.x-Math.sin(t.a+Math.PI/2)*1.6,z:t.y-Math.cos(t.a+Math.PI/2)*1.6,ang:t.a+Math.PI/2,len:3.2,w:.9}:{shape:'circle',x:t.x,z:t.y,r:fire?1.1:.9};
   Object.assign(o,{own:'e',dmg:(ST.maxHp||100)*(.06+.05*p.gd),el:fire?'fire':'phys',delay:.8,col:fire?0xff6020:0xc0c0c0,net:1});
   if(host)o.onRes=()=>{if(Z!==z)return;const s=uS();if(!s)return;for(const e of z.enemies.slice())if(!e.dead&&teleHits(o,e.x,e.z,e.r))dealHit(e,Object.assign({},s,{call:1}),.7,{fx:o.x,fz:o.z,kb:3});};
   if(!me){if(host)after(.8,o.onRes);continue;}try{tele(o);}catch(e){}}
  /* 14 buz/zehir */
  S.pt=(S.pt||0)-st;if(S.pt<=0){S.pt=.5;for(const q of p.pools){if(q.k==='zehir'&&dist(P.x,P.z,q.x,q.y)<q.r&&!P.dead)try{enemyHitPlayer(null,(ST.maxHp||100)*.015,'phys','aoe');}catch(e){}
    if(host)for(const e of z.enemies)if(!e.dead&&dist(e.x,e.z,q.x,q.y)<q.r)e.ail.cslow=Math.max(e.ail.cslow||0,.7);}}
  /* 18 basınç levhası */
  p.cages.forEach((cg,ci)=>{if(cg.it&&cg.it.used){if(cg.bars)cg.bars.visible=false;return;}if(cg.pl&&!cg.open&&dist(P.x,P.z,cg.pl.x,cg.pl.y)<.8){openCage(ci,8,1);msg(T('Levha indi · parmaklıklar 8 sn açık, koş!','Plate pressed · bars open for 8 s, run!'));}if(cg.tmo>0){cg.tmo-=st;if(cg.tmo<=0)closeCage(cg);}});
  /* 16 çöken zemin */
  if(p.col&&!p.col.on&&dist(P.x,P.z,p.col.x,p.col.y)<1.4){collapse(1);}
  /* 19 gizli oda ipucu: 39'un gizli duvarı yakınında toz ve tok ses */
  for(const it of z.inter){if(!it.w3||it.used||it.cl499)continue;if(dist(P.x,P.z,it.x,it.z)<4.5){it.cl499=1;try{smoke(it.x,1.4,it.z,6,[.45,.42,.38],.5,1.2,.7);decal(TEX.crack,it.x,it.z,1.4,0xffffff,.5,1e9,false,z);}catch(e){}sfx('clang');msg(T('Bu duvar tok ötüyor · arkası boş olabilir','This wall sounds hollow · something may be behind it'));}}
  /* 26 uyuyan nefesi */
  S.zt=(S.zt||0)-st;if(S.zt<=0){S.zt=1.6;for(const e of z.enemies){if(e.dead||!e.sl499)continue;if(e.sp499&&dist(e.x,e.z,e.sp499[0],e.sp499[1])>1){e.sl499=0;continue;}if(dist(e.x,e.z,P.x,P.z)<14)try{smoke(e.x,1.5*(e.d&&e.d.sc||1),e.z,1,[.55,.55,.6],.22,1.2,.45);}catch(x){}}}
 });
 function collapse(local){const p=Z&&Z.p499;if(!p||!p.col||p.col.on)return;const q=p.col;q.on=1;if(local)send({o:'ck'});sfx('break');try{shake(.4);smoke(q.x,.3,q.y,10,[.3,.27,.24],1.1,1.2);}catch(e){}msg(T('Zemin çatırdıyor...','The floor is cracking...'));
  after(1.2,()=>{if(!Z||Z.p499!==p)return;const g=new THREE.Group();mesh(new THREE.CircleGeometry(1.5,20),mat('hole',0x000000,{nomap:1}),g,0,.04,0).rotation.x=-Math.PI/2;q.it=inter(Z,q.x,q.y,'cukur499',T('Çöküntüden aşağı atla','Drop through the hole'),0x7fe0ff,function(){descend();},gg=>{gg.add(g);});bigMsg(T('Zemin çöktü','The floor gave way'),'#7fe0ff');msg(T('Alt kata kestirme açıldı','A shortcut to the floor below opened'));});}

 /* ---------- 17 karanlık + 29 sis: yalnız çizim süresince ---------- */
 {const _rd=render;render=function(){const z=Z;if(!z||z!==S.pz||!z.p499||!scene?.fog)return _rd.apply(this,arguments);
  const dark=z.p499.dark&&kc(z).kar&&inR(z.p499.dark.o.r,P.x,P.z,0);
  if(!dark&&!(S.fog>0))return _rd.apply(this,arguments);
  const f=scene.fog,n0=f.near,f0=f.far,h0=typeof hemi!=='undefined'&&hemi?hemi.intensity:null,d0=typeof dirL!=='undefined'&&dirL?dirL.intensity:null;
  try{if(S.fog>0){f.far=f0-(f0-Math.max(n0+5,f0*.55))*S.fog;}
   if(dark){const far=5+(S.tc>0||MES999.yanan()?6:0)+(P.cls==='cadi'?4:0);f.near=Math.min(n0,1.5);f.far=Math.min(f.far,far);if(h0!=null)hemi.intensity=h0*.2;if(d0!=null)dirL.intensity=d0*.2;}
   return _rd.apply(this,arguments);}finally{f.near=n0;f.far=f0;if(h0!=null)hemi.intensity=h0;if(d0!=null)dirL.intensity=d0;}};}

 /* ---------- ağ ---------- */
 function send(m){if(!NET.on)return;m.k='lv499';m.z=zoneKey();try{if(NET.host)bcast(m);else if(NET.peers[0])sendP(NET.peers[0],m);}catch(e){}}
 const RELAY={lv:1,g:1,col:1,ck:1};
 function recv(p,m){if(m.o==='cfg'){if(!NET.host)NETC=m.c;return;}
  if(NET.host&&RELAY[m.o])try{bcast(m,0,p);}catch(e){}
  if(m.z!==zoneKey()||!Z||!Z.p499)return;const P4=Z.p499;
  switch(m.o){
   case'lv':pullLever(m.c,m.l,0);break;
   case'g':if(P4.cages[m.c])openCage(m.c,m.t,0);break;
   case'col':{const b=Z.brk.find(o=>o.kind==='sutun499'&&o.i499===m.i);if(b&&!b.dead){b.dead=1;Z.group.remove(b.g);colFall(b,m.a,0);}break;}
   case'ck':collapse(0);break;
   case'wq':if(NET.host&&m.w==='risk'&&P4.risk)startWave(P4.risk.o,'risk');break;
   case'ws':if(!NET.host){const o=P4.L.find(q=>q.i===m.r);if(!o)break;if(m.on){if(!m.open&&!sealParty57()&&waveCanSeal499(o))setSeal(o,1,m.risk);if(m.risk&&P4.risk&&P4.risk.it)P4.risk.it.used=true;}else{if(S.seal)setSeal(o,0);if(m.won)reward(o,m.risk);}}break;
   case'wm':if(!NET.host)bigMsg(T(`Dalga ${m.w} / ${m.n}`,`Wave ${m.w} / ${m.n}`),'#ff8a3c');break;
   case'am':if(!NET.host)ambushFx();break;
   case'sl':if(!NET.host){const S2=new Set(m.n);for(const e of Z.enemies)if(S2.has(e.nid)){e.sl499=1;e.sp499=[e.x,e.z];}}break;
   case'ph':if(!NET.host&&m.p)phase(m.p);break;}}
 {const _nr=netRecv;netRecv=function(p,m){if(m&&m.k==='lv499'){try{recv(p,m);}catch(e){console.warn('kat499 ağ',e);}return;}return _nr.apply(this,arguments);};}

 /* ---------- 11 kat kodu + 20 kestirmeler: Geçit Taşı paneli ---------- */
 const code=(f,s)=>f+'-'+((s>>>0).toString(36).toUpperCase());
 const parse=t=>{const m=/^\s*(\d{1,3})\s*-\s*([0-9a-z]{1,8})\s*$/i.exec(t||'');if(!m)return null;const f=+m[1],s=parseInt(m[2],36);return f>=1&&f<=MAXFLOOR&&s>0?{f,s}:null;};
 {const _nh=npcHTML;npcHTML=function(){const h=_nh.apply(this,arguments);if(NPCK!=='wp'||!def().on)return h;let x='';
  const ks=Object.keys(P.kis499||{}).map(Number).filter(f=>f<=P.maxFloor).sort((a,b)=>a-b);
  if(ks.length)x+=`<div class="sub">${T('Kestirmeler · açtığın kollar','Shortcuts · levers you opened')}</div><div class="wpl">${ks.map(f=>`<button class="wpn" data-wp="${f}" title="${f}"><span>${floorFF(f)}</span></button>`).join('')}</div>`;
  const ls=P.ls499;x+=`<div class="sub">${T('Kat kodu · aynı katı arkadaşınla paylaş','Floor code · share the same floor with a friend')}</div><div class="row">${ls?`<b style="user-select:all">${code(ls.f,ls.s)}</b>`:''}<input id="kod499" maxlength="12" placeholder="37-1A2B3C" style="width:9em"><button class="btn sm" data-kod499="1">${T('Koda in','Enter code')}</button></div>`;
  return h+x;};}
 document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-kod499]');if(!t)return;const el=document.getElementById('kod499'),q=parse(el&&el.value);
  if(!q){msg(T('Kod geçersiz · örnek: 37-1A2B3C','Invalid code · e.g. 37-1A2B3C'));return;}if(q.f>P.maxFloor){msg(T('Bu kata henüz inmedin','You have not reached that floor yet'));return;}closePanel();enterFloor(q.f,q.s);});

 /* ---------- ayarlar ---------- */
 {const _sh=setHTML;setHTML=function(){const d=def(),b=(k,v,t,o)=>`<button class="btn sm${o?' pri':''}" data-k499="${k}" data-v499="${v}">${t}</button>`,row=(k,n,v)=>`<div class="row">${n} ${b(k,1,T('açık','on'),v)}${b(k,0,T('kapalı','off'),!v)}</div>`;
  return _sh.apply(this,arguments)+`<div class="clw">${row('kat499',T('Kat tasarımı (tuzak, kafes, pusu…)','Level design (traps, cages, ambush…)'),d.on)}${row('sis499',T('Yükselen kül sisi','Rising ash fog'),d.sis)}${row('karanlik499',T('Karanlık odalar','Dark rooms'),d.kar)}</div>`;};}
 document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-k499]');if(!t)return;SET[t.dataset.k499]=t.dataset.v499==='1';saveSet();renderPanel();msg(T('Bir sonraki katta uygulanır','Applies from the next floor'));});

 return {S,cfg,def,plan,build,fixReach,openings,fam,realm,parse,code,LORE,recv};
})();
