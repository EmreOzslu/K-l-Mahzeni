/* 961 · Kuyu başı: kuyunun ağzındaki ip çıkrığı ve ondan açılan tek panel. Kuyuyla ilgili bütün işler (olta, dilek, duyu takası) buraya bölüm olarak takılır; ayrı ayrı istem çıkmaz.
   KB961.ekle({id,sira,ikon,ad,alt,var,html,bind}). İniş (626) kuyunun güneyinde aynen durur; çıkrığın yanında durunca bu panel açılır.
   Çizim: çıkrık 1, kol 1, ip 1 (2 örnek), raf 1. Yeni ışık yok, kare başına ayırma yok. Kapatma: ?c961=0 (olta, dilek ve duyu takası da gider) */
const KB961=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(961),B=[],A=-1.2,G={z:null,g:null};
 const acikMi=()=>AK&&!!P&&(P.maxFloor||1)>=3;
 const nokta=(a,r)=>({x:K21.cx+Math.sin(a)*r,z:K21.cz+Math.cos(a)*r});
 function ekle(o){B.push(o);B.sort((a,b)=>a.sira-b.sira);return o;}
 const liste=()=>B.filter(o=>!o.var||o.var());
 let sec=null;
 /* ---------- panel ---------- */
 XP.kb961={get t(){return T('Kuyu Başı','At the Well');},html(){const L=liste();if(!L.length)return `<p class="xnote">${T('Kuyu bugün sessiz.','The well is quiet today.')}</p>`;if(!L.some(o=>o.id===sec))sec=L[0].id;const s=L.find(o=>o.id===sec);
   return `<div class="k961"><div class="k961n" role="tablist">${L.map(o=>`<button type="button" class="xwo k961s${o.id===sec?' on':''}" role="tab" aria-selected="${o.id===sec}" data-k961="${o.id}">${dmg781(o.ikon)}<span><b>${o.ad()}</b><small>${o.alt()}</small></span></button>`).join('')}</div><section class="k961b k961-${s.id}">${s.html()}</section></div>`;},
  bind(K){K.querySelectorAll('[data-k961]').forEach(b=>b.onclick=()=>{if(sec===b.dataset.k961)return;sec=b.dataset.k961;sfx('ui_tab');renderPanel();});const s=liste().find(o=>o.id===sec);if(s&&s.bind)s.bind(K.querySelector('.k961b')||K);}};
 try{MUHUR780.PAN['x:kb961']='kuyu';MUHUR780.TUR.kb961='kuyu';}catch(e){}
 function ac(id){if(id)sec=id;openX('kb961');}
 /* ---------- kendi küçük sesleri: kayıt gerektirmez, kapalıysa sessiz ---------- */
 const ses=f=>{if(!AU.ctx||!SET.sound)return;try{f();}catch(e){}};
 /* ---------- ekranı kaplayan kısa oyun katmanı: dokunuş ve tuş buraya düşer, arkadaki dünya akmaya devam eder ---------- */
 const K={el:null,bas:false,vur:null,kap:null,tus:null};
 function katman(id,html,o){katmanKapat();const e=document.createElement('div');e.id=id;e.className='kat961';e.innerHTML=html;document.body.appendChild(e);document.body.classList.add('oyun961');K.el=e;K.bas=false;K.vur=o.vur||null;K.kap=o.kapat||null;K.tus=o.tus||null;
  e.addEventListener('pointerdown',ev=>{if(ev.target.closest('[data-kapat961]')){ev.preventDefault();ev.stopPropagation();const f=K.kap;f&&f();return;}if(ev.target.closest('[data-serbest961]'))return;ev.preventDefault();ev.stopPropagation();K.bas=true;K.vur&&K.vur(ev);});
  const br=()=>{K.bas=false;};e.addEventListener('pointerup',br);e.addEventListener('pointercancel',br);e.addEventListener('pointerleave',br);e.addEventListener('contextmenu',ev=>ev.preventDefault());return e;}
 function katmanKapat(){if(!K.el)return;K.el.remove();K.el=null;K.bas=false;K.vur=K.kap=K.tus=null;document.body.classList.remove('oyun961');INP.hold[0]=false;}
 addEventListener('keydown',ev=>{if(!K.el)return;if(ev.code==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();const f=K.kap;f&&f();return;}
  if(ev.code==='Space'||ev.code==='Enter'){ev.preventDefault();ev.stopImmediatePropagation();if(ev.repeat)return;K.bas=true;K.vur&&K.vur(ev);return;}if(K.tus&&K.tus(ev)){ev.preventDefault();ev.stopImmediatePropagation();}},true);
 addEventListener('keyup',ev=>{if(K.el&&(ev.code==='Space'||ev.code==='Enter')){K.bas=false;ev.stopImmediatePropagation();}},true);
 const bas=()=>K.bas||!!(INP.pad&&INP.hold[0]);
 /* ---------- çıkrık ---------- */
 const yT=2.25;/* kale taşının yanında parlamasın diye renkler kısılır */const boya=(L,k)=>{k=k||.52;return KIR718.paint(L.map(a=>{const b=a.slice(),c=b[7];b[7]=(((c>>16&255)*k|0)<<16)|(((c>>8&255)*k|0)<<8)|((c&255)*k|0);return b;}));};
 function govde(){const W=0x4a3424,W2=0x5d4330,D=0x55504a,I=0x3b3733;/* yerel +z kuyunun ortasına bakar */
  return boya([[RG.box,-.55,.09,0,.24,.18,1.5,W],[RG.box,.55,.09,0,.24,.18,1.5,W],[RG.box,0,.16,-.6,1.3,.14,.18,W2],[RG.box,0,.16,.6,1.3,.14,.18,W2],
   [RG.box,-.55,.72,-.18,.15,1.3,.15,W2,.24],[RG.box,.55,.72,-.18,.15,1.3,.15,W2,.24],[RG.box,-.55,.72,.2,.15,1.35,.15,W,-.3],[RG.box,.55,.72,.2,.15,1.35,.15,W,-.3],
   [RG.box,0,1.68,.62,.17,.17,2.3,W2,-.5],[RG.box,-.3,1.42,.12,.09,.09,1.1,W,-.72,0,.25],[RG.box,.3,1.42,.12,.09,.09,1.1,W,-.72,0,-.25],
   [RG.cyl,0,yT,1.62,.17,.12,.17,I,0,1.5708],[RG.box,-.09,yT-.02,1.62,.03,.42,.12,D],[RG.box,.09,yT-.02,1.62,.03,.42,.12,D],[RG.box,0,1.28,0,1.28,.07,.12,D],[RG.box,0,1.16,.02,.2,.08,.2,D]]);}
 function kolGeo(){const L=[[RG.cyl,0,0,0,.2,.86,.2,0x6a4d34,0,1.5708],[RG.cyl,-.44,0,0,.29,.06,.29,0x3b2b20,0,1.5708],[RG.cyl,.44,0,0,.29,.06,.29,0x3b2b20,0,1.5708],[RG.box,.72,0,0,.34,.06,.06,0x4a443d],[RG.box,.88,.17,0,.06,.4,.06,0x4a443d],[RG.cyl,1.0,.36,0,.045,.26,.045,0x7a5b3d,0,1.5708]];for(let i=0;i<7;i++)L.push([RG.tor,-.3+i*.1,0,0,.215,.215,.5,i%2?0xb39a6c:0x9c8559,0,0,1.5708]);return boya(L);}
 const M4=new THREE.Matrix4(),V=new THREE.Vector3(),U=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),Q=new THREE.Quaternion(),S=new THREE.Vector3();
 function ipYaz(i,x0,y0,z0,x1,y1,z1){V.set(x1-x0,y1-y0,z1-z0);const l=V.length()||.01;Q.setFromUnitVectors(Y,V.normalize());U.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);M4.compose(U,Q,S.set(.032,l,.032));G.ip.setMatrixAt(i,M4);}
 /* d: kancanın makaradan sarkma boyu; sx,sz: titreme */
 function ip(d,sx,sz){if(!G.ip)return;ipYaz(0,0,1.02,.2,0,yT+.16,1.62);ipYaz(1,0,yT,1.78,sx||0,yT-d,1.78+(sz||0));G.ip.instanceMatrix.needsUpdate=true;G.kanca.position.set(sx||0,yT-d,1.78+(sz||0));G.kanca.visible=d<14;G.d=d;}
 const kol=a=>{if(G.kol)G.kol.rotation.x=a;};
 function kur(){const z=TOWN;if(!z||!z.group||!z.k21||!z.inter)return;if(G.z===z&&G.g&&G.g.parent)return;G.z=z;const p=nokta(A,4.95),q=nokta(A,6.0),g=G.g=new THREE.Group();g.position.set(p.x,0,p.z);g.rotation.y=A+Math.PI;g.userData.k21=1;g.userData.keep12=1;
  const m=new THREE.Mesh(govde(),KIR718.mt());m.castShadow=true;g.add(m);G.kol=new THREE.Mesh(kolGeo(),KIR718.mt());G.kol.position.set(0,.98,0);g.add(G.kol);
  G.ip=new THREE.InstancedMesh(RG.cyl,new THREE.MeshLambertMaterial({color:0x8a7550}),2);G.ip.frustumCulled=false;g.add(G.ip);G.kanca=new THREE.Mesh(boya([[RG.cyl,0,.06,0,.05,.16,.05,0x4a443d],[RG.tor,0,-.12,0,.12,.12,.5,0x5b544b],[RG.sph,0,.14,0,.07,.07,.07,0x6a4d34]]),KIR718.mt());g.add(G.kanca);ip(1.1);z.group.add(g);
  const it={kind:'kb961',x:q.x,z:q.z,r:1.55,g,get label(){return T('Kuyu Başı · İp salla','At the Well · Let down a rope');},get hidden(){return !acikMi();},act(){if(acikMi()){sfx('ui_open');ac();}}};G.it=it;z.inter.push(it);}
 if(AK){let t=1;XTICK.push(dt=>{if((t-=dt||.016)>0)return;t=1.2;if(P&&Z===TOWN){try{kur();}catch(e){t=1e9;console.warn('961',e);}if(G.g)G.g.visible=acikMi();}});
  /* kuyunun iniş istemi bütün ağzı kaplar; çıkrığın dibinde söz bizimdir */
  const _n=nearestInter;nearestInter=function(){const r=_n.apply(this,arguments);if(r&&Z===TOWN&&r===Z.wellEntry21&&G.it&&!G.it.hidden&&Math.hypot(P.x-G.it.x,P.z-G.it.z)<1.45)return G.it;return r;};}
 return{T,A,B,G,K,ekle,ac,acikMi,ses,katman,katmanKapat,bas,ip,kol,kur,nokta,yT,boya,get sec(){return sec;},set sec(v){sec=v;}};
})();
