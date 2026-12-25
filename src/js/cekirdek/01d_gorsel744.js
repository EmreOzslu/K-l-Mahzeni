/* 744 · Görsel standardı, tek yükleme yolu.
   Kural: ekranda yalnız güncel tasarım ya da nötr kül silueti görünür. Eski çizim yedek değildir.
   Dosya gecikirse siluet durur; gelmezse artan aralıkla yeniden istenir (en çok 6 kez, bağlantı dönünce baştan).
   Adresin sonundaki ?v= derlemede dosya içeriğinden üretilir: güncellemeden sonra önbellekteki eski resim yeni oyunda açılmaz. */
const GORSEL744=(()=>{
 const SURUM={}/*GORSEL_SURUM*/,ARA=[1500,4000,9000,20000,45000];
 const isler=new Map(),sayfalar=[],adres=new Map();
 /* 1090 · ağaç baskı: boyalı ikon sayfası yerine aynı ölçülerdeki baskısı açılır (tools/agac_baski.py). Tek geçiş yeri burası. Varsayılan KAPALI (Emre 25 Ara: renkli asıllar kalsın). Açma: ?c1090baski=1 */
 const BASKI=typeof location!=='undefined'&&/[?&]c1090baski=1(?:&|$)/.test(location.search);
 const baski=u=>{if(!BASKI)return u;const m=/^assets\/(ic12|equip547|ui12|artbook)\/([\w-]+)\.(?:webp|png)$/.exec(u);if(!m)return u;
  const v='assets/baski1090/'+(m[1]==='ic12'?'ic12-':m[1]==='equip547'?'eq-':m[1]==='artbook'?'kart-':'')+m[2]+'.webp';return Object.hasOwn(SURUM,v)?v:u;};
 const yol=u=>{u=baski(u);return u.includes('?')||!Object.hasOwn(SURUM,u)?u:u+'?v='+SURUM[u];};
 /* st: 1 iniyor · 2 hazır · 3 yeniden denenecek · 4 dinlenmede (bağlantı ya da yeni istek uyandırır) */
 function dene(q){
  q.st=1;q.n++;let bitti=false;
  const tm=v=>{if(bitti)return;bitti=true;q.st=2;q.v=v;const L=q.cb;q.cb=[];for(const f of L)try{f(v);}catch(e){console.warn('gorsel744',q.k,e);}};
  const no=e=>{if(bitti)return;bitti=true;if(q.n===1)console.warn('gorsel744',q.k,(e&&e.message)||'inmedi');
   if(q.n>ARA.length){q.st=4;q.at=performance.now();}else{q.st=3;q.t=setTimeout(()=>dene(q),ARA[q.n-1]);}
   if(q.hata)try{q.hata(e);}catch(_){}};
  try{q.bas(tm,no);}catch(e){no(e);}
 }
 /* k: tek anahtar · bas(tamam,hata): bir indirme denemesi · cb: hazır olunca bir kez */
 function iste(k,bas,cb,hata){
  let q=isler.get(k);
  if(!q){isler.set(k,q={k,bas,st:0,n:0,cb:[],hata});if(cb)q.cb.push(cb);dene(q);return q;}
  return mevcut(q,cb);
 }
 function mevcut(q,cb){
  if(q.st===2){if(cb)try{cb(q.v);}catch(e){console.warn('gorsel744',q.k,e);}return q;}
  if(cb)q.cb.push(cb);
  if(q.st===4&&performance.now()-q.at>=60000){q.n=0;dene(q);}
  return q;
 }
 if(typeof addEventListener==='function')addEventListener('online',()=>{for(const q of isler.values())if(q.st===3||q.st===4){clearTimeout(q.t);q.n=0;dene(q);}});
 function resim(u,cb,w,h){
  // Only the first consumer defines a request. Repeated redraws retain its
  // dimensions, retry state and URL without allocating another loader closure.
  const k='resim:'+u,q=isler.get(k);if(q)return mevcut(q,cb);
  const s=yol(u);
  return iste(k,(tm,no)=>{const i=new Image();let done=false,timer=0;i.decoding='async';
   const finish=(f,v,abort=false)=>{if(done)return;done=true;if(timer)clearTimeout(timer);i.onload=i.onerror=null;if(abort)try{i.removeAttribute('src');}catch(_){}f(v);};
   i.onload=()=>!(i.naturalWidth>0)||w&&(i.naturalWidth!==w||i.naturalHeight!==h)?finish(no,new Error('boyut')):finish(tm,i);i.onerror=e=>finish(no,e);
   // An image may remain pending indefinitely on a dead connection. Cancel the real DOM request before retrying.
   if(typeof i.removeAttribute==='function')timer=setTimeout(()=>finish(no,new Error('resim zaman aşımı'),true),20000);
   try{i.src=s;}catch(e){finish(no,e);}
  },cb);
 }
 /* resim sayfası (atlas): hazır olunca tek CSS kuralı açılır, siluet aynı anda kapanır */
 let stil=null;
 function ac(p){
  if(p.ok)return;p.ok=true;
  if(!stil){stil=document.createElement('style');stil.id='gorsel744';document.head.appendChild(stil);}
  const c='.g744-s'+p.i;
  stil.append(c+'>.g744-r{visibility:visible;background-image:url("'+yol(p.u)+'")}'+c+'>.g744-b{display:none}');
 }
 function sayfa(u,w,h){
  let p=adres.get(u);if(!p){p={i:sayfalar.length,u,w,h,ok:false};sayfalar.push(p);adres.set(u,p);}
  return p;
 }
 function indir(p){if(!p.ok){const ilk=!p.waiting;if(ilk)p.waiting=true;resim(p.u,ilk?()=>{p.waiting=false;ac(p)}:undefined,p.w,p.h);}return p;}
 const konum=(n,tum,hucre)=>tum===hucre?0:100*n/(tum-hucre);
 const kesit=(p,r)=>'background-size:'+(100*p.w/r.w)+'% '+(100*p.h/r.h)+'%;background-position:'+konum(r.x,p.w,r.w)+'% '+konum(r.y,p.h,r.h)+'%';
 /* tek eşya resmi: bir siluet + bir güncel resim; ikisi hiçbir anda birlikte görünmez */
 function kare(p,r,siluet,o){
  indir(p);
  return '<span class="g744 g744-s'+p.i+(o&&o.cls?' '+o.cls:'')+'" data-g744="'+(o&&o.ad||'')+'" aria-hidden="true"><span class="g744-b">'+siluet+'</span><span class="g744-r" style="'+kesit(p,r)+(o&&o.css?';'+o.css:'')+'"></span></span>';
 }
 /* SVG içinde atlas (beceri, amblem): resim ilk gösterildiğinde iner; olaylar yakalama evresinde dinlenir */
 const SIL='<path class="g744-b" d="M12 4l6 8-6 8-6-8z" fill="none" stroke="#7c6b56" stroke-width="1.3" opacity=".7"/>';
 function svgKare(u,ic,s){const p=sayfa(u,0,0),k=(s||24)/24;
  return '<g class="g744-g g744-s'+p.i+'">'+(k===1?SIL:'<g class="g744-b" transform="scale('+k+')">'+SIL.replace(' class="g744-b"','')+'</g>')+ic(yol(u),' data-g744s="'+p.i+'"')+'</g>';}
 if(typeof document!=='undefined'&&document.addEventListener){
  const say=e=>{const i=e.target&&e.target.getAttribute&&e.target.getAttribute('data-g744s');return i==null?null:sayfalar[+i];};
  document.addEventListener('load',e=>{const p=say(e);if(p)ac(p);},true);
  document.addEventListener('error',e=>{const p=say(e);if(!p||p.ok)return;
   const ilk=!p.svgWait;if(ilk)p.svgWait=true;resim(p.u,ilk?()=>{p.svgWait=false;ac(p);for(const x of document.querySelectorAll('[data-g744s="'+p.i+'"]')){const h=x.getAttribute('href');x.removeAttribute('href');x.setAttribute('href',h);}}:undefined);},true);
 }
 /* 3B doku: gelene kadar görünmez, düşerse aynı yoldan yeniden istenir */
 // Immutable decoded image source is shared; UV transforms and sampler options remain per texture.
 // r147 pools GPU storage by Source + sampler key, so an atlas tile needs no duplicate upload.
 const dokuKaynak=new Map();
 function doku(u,kur){const t=new THREE.Texture();if(kur)kur(t);
  if(String(THREE.REVISION)==='147'&&t.source&&t.source.isSource){let src=dokuKaynak.get(u);if(!src){src=t.source;dokuKaynak.set(u,src);}else t.source=src;}
  resim(u,i=>{if(String(THREE.REVISION)==='147'&&t.source?.data===i&&t.source.version>0){
    // A later atlas tile still needs a texture version, not another upload of unchanged source pixels.
    t.version++;
   }else{t.image=i;t.needsUpdate=true;}});return t;}
 /* 3B siluet malzemesi: güncel model inerken biçim durur, eski renk ve doku görünmez */
 const kulMat=()=>new THREE.MeshLambertMaterial({color:0x3b342d,emissive:0x14100c});
 /* g'nin sonradan gizlenecek parçalarını siluete çevirir, geri alma işlevi döner. Işıksız malzeme: doku katmanları (99zzz_tex13) buna dokunmaz */
 function siluet3(L){const m=new THREE.MeshBasicMaterial({color:0x2c2621}),E=[];let retired=false;m.userData.g744Sil=true;
  for(const o of L)o.traverse(x=>{if(x.isMesh&&x.material&&!Array.isArray(x.material)&&!x.material.transparent&&!x.material.userData?.g744Sil){E.push([x,x.material]);x.material=m;}});
  return ()=>{if(retired)return;retired=true;for(const [x,a] of E)if(x.material===m)x.material=a;E.length=0;m.dispose();};}
 /* kahraman silueti: başlıklı, tek parça kül figürü (1.7 birim) */
 let FG=null;
 function figur(){
  if(!FG){const V=[[.3,0],[.27,.35],[.23,.8],[.27,1.12],[.24,1.28],[.12,1.38],[.15,1.5],[.13,1.62],[.02,1.7]].map(a=>new THREE.Vector2(a[0],a[1]));FG=new THREE.LatheGeometry(V,14);}
  const m=new THREE.Mesh(FG,kulMat());m.material.color.setHex(0x1c1815);m.name='siluet744';m.userData.g744=1;m.userData.ol=1;return m;
 }
 return Object.freeze({yol,iste,resim,sayfa,indir,ac,kare,kesit,svgKare,doku,siluet3,figur,isler,sayfalar});
})();
