/* ================= 1.0.7+ · Engebeli arazi: zindan katlarında deterministik yükseklik alanı (yükseltilmiş odalar, tapınak platformları, koridora inen basamaklar).
   Karolar yükselir, duvarlar komşu zemin kadar uzar; karakterler, düşmanlar, dekor, ganimet, kan izi, uyarı halkaları ve efektler zemine oturur.
   Çarpışma 2B kalır (oynanış değişmez). Kale, arena, patron katları ve açık dünya düz kalır. Math.random kullanılmaz → online'da herkes aynı araziyi görür ================= */
const TER10={step:.21,q:.07};
function terOk10(z){return z&&z.kind==='dungeon'&&!z.pvp&&!z.boss&&!z.world&&!z.sea&&z.grid&&z.rooms&&z.rooms.length>=3;}
function terGen10(z){z.h10=null;if(!terOk10(z))return;const W=z.W,H=z.H,L=new Float32Array(W*H),sd=((z.seed|0)^(z.floor*7919))|0;
 z.rooms.forEach((r,i)=>{if(i===0||r.pool||r.circ||!r.w||!r.h)return;const hv=hash2(i,77,sd);const lv=hv<.42?0:hv<.78?.42:.84;
  const plat=r.w>=9&&r.h>=9&&hash2(i,91,sd)<.6;for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){if(x<0||y<0||x>=W||y>=H)continue;const k=y*W+x;if(z.grid[k]!==0)continue;
   let v=lv;if(plat&&x>=r.x+2&&x<r.x+r.w-2&&y>=r.y+2&&y<r.y+r.h-2)v+=.42;L[k]=v;}});
 /* başlangıç çevresi düz */if(z.start){const sx=Math.floor(z.start.x),sy=Math.floor(z.start.z);for(let y=sy-3;y<=sy+3;y++)for(let x=sx-3;x<=sx+3;x++)if(x>=0&&y>=0&&x<W&&y<H)L[y*W+x]=0;}
 /* basamaklar: yüksekten alçağa her hücrede en fazla bir basamak (0,21) iner */
 for(let it=0;it<6;it++)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=y*W+x;if(z.grid[k]!==0)continue;let m=L[k];for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const n=(y+j)*W+x+i;if(z.grid[n]===0&&L[n]-TER10.step>m)m=L[n]-TER10.step;}L[k]=m;}
 for(let k=0;k<L.length;k++)L[k]=Math.round(L[k]/TER10.q)*TER10.q;z.h10=L;}
function terCell10(z,x,y){if(x<0||y<0||x>=z.W||y>=z.H)return-1;const k=y*z.W+x;return z.grid[k]===0?z.h10[k]:-1;}
/* zemin yüksekliği: hücre merkezleri arasında çift doğrusal; duvar hücreleri bulunduğun hücrenin değerini alır */
function gY10(x,z,zone){const Zn=zone||Z;if(!Zn||!Zn.h10)return 0;const fx=x-.5,fz=z-.5,x0=Math.floor(fx),y0=Math.floor(fz),tx=fx-x0,ty=fz-y0;
 const own=terCell10(Zn,Math.floor(x),Math.floor(z));const c=own<0?0:own;const v=(i,j)=>{const h=terCell10(Zn,i,j);return h<0?c:h;};
 return lerp(lerp(v(x0,y0),v(x0+1,y0),tx),lerp(v(x0,y0+1),v(x0+1,y0+1),tx),ty);}
/* karoları yükselt, duvar/sütun/kapakları komşu zemin kadar uzat, örneklenmiş süsleri (çimen, taş) zemine oturt */
{const _bt=buildTiles;buildTiles=function(z){_bt.apply(this,arguments);try{terGen10(z);if(!z.h10)return;const W=z.W,H=z.H;const M=actMats(z.act);
  const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();
  const nb=(x,y)=>{let h=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const v=terCell10(z,x+i,y+j);if(v>h)h=v;}return h;};
  for(const o of z.group.children){if(!o.isInstancedMesh||!o.count)continue;const g=o.geometry,pr=g&&g.parameters;const isFloor=pr&&pr.height===.6&&pr.width===1;const isWall=o.material===M.wall||o.material===M.cap;
   for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);m.decompose(p,q,s);const cx=Math.floor(p.x),cy=Math.floor(p.z);
    if(isFloor){const h=terCell10(z,cx,cy);if(h>0){s.y=(.6+h)/.6;p.y=(h-.6)/2;}else continue;}
    else if(isWall){const h=nb(cx,cy);if(h<=0)continue;p.y+=h;}
    else{const h=gY10(p.x,p.z,z);if(h<=0)continue;p.y+=h;}
    m.compose(p,q,s);o.setMatrixAt(k,m);}o.instanceMatrix.needsUpdate=true;if(o.computeBoundingSphere)o.computeBoundingSphere();}}catch(e){console.warn('ter10',e);z.h10=null;}};}
/* her kare: nesnenin kodca konan yüksekliği + zemin; başka kod yüksekliği yeniden yazarsa onu taban alır (zıplama/sallanma ile çakışmaz) */
function terLift10(o,zone){if(!o||!o.position)return;const u=o.userData;const g=gY10(o.position.x,o.position.z,zone);
 if(u.w10===undefined||o.position.y!==u.w10)u.b10=o.position.y;const y=u.b10+g;o.position.y=y;u.w10=y;}
function terPass10(){if(!Z||!Z.h10)return;for(const o of Z.group.children){if(o.isInstancedMesh)continue;terLift10(o);}
 if(P&&P.rig)terLift10(P.rig.root);if(P&&P.mRig)terLift10(P.mRig.root);
 if(typeof fxl!=='undefined')for(const f of fxl)if(f.mesh&&f.mesh.parent===scene)terLift10(f.mesh);
 if(typeof NET!=='undefined'&&NET.on)for(const k in NET.remote){const r=NET.remote[k];if(r.rig&&r.rig.root.parent===scene)terLift10(r.rig.root);}
 if(typeof HOVRING!=='undefined'&&HOVRING&&HOVRING.visible)terLift10(HOVRING);if(typeof LVA!=='undefined'&&LVA&&LVA.parent!==Z.group)terLift10(LVA);}
{const _rn=render;render=function(){try{terPass10();}catch(e){if(!TER10.err){TER10.err=1;console.warn('ter10 pass',e);}}return _rn.apply(this,arguments);};}
/* ışıklar da zemine göre (her kare yeniden konumlandırılıyorlar) */{const _ul=updateLights;updateLights=function(dt,T){_ul.apply(this,arguments);try{if(!Z||!Z.h10)return;for(const l of LP)if(l.intensity>0)l.position.y+=gY10(l.position.x,l.position.z);if(P)torch.position.y=2.6+gY10(P.x,P.z);}catch(e){}};}
