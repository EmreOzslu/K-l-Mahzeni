/* ================= R4 · Zindan atmosferi + içerik + denge
   F1  Boşluk maskesi: harita dışı ve oda arası boşluk tek seferlik, statik, karanlık bir katmanla örtülür (1 çizim çağrısı, kare başına iş yok).
       Doku hücre başına 1 piksel; GPU'nun çift doğrusal süzmesi kenarları yumuşatır. Sis açık → uzakta arka plan rengine erir, kare kenarı görünmez.
   F3  Elit (sarı) düşmanların ayak altına paylaşılan rün halkası (TEX.rune, tek malzeme).
   C41 Ezici türlerin telgraflı ağır vuruşunda düşman 1,2 sn kilitlenir (yerinde savurma; kaçma penceresi).
   F13 Kan Sunağı: kat başına en çok bir (3. kattan sonra %30): dokununca 75 sn düşmanlar hızlı ve sert vurur, efsanevi şansı yaklaşık ×2.
   C42 tools/enemy_audit.py aykırıları: 5 düşmanın canı/hasarı akranlarına çekildi.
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

/* ---- F3 elit rün halkası ---- */
let RUNE14=null;
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&rar===2&&!(o&&o.boss)&&e.rig&&e.rig.root&&TEX.rune){
  if(!RUNE14)RUNE14=new THREE.MeshBasicMaterial({map:TEX.rune,color:0xffb040,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending});
  const rn=new THREE.Mesh(FXG.plane,RUNE14);rn.rotation.x=-Math.PI/2;rn.position.y=.035;const s=e.rig.root.scale.x||1;rn.scale.setScalar(1.7*((e.d&&e.d.sc)||1)/s);e.rig.root.add(rn);e.rune14=rn;}}catch(err){}return e;};}

/* ---- C41 ağır vuruş kilidi ---- */
{const _t=tele;tele=function(o){try{const s=o&&o.own==='e'&&o.src;if(s&&!s.boss&&!s.dead&&!s.act&&(o.delay||0)>=.9&&(o.r||0)>=2&&typeof enemyAct==='function')enemyAct(s,'slam',1.2);}catch(e){}return _t.apply(this,arguments);};}

/* ---- F13 Kan Sunağı ---- */
const PACT14={z:null,end:0};
function pactOn14(){return PACT14.z&&PACT14.z===Z&&performance.now()<PACT14.end;}
function pactBuff14(e,on){if(!e||e.boss)return;if(on&&!e.pk14){e.pk14=1;e.spd*=1.3;e.dmg*=1.25;}else if(!on&&e.pk14){e.pk14=0;e.spd/=1.3;e.dmg/=1.25;}}
{const _sz=spawnZone;spawnZone=function(z){const r=_sz.apply(this,arguments);try{
  if(!z||z.kind!=='dungeon'||z.boss||z.train||z.prolog10||z.pvp||(z.floor||0)<3||(NET.on&&!NET.host)||!z.rooms||z.rooms.length<4||!chance(.3))return r;
  const rm=z.rooms[RI(1,z.rooms.length-2)],p=randIn(z,rm,1.5);if(!p)return r;
  inter(z,p.x,p.z,'pact14','Kan Sunağı · dokun: 75 sn düşmanlar hızlı ve sert, efsanevi şansı ×2',0xc01830,function(){if(this.used||PACT14.z===z)return;this.used=true;this.label='Kan Sunağı · pakt sürüyor';
   PACT14.z=z;PACT14.end=performance.now()+75000;for(const e of z.enemies)if(!e.dead&&!e.ally)pactBuff14(e,1);
   banner('Kan Paktı','75 sn · düşmanlar hızlı ve sert · efsanevi şansı ×2');sfx('shrine');try{shake(.2);ringFx(p.x,p.z,0xc01830,.3,6,.6);}catch(e){}
   after(75,()=>{if(PACT14.z!==z)return;PACT14.z=null;for(const e of z.enemies)if(!e.dead)pactBuff14(e,0);this.label='Kan Sunağı · sönmüş';if(Z===z)banner('Pakt bitti','');});});
 }catch(e){console.warn('pact14',e);}return r;};}
{const _se=spawnEnemy;spawnEnemy=function(z){const e=_se.apply(this,arguments);try{if(e&&!e.ally&&PACT14.z===z&&performance.now()<PACT14.end)pactBuff14(e,1);}catch(err){}return e;};}
{const _rr=rollRarity;rollRarity=function(b){let r=_rr.apply(this,arguments);try{if(r<3&&pactOn14()&&Math.random()<.025*(1+(b||0)))r=3;}catch(e){}return r;};}

/* ---- C42 denge (tools/enemy_audit.py: aynı YZ rolündeki eski düşmanlara göre) ---- */
{const A={wingarg12:[.55,.85],rustknight12:[.8,1],whiteroot12:[.85,1],shadowolf12:[1,.85],serpent12:[1,.85]};
 for(const k in A){const d=ENEMY[k];if(!d)continue;d.hp=Math.round(d.hp*A[k][0]);d.dmg=Math.round(d.dmg*A[k][1]*10)/10;}}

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
  return h.replace(/<\/div>\s*$/,`<div class="dcw14">${bars}</div><p class="dtip14">💡 ${tip}</p></div>`);}catch(e){return h;}};}
