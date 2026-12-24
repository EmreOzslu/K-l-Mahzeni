/* 1015 · Sağlık: bozulan kareyi oyuncu görmeden düzelten bekçi (V10-HATA).
   Kapı    Ekran dışındaki ve uzaktaki düşmanda temel animasyon atlanır (70), ama onu saran 40'tan çok katman çalışıp duruşa eklemeyi sürdürüyordu:
           duruş sıfırlanmadan birikiyor, düşman kadraja girince üçgenleri ekranı kaplıyordu. Atlanan karede artık hiçbir katman çalışmaz.
   Kemik   Çizimden önce her düşmanın ana düğümleri yoklanır; sayı olmayan, boyu bozulan ya da dinlenme yerinden 3 birimden çok kaçan düğüm o karede yerine konur.
   Kopan   Kafa uçarken eski kod kafa kemiğini iskeletten söküp sahneye atıyordu; 760 gövdesi tek deri olduğundan boyun üçgenleri kafayla gövde arasında onlarca
           metre geriliyordu. Kemik yerinde kalıp kapanır, uçan kafa aynı yontunun ayrı ağıdır. Ölünün kopan kolu da artık gövdede kalmaz.
   Dönüş   Dövüş bitip kartta ve işlemcide pay kalınca kalite (69), netlik (706), piksel bütçesi (474) ve kare hedefi (995) saniyeler içinde geri gelir.
           Hemen ardından yine düşerse 30 sn eski yavaş kural geçerlidir: görüntü gidip gelmez.
   Kasaba  Halk giriş karesinde topluca kurulur.
   Panel   Tek oyunculuda panel açıkken dünya çizilmez (995). Son sağlam kare ayrı bir tuvalde tutulur; ekran kartının boş ya da yarım tamponu görünmez.
   Kapatma: ?c1015=0 · __km1015() */
const SAGLIK1015=(()=>{
 const off=/[?&]c1015=0\b/.test(location.search),S={off,kapi:0,onarim:0,foto:0,ceza:0,c:false,ct:0,son:[],err:null};
 S.dustu=now=>{S.ceza=now+30000;S.c=false;};
 const dovus=()=>{let n=0;if(!Z||!Z.enemies)return false;for(const e of Z.enemies){if(e.dead||e.ally||e.hidden||!e.aggro)continue;const d=Math.abs(e.x-P.x)+Math.abs(e.z-P.z);if(d<18&&(e.boss||++n>=5))return true;}return false;};
 S.cabuk=now=>{if(off)return false;if(now-S.ct<200)return S.c;S.ct=now;const A=AKICI706.S,H=1000/Math.max(60,FGOV.hz||60),s=Math.max(.5,A.s||1);
  return S.c=now>S.ceza&&!!P&&!dovus()&&A.cpu>0&&A.cpu<H*.62&&(!(A.gpu>0)||A.gpu/(s*s)<H*.85);};
 if(off)return S;
 /* --- kapı --- */
 function kapi(){const _a=animRig;animRig=function(r,dt,s){
   if(r&&P&&r!==P.rig){if(r.off5){S.kapi++;return;}
    if(r.lodC5&&LOD5.mob){if((r.k1015=(r.k1015|0)+1)%3){S.kapi++;return;}LOD5.mob=false;try{return _a.call(this,r,dt*3,s);}finally{LOD5.mob=true;}}}
   return _a.apply(this,arguments);};}
 kapi();
 /* --- kemik --- */
 const DUG=['hips','body','chest','head','yaw','armL','armR','legL','legR','kneeL','kneeR','handL','handR'],N=10;
 const dinlen=r=>{const L=[];for(const k of DUG){const o=r[k];if(!o||!o.isObject3D||L.includes(o))continue;const p=o.position,s=o.scale;L.push(o,p.x,p.y,p.z,s.x,s.y,s.z,k,o.parent,0);}return r.b1015=L;};
 const sayi=v=>v-v===0;
 /* 760 kemiği bilmediğimiz bir yoldan sahneye kaçmışsa: geri takılır, kapalı kalır, uçan parça listesinden çıkar */
 function tak(e,o,L,i){L[i+8].add(o);o.position.set(L[i+1],L[i+2],L[i+3]);o.scale.setScalar(.0001);o.visible=false;for(const d of DEB)if(d.m===o)d.m=new THREE.Group();yaz(e,L[i+7]+' kopuk');}
 function yokla(e){const r=e.rig;if(!r||!r.root)return;const R=r.root,rp=R.position;
  if(!sayi(rp.x+rp.y+rp.z)&&sayi(e.x+e.z)){rp.set(e.x,0,e.z);yaz(e,'kök');}
  if(!sayi(R.scale.x+R.scale.y+R.scale.z))R.scale.setScalar(1);
  const L=r.b1015||dinlen(r);for(let i=0;i<L.length;i+=N){const o=L[i];if(o.parent!==L[i+8]){if(r.B760&&(!o.parent||o.parent===scene))tak(e,o,L,i);continue;}const p=o.position,s=o.scale,t=o.rotation,dx=p.x-L[i+1],dy=p.y-L[i+2],dz=p.z-L[i+3];
   if(!(dx*dx+dy*dy+dz*dz<9)){p.set(L[i+1],L[i+2],L[i+3]);yaz(e,L[i+7]);}
   if(!(Math.abs(s.x)+Math.abs(s.y)+Math.abs(s.z)<=4*(Math.abs(L[i+4])+Math.abs(L[i+5])+Math.abs(L[i+6]))+.5)){s.set(L[i+4],L[i+5],L[i+6]);yaz(e,L[i+7]+' boy');}
   if(!sayi(t.x+t.y+t.z)){t.set(0,0,0);yaz(e,L[i+7]+' açı');}}
  /* kopan uzuv: 760 bunu animasyonda kapatır, ölüde animasyon çalışmaz */if(e.dead&&r.B760&&!e.gone){const n=r.B760.N;for(const k of KOP){const o=n[k];if(o&&!o.visible&&o.scale.x>.01)o.scale.setScalar(.0001);}}}
 /* --- kopan kafa --- */
 const KOP=['armL','armR','head'],MK=new Map();let HK=null;
 function kafa(){const{h,y}=HK,v=h.children.find(c=>c.name==='vekil760');let g=v&&v.geometry;if(!g)for(const K of YONTU760.GEO.values())if(K.V&&K.V.head&&(K.G===y.geometry||K.G.attributes.position===y.geometry.attributes.position)){g=K.V.head;break;}
  if(!g)return null;let m=MK.get(g);if(!m){m=y.material.clone();m.transparent=false;m.opacity=1;MK.set(g,m);}
  const o=new THREE.Mesh(g,m);o.name='kafa1015';o.scale.copy(HK.ws);o.userData.noOl=1;return o;}
 if(typeof YONTU760!=='undefined'){
  const _k=killFX;killFX=function(e){const r=e&&e.rig,h=r&&r.y760&&r.head,p=h&&h.parent;if(!p)return _k.apply(this,arguments);const ust=HK;/* ölüm efektinin içinden ikinci düşman ölebilir */
   HK={h,y:r.y760,ws:h.getWorldScale(new THREE.Vector3())};const q=h.position.clone(),s=h.scale.clone();
   try{return _k.apply(this,arguments);}finally{HK=ust;if(h.parent!==p){p.add(h);h.position.copy(q);h.scale.copy(s).multiplyScalar(.0001);h.visible=false;S.kafa=(S.kafa|0)+1;}}};
  const _s=spawnDebris;spawnDebris=function(x,y,z,vx,vy,vz,kind,col,obj){if(HK&&obj===HK.h){let k=null;try{k=kafa();}catch(e){}return _s.call(this,x,y,z,vx,vy,vz,kind,col,k||DARBE393.decoy());}return _s.apply(this,arguments);};}
 function yaz(e,ad){S.onarim++;if(S.son.length<12)S.son.push(e.t+' '+ad);}
 /* --- kasaba halkı: 98 girişten sonra karede iki kişi kurar, ilk saniye art arda takılırdı. Hepsi giriş karesinde kurulur --- */
 if(typeof tlFill10==='function'){const _t=tlFill10;let zid=null;tlFill10=function(z){_t.apply(this,arguments);if(zid===TL10.zid)return;zid=TL10.zid;for(let n=0;n<60&&(TL10.qgWait.length||TL10.actWait.length);n++)_t(z);};}
 /* --- panel arkası --- */
 const F={c:null,x:null,taze:false};
 function foto(){const g=renderer.domElement;if(!g.width||!g.parentNode)return;
  if(!F.c){F.c=document.createElement('canvas');F.c.id='foto1015';F.c.setAttribute('aria-hidden','true');F.x=F.c.getContext('2d',{alpha:false});}
  const c=F.c,k=Math.min(1,1920/g.width),w=Math.round(g.width*k),h=Math.round(g.height*k);if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
  F.x.drawImage(g,0,0,w,h);const q=getComputedStyle(g),r=g.getBoundingClientRect();
  c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:${q.zIndex};filter:${q.filter};pointer-events:none;display:block`;
  if(c.previousSibling!==g)g.parentNode.insertBefore(c,g.nextSibling);F.taze=true;S.foto++;}
 const sil=()=>{if(F.taze){F.taze=false;F.c.style.display='none';}};
 const _r=render;render=function(){
  if(MODE==='play'&&Z&&Z.enemies&&!S.err)try{for(const e of Z.enemies)yokla(e);}catch(x){S.err=String(x.stack||x);console.warn('1015',x);}
  const A=typeof PANEL995!=='undefined'&&PANEL995.S,a=A?A.atla:0,o=_r.apply(this,arguments);
  if(!A||!PANEL)sil();
  else if(A.atla!==a){if(!F.taze){A.taze=Math.max(A.taze,1);_r.apply(this,arguments);if(A.atla===a+1)foto();}}
  else if(A.ciz!==F.n){F.n=A.ciz;sil();}
  return o;};
 addEventListener('resize',sil,{capture:true,passive:true});
 /* --- 474 piksel bütçesi: pay varsa adım 12 sn değil ~2 sn'de --- */
 if(typeof AND474!=='undefined'){let w0=AND474.wait;setInterval(()=>{const n=performance.now();if(AND474.wait>w0)S.dustu(n);w0=AND474.wait;
   if(AND474.good>0&&MODE==='play'&&S.cabuk(n))AND474.good=Math.max(AND474.good,AND474.wait/400-2);else if(n-AND474.up>120000&&AND474.wait>12000)w0=AND474.wait=12000;},400);}
 window.__km1015=()=>({kapi:S.kapi,kafa:S.kafa|0,onarim:S.onarim,son:S.son,foto:S.foto,cabuk:S.cabuk(performance.now()),ceza:Math.max(0,S.ceza-performance.now())|0,err:S.err,hata:typeof __hatalar==='function'?__hatalar.top():0});
 return S;
})();
