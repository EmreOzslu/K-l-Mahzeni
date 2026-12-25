/* 704 · Parça kır: patronların ve seçkin düşmanların gövdesi parça parça kırılır.
   Saldırırken vurursan silahı, boştayken vurursan tacı (halesi, feneri, rahmi) yıpranır; arkasından vuruş iki kat işler.
   Çatlayan parçadan kor sızar; kırılınca gerçekten kopar, yere düşer ve onunla yapılan hamleler dövüş boyunca biter.
   Parça, 760 gövdesinin kendi kabuklarından seçilir (kemik + ölçü): kesik yüz, delik yok. Köşeler paylaşılır, yalnız dizin ayrılır.
   Yerdeki parçayı 705 nişana çevirir. Kapatma: SET.parca704=false ya da ?c704=0 */
const PARCA704=(()=>{
 const off=/[?&]c704=0/.test(location.search),on=()=>!off&&SET.parca704!==false&&!(typeof NET!=='undefined'&&NET.on),S={L:[],D:[],n:0,err:null,z:null},T=THREE;
 const buyuk=s=>Math.max(-s.a[0],-s.a[1],-s.a[2],s.b[0],s.b[1],s.b[2]);
 const el=b=>s=>s.k===b&&buyuk(s)>.125;/* elde tutulan: parmak ve avuç kabukları küçüktür */
 /* id: [ad, sil: silah mı, seç, biten hamleler, ek] */
 const P7={
  king:[{id:'king_kilic',n:['Taht kılıcı','Throne sword'],sil:1,s:el('handR'),bit:['cleave','wave'],o:['Yarma ve kül dalgası bitti','No more cleave or ash wave']},{id:'king_tac',n:['Kül tacı','Ashen crown'],s:s=>s.k==='head'&&s.m&&s.a[1]>.08,bit:['summon','rain'],o:['Artık kimseyi çağıramaz','He can summon no one']}],
  nun:[{id:'nun_buhurdan',n:['Buhurdan','Censer'],sil:1,s:el('handR'),bit:['spiral','ring'],o:['Buz halkaları bitti','No more frost rings']},{id:'nun_duvak',n:['Islak duvak','Drowned veil'],s:s=>s.k==='du1'||s.k==='du2'||s.k==='head'&&s.a[1]<-.6,bit:['blink','summon'],o:['Artık sulara karışamaz','She can no longer slip away']}],
  kok:[{id:'kok_tac',n:['Dal tacı','Branch crown'],s:s=>s.k==='head'&&s.b[1]>.24,bit:['rain','line'],o:['Dallar artık yağmaz','Branches no longer rain']},{id:'kok_rahim',n:['Kor rahim','Ember womb'],sil:1,s:s=>s.k==='rahim',bit:['summon'],o:['Artık doğuramaz','It can spawn no more']}],
  smith:[{id:'smith_cekic',n:['Kor çekiç','Ember hammer'],sil:1,s:el('handR'),bit:['slam','line','wave'],o:['Yer yarma bitti','No more ground splitting']},{id:'smith_lame',n:['Kalça lameleri','Hip plates'],s:s=>s.k==='hips'&&s.m&&s.b[2]-s.a[2]>.2&&s.a[0]<-.2&&s.b[0]<0,bit:['charge'],ac:1.18,o:['Zırhı açık: %18 fazla hasar alır','Exposed: takes 18% more damage']}],
  bishop:[{id:'bishop_asa',n:['Dikenli asa','Thorned staff'],sil:1,s:el('handR'),bit:['spiral','ring','wave'],o:['Küreler dağıldı','No more orbs']},{id:'bishop_hale',n:['Hale','Halo'],s:s=>s.k==='hale',bit:['rain','blink'],o:['Gök ona cevap vermiyor','The sky no longer answers']}],
  ash_hask:[{id:'hask_topuz',n:['Dikenli topuz','Spiked mace'],sil:1,s:el('handR'),zay:.7,o:['Vuruşları %30 zayıfladı','Blows 30% weaker']},{id:'hask_fener',n:['Bekçi feneri','Keeper’s lantern'],s:s=>s.k==='fener',kul:1,o:['Kül yağmuru dindi','The ash rain stops']}],
  ash_gisli:[{id:'gisli_agirlik',n:['Kuyu ağırlığı','Well weight'],sil:1,s:s=>s.k==='agir',zay:.7,o:['Vuruşları %30 zayıfladı','Blows 30% weaker']}]};
 const BOYNUZ={horned12:1,stag:1,v_stag:1};
 const GEN=[{id:'_silah',n:['Silahı','Weapon'],sil:1,s:s=>(s.k==='handR'||s.k==='handL')&&buyuk(s)>.2,yak:1,o:['Silahsız kaldı','Disarmed']},
  {id:'_boynuz',n:['Boynuzu','Horns'],s:s=>s.k==='head'&&s.b[1]>.2&&(s.b[0]>.42||s.a[0]<-.42||s.b[1]>.38),yak:1,o:['Artık süsemez','Can no longer charge']}];
 const tarifler=t=>P7[t]||(BOYNUZ[t]?[GEN[1]]:[GEN[0]]);
 /* ---- kabuk çözümü: birbirine bağlı üçgen kümeleri, baskın kemik, kemiğe göre kutu. K başına bir kez ---- */
 function kabuk(K){
  if(K.kb704)return K.kb704;const G=K.G,ix=G.index.array,P0=G.attributes.position.array,si=G.attributes.skinIndex.array,sw=G.attributes.skinWeight.array,ag=G.attributes.aG.array,n=P0.length/3,f=new Int32Array(n);
  for(let i=0;i<n;i++)f[i]=i;const bul=i=>{while(f[i]!==i)i=f[i]=f[f[i]];return i;};for(let t=0;t<ix.length;t+=3){f[bul(ix[t])]=bul(ix[t+1]);f[bul(ix[t+1])]=bul(ix[t+2]);}
  const M=new Map(),w=new Float32Array(n);for(let i=0;i<n;i++){const r=bul(i);w[i]=r;let s=M.get(r);if(!s)M.set(r,s={r,n:0,w:{},g:0,a:[99,99,99],b:[-99,-99,-99]});s.n++;s.g+=Math.sign(ag[i]);for(let k=0;k<4;k++){const q=sw[i*4+k];if(q>0)s.w[si[i*4+k]]=(s.w[si[i*4+k]]||0)+q;}for(let k=0;k<3;k++){const v=P0[i*3+k];if(v<s.a[k])s.a[k]=v;if(v>s.b[k])s.b[k]=v;}}
  for(const s of M.values()){let b=0,m=-1;for(const k in s.w)if(s.w[k]>m){m=s.w[k];b=+k;}s.k=K.B[b];s.m=s.g<0;const j=K.J[s.k];for(let k=0;k<3;k++){s.a[k]-=j[k];s.b[k]-=j[k];}}
  return K.kb704={M,kok:w,par:{},gizli:{}};}
 /* bir parçanın üçgen dizini ve kemiğe göre dinlenme geometrisi (düşen parça, nişan) */
 function parca(K,p){
  const B=kabuk(K);if(p.id in B.par)return B.par[p.id];const kok=new Set(),kem={};for(const s of B.M.values())if(p.s(s)){kok.add(s.r);kem[s.k]=(kem[s.k]||0)+s.n;}
  const G=K.G,ix=G.index.array,I=[];for(let t=0;t<ix.length;t+=3)if(kok.has(B.kok[ix[t]]))I.push(ix[t],ix[t+1],ix[t+2]);
  if(I.length<24)return B.par[p.id]=null;const k=Object.keys(kem).sort((x,y)=>kem[y]-kem[x])[0],j=K.J[k],m=new Map(),ve=[],J=[];for(const v of I){let q=m.get(v);if(q==null){m.set(v,q=ve.length);ve.push(v);}J.push(q);}
  const g=new T.BufferGeometry(),a=[99,99,99],b=[-99,-99,-99],A=G.attributes.position.array;for(const v of ve)for(let c=0;c<3;c++){const q=A[v*3+c]-j[c];if(q<a[c])a[c]=q;if(q>b[c])b[c]=q;}const o=a.map((x,i)=>(x+b[i])/2);
  for(const[ad,w]of[['position',3],['normal',3],['uv',2],['color',4],['aG',1]]){const X=G.attributes[ad].array,Y=new X.constructor(ve.length*w);for(let i=0;i<ve.length;i++)for(let c=0;c<w;c++)Y[i*w+c]=X[ve[i]*w+c]-(ad==='position'?j[c]+o[c]:0);g.setAttribute(ad,new T.BufferAttribute(Y,w));}
  g.setIndex(J);g.computeBoundingSphere();g.dispose=()=>{};return B.par[p.id]={p,I,kok,k,g,o,b:b.map((x,i)=>x-a[i])};}
 /* aynı köşeler, başka dizin */
 const pay=(G,I)=>{const g=new T.BufferGeometry();for(const n in G.attributes)g.setAttribute(n,G.attributes[n]);g.setIndex(G.attributes.position.count>65535?new T.Uint32BufferAttribute(I,1):new T.Uint16BufferAttribute(I,1));g.boundingSphere=G.boundingSphere;g.boundingBox=G.boundingBox;g.dispose=()=>{};return g;};
 const coz=e=>{const sm=e.rig&&e.rig.y760;if(!sm)return null;for(const K of YONTU760.GEO.values())if(K.G===sm.geometry)return K.kem?null:K;/* 1135 gövdesinin kopması kendi defterinde */return null;};
 /* ---- kor çatlağı: parçanın üstünde büyüyen damarlar ---- */
 function catlakMat(){const m=new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.userData.c={value:new T.Vector2(0,0)};
  m.onBeforeCompile=s=>{s.uniforms.c704=m.userData.c;s.vertexShader='varying vec3 q704;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nq704=position;');
   s.fragmentShader='uniform vec2 c704;varying vec3 q704;float h704(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}float n704(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h704(i),h704(i+vec3(1,0,0)),f.x),mix(h704(i+vec3(0,1,0)),h704(i+vec3(1,1,0)),f.x),f.y),mix(mix(h704(i+vec3(0,0,1)),h704(i+vec3(1,0,1)),f.x),mix(h704(i+vec3(0,1,1)),h704(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+
    s.fragmentShader.replace('#include <output_fragment>','float d7=abs(n704(q704*13.)-.5)+.35*abs(n704(q704*29.)-.5);float k7=1.-smoothstep(.0,.03+.09*c704.x,d7);outgoingLight=mix(vec3(1.,.22,.03),vec3(1.,.72,.3),k7*c704.x)*k7*c704.x*1.5+vec3(1.,.55,.25)*c704.y;\n#include <output_fragment>');};
  m.customProgramCacheKey=()=>'catlak704';return m;}
 /* ---- düşman kaydı ---- */
 function kur(e){
  if(e.p704!==undefined)return e.p704;e.p704=null;const pat=e.boss||e.lord||e.k557;if(!(pat||e.rar>=2)||e.ally||e.summon||e.dummy||e.dummy10||e.pvp!=null||e.owner)return null;
  const K=coz(e);if(!K){if((e.d704=(e.d704||0)+1)<4)e.p704=undefined;return null;}
  const id=e.rig.p760,L=[];for(const p of tarifler(id)){const q=parca(K,p);if(q)L.push({p,q,hp:e.max*(pat?.13:.3),mx:e.max*(pat?.13:.3),kirik:0,fl:0,ov:null});}
  if(!L.length)return null;e.p704={K,L,pat,sm:e.rig.y760};S.L.push(e);return e.p704;}
 function catlat(e,x){const R=e.p704;if(x.ov||LOW)return;const o=x.ov=new T.SkinnedMesh(pay(R.K.G,x.q.I),catlakMat());o.bind(R.sm.skeleton,new T.Matrix4());o.renderOrder=3;o.userData.ol=1;o.userData.ol17=1;o.userData.noOl=1;o.name='catlak704';o.frustumCulled=false;e.rig.root.add(o);}
 function vur(e,dm){
  const R=kur(e);if(!R)return;const A=R.L.filter(x=>!x.kirik);if(!A.length)return;
  const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1,arka=(dx*Math.sin(e.face||0)+dz*Math.cos(e.face||0))/l<-.25;
  let x=A[0];if(A.length>1){const s=!!e.act&&!arka;x=A.find(q=>!!q.p.sil===s)||A[0];}
  x.hp-=dm*(arka?2:1);x.fl=1;if(x.hp<x.mx*.62)catlat(e,x);if(x.hp<=0&&!(e.hp<=0||e.dead))kir(e,x);R.t=0;}
 function kir(e,x){
  const R=e.p704,r=e.rig,p=x.p;x.kirik=1;x.hp=0;S.n++;if(x.ov){r.root.remove(x.ov);x.ov.geometry.dispose();x.ov.material.dispose();x.ov=null;}
  /* gövdeden çıkar */
  const B=R.K.kb704,an=R.L.filter(q=>q.kirik).map(q=>q.p.id).join('+');let g=B.gizli[an];if(!g){const yok=new Set();for(const q of R.L)if(q.kirik)for(const k of q.q.kok)yok.add(k);const ix=R.K.G.index.array,I=[];for(let t=0;t<ix.length;t+=3)if(!yok.has(B.kok[ix[t]]))I.push(ix[t],ix[t+1],ix[t+2]);g=B.gizli[an]=pay(R.K.G,I);}
  R.sm.geometry=g;if(r.yo760)r.yo760.geometry=g;
  const kem=r.B760&&r.B760.N[x.q.k];dus(e,x,kem);
  /* biten hamleler */
  if(p.bit&&e.d&&e.d.pat){let L=e.d.pat.filter(h=>!p.bit.includes(h));if(!L.length)L=['slam'];e.d=Object.assign({},e.d,{pat:L},p.bit.includes('summon')?{summon:''}:null);}
  if(p.zay)e.dmg*=p.zay;if(p.ac)e.ac704=p.ac;if(p.kul&&Z.g557)Z.g557.rain=1e9;
  if(p.yak&&e.d){const a=e.d.ai;e.dmg*=.72;if(a==='ranged'||a==='slammer'||a==='charger'||a==='summoner')e.d=Object.assign({},e.d,{ai:'melee',bow:0});}
  /* sersemler, başladığı hamle boşa çıkar */
  e.act=null;e.onAct=null;e.charging=0;if(e.tm)e.tm.pat=2.2;if(e.ail)e.ail.stunned=Math.max(e.ail.stunned||0,R.pat?1.6:1.1);for(const o of Z.tele||[])if(o.src===e&&o.own==='e'){o.x=o.z=1e6;o.onRes=null;for(const k in o){const m=o[k];if(m&&m.isObject3D)m.visible=false;}}
  const y=r.root.position.y+1.2*(e.d&&e.d.sc||1);try{hitstop(.12);slowmo(.35);shake(.55);flashFx(e.x,y,e.z,0xffa050,2.2,.18);sparks(e.x,y,e.z,[[1,.7,.3],[1,.4,.12]],LOW?10:26,6,.6,.09);sfx('clang');sfx('slam');}catch(q){}
  if(R.pat)banner(T16(p.n[0],p.n[1])+T16(' kırıldı',' broken'),T16(p.o[0],p.o[1]));else dmgNum(e.x,e.z,T16(p.n[0]==='Silahı'?'SİLAHI KIRILDI':'BOYNUZU KIRILDI',p.id==='_silah'?'DISARMED':'HORNS BROKEN'),'evade',false,1.25);
  R.t=0;}
 /* ---- düşen parça ---- */
 const V=new T.Vector3(),Q=new T.Quaternion(),W=new T.Vector3(),M4=new T.Matrix4();let MT=null;
 const mat=sm=>MT||(MT=(()=>{const m=sm.material.clone();m.emissive&&m.emissive.setHex(0);m.transparent=false;m.opacity=1;return m;})());
 function dus(e,x,kem){
  if(!kem)return;kem.updateWorldMatrix(true,false);const m=new T.Mesh(x.q.g,mat(e.rig.y760));kem.matrixWorld.decompose(V,Q,W);m.quaternion.copy(Q);m.scale.setScalar(Math.max(.4,W.y));m.position.set(...x.q.o).applyMatrix4(kem.matrixWorld);m.userData.dyn=1;m.userData.ol=1;m.name='parca704';m.castShadow=false;scene.add(m);
  const dx=e.x-P.x,dz=e.z-P.z,l=Math.hypot(dx,dz)||1,a=(Math.random()-.5)*1.6,c=Math.cos(a),s=Math.sin(a),b=x.q.b,ince=Math.min(b[0],b[1],b[2])*m.scale.y*.5;
  S.D.push({m,z:Z,e,id:x.p.id,bas:!!e.p704.pat,t:0,vx:(dx/l*c-dz/l*s)*2.6,vz:(dz/l*c+dx/l*s)*2.6,vy:5.2,wx:(Math.random()-.5)*9,wy:(Math.random()-.5)*6,wz:(Math.random()-.5)*9,yer:gY10(m.position.x,m.position.z)||0,r:Math.max(.05,ince),dur:0,
   /* yatış: en ince eksen yukarı */ek:b[0]<=b[1]&&b[0]<=b[2]?0:b[1]<=b[2]?1:2});}
 const EX=[new T.Vector3(1,0,0),new T.Vector3(0,1,0),new T.Vector3(0,0,1)],UP=new T.Vector3(0,1,0),Q2=new T.Quaternion();
 function topla(o){if(o.al)return;o.al=1;const id=o.id;if(typeof NISAN705!=='undefined')NISAN705.al(id);sfx('pick');sparks(o.m.position.x,o.yer+.5,o.m.position.z,[[1,.75,.35]],14,3,.5,.08);sil(o);}
 function sil(o){scene.remove(o.m);const i=S.D.indexOf(o);if(i>=0)S.D.splice(i,1);}
 function dusTik(dt){for(let i=S.D.length;i--;){const o=S.D[i],m=o.m;if(o.z!==Z){if(o.bas&&!o.al){o.al=1;if(typeof NISAN705!=='undefined')NISAN705.al(o.id);}sil(o);continue;}o.t+=dt;
   if(!o.dur){o.vy-=15*dt;let X=m.position.x+o.vx*dt,Y=m.position.z+o.vz*dt;if(blocked(X,Y,.2)){o.vx*=-.35;o.vz*=-.35;X=m.position.x;Y=m.position.z;}m.position.set(X,m.position.y+o.vy*dt,Y);W.set(o.wx,o.wy,o.wz);const w=W.length();if(w>.01){Q.setFromAxisAngle(W.divideScalar(w),w*dt);m.quaternion.premultiply(Q);}
    if(m.position.y<o.yer+o.r+.02&&o.vy<0){m.position.y=o.yer+o.r;if(!o.s){o.s=1;sfx('clang');shake(.12);smoke(X,o.yer+.1,Y,MOBILE?2:4,null,.4,.6,SURFACE_HAZE276);}o.vy=o.vy<-2.5?-o.vy*.3:0;o.vx*=.55;o.vz*=.55;o.wx*=.45;o.wy*=.5;o.wz*=.45;if(!o.vy){V.copy(EX[o.ek]).applyQuaternion(m.quaternion);if(V.y<0)V.negate();Q2.setFromUnitVectors(V,UP);o.h=Q2.clone().multiply(m.quaternion);o.dur=1;o.dt=0;}}}
   else if(o.dt<.3){o.dt+=dt;m.quaternion.slerp(o.h,Math.min(1,dt*14));}
   if(o.bas){if(o.dur){o.kt=(o.kt||0)-dt;if(o.kt<=0){o.kt=1.5;ringFx(m.position.x,m.position.z,0xffa040,.25,1.05,.9);}if(o.t>.9&&(Math.hypot(P.x-m.position.x,P.z-m.position.z)<1.35||(o.e.dead&&o.t>3)))topla(o);}}
   else if(o.t>9){m.position.y-=dt*.3;if(o.t>11)sil(o);}}}
 /* ---- patron çubuğunun altında parça göstergesi ---- */
 let H=null,HA='';function hud(){let e=null;const b=document.getElementById('bb');if(!b)return;for(const q of S.L)if(!q.dead&&q.p704&&q.p704.pat&&(Z.bossE===q||q.aggro)&&Math.hypot(q.x-P.x,q.z-P.z)<22){e=q;break;}
  const y=e?e.p704.L.map(x=>x.p.id+(x.kirik?'x':Math.ceil(x.hp/x.mx*12))+(!x.kirik&&!!e.act===!!x.p.sil?'*':'')).join():'';if(y===HA)return;HA=y;if(!H){H=document.createElement('div');H.id='bb704';b.append(H);}
  H.innerHTML=e?e.p704.L.map(x=>`<span class="${x.kirik?'kr':!!e.act===!!x.p.sil?'ac':''}"><b>${T16(x.p.n[0],x.p.n[1])}</b><i><u style="width:${Math.max(0,Math.ceil(x.hp/x.mx*12)/12*100).toFixed(0)}%"></u></i></span>`).join(''):'';}
 if(!off){
  ON.add('hit',(e,s,d,cr,o)=>{if(d>0&&on()&&e&&e.rig&&!e.gone)vur(e,d);},-40,'p704');
  ON.add('preHit',(e,s,C)=>{if(e&&e.ac704)C.m*=e.ac704;},4,'p704a');
  let ht=0;XTICK.push(dt=>{
   if(S.z!==Z){S.z=Z;for(const e of S.L)if(e.p704)for(const x of e.p704.L)if(x.ov){x.ov.material.dispose();x.ov=null;}S.L.length=0;}
   if(S.D.length)dusTik(dt);if(!S.L.length&&!HA)return;
   for(let i=S.L.length;i--;){const e=S.L[i];if(e.dead||e.gone){for(const x of e.p704.L)if(x.ov){e.rig.root.remove(x.ov);x.ov.material.dispose();x.ov=null;}S.L.splice(i,1);continue;}
    for(const x of e.p704.L){if(x.fl>0)x.fl=Math.max(0,x.fl-dt*5);if(x.ov){const c=x.ov.material.userData.c.value,k=1-x.hp/x.mx;c.x=k*(.82+.18*Math.sin(e.p704.t*7));c.y=x.fl*x.fl*.55;x.ov.visible=c.x>.02;}}e.p704.t=(e.p704.t||0)+dt;}
   ht-=dt;if(ht<=0){ht=.12;hud();}});}
 return{S,P7,on,kur,kir,parca,kabuk,tarifler,mat,vur};
})();
