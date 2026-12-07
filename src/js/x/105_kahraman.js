/* ================= V6-14 · Kahramana Beden Anayasası: biçim, bağlantı noktası, bakış, birleştirme (8 sınıf) =================
   Kahramanın torna bedeni (23_hero) ve sınıf imzaları (37_imza) Anayasa'nın 1–4. adımlarına getirilir:
    · Kutu yok: kahraman kurulurken (heroBuild, heroDetail, donanım 35, zırh 36, süsleme 38) hg().box yerine pahlı yuvarlak kutu
      (köşe ve kenarlar yay); biyom propları (sandık, fıçı) etkilenmez. İmzalarda kutu → yuvarlak kutu; gövdenin önünde/yanında duran
      plaka ve çubuklar (bel plakaları, önlük, yaka, peçe, vizör) kemik ekseni etrafında gövdeye KIVRILIR (kemik ekseninden uzaklığı yarıçap).
      Silindir kenarları pahlı (düz kesik silindir yok), halka kesiti en az altıgen (kare boru yok), şövalye tepeliği at kılı süpürmesi.
    · Bağlantı noktası: asılı imzalar (kandil, büyü kitabı, iksir, av tuzağı, kan şişesi, muska, kafatası fener, barut boynuzu, anahtar
      halkası, sırt feneri, kurdele, miğfer fitili) kemer elipsinin alt kenarındaki / sırttaki / miğferdeki SOKETTEN asılır ve sarkaç gibi
      salınır (99_patron piv99: yürüyüş, dönüş, nefes). Tarifte anahtar 'K@açı' (kemer, radyan; 0 önde), 'K!ad' (sabit soket).
    · Bakış: boşta baş yakındaki ilgi noktasına döner (kasabada 5 m içindeki NPC, zindanda 9 m içindeki düşman); kontrapost ve nefes
      99zzz_body12 stance12'de zaten var.
    · 60 FPS: imzalar eklendikten sonra kahraman yeniden birleştirilir (fps17 köşe rengini taşır): imza başına ayrı çizim + ayrı dış hat
      yerine malzeme başına tek iskeletli ağ ve tek kabuk. Kare başına iş: bakış hedefi 0,25 sn'de bir; sarkaçlar piv99'un döngüsü.
   SET.kahraman105===false kapatır. */
const KH105={rb:null,on:()=>!(typeof SET!=='undefined'&&SET.kahraman105===false),err:0,
 /* kahraman kemer elipsi (23_hero: göğüs-yerel y .03, yükseklik .06, rx .215, rz .18) — soket alt kenarda */
 belt:{y:0,rx:.228,rz:.192},
 fix:{sr:['C',[.15,.44,-.29],.05],hm:['H',[.2,.09,-.1],.1]}};
/* ---------- yuvarlak kutu (birim küp, pahlı köşe + yay kenar) ---------- */
function rbox105(cs){const rc=.2,rb=.2,P=[],I=[];const rows=[];
 const arc=[-Math.PI/2,0];/* tek pah (yumuşak normal yuvarlak okunur): düz kutudan az üçgen (96 < 108) */
 for(const a of arc)rows.push([-.5+rb*(1+Math.sin(a)),rb*(1-Math.cos(a))]);for(const a of arc.slice().reverse())rows.push([.5-rb*(1+Math.sin(a)),rb*(1-Math.cos(a))]);
 const ring=ins=>{const r=Math.max(0,rc-ins),h=.5-ins,L=[];const C=[[1,1,0],[-1,1,Math.PI/2],[-1,-1,Math.PI],[1,-1,Math.PI*1.5]];
  for(const[sx,sz,a0]of C)for(let k=0;k<=cs;k++){const a=a0+Math.PI/2*k/cs;L.push([sx*(h-r)+Math.cos(a)*r,sz*(h-r)+Math.sin(a)*r]);}return L;};
 const N=4*(cs+1);for(const[y,ins]of rows)for(const[x,z]of ring(ins))P.push(x,y,z);
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N,c=(i+1)*N+j,d=(i+1)*N+(j+1)%N;I.push(a,c,b,b,c,d);}
 const cap=(i,up)=>{const k=P.length/3;P.push(0,rows[i][0],0);for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N;if(up)I.push(k,b,a);else I.push(k,a,b);}};cap(0,false);cap(rows.length-1,true);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const U=[];for(let i=0;i<P.length/3;i++)U.push(P[i*3]+.5,P[i*3+1]+.5);g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
 g.setIndex(I);g.computeVertexNormals();
 /* yön sınaması: +x yüzündeki köşenin normali dışa bakmalı (kurulumda bir kez) */
 const n=g.attributes.normal,p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getX(i)>.49&&Math.abs(p.getY(i))<.1){if(n.getX(i)<0){const ix=g.index.array;for(let t=0;t<ix.length;t+=3){const q=ix[t+1];ix[t+1]=ix[t+2];ix[t+2]=q;}g.computeVertexNormals();}break;}
 g.computeBoundingBox();g.computeBoundingSphere();return g;}
function rb105(){if(!KH105.rb){KH105.rb=rbox105(typeof LOW!=='undefined'&&LOW?1:2);KH105.rb.dispose=function(){};}return KH105.rb;}
/* kahraman kurulumlarında hg().box geçici olarak yuvarlak kutu */
function withRB105(fn){return function(){if(!KH105.on())return fn.apply(this,arguments);const H=hg(),b=H.box;H.box=rb105();try{return fn.apply(this,arguments);}finally{H.box=b;}};}
heroBuild=withRB105(heroBuild);
if(typeof heroDetail==='function')heroDetail=withRB105(heroDetail);
if(typeof gear35==='function')gear35=withRB105(gear35);
if(typeof zirh36==='function')zirh36=withRB105(zirh36);
if(typeof orn38==='function')orn38=withRB105(orn38);
/* ---------- imza ilkelleri ---------- */
function cylB105(rt,rb,h,s){const r=Math.max(rt,rb);if(r<.028||typeof loft99!=='function')return new THREE.CylinderGeometry(rt,rb,h,s||8);
 const e=Math.min(h*.3,r*.3),R=[[-h/2,rb*.84,rb*.84],[-h/2+e,rb,rb],[h/2-e,rt,rt],[h/2,rt*.84,rt*.84]];return loft99(R,Math.max(8,s||8));}
/* süpürme: YZ düzleminde yol, uca incelen elips kesit (sx: yanal basıklık) */
function sweep105(pts,rad,sx,k){const P=[],I=[],K=k||6,n=pts.length;const t=new THREE.Vector3(),nr=new THREE.Vector3(),side=new THREE.Vector3(1,0,0);
 for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];t.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();nr.crossVectors(t,side).normalize();const r=rad[i];
  for(let j=0;j<K;j++){const q=j/K*Math.PI*2;P.push(pts[i][0]+side.x*Math.cos(q)*r*sx+nr.x*Math.sin(q)*r,pts[i][1]+nr.y*Math.sin(q)*r,pts[i][2]+nr.z*Math.sin(q)*r);}}
 for(let i=0;i<n-1;i++)for(let j=0;j<K;j++){const a=i*K+j,b=i*K+(j+1)%K,c=(i+1)*K+j,d=(i+1)*K+(j+1)%K;I.push(a,b,c,b,d,c);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
const G37O105={box:G37.box,cyl:G37.cyl,tor:G37.tor};
G37.box=(w,h,d)=>{if(!KH105.on())return G37O105.box(w,h,d);const g=rb105().clone();g.scale(w,h,d);g.userData.d105=[w,h,d];return g;};
G37.cyl=(rt,rb,h,s)=>KH105.on()?cylB105(rt,rb,h,s):G37O105.cyl(rt,rb,h,s);
/* halka kesiti: kalın halkada altıgen (kare boru yok); 1 cm'den ince zincir halkası ve tel 4–5 kenar kalır (uzakta görünmez, üçgen bütçesi) */
G37.tor=(R,t,rs,ts,arc)=>{const on=KH105.on();const r=on?(t<.011?Math.max(4,rs||4):t<.016?5:Math.max(6,rs||4)):(rs||4);return new THREE.TorusGeometry(R,t,r,on&&R>.09?Math.max(12,ts||12):(ts||12),arc||Math.PI*2);};
/* plaka/çubuk kıvırma: kemik ekseni etrafında, yatay uzun eksen boyunca; dışa bakan eksen konuma göre */
function bend105(g,p,r){const D=g.userData.d105;if(!D)return;const ph=Math.hypot(p[0],p[2]);if(ph<.08)return;
 const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(r?r[0]:0,r?r[1]:0,r?r[2]:0)),ax=[new THREE.Vector3(1,0,0),new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,1)].map(v=>v.applyQuaternion(q));
 const out=new THREE.Vector3(p[0]/ph,0,p[2]/ph);let oi=0,ob=-1;for(let i=0;i<3;i++){const d=Math.abs(ax[i].dot(out));if(d>ob){ob=d;oi=i;}}if(ob<.6)return;
 let bi=-1,bl=0;for(let i=0;i<3;i++){if(i===oi||Math.abs(ax[i].y)>.6)continue;if(D[i]>bl){bl=D[i];bi=i;}}if(bi<0||bl<.1)return;
 const R=Math.min(.45,Math.max(.12,ph)),s=Math.sign(ax[oi].dot(out)),A=g.attributes.position.array;
 for(let i=0;i<A.length;i+=3){const u=Math.min(R*.95,Math.abs(A[i+bi]));A[i+oi]-=s*(R-Math.sqrt(R*R-u*u));}
 g.attributes.position.needsUpdate=true;g.computeVertexNormals();}
/* imza geometrisi: kıvırma + soket anahtarları (37'deki imzaGeo37 ile aynı birleştirme) */
{const _ig=imzaGeo37;imzaGeo37=function(cls){if(!KH105.on())return _ig.apply(this,arguments);if(IMZ37.geo[cls])return IMZ37.geo[cls];const B={};const e=new THREE.Euler(),q=new THREE.Quaternion(),one=new THREE.Vector3(1,1,1);
 imzaDef37(cls,(bk,g,col,p,r,glow)=>{if(bk[0]!=='K')bend105(g,p,r);const m=new THREE.Matrix4();e.set(r?r[0]:0,r?r[1]:0,r?r[2]:0);q.setFromEuler(e);m.compose(new THREE.Vector3(p[0],p[1],p[2]),q,one);
  const c=new THREE.Color(col).convertSRGBToLinear();const key=bk+(glow?'*':'');(B[key]=B[key]||[]).push({g,m,c});});
 const out={};for(const k in B)out[k]=merge37(B[k]);return IMZ37.geo[cls]=out;};}
/* soket: 'K@açı[~genlik]' kemer alt kenarı (göğüs kemiği), 'K!ad' sabit (KH105.fix) */
function sock105(r,k){const S=r.sk105||(r.sk105={});const base=k.replace(/\*$/,'');if(S[base])return S[base];let par=null,p=null,amp=.1;
 const m=/^K@(-?[\d.]+)(?:~([\d.]+))?$/.exec(base),f=/^K!(\w+)$/.exec(base);
 if(m){const th=+m[1],B=KH105.belt;par=r.chest;p=[Math.sin(th)*B.rx,B.y,Math.cos(th)*B.rz];if(m[2])amp=+m[2];}
 else if(f&&KH105.fix[f[1]]){const F=KH105.fix[f[1]];par=F[0]==='H'?r.head:r.chest;p=F[1];amp=F[2];}
 if(!par)return null;const g=typeof piv99==='function'?piv99(r,par,p,amp,'imza:'+base):(()=>{const o=new THREE.Group();o.position.set(p[0],p[1],p[2]);o.userData.sock99='imza:'+base;par.add(o);return o;})();
 return S[base]=g;}
{const _im=imza37;imza37=function(r,cls){if(!KH105.on())return _im.apply(this,arguments);if(!r||!cls||SET.imza37===false||r.imza37||!IMZN37[cls])return;
 /* 37'nin kendi bağlayıcısı K anahtarlarını tanımaz: önce kemikli parçalar onunla, sonra soketliler burada */
 const G=imzaGeo37(cls),K={};for(const k in G)if(k[0]==='K'){K[k]=G[k];delete G[k];}
 try{_im.apply(this,arguments);}finally{Object.assign(G,K);}
 for(const k in K){const glow=k.endsWith('*'),g=sock105(r,k);if(!g)continue;const m=new THREE.Mesh(K[k],imzaMat37(glow));m.userData.imza37=1;m.castShadow=!!HIGH&&!glow;g.add(m);}};}
/* ---------- birleştirme: imzalar eklendikten sonra yeniden (heal17 ile aynı yol) ---------- */
function remerge105(r){if(!r||!r.sk17||typeof unsk17!=='function')return;const ol=r.ol17c||(r.ol?[r.ol,.07]:null);unsk17(r);
 const old=[];r.root.traverse(o=>{if(o.userData.ol===1&&o.isMesh&&!o.isSkinnedMesh&&o.material&&o.material.side===THREE.BackSide&&o.material.isMeshBasicMaterial)old.push(o);});for(const o of old)o.parent.remove(o);
 sk17(r);r.ol=null;if(ol&&r.sk17)outline(r,ol[0],ol[1]);if(typeof warmRig17==='function')try{warmRig17(r);}catch(e){}}
{const _bp=buildPlayerRig;buildPlayerRig=function(){const out=_bp.apply(this,arguments);try{if(KH105.on()&&P&&P.rig)remerge105(P.rig);}catch(e){if(!KH105.err++)console.warn('kahraman105',e);}return out;};}
if(typeof netBuildRemote==='function'){const _nb=netBuildRemote;netBuildRemote=function(r){const out=_nb.apply(this,arguments);try{if(KH105.on()&&r&&r.rig)remerge105(r.rig);}catch(e){}return out;};}
/* ---------- bakış: boşta baş ilgi noktasına ---------- */
const LK105={t:0,tx:null,tz:null,y:0};
function look105(r,dt,s){const sp=s.spd||0,idle=sp<.15&&!s.act&&!(typeof P!=='undefined'&&P.atk);LK105.t-=dt;
 if(LK105.t<=0){LK105.t=.25;LK105.tx=null;if(idle&&typeof Z!=='undefined'&&Z){let best=1e9;const cand=(x,z,lim)=>{const d=Math.hypot(x-P.x,z-P.z);if(d>.6&&d<lim&&d<best){best=d;LK105.tx=x;LK105.tz=z;}};
   if(typeof TOWN!=='undefined'&&Z===TOWN){if(typeof TOWN!=='undefined'&&TOWN.anim)for(const a of TOWN.anim)if(a.t==='npc'&&a.r)cand(a.r.root.position.x,a.r.root.position.z,5);
    if(typeof TL10!=='undefined'&&TL10.act)for(const o of TL10.act)if(o.rig&&o.kind!=='rat')cand(o.x,o.z,4);}
   else if(Z.enemies)for(const e of Z.enemies)if(!e.dead&&e.rig)cand(e.x,e.z,9);}}
 let want=0;if(LK105.tx!=null&&r.yaw){const a=Math.atan2(LK105.tx-P.x,LK105.tz-P.z);want=Math.max(-.75,Math.min(.75,angDiff(a,r.yaw.rotation.y)));}
 LK105.y+=(want-LK105.y)*(1-Math.exp(-dt*(want?3.2:5)));if(r.head&&Math.abs(LK105.y)>1e-4||r.lk105){r.lk105=1;off12(r.head.rotation,'y',LK105.y);}}
{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(!dt||!s||typeof P==='undefined'||!P||r!==P.rig||!KH105.on())return res;try{look105(r,dt,s);}catch(e){if(!KH105.err++)console.warn('bakis105',e);}return res;};}
