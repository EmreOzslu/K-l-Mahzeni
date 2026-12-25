/* 673 · Panel dili ve yatay telefon düzeni. Heybe (çanta), yanık kitap (beceriler), demir pano (ayarlar): malzeme 673_yatay_ui.css'te.
   Burada: canlı karakter, tek "Düzenle" menüsü, açık gelen beceri ayrıntısı, tek sıra bildirim, basma sesi. */
const Y673={cv:null,anahtar:'',t:0,sk:0,err:null,cizim:0};
function tel673(){return document.body.classList.contains('hud-mob')&&matchMedia('(orientation:landscape) and (max-height:540px)').matches;}
/* Karakter: kahramanın gerçek modeli tek kare çizilir (yalnız panel açılınca ya da ekipman değişince), sonra resim olarak durur. */
function hero673(cv){
 const root=P.rig&&P.rig.root,par=root&&root.parent;if(!par||!P.rig.kg170)return false;
 const t0=performance.now(),W=300,H=440,s=new THREE.Scene(),ix=par.children.indexOf(root),B=P.rig.kg170.bones,v=new THREE.Vector3(),b=new THREE.Box3();
 root.updateWorldMatrix(true,true);for(const q of B)b.expandByPoint(q.b.getWorldPosition(v));
 if(b.isEmpty()||!isFinite(b.min.y))return false;
 const c=b.getCenter(new THREE.Vector3()),h=(b.max.y-b.min.y)*1.2/2+.05,w=h*W/H,a=P.rig.yaw.getWorldQuaternion(new THREE.Quaternion()),f=new THREE.Vector3(.32,.1,1).applyAxisAngle(THREE.Object3D.DefaultUp,Y673.aci||0).applyQuaternion(a).normalize();
 const cam=new THREE.OrthographicCamera(-w,w,h,-h,.1,30);cam.position.copy(c).addScaledVector(f,8);cam.lookAt(c);
 const L=(renk,g,x,y,z)=>{const l=new THREE.DirectionalLight(renk,g);l.position.copy(c).add(new THREE.Vector3(x,y,z).applyQuaternion(a).multiplyScalar(6));l.target.position.copy(c);s.add(l,l.target);};
 s.add(new THREE.HemisphereLight(0xe8d9c0,0x4a3527,.9));L(0xffc98a,1.5,.9,.9,1);L(0x6fa4b8,.9,-1,.6,-.7);
 const rt=new THREE.WebGLRenderTarget(W,H);rt.texture.encoding=THREE.sRGBEncoding;
 const o=renderer.getRenderTarget(),vp=renderer.getViewport(new THREE.Vector4()),sc=renderer.getScissor(new THREE.Vector4()),st=renderer.getScissorTest(),ac=renderer.autoClear,cc=renderer.getClearColor(new THREE.Color()),ca=renderer.getClearAlpha(),sh=renderer.shadowMap.autoUpdate,vis=root.visible;
 try{
  s.add(root);root.visible=true;renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(rt);renderer.setScissorTest(false);renderer.autoClear=true;renderer.setClearColor(0,0);renderer.render(s,cam);
  const px=new Uint8Array(W*H*4);renderer.readRenderTargetPixels(rt,0,0,W,H,px);cv.width=W;cv.height=H;const x=cv.getContext('2d'),im=x.createImageData(W,H);
  for(let y=0;y<H;y++)im.data.set(px.subarray(y*W*4,(y+1)*W*4),(H-1-y)*W*4);x.putImageData(im,0,0);
 }finally{
  root.visible=vis;par.add(root);const z=par.children;z.splice(z.indexOf(root),1);z.splice(ix,0,root);
  renderer.shadowMap.autoUpdate=sh;renderer.setRenderTarget(o);renderer.setViewport(vp);renderer.setScissor(sc);renderer.setScissorTest(st);renderer.autoClear=ac;renderer.setClearColor(cc,ca);rt.dispose();
 }
 Y673.cizim++;Y673.ms=performance.now()-t0;return true;}
/* V9-A25: parmakla ya da fareyle sürükleyince kahraman döner; yalnız sürüklerken ve en çok saniyede 12 kez çizilir */
function cevir673(d,cv){/* dinleyici kutuda: tuvale basmak paneli kapatıyor (r3, ux26) */if(d.dataset.c673)return;d.dataset.c673='1';let b=null,t=0;d.style.touchAction='none';
 d.addEventListener('pointerdown',e=>{if(e.target.closest('.ds,button'))return;b={x:e.clientX,a:Y673.aci||0};try{d.setPointerCapture(e.pointerId);}catch(_){}});
 d.addEventListener('pointermove',e=>{if(!b)return;Y673.aci=b.a-(e.clientX-b.x)*.018;const n=performance.now();if(n-t<80)return;t=n;try{hero673(cv);}catch(x){Y673.err=String(x);}});
 const son=()=>{if(!b)return;b=null;try{hero673(cv);}catch(x){Y673.err=String(x);}};d.addEventListener('pointerup',son);d.addEventListener('pointercancel',son);}
function heroKey673(){return P.cls+'|'+DOLL.map(k=>{const i=P.eq[k];return i?(i.id||'')+(i.base||i.n||'')+i.rar:'-';}).join();}
/* yuvalar iki yanda: ortada karakter görünsün */
const YUVA673={helm:[0,0],armor:[0,1],gloves:[0,2],belt:[0,3],boots:[0,4],amulet:[1,0],weapon:[1,1],ring1:[1,2],ring2:[1,3]};
function doll673(d){
 const ds=d.querySelectorAll('.ds');DOLL.forEach((k,i)=>{const y=YUVA673[k];if(y&&ds[i]){ds[i].style.left=y[0]?'87%':'13%';ds[i].style.top=y[1]*20+'%';}});
 const sil=d.querySelector('.sil');if(!Y673.cv){Y673.cv=document.createElement('canvas');Y673.cv.className='hero673';Y673.cv.setAttribute('aria-hidden','true');}cevir673(d,Y673.cv);
 const k=heroKey673();d.prepend(Y673.cv);if(sil)sil.style.display=Y673.cizim?'none':'';
 if(P&&typeof MENU698!=='undefined'&&MENU698.canta(Y673.cv)){Y673.anahtar=k;return;}
 if(k===Y673.anahtar)return;clearTimeout(Y673.t);
 /* kuşanınca modelin değişmesi birkaç kare sürer; panel açılışını da bekletmez */
 let n=0;const ciz=()=>{if(PANEL!=='inv'||!P)return;try{if(!hero673(Y673.cv)){/* model hâlâ iniyor: gelene dek yeniden dene */if(++n<80)Y673.t=setTimeout(ciz,400);}else{Y673.anahtar=k;const q=document.querySelector('#pBody .doll5 .sil');if(q)q.style.display='none';}}catch(e){Y673.err=String(e);console.warn('673',e);}};Y673.t=setTimeout(ciz,Y673.cizim?260:140);}
function inv673(){
 const B=document.querySelector('#pBody'),d=B.querySelector('.doll5');if(d)doll673(d);
 const more=B.querySelector('.more615'),bar=B.querySelector('.bar14'),row=more?.querySelector(':scope>.row');
 const sum=more?.querySelector('summary');if(sum)sum.textContent=T16('Düzenle','Organise');
 for(const t of B.querySelectorAll('.tip0'))t.firstChild.textContent=T16('Heybeden bir parça seç','Pick a piece from the bag');
 if(!row||!tel673())return;
 /* telefonda tek ana düğme (kuşan) + tek menü */
 const kus=bar.querySelector(':scope>.ib14:not(.g14)');if(kus)kus.classList.add('ana673');
 for(const n of [B.querySelector(':scope>.arm15'),bar.querySelector(':scope>.sort615'),bar.querySelector(':scope>.g14'),...B.querySelectorAll('.xflt>button')])if(n)row.append(n);}
function skills673(ilk){
 const q=document.querySelector('#pBody .skillPart618');if(q&&ilk&&!q.open)q.open=true;}
/* renderPanel sarmalanmaz (sıcak zincir): gövde yeniden yazılınca, çizimden önce tek kez süslenir */
{const p=document.querySelector('#panel'),b=document.querySelector('#pBody');
 const o=new MutationObserver(()=>{if(!PANEL)return;const ilk=Y673.son!==PANEL;Y673.son=PANEL;
  try{const m=PANEL==='inv'?'deri':PANEL==='set'||PANEL==='net'||(PANEL==='npc'&&NPCK==='smith')?'demir':'parsomen';if(p.dataset.m673!==m)p.dataset.m673=m;
   if(PANEL==='inv')inv673();else if(PANEL==='skills')skills673(ilk);}catch(e){Y673.err=String(e);console.warn('673',e);}
  o.takeRecords();});
 o.observe(b,{childList:true});
 new MutationObserver(()=>{if(!PANEL)Y673.son=null;}).observe(p,{attributes:true,attributeFilter:['class']});}
/* ana düğme: tok basma sesi */
document.addEventListener('pointerdown',e=>{if(PANEL&&e.target.closest?.('#panel :is(.btn.pri,.ana673)'))sfx('ui_tick');},{passive:true,capture:true});
