/* ================= R4 · Zindan atmosferi + içerik + denge (busy-clarke e2f7a4d'den)
   Not: F3 elit halka, C41 ağır vuruş kilidi, F13 sunak ve C42 denge 99zzzzzz_dov16.js'de (Paket 1) zaten var; buradan çıkarıldı.
   F1  Boşluk maskesi: harita dışı ve oda arası boşluk tek seferlik, statik, karanlık bir katmanla örtülür (1 çizim çağrısı, kare başına iş yok).
       Doku hücre başına 1 piksel; GPU'nun çift doğrusal süzmesi kenarları yumuşatır. Sis açık → uzakta arka plan rengine erir, kare kenarı görünmez.
   C39 Patlama küreleri (flashFx) %40 daha saydam → mermi çekirdekleri (fx13) seçilir.
   B25 mergeGeos6'ya UV'siz giren parçalara kutu-UV (birleşik iskelette doku her parçada).
   C46 Ölüm kaydına kaynak payı çubukları + dirence/türe göre öneri satırı. ================= */

/* ---- F1 boşluk maskesi ---- */
const VM14={tex:null};
function vmask14(z){if(!z||z.kind==='town'||z.world||!z.grid||!z.W)return;
 const W=z.W,H=z.H,M=24,CW=W+M*2,CH=H+M*2,g=z.grid;
 const c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');const im=x.createImageData(CW,CH),d=im.data;
 /* uzaklık alanı: zemin hücresine 0 / 1 / 2 / 3+ hücre */
 const D=new Uint8Array(W*H).fill(9),q=[];
 for(let i=0;i<W*H;i++)if(g[i]===0){D[i]=0;q.push(i);}
 for(let h=0;h<q.length;h++){const i=q[h],v=D[i];if(v>=3)continue;const cx=i%W,cy=(i/W)|0;
  for(let k=0;k<4;k++){const nx=cx+(k===0?1:k===1?-1:0),ny=cy+(k===2?1:k===3?-1:0);if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(D[j]>v+1){D[j]=v+1;q.push(j);}}}
 const AL=[0,90,185,240];
 for(let py=0;py<CH;py++)for(let px=0;px<CW;px++){const gx=px-M,gy=py-M,o=(py*CW+px)*4;let a=255;
  if(gx>=0&&gy>=0&&gx<W&&gy<H){const i=gy*W+gx;a=g[i]===2?70:(D[i]>3?255:AL[D[i]]);}
  d[o]=d[o+1]=d[o+2]=255;d[o+3]=a;}
 x.putImageData(im,0,0);
 if(VM14.tex)VM14.tex.dispose();
 const t=new THREE.CanvasTexture(c);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;VM14.tex=t;
 const fc=(scene.fog&&scene.fog.color)?scene.fog.color.clone().multiplyScalar(.28):new THREE.Color(0x050403);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(CW,CH),new THREE.MeshBasicMaterial({map:t,color:fc,transparent:true,depthWrite:false,fog:true}));
 m.rotation.x=-Math.PI/2;m.position.set(W/2,-.02,H/2);m.userData.vm14=1;m.matrixAutoUpdate=false;m.updateMatrix();z.group.add(m);}
{const _bt=buildTiles;buildTiles=function(z){const r=_bt.apply(this,arguments);try{vmask14(z);}catch(e){console.warn('vm14',e);}return r;};}

/* ---- C39 patlama küresi saydamlığı ---- */
let FL14=0;
{const _ff=flashFx;flashFx=function(){FL14=1;try{return _ff.apply(this,arguments);}finally{FL14=0;}};}
{const _af=addFx;addFx=function(mesh,life,upd){if(FL14&&upd){const u=upd;upd=function(o,k){const r=u.apply(this,arguments);if(o&&o.material)o.material.opacity*=.6;return r;};}return _af.call(this,mesh,life,upd);};}

/* ---- B25 UV'siz parçalara kutu-UV ---- */
const BUV14=new WeakMap();
function boxUV14(g){let c=BUV14.get(g);if(c)return c;c=g.clone();if(!c.attributes.normal)c.computeVertexNormals();
 const P=c.attributes.position,N=c.attributes.normal,n=P.count,uv=new Float32Array(n*2);
 for(let i=0;i<n;i++){const ax=Math.abs(N.getX(i)),ay=Math.abs(N.getY(i)),az=Math.abs(N.getZ(i));let u,v;
  if(ax>=ay&&ax>=az){u=P.getZ(i);v=P.getY(i);}else if(ay>=az){u=P.getX(i);v=P.getZ(i);}else{u=P.getX(i);v=P.getY(i);}uv[i*2]=u*2;uv[i*2+1]=v*2;}
 c.setAttribute('uv',new THREE.BufferAttribute(uv,2));BUV14.set(g,c);return c;}
{const _mg=mergeGeos6;mergeGeos6=function(list){try{if(Array.isArray(list)&&list.some(o=>o&&o.g&&!o.g.attributes.uv))list=list.map(o=>o&&o.g&&!o.g.attributes.uv?{g:boxUV14(o.g),m:o.m}:o);}catch(e){}return _mg.call(this,list);};}

/* ---- C46 ölüm nedeni: kaynak payı + öneri ---- */
{const _dr=dthRecap;dthRecap=function(){const h=_dr.apply(this,arguments);try{if(!h)return h;const now=performance.now();const L=DTHL.filter(x=>now-x.t<5200);if(!L.length)return h;
  const by=new Map(),el=new Map();let tot=0,tel=0;for(const x of L){by.set(x.n,(by.get(x.n)||0)+x.net);el.set(x.el,(el.get(x.el)||0)+x.net);tot+=x.net;if(x.tel)tel+=x.net;}
  if(tot<=0)return h;const S=[...by].sort((a,b)=>b[1]-a[1]).slice(0,4);
  const bars=S.map(([n,v])=>`<div class="dc14"><span>${esc(n)}</span><i style="width:${Math.max(4,Math.round(v/tot*100))}%"></i><b>%${Math.round(v/tot*100)}</b></div>`).join('');
  const top=[...el].sort((a,b)=>b[1]-a[1])[0][0],r=ST.res||{},rv=Math.round(r[top]||0);let tip;
  if(tel/tot>=.5)tip='Hasarın çoğu sinyalli saldırıdan geldi: kırmızı çember görünce takla at (Ayarlar → kusursuz kaçış penceresi).';
  else if(top!=='phys'&&top!=='chaos'&&rv<75)tip=`Hasarın çoğu ${DTHE[top]||top}: bu direnç %${rv}, %75'e yaklaştır (yüzük, kemer, mühür).`;
  else if(top==='phys')tip=`Hasarın çoğu fiziksel: zırh ${Math.round(ST.armor||0)}; zırh/kaçınma ya da mesafe koru.`;
  else if(S[0][1]/tot>=.7)tip=`Tek kaynak öldürdü (${esc(S[0][0])}): önce onu hedefle ya da uzaktan savaş.`;
  else tip='Kalabalığa yakalandın: koridora çekil, alan becerisi kullan.';
  return h.replace(/<\/div>\s*$/,`<div class="dcw14">${bars}</div><p class="dtip14">☼ ${tip}</p></div>`);}catch(e){return h;}};}
