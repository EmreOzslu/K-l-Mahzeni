/* 705 · Patronu giy: kırıp kopardığın patron parçası nişan olur, zırhının üstüne dikilir ve huyunu taşır.
   Görüntü patronun kendi gövdesinden kesilen gerçek parçadır (704/760), küçültülüp kemiğe takılır; çanta portresinde de görünür.
   Üç yer: baş, omuz, bel. Aynı parçayı yeniden koparınca kademe artar (en çok III).
   Kayıt: P.ns705={own:{id:kademe},on:{bas,omuz,bel}}. Kapatma: SET.nisan705=false ya da ?c705=0 */
PERSIST.push('ns705');
const NISAN705=(()=>{
 const off=/[?&]c705=0/.test(location.search),on=()=>!off&&SET.nisan705!==false,T=THREE,S={err:null,g:{},im:{},ms:0,ak:0},YER={bas:['Baş','Head'],omuz:['Omuz','Shoulder'],bel:['Bel','Hip']};
 const T2=a=>T16(a[0],a[1]),k3=(a,b,c)=>k=>[a,b,c][k-1];
 /* y yer · b boy (m) · p konum (dinlenme pozunda, metre: x sol +, y yukarı, z ön) · r dönüş · c cadı farkı · h huy metni(kademe) */
 const N={
  king_tac:{y:'bas',n:['Vorh’un Tacı','Vorh’s Crown'],b:.31,p:[0,1.805,0],r:[-.10,0,0],c:{b:.29,p:[0,1.90,-.02]},h:k=>[`Her ölüm 8 sn boyunca +%${k3(2,3,4)(k)} hasar, en çok 5 kat`,`Each kill grants +${k3(2,3,4)(k)}% damage for 8 s, up to 5 stacks`]},
  kok_tac:{y:'bas',n:['Verdra’nın Dalları','Verdra’s Boughs'],b:.60,p:[0,1.845,-.02],r:[-.05,0,0],c:{p:[0,1.91,-.03]},h:k=>[`Kıpırdamadan durunca saniyede %${k3(1,1.5,2)(k)} can`,`Standing still restores ${k3(1,1.5,2)(k)}% life per second`]},
  bishop_hale:{y:'bas',n:['Aurel’in Halesi','Aurel’s Halo'],b:.62,p:[0,1.74,-.16],r:[0,0,0],h:k=>[`Vurulunca en yakın düşmana yıldırım düşer (${k3(6,5,4)(k)} sn)`,`When hit, lightning strikes the nearest foe (${k3(6,5,4)(k)} s)`]},
  nun_duvak:{y:'bas',n:['Ilse’nin Duvağı','Ilse’s Veil'],b:.78,p:[0,1.52,-.12],r:[.05,0,0],tul:1,h:k=>[`Canın %30 altına inince 1,5 sn hasar almazsın (${k3(75,60,45)(k)} sn)`,`Dropping below 30% life grants 1.5 s immunity (${k3(75,60,45)(k)} s)`]},
  smith_lame:{y:'omuz',n:['Kethra’nın Lameleri','Kethra’s Plates'],b:.34,p:[.245,1.47,0],r:[0,.45,.42],c:{b:.29,p:[.27,1.47,0]},h:k=>[`${k3(14,12,10)(k)} sn’de bir ilk darbe yarı hasar verir`,`Every ${k3(14,12,10)(k)} s the first blow deals half damage`]},
  hask_fener:{y:'omuz',n:['Hask’ın Feneri','Hask’s Lantern'],b:.27,p:[.27,1.30,.02],r:[0,0,0],h:k=>[`5 metreden uzaktaki düşmana +%${k3(6,9,12)(k)} hasar`,`+${k3(6,9,12)(k)}% damage to foes beyond 5 metres`]},
  kok_rahim:{y:'omuz',n:['Kor Rahim','Ember Womb'],b:.19,p:[.265,1.545,0],r:[0,.7,0],c:{p:[.25,1.52,0]},h:k=>[`Her ${k3(10,8,6)(k)}. ölüm canının %8’ini geri verir`,`Every ${k3(10,8,6)(k)}th kill restores 8% life`]},
  king_kilic:{y:'bel',n:['Taht Kılıcının Parçası','Throne Sword Shard'],b:.72,p:[.24,.86,-.07],r:[2.15,0,.12],c:{p:[.29,.86,-.07]},h:k=>[`Her 5. vuruş +%${k3(40,55,70)(k)} hasar`,`Every 5th hit deals +${k3(40,55,70)(k)}% damage`]},
  smith_cekic:{y:'bel',n:['Kethra’nın Çekici','Kethra’s Hammer'],b:.44,p:[.235,.84,-.05],r:[-1.45,0,.12],c:{p:[.27,.86,-.05],b:.40},h:k=>[`Kritik vuruş %${k3(12,18,24)(k)} ihtimalle sersemletir`,`Critical hits have a ${k3(12,18,24)(k)}% chance to stun`]},
  nun_buhurdan:{y:'bel',n:['Ilse’nin Buhurdanı','Ilse’s Censer'],b:.44,p:[.255,.86,-.02],r:[.12,0,.14],c:{p:[.29,.88,-.02]},h:k=>[`Takla attığın yerde soğuk duman kalır, ${k3(2,2.5,3)(k)} m içindekiler yavaşlar`,`Rolling leaves cold smoke that slows foes within ${k3(2,2.5,3)(k)} m`]},
  bishop_asa:{y:'bel',n:['Dikenli Haç','Thorned Cross'],b:.62,p:[.235,.86,-.08],r:[-.35,0,.12],c:{p:[.29,.86,-.08]},h:k=>[`Her ${k3(6,5,4)(k)}. beceri bedelsiz`,`Every ${k3(6,5,4)(k)}th skill is free`]},
  hask_topuz:{y:'bel',n:['Hask’ın Topuzu','Hask’s Mace'],b:.46,p:[.235,.84,-.05],r:[-1.5,0,.12],c:{p:[.27,.86,-.05],b:.42},h:k=>[`Seçkinlere ve patronlara +%${k3(6,8,10)(k)} hasar`,`+${k3(6,8,10)(k)}% damage to elites and bosses`]},
  gisli_agirlik:{y:'bel',n:['Gisli’nin Ağırlığı','Gisli’s Weight'],b:.36,p:[.26,.88,-.02],r:[.1,0,.14],c:{p:[.29,.90,-.02]},h:k=>[`Tam canlı düşmana ilk vuruş +%${k3(20,28,36)(k)} hasar`,`First hit on a full-life foe deals +${k3(20,28,36)(k)}% damage`]}};
 const GOV={};for(const t in PARCA704.P7)for(const p of PARCA704.P7[t])GOV[p.id]=[t,p];
 const veri=()=>{let d=P.ns705;if(!d||typeof d!=='object')d=P.ns705={own:{},on:{}};d.own=d.own||{};d.on=d.on||{};return d;};
 const kd=id=>{if(!P||!on())return 0;const d=P.ns705;return d&&d.on&&d.on[N[id].y]===id?Math.min(3,d.own[id]||1):0;};
 /* ---- parça geometrisi: patron sahnede hiç doğmadıysa gövdesi bir kez üretilir, yalnız parça saklanır ---- */
 function geom(id){
  if(S.g[id]!==undefined)return S.g[id];const[t,p]=GOV[id],Y=YONTU760,hd=/hale|_tac/.test(id);let K=null;/* halka biçimler telefonda da yüksek ayrıntıdan: düşükte köşeli */for(const[k,v]of Y.GEO)if(k.startsWith(t+(hd?'|1':'|'))){K=v;break;}
  if(!K){const t0=performance.now(),R0=Math.random;let h=0x51ed270b;Math.random=()=>(h=(Math.imul(h,1664525)+1013904223)>>>0)/4294967296;
   try{const c=()=>new T.Group(),r={root:c(),body:c(),hips:c(),chest:c(),head:c(),armL:c(),armR:c(),handL:c(),handR:c(),legL:c(),legR:c(),base:{}},A=Y.TAR.get(t),B=A.iskelet(r,A),J={};for(const n in B.J)J[n]=B.J[n];const q=!hd&&(MOBILE||LOW)?0:1,y=new Y.Yontu(J,q,A.no*31+7);A.yap(y,false);K=y.bitir(A);K.J=J;}
   finally{Math.random=R0;}S.ms=Math.max(S.ms,performance.now()-t0);}
  const q=PARCA704.parca(K,p);return S.g[id]=q?{g:q.g,b:Math.max(q.b[0],q.b[1],q.b[2])}:null;}
 let MT=null;let MU=null;/* 760'ın kendi malzemesi: aynı program, ek derleme yok */function mat(tul){if(tul){if(!MU){MU=YONTU760.malzeme(true);MU.emissive.setHex(0);MU.color.setRGB(.30,.36,.35);MU.opacity=.82;}return MU;}if(!MT){MT=YONTU760.malzeme(false);MT.emissive.setHex(0);}return MT;}
 /* ---- kahramana tak ---- */
 const KEM={bas:'head',omuz:'upperarm_l',bel:'pelvis'},E=new T.Euler(),Q=new T.Quaternion(),M=new T.Matrix4(),M2=new T.Matrix4();
 /* parçaları verilen iskelete diker; ana menü ve çanta (698) kendi kopyası için de çağırır */
 function dik(O,cls,sk){const L=[];
  for(const y in KEM){const id=O[y],n=id&&N[id];if(!n)continue;const G=geom(id);if(!G)continue;const omuz=y==='omuz',i=sk.bones.findIndex(b=>b.name===(omuz&&id==='hask_fener'?'clavicle_l':KEM[y]));if(i<0)continue;
   const c=(n.c&&cls==='cadi')?n.c:null,q=c?Object.assign({},n,c):n,cs=cls==='cadi'?(y==='bel'?.94:.935):1,s=q.b/G.b,m=new T.Mesh(G.g,mat(n.tul));
   M.compose(new T.Vector3(q.p[0],q.p[1]*cs,q.p[2]),Q.setFromEuler(E.set(q.r[0],q.r[1],q.r[2])),new T.Vector3(s,s,s));
   M2.copy(sk.boneInverses[i]).multiply(M).decompose(m.position,m.quaternion,m.scale);m.userData.ol=1;m.userData.h76=1;m.userData.noOl=1;m.castShadow=!LOW;m.receiveShadow=false;m.frustumCulled=false;m.name='nisan705';sk.bones[i].add(m);L.push(m);}
  return L;}
 function tak(){
  const K=P&&P.rig&&P.rig.kg170,pt=K&&K.parts&&K.parts.kg_base,sk=pt&&pt.skeleton;if(!sk)return false;const d=P.ns705||{},O=on()?d.on||{}:{},key=P.cls+'|'+['bas','omuz','bel'].map(y=>O[y]||'').join();
  if(K.ns705&&K.ns705.k===key)return true;if(K.ns705)for(const m of K.ns705.m)m.parent&&m.parent.remove(m);const R=K.ns705={k:key,m:[]};
  R.m=dik(O,P.cls,sk);
  if(typeof Y673!=='undefined')Y673.anahtar='';return true;}
 /* ---- küçük resim: parçanın kendisi ---- */
 function resim(id){
  if(S.im[id])return S.im[id];const G=geom(id);if(!G)return'';const W=160,s=new T.Scene(),m=new T.Mesh(G.g,mat(N[id].tul)),q=G.g.boundingSphere,o=renderer.getRenderTarget(),vp=renderer.getViewport(new T.Vector4()),sc=renderer.getScissor(new T.Vector4()),st=renderer.getScissorTest(),ac=renderer.autoClear,cc=renderer.getClearColor(new T.Color()),ca=renderer.getClearAlpha(),sh=renderer.shadowMap.autoUpdate,d6=T.ShaderLib.standard.uniforms.d678,D6=d6&&d6.value,dx=D6?D6[12]:0;
  const rt=new T.WebGLRenderTarget(W,W);rt.samples=4;rt.texture.encoding=T.sRGBEncoding;
  try{if(D6)D6[12]=0;const e=/kilic|cekic|topuz/.test(id)?[0,Math.PI/2,.75]:/asa|buhurdan|agirlik/.test(id)?[0,.35,-.6]:/duvak/.test(id)?[0,2.7,0]:[.35,-.45,0];const u=new T.Group();m.rotation.set(0,e[1],0);u.rotation.set(e[0],0,e[2]);u.add(m);s.add(u);
   s.add(new T.HemisphereLight(0xe8d9c0,0x4a3527,1.1));for(const[c,g,x,y,z]of[[0xffd2a0,2.2,-.7,.9,1],[0x7fb2c8,.8,1,.2,.6],[0xffb060,1.6,.8,.6,-1]]){const l=new T.DirectionalLight(c,g);l.position.set(x,y,z);s.add(l);}
   const r=G.b*.56,cam=new T.OrthographicCamera(-r,r,r,-r,.01,40);cam.position.set(0,0,q.radius*4);cam.lookAt(0,0,0);
   renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(rt);renderer.setScissorTest(false);renderer.autoClear=true;renderer.setClearColor(0,0);renderer.render(s,cam);
   const px=new Uint8Array(W*W*4);renderer.readRenderTargetPixels(rt,0,0,W,W,px);const cv=document.createElement('canvas');cv.width=cv.height=W;const x=cv.getContext('2d'),im=x.createImageData(W,W);for(let y=0;y<W;y++)im.data.set(px.subarray(y*W*4,(y+1)*W*4),(W-1-y)*W*4);x.putImageData(im,0,0);S.im[id]=cv.toDataURL();
  }finally{if(D6)D6[12]=dx;renderer.shadowMap.autoUpdate=sh;renderer.setRenderTarget(o);renderer.setViewport(vp);renderer.setScissor(sc);renderer.setScissorTest(st);renderer.autoClear=ac;renderer.setClearColor(cc,ca);rt.dispose();}
  return S.im[id]||'';}
 /* ---- kazanç ---- */
 const ROM=['','I','II','III'];
 function al(id){const n=N[id];if(!n||!on())return;const d=veri(),e=d.own[id]||0,k=d.own[id]=Math.min(3,e+1);if(!d.on[n.y])d.on[n.y]=id;d.yeni=1;
  banner(T2(n.n)+(k>1?' '+ROM[k]:''),e>=3?T16('Bu nişan zaten son kademede','Already at its highest rank'):d.on[n.y]===id?T16('Nişan kuşandın: ','Trophy worn: ')+T2(n.h(k)):T16('Yeni nişan. Çantadan kuşan','New trophy. Wear it from your bag'));tak();try{save();}catch(q){}}
 /* ---- huylar ---- */
 const H={kat:0,katT:0,vur:0,ol:0,bec:0,lam:0,hal:0,duv:0,dok:0,dur:0,x:0,z:0,ilk:new WeakSet()};
 if(!off){
  ON.add('preHit',(e,s,C)=>{if(!P.ns705||!e)return;let k;if(H.katT>0&&(k=kd('king_tac')))C.m*=1+H.kat*k3(.02,.03,.04)(k);
   if(k=kd('hask_fener'))if(Math.hypot(e.x-P.x,e.z-P.z)>5)C.m*=1+k3(.06,.09,.12)(k);if((k=kd('hask_topuz'))&&(e.boss||e.lord||e.rar>=2))C.m*=1+k3(.06,.08,.1)(k);
   if((k=kd('gisli_agirlik'))&&e.hp>=e.max&&!H.ilk.has(e)){H.ilk.add(e);C.m*=1+k3(.2,.28,.36)(k);}if((k=kd('king_kilic'))&&H.vur>=4)C.m*=1+k3(.4,.55,.7)(k);},3,'n705');
  ON.add('hit',(e,s,d,cr)=>{if(!P.ns705)return;let k;if(kd('king_kilic')){if(H.vur>=4){H.vur=0;sparks(e.x,1.1,e.z,[[1,.8,.4]],8,4,.35,.07);}else H.vur++;}
   if(cr&&(k=kd('smith_cekic'))&&e.ail&&!e.dead&&!(e.ail.stunned>0)&&!e.boss&&Math.random()<k3(.12,.18,.24)(k)){e.ail.stunned=1.2;sparks(e.x,1.2,e.z,[[1,.5,.15]],10,4,.4,.08);sfx('clang');}},-41,'n705h');
  ON.add('kill',e=>{if(!P.ns705||e.summon||e.owner)return;let k;if(kd('king_tac')){H.kat=Math.min(5,H.katT>0?H.kat+1:1);H.katT=8;}if((k=kd('kok_rahim'))&&++H.ol>=k3(10,8,6)(k)){H.ol=0;P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.08);sparks(P.x,1,P.z,[[1,.45,.2]],12,2,.6,.08);}},-41,'n705k');
  ON.add('roll',()=>{const k=P.ns705&&kd('nun_buhurdan');if(!k)return;const r=k3(2,2.5,3)(k);smoke(P.x,.3,P.z,MOBILE?4:8,[.55,.7,.75],.8,.9);for(const e of Z.enemies)if(!e.dead&&e.ail&&!e.ally&&Math.hypot(e.x-P.x,e.z-P.z)<r+(e.r||0))e.ail.chill=Math.max(e.ail.chill||0,2.5);},-41,'n705r');
  ON.add('cost',()=>{const k=P.ns705&&kd('bishop_asa');if(k&&H.bec>=k3(6,5,4)(k)-1){H.bec=-1;return true;}},2,'n705c');
  ON.add('skill',()=>{if(P.ns705&&kd('bishop_asa'))H.bec++;},-41,'n705s');
  ON.add('hurt',(d,src)=>{if(!P.ns705||!(d>0))return;let k;if(H.dok>0)return 0;
   if((k=kd('smith_lame'))&&H.lam<=0){H.lam=k3(14,12,10)(k);sfx('clang');sparks(P.x,1.2,P.z,[[1,.8,.5]],8,3,.3,.07);d*=.5;}
   if((k=kd('bishop_hale'))&&H.hal<=0){let b=null,m=8;for(const e of Z.enemies)if(!e.dead&&!e.ally){const q=Math.hypot(e.x-P.x,e.z-P.z);if(q<m){m=q;b=e;}}if(b){H.hal=k3(6,5,4)(k);after(.05,()=>{if(b.dead)return;boltFx([new T.Vector3(b.x,8,b.z),new T.Vector3(b.x,.4,b.z)],0xffe49a,3);sfx('zap');if(b.ail)b.ail.stunB=Math.min(1,(b.ail.stunB||0)+.15);const w=Math.max(1,ST.atkBase||0,ST.spBase||0)*(1.4+.3*k);b.hp-=Math.min(w,Math.max(0,b.hp-1));dmgNum(b.x,b.z,Math.round(w),'light',false,1);});}}
   if((k=kd('nun_duvak'))&&H.duv<=0&&P.hp-d<ST.maxHp*.3){H.duv=k3(75,60,45)(k);H.dok=1.5;smoke(P.x,.6,P.z,10,[.5,.7,.7],1,1);ringFx(P.x,P.z,0x9fd8d0,.4,2.4,.6);sfx('shield');d=Math.min(d,Math.max(0,P.hp-ST.maxHp*.12));if(!(d>0))return 0;}
   return d;},-60,'n705u');
  let ct=0;XTICK.push(dt=>{if(!P)return;for(const k of['katT','lam','hal','duv','dok'])if(H[k]>0)H[k]-=dt;ct-=dt;
   if(ct<=0){ct=.5;if(P.rig&&P.rig.kg170&&(P.ns705||P.rig.kg170.ns705))try{tak();}catch(x){if(!S.err){S.err=String(x.stack||x);console.warn('705',x);}}
    const k=P.ns705&&kd('kok_tac');if(k){const h=Math.hypot(P.x-H.x,P.z-H.z)<.05;H.x=P.x;H.z=P.z;H.dur=h?H.dur+1:0;if(H.dur>=2&&!P.dead&&P.hp<ST.maxHp)P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*k3(.005,.0075,.01)(k));}}});}
 /* ---- çanta: sağ sütunun boş son yuvası ve nişan levhası ---- */
 function levha(yer){
  const B=document.querySelector('#panel .pbody,#pBody')?.parentElement||document.querySelector('#panel');document.getElementById('ns705')?.remove();const d=veri();d.yeni=0;const w=document.createElement('div');w.id='ns705';
  const sut=y=>{const L=Object.keys(N).filter(i=>N[i].y===y),a=d.on[y],n=a&&N[a],k=a?Math.min(3,d.own[a]||1):0;
   return`<section class="${n?'':'bos'}"><h4>${T2(YER[y])}</h4><div class="ana">${n?`<img alt="" src="${resim(a)}">`:''}</div><div class="yz">${n?`<b>${T2(n.n)}${k>1?' '+ROM[k]:''}</b><p>${T2(n.h(k))}</p>`:`<p>${T16('Boş. Bir patronun parçasını kırıp kopar.','Empty. Break a piece off a boss.')}</p>`}</div>
    <div class="raf">${L.map(i=>d.own[i]?`<button type="button" class="${i===a?'on':''}" data-n705="${i}" aria-pressed="${i===a}" aria-label="${T2(N[i].n)}"><img alt="" src="${resim(i)}">${d.own[i]>1?`<em>${ROM[d.own[i]]}</em>`:''}</button>`:`<span class="yok" aria-hidden="true"></span>`).join('')}</div></section>`;};
  w.innerHTML=`<div class="tahta" role="dialog" aria-label="${T16('Nişanlar','Trophies')}"><header><h3>${T16('Nişanlar','Trophies')}</h3><button type="button" class="kp" aria-label="${T16('Kapat','Close')}">✕</button></header><div class="ic">${['bas','omuz','bel'].map(sut).join('')}</div></div>`;
  w.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-n705]');if(b){const i=b.dataset.n705,y=N[i].y;d.on[y]=d.on[y]===i?'':i;sfx('equip');tak();try{save();}catch(q){}const s=w.querySelector('.ic').scrollTop;levha();const q=document.querySelector('#ns705 .ic');if(q)q.scrollTop=s;return;}
   if(e.target===w||e.target.closest('.kp')){w.remove();sfx('ui_close');if(PANEL==='inv')renderPanel();}});
  B.append(w);}
 function yuva(){const D=document.querySelector('#pBody .doll5');if(!on()||!D||D.querySelector('.ds705'))return;const d=veri(),L=['bas','omuz','bel'].map(y=>d.on[y]).filter(Boolean),b=document.createElement('div');b.className='ds ds705';b.style.left='87%';b.style.top='80%';
  b.innerHTML=`<button type="button" class="ic5${L.length?'':' e'}${d.yeni?' yn':''}" aria-label="${T16('Nişanlar','Trophies')}">${L.length?`<img alt="" src="${resim(L[0])}">${Object.keys(d.own).length>1?`<em>${L.length}/3</em>`:''}`:'<svg viewBox="0 0 24 24"><path d="M5 5c0 5 2 8 5 9M19 5c0 5-2 8-5 9M9 14h6l-1 6h-4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}</button><small>${T16('Nişan','Trophy')}</small>`;
  const q=b.firstChild;q.addEventListener('click',e=>{e.stopPropagation();sfx('ui_open');levha();});D.append(b);}
 if(!off){const b=document.querySelector('#pBody'),p=document.querySelector('#panel');new MutationObserver(()=>{if(PANEL==='inv')try{yuva();}catch(x){if(!S.err){S.err=String(x.stack||x);console.warn('705',x);}}}).observe(b,{childList:true});
  new MutationObserver(()=>{if(PANEL!=='inv')document.getElementById('ns705')?.remove();}).observe(p,{attributes:true,attributeFilter:['class']});}
 return{N,S,H,al,tak,dik,geom,resim,levha,kd,on};
})();
