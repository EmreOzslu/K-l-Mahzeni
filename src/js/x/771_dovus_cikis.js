/* 771 · Atış silahın ucundan çıkar. Mermi, zincir ve nefes göğüs hizasından (x,1.1,z) doğuyordu.
   Vuruş hesabı, menzil ve zamanlama değişmez: mermi kendi hattında uçar, yalnız görüntüsü uçta başlar ve ilk ~2,4 metrede hatta oturur.
   Uç, silah modelinin kendi köşelerinden bir kez bulunur; çizimden hemen sonraki (el ve gövde duruşu oturmuş) konumu kullanılır. Yayda elin önü. */
const UC771=(()=>{
 const C=new WeakMap(),v=new THREE.Vector3(),w=new THREE.Vector3(),m4=new THREE.Matrix4(),inv=new THREE.Matrix4(),uc=new THREE.Vector3();let zaman=-1,kim=null,rig=null,silah=null,bolge=null,model=null,tur=null,adet=0,dal=0,olculebilir=false;const S={n:0,zincir:0,sapma:0};
 const on=()=>DVS770.on('uc771');
 const gorunur=(r,g)=>!!(r&&g?.parent&&g.visible&&r.root?.visible!==false);
 const damga=g=>g.children.find(x=>x.visible&&x.userData.glb)||g.children.find(x=>x.visible)||g;
 function iptal(){zaman=-1;kim=rig=silah=bolge=model=tur=null;olculebilir=false;}
 function uclar(g,d){const kid=d.userData.glb?d:null;let c=C.get(g);if(c&&c.damga===d&&c.adet===g.children.length&&c.dal===d.children.length&&(c.gercek||T>=c.at&&T-c.at<.12))return c;
  g.updateWorldMatrix(true,true);inv.copy(g.matrixWorld).invert();const lo=new THREE.Vector3(1e9,1e9,1e9),hi=new THREE.Vector3(-1e9,-1e9,-1e9),P0=[];
  for(const r of kid?[kid]:g.children)if(r.visible)r.traverseVisible(o=>{const a=o.isMesh&&o.geometry?.attributes?.position;if(!a||o.material?.transparent&&o.material.opacity<.6||o.material?.blending===THREE.AdditiveBlending)return;m4.multiplyMatrices(inv,o.matrixWorld);const st=Math.max(1,a.count/260|0);
   for(let i=0;i<a.count;i+=st){v.fromBufferAttribute(a,i).applyMatrix4(m4);if(!Number.isFinite(v.x+v.y+v.z))continue;lo.min(v);hi.max(v);P0.push(v.clone());}});
  c={damga:d,adet:g.children.length,dal:d.children.length,at:T,gercek:false,A:new THREE.Vector3(0,0,.8),B:new THREE.Vector3(0,0,.1)};
  if(P0.length){const e=['x','y','z'].sort((a,b)=>(hi[b]-lo[b])-(hi[a]-lo[a]))[0],L=hi[e]-lo[e];if(L>1e-6){c.gercek=true;for(const[k,f]of[['A',p=>p[e]>hi[e]-L*.1],['B',p=>p[e]<lo[e]+L*.1]]){const q=P0.filter(f);c[k].set(0,0,0);q.forEach(p=>c[k].add(p));c[k].multiplyScalar(1/Math.max(1,q.length));}}}
  C.set(g,c);return c;}
 function olc(){const r=P?.rig,g=r?.weapon;if(!gorunur(r,g)){iptal();return false;}const fx=Math.sin(P.face),fz=Math.cos(P.face),d=damga(g);let cache=true;
  if(r.wm10==='bow'){uc.setFromMatrixPosition(g.matrixWorld);uc.x+=fx*.25;uc.z+=fz*.25;}
  else{const c=uclar(g,d);cache=c.gercek;v.copy(c.A).applyMatrix4(g.matrixWorld);w.copy(c.B).applyMatrix4(g.matrixWorld);const p=q=>q.y+.8*((q.x-P.x)*fx+(q.z-P.z)*fz);uc.copy(p(v)>=p(w)?v:w);}
  if(!(Math.hypot(uc.x-P.x,uc.z-P.z)<2.4&&uc.y>-.2&&uc.y<3.4)){iptal();return false;}
  zaman=T;kim=P;rig=r;silah=g;bolge=Z;model=d;tur=r.wm10;adet=g.children.length;dal=d.children.length;olculebilir=cache;return true;}
 /* uç noktası (dünya); bulunamazsa null */
 function al(){if(!P||!on())return null;const r=P.rig,g=r?.weapon;if(!gorunur(r,g)){iptal();return null;}
  const d=damga(g);if(kim!==P||rig!==r||silah!==g||bolge!==Z||model!==d||tur!==r.wm10||adet!==g.children.length||dal!==d.children.length||!olculebilir||T<zaman||T-zaman>.12){try{g.updateWorldMatrix(true,false);if(!olc())return null;}catch(e){iptal();return null;}}return uc;}
 if(DVS770.acik){
  {const _r=render;render=function(){const r=_r.apply(this,arguments);if(MODE==='play'&&P&&(P.act||P.pend||P.whirl)&&P.rig?.weapon)try{olc();}catch(e){iptal();}return r;};}
  const yakin=o=>o&&o.own==='p'&&!o.s?.cosm&&P&&Math.hypot(o.x-P.x,o.z-P.z)<1.1;
  /* mermi doğarken 07 bu kancayı çağırır; sıcak spawnProj sarılmaz */
  {const _s=SPELL282.trail;SPELL282.trail=function(p){const y=_s.apply(this,arguments);if(p&&p.m&&yakin(p)&&!p.uc771){const u=al();if(u){p.uc771={x:u.x-p.x,y:u.y-(p.y||1),z:u.z-p.z,k:1,ux:u.x,uy:u.y,uz:u.z};S.n++;S.sapma=Math.hypot(p.uc771.x,p.uc771.y,p.uc771.z);p.m.position.set(u.x,u.y,u.z);}}return y;};}
  {const _t=SPELL282.track;SPELL282.track=function(p,dt){const r=_t.apply(this,arguments),u=p&&p.uc771;if(u&&p.m){if(u.ux!=null){/* ilk çizilen kare tam uçta: fark, merminin o anki gerçek yerinden alınır */u.x=u.ux-p.m.position.x;u.y=u.uy-p.m.position.y;u.z=u.uz-p.m.position.z;u.ux=null;}else u.k=Math.max(0,u.k-dt*(p.spd||14)/2.4);const k=u.k*u.k;p.m.position.x+=u.x*k;p.m.position.y+=u.y*k;p.m.position.z+=u.z*k;if(!u.k)p.uc771=null;}return r;};}
  /* zincir, damla ve göğüsten (P.x,1.2,P.z) başlayan bütün yıldırımlar */
  const gogus=a=>a&&P&&Math.abs(a[0]-P.x)<.02&&Math.abs(a[2]-P.z)<.02&&a[1]>.9&&a[1]<1.5;
  const tasi=pts=>{if(Array.isArray(pts)&&gogus(pts[0])){const u=al();if(u){pts[0]=[u.x,u.y,u.z];S.zincir++;}}};
  {const _b=boltFx;boltFx=function(pts){tasi(pts);return _b.apply(this,arguments);};}
  if(typeof ZINCIR459!=='undefined'){const _p=ZINCIR459.play;ZINCIR459.play=function(s,proc,pts){tasi(pts);return _p.apply(this,arguments);};}
 }
 return{al,S,on};
})();
