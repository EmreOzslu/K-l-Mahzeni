/* ================= 1.0.7+ · Engebeli arazi: zindan katlarında deterministik yükseklik alanı (yükseltilmiş odalar, tapınak platformları, koridora inen basamaklar).
   Karolar yükselir, duvarlar komşu zemin kadar uzar; karakterler, düşmanlar, dekor, ganimet, kan izi, uyarı halkaları ve efektler zemine oturur.
   Çarpışma 2B kalır (oynanış değişmez). Kale, arena, patron katları ve açık dünya düz kalır. Math.random kullanılmaz → online'da herkes aynı araziyi görür ================= */
const TER10={step:.21,q:.07};const TCOL10=new THREE.Color();
function terOk10(z){return z&&z.kind==='dungeon'&&!z.pvp&&!z.boss&&!z.world&&!z.sea&&z.grid&&z.rooms&&z.rooms.length>=3;}
function terGen10(z){z.h10=null;if(!terOk10(z))return;const W=z.W,H=z.H,L=new Float32Array(W*H),sd=((z.seed|0)^(z.floor*7919))|0;
 z.rooms.forEach((r,i)=>{if(i===0||r.pool||r.circ||!r.w||!r.h)return;const hv=hash2(i,77,sd);const lv=hv<.42?0:hv<.78?.42:.84;
  const plat=r.w>=9&&r.h>=9&&hash2(i,91,sd)<.6;for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){if(x<0||y<0||x>=W||y>=H)continue;const k=y*W+x;if(z.grid[k]!==0)continue;
   let v=lv;if(plat&&x>=r.x+2&&x<r.x+r.w-2&&y>=r.y+2&&y<r.y+r.h-2)v+=.42;L[k]=v;}});
 /* başlangıç çevresi düz */if(z.start){const sx=Math.floor(z.start.x),sy=Math.floor(z.start.z);for(let y=sy-3;y<=sy+3;y++)for(let x=sx-3;x<=sx+3;x++)if(x>=0&&y>=0&&x<W&&y<H)L[y*W+x]=0;}
 /* basamaklar: yüksekten alçağa her hücrede en fazla bir basamak (0,21) iner */
 for(let it=0;it<6;it++){let changed=false;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=y*W+x;if(z.grid[k]!==0)continue;const old=L[k];let m=old;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const n=(y+j)*W+x+i;if(z.grid[n]===0&&L[n]-TER10.step>m)m=L[n]-TER10.step;}L[k]=m;if(L[k]!==old)changed=true;}/* Float32'de sabitse kalan geçişlerin sonucu da aynıdır. */if(!changed)break;}
 for(let k=0;k<L.length;k++)L[k]=Math.round(L[k]/TER10.q)*TER10.q;z.h10=L;}
function terCell10(z,x,y){if(x<0||y<0||x>=z.W||y>=z.H)return-1;const k=y*z.W+x;return z.grid[k]===0?z.h10[k]:-1;}
/* zemin yüksekliği: hücre merkezleri arasında çift doğrusal; duvar hücreleri bulunduğun hücrenin değerini alır */
function gY10(x,z,zone){const Zn=zone||Z;if(!Zn||!Zn.h10)return 0;const fx=x-.5,fz=z-.5,x0=Math.floor(fx),y0=Math.floor(fz),tx=fx-x0,ty=fz-y0;
 const a=terCell10(Zn,x0,y0),b=terCell10(Zn,x0+1,y0),d=terCell10(Zn,x0,y0+1),e=terCell10(Zn,x0+1,y0+1);let c=0;
 /* Sahip hücre zaten bu dört örnekten biridir. Komşu duvarı varsa aynı değeri yeniden kullan; sayısal sınırda eski örneklemeye dön. */
 if(a<0||b<0||d<0||e<0){const xx=Math.floor(x),yy=Math.floor(z);let own;if(xx===x0&&yy===y0)own=a;else if(xx===x0+1&&yy===y0)own=b;else if(xx===x0&&yy===y0+1)own=d;else if(xx===x0+1&&yy===y0+1)own=e;else own=terCell10(Zn,xx,yy);c=own<0?0:own;}
 return lerp(lerp(a<0?c:a,b<0?c:b,tx),lerp(d<0?c:d,e<0?c:e,tx),ty);}
/* karoları yükselt, duvar/sütun/kapakları komşu zemin kadar uzat, örneklenmiş süsleri (çimen, taş) zemine oturt */
{const _bt=buildTiles;buildTiles=function(z){_bt.apply(this,arguments);try{terGen10(z);if(!z.h10)return;const W=z.W,H=z.H;const M=actMats(z.act);
  const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();
  const nb=(x,y)=>{let h=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const v=terCell10(z,x+i,y+j);if(v>h)h=v;}return h;};
  for(const o of z.group.children){if(!o.isInstancedMesh||!o.count)continue;const g=o.geometry,pr=g&&g.parameters;const isFloor=pr&&pr.height===.6&&pr.width===1;const isWall=o.material===M.wall||o.material===M.cap;
   for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);m.decompose(p,q,s);const cx=Math.floor(p.x),cy=Math.floor(p.z);
    if(isFloor){const h=terCell10(z,cx,cy);let ao=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=terCell10(z,cx+dx,cy+dy);if(n>h)ao+=Math.min(.6,n-h);}
     if(o.instanceColor&&(h>0||ao>0)){o.getColorAt(k,TCOL10);TCOL10.multiplyScalar((1+h*.09)*(1-Math.min(.42,ao*.38)));o.setColorAt(k,TCOL10);o.instanceColor.needsUpdate=true;}
     if(h>0){s.y=(.6+h)/.6;p.y=(h-.6)/2;}else{continue;}}
    else if(isWall){const h=nb(cx,cy);if(h<=0)continue;p.y+=h;}
    else{const h=gY10(p.x,p.z,z);if(h<=0)continue;p.y+=h;}
    m.compose(p,q,s);o.setMatrixAt(k,m);}o.instanceMatrix.needsUpdate=true;if(o.computeBoundingSphere)o.computeBoundingSphere();}
  terEdges10(z,M);}catch(e){console.warn('ter10',e);z.h10=null;}};}
/* basamak/platform kenarı: koyu taş kenarlık (yükseklik okunur), büyük düşüşün dibinde kaya yığıntısı */
function terEdges10(z,M){const W=z.W,H=z.H,lips=[],rocks=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const h=terCell10(z,x,y);if(h<=0)continue;
  for(const[dx,dy,ry]of[[1,0,Math.PI/2],[-1,0,Math.PI/2],[0,1,0],[0,-1,0]]){const n=terCell10(z,x+dx,y+dy);if(n<0||n>=h-.05)continue;lips.push([x+.5+dx*.47,h,y+.5+dy*.47,ry]);
   if(h-n>=.4&&hash2(x*3+dx,y*3+dy,z.floor||1)<.35)rocks.push([x+.5+dx*.75,n,y+.5+dy*.75,hash2(x,y,9)*6.28,.18+(h-n)*.22]);}}
 const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),c=new THREE.Color();
 if(lips.length){const im=new THREE.InstancedMesh(RG.box,M.cap,lips.length);lips.forEach(([x,h,y,ry],k)=>{q.setFromAxisAngle(Y,ry);p.set(x,h-.015,y);s.set(1.02,.07,.09);m.compose(p,q,s);im.setMatrixAt(k,m);c.setRGB(.5,.46,.42);im.setColorAt(k,c);});im.userData.ter10=1;z.group.add(im);}
 if(rocks.length){const im=new THREE.InstancedMesh(RG.oct||RG.sph,M.wall,rocks.length);rocks.forEach(([x,h,y,r,sc],k)=>{q.setFromAxisAngle(Y,r);p.set(x,h+sc*.25,y);s.set(sc*1.3,sc*.7,sc);m.compose(p,q,s);im.setMatrixAt(k,m);c.setRGB(.55,.5,.46);im.setColorAt(k,c);});im.userData.ter10=1;z.group.add(im);}}
/* her kare: nesnenin kodca konan yüksekliği + zemin; başka kod yüksekliği yeniden yazarsa onu taban alır (zıplama/sallanma ile çakışmaz) */
function terLift10(o,zone){if(!o||!o.position)return;const u=o.userData;const g=gY10(o.position.x,o.position.z,zone);
 if(u.w10===undefined||o.position.y!==u.w10)u.b10=o.position.y;const y=u.b10+g;o.position.y=y;u.w10=y;}
function terPass10(){if(!Z||!Z.h10)return;for(const o of Z.group.children){
  // The mask spans the entire map. Raising it by the height of its centre
  // would put it through the slopes elsewhere in the room.
  if(o.isInstancedMesh||o.userData.vm14||o.userData.terFixed285)continue;
  terLift10(o);}
 if(P&&P.rig)terLift10(P.rig.root);if(P&&P.mRig)terLift10(P.mRig.root);
 if(typeof fxl!=='undefined')for(const f of fxl)if(f.mesh&&f.mesh.parent===scene)terLift10(f.mesh);
 if(typeof NET!=='undefined'&&NET.on)for(const k in NET.remote){const r=NET.remote[k];if(r.rig&&r.rig.root.parent===scene)terLift10(r.rig.root);}
 if(typeof HOVRING!=='undefined'&&HOVRING&&HOVRING.visible)terLift10(HOVRING);if(typeof LVA!=='undefined'&&LVA&&LVA.parent!==Z.group)terLift10(LVA);}
{const _rn=render;render=function(){try{terPass10();}catch(e){if(!TER10.err){TER10.err=1;console.warn('ter10 pass',e);}}return _rn.apply(this,arguments);};}
/* ışıklar da zemine göre (her kare yeniden konumlandırılıyorlar) */{const _ul=updateLights;updateLights=function(dt,T){_ul.apply(this,arguments);try{if(!Z||!Z.h10)return;for(const l of LP)if(l.intensity>0)l.position.y+=gY10(l.position.x,l.position.z);if(P)torch.position.y=2.6+gY10(P.x,P.z);}catch(e){}};}
