/* ================= V1-03/17 · Ekipman görünür: kuşanılan parça nadirliğine göre kahraman siluetini değiştirir =================
 Renk zaten eqLook'tan geliyordu; artık biçim de değişir (prosedürel, hazır model yok):
  eldiven  rar≥1 zırhlı manşet · rar≥2 eklem plakaları · rar≥4 parmak dikenleri
  çizme    rar≥1 baldırlık plakası · rar≥2 diz kapağı kanadı · rar≥4 topuk mahmuzu
  kemer    rar≥1 ek kese · rar≥2 sarkan bel plakaları (fauld) · rar≥4 parlayan toka taşı
  kolye    göğüste zincir + taş (nadirlik rengi, rar≥3 ışıklı)
  zırh     rar≥3 sırt omurga sırtı · rar≥4 boyunluk (gorget)
 Parçalar heroBuild içinde, parça birleştirmeden (fps17) ÖNCE eklenir: ek çizim çağrısı malzeme başına bir. Kapatma: SET.gear35=false. */
{const _eq=eqLook;eqLook=function(){const o=_eq();try{const E=P.eq,r=s=>E[s]?E[s].rar||0:-1;o.eqR={g:r('gloves'),b:r('boots'),bt:r('belt'),am:r('amulet'),ar:r('armor')};}catch(e){}return o;};}
function gear35(r,o){const R=o.eqR,H=hg();if(!R)return;const mats=[];
 const add=(par,list,m)=>{if(!par||!list.length)return;const me=new THREE.Mesh(mergeParts(list),m);me.userData.ol=1;me.userData.hero=1;par.add(me);mats.push(m);};
 const met=k=>hMat('plate',RMET[Math.max(0,Math.min(5,k))]),glow=k=>new THREE.MeshBasicMaterial({color:RCOL[Math.max(0,Math.min(5,k))]});
 /* eldiven */
 if(R.g>=1){const m=met(R.g),gm=R.g>=4?glow(R.g):null;[[r.armL,-1],[r.armR,1]].forEach(([a,sd])=>{if(!a)return;const A=[],G=[];
   A.push(PT(H.cylB,0,-.5,0,0,0,0,.088,.09,.084));/* manşet ağzı */A.push(PT(H.torT,0,-.455,0,0,0,0,.09,.09,.6));
   if(R.g>=2){for(let i=0;i<3;i++)A.push(PT(H.box,0,-.39-i*.035,.055,.25,0,0,.075,.03,.02));A.push(PT(H.box,0,-.625,.045,.5,0,0,.088,.028,.035));}
   if(R.g>=4)for(let i=0;i<3;i++)G.push(PT(H.cone,(i-1)*.026,-.64,.075,1.2,0,0,.009,.04,.009));
   add(a,A,m);if(gm)add(a,G,gm);});}
 /* çizme */
 if(R.b>=1){const m=met(R.b);[[r.legL,-1],[r.legR,1]].forEach(([l,sd])=>{if(!l)return;const A=[];
   A.push(PT(H.cap,0,-.46,.045,Math.PI/2,0,0,.07,.06,.17));A.push(PT(H.torT,0,-.34,.004,Math.PI/2,0,0,.094,.094,.7));
   if(R.b>=2){A.push(PT(H.cap,0,-.33,.07,Math.PI/2.1,0,0,.08,.06,.075));A.push(PT(H.cone,sd*.07,-.32,.05,0,0,-sd*1.1,.03,.09,.02));}
   if(R.b>=4){A.push(PT(H.cone,0,-.6,-.09,-1.6,0,0,.02,.08,.02));A.push(PT(H.torT,0,-.6,-.14,0,0,0,.025,.025,.9));}
   add(l,A,m);});}
 /* kemer */
 if(R.bt>=1&&r.chest){const L=[],A=[],m=met(R.bt);const lea=hMat('leather',o.beltC!=null?o.beltC:0x3a2410);
  L.push(PT(H.box,-.2,-.05,.08,0,-.4,0,.075,.1,.06));L.push(PT(H.box,.16,-.06,-.14,0,.6,0,.06,.08,.05));
  if(R.bt>=2&&r.hips){const F=[];[-1,1].forEach(sd=>{F.push(PT(H.cap,sd*.13,-.1,.13,Math.PI/2.4,0,sd*.25,.1,.05,.13));F.push(PT(H.cap,sd*.2,-.08,-.05,Math.PI/2.4,sd*Math.PI/2,sd*.2,.08,.04,.11));});add(r.hips,F,m);}
  add(r.chest,L,lea);if(R.bt>=4)add(r.chest,[PT(H.sph,0,.03,.205,0,0,0,.028,.028,.018)],glow(R.bt));}
 /* kolye */
 if(R.am>=0&&r.chest){add(r.chest,[PT(H.torT,0,.57,.02,Math.PI/2-.35,0,0,.13,.13,.35)],met(Math.max(1,R.am)));
  add(r.chest,[PT(H.sph,0,.47,.235,0,0,0,.024,.03,.016)],R.am>=3?glow(R.am):hMat('plate',RCOL[R.am]));}
 /* zırh */
 if(R.ar>=3&&r.chest&&!(HSTY[o.cls]&&HSTY[o.cls].robe&&!HSTY[o.cls].armor)){const m=met(R.ar),A=[];for(let i=0;i<4;i++)A.push(PT(H.cone,0,.5-i*.1,-.235,-1.45,0,0,.022,.06-i*.008,.022));
  if(R.ar>=4)A.push(PT(H.tor,0,.64,0,Math.PI/2,0,0,.15,.14,.1));add(r.chest,A,m);}
 r.mats.push(...mats.filter(m=>m&&m.emissive));}
{const _hb=heroBuild;heroBuild=function(r,o){const x=_hb.apply(this,arguments);try{if(o&&o.eqR&&!(typeof SET!=='undefined'&&SET.gear35===false))gear35(r,o);}catch(e){console.warn('gear35',e);}return x;};}
