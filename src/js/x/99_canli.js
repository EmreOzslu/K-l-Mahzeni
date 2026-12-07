/* ================= V6-04/05 · Canlı duruş ve yüz: kontrapost, nefes, bakış, göz kırpma =================
   Yeni bedenli (99_beden) kasaba halkına kahramanın duruş motoru (stance12: tek bacakta ağırlık, eğik kalça/omuz, nefes, ağırlık 5–8 sn'de el değiştirir) bağlanır.
   Bakış: oyuncu 6 m içindeyken bekleyen NPC başını (ve biraz göğsünü) ona çevirir, uzaklaşınca yavaşça bırakır.
   Göz kırpma: göz grubu (r.eyes99) 2,5–6 sn'de bir dikeyde kapanır (%18 çift kırpma). Kahramanın gözleri de gruba alınır.
   Maliyet: rig başına birkaç ofset; tahsis yok; 30 m ötesi (lod99) ve görünmeyen rig atlanır. LOW: bakış ve kırpma kapalı, duruş açık. */
const CN99={v:new THREE.Vector3()};
/* kahraman gözü: 23_hero tek ağ (iki göz baş grubunun kökünde pişmiş); göz merkezinde bir gruba alınır ki dikey ölçek kırpma olsun */
function eyesHero99(r){if(!r||!r.head||r.eyes99)return;let e=null;
 r.head.traverse(m=>{if(e||!m.isMesh||!m.material||!m.material.isMeshBasicMaterial||m.userData.sk17)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;
  if(b.min.z>.12&&b.max.z<.18&&b.max.x-b.min.x<.16&&b.max.y-b.min.y<.05&&b.min.x<-.03&&b.max.x>.03)e=m;});
 if(!e||(r.s17&&r.s17.some(s=>s.m===e)))return;const b=e.geometry.boundingBox,cy=(b.min.y+b.max.y)/2,cz=(b.min.z+b.max.z)/2;
 const g=new THREE.Group();g.position.set(e.position.x,e.position.y+cy,e.position.z+cz);e.parent.add(g);g.add(e);e.position.set(0,-cy,-cz);r.eyes99=g;}
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);try{if(r&&r.hero)eyesHero99(r);}catch(e){console.warn('eyes99',e);}return r;};}
function blink99(r,dt){const st=r.bl99||(r.bl99={t:1+Math.random()*4,k:-1});const g=r.eyes99;
 if(st.k<0){if((st.t-=dt)<=0){st.k=0;}else return;}
 st.k+=dt;const D=.15,u=st.k/D;if(u>=1){g.scale.y=1;st.k=-1;st.t=Math.random()<.18?.12:2.5+Math.random()*3.5;return;}
 g.scale.y=Math.max(.08,1-Math.sin(u*Math.PI)*1.05);}
function gaze99(r,dt,s){const st=r.gz99||(r.gz99={a:0});let tg=0;
 if(P&&!(s&&s.act)&&(s?s.spd||0:0)<.15){const e=r.root.matrixWorld.elements,dx=P.x-e[12],dz=P.z-e[14];
  if(dx*dx+dz*dz<36){const y=r.yaw.matrixWorld.elements;tg=clamp(angDiff(Math.atan2(dx,dz),Math.atan2(y[8],y[10])),-.95,.95);if(Math.abs(tg)>.94)tg=0;}}
 st.a+=(tg-st.a)*(1-Math.exp(-dt*(tg?3.2:1.6)));if(Math.abs(st.a)<.002&&!tg)return;
 off12(r.head.rotation,'y',st.a*.75,'gy');if(r.chest)off12(r.chest.rotation,'y',st.a*.22,'gcy');}
{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(!r||!dt||!r.root||r.lod99||!r.root.visible)return res;
 try{const me=typeof P!=='undefined'&&P&&r===P.rig;
  if(r.b99&&r.kneeL)stance12(r,dt,s||{});
  if(!LOW&&!me&&r.head&&r.yaw&&(r.b99||r.hero)&&Z===TOWN)gaze99(r,dt,s);
  if(r.eyes99&&!LOW){if(me)blink99(r,dt);else{const e=r.root.matrixWorld.elements;if(P&&Math.abs(P.x-e[12])+Math.abs(P.z-e[14])<16)blink99(r,dt);}}}
 catch(e){if(!r.err99){r.err99=1;console.warn('canli99',e);}}return res;};}
