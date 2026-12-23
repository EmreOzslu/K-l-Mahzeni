/* 992 · Arayüzde ince işçilik.
   dil        İngilizcede Türkçe kalan birkaç kalıp ve ad
   dokunma    dokunmatik düzende klavye ipucu çıkmaz
   yuva       kilitli beceri yuvasında açılacak becerinin gölgesi durur
   karşılaş   eşya kartında her satırın farkı ortadan sağa (artış) ya da sola (düşüş) uzayan çubukla okunur
   gösteri    beceri ekranında seçili beceriyi kahramanın kendisi yapar: oyundaki iskelet, oyundaki hareket, küçük bir tuvale çizilir (yalnız panel açıkken)
   Kapatma: ?c992=0 */
const INCE992=(()=>{
 const AK=acik710(992),S={t:0,g:0,err:0,sk:null,ms:0,n:0,at:0};
 if(AK&&LANG12==='en'&&typeof EN12D!=='undefined'){
  Object.assign(EN12D.ui,{'Alan seviyesi':'Area level','mermi':'projectile','büyü':'spell','saldırı':'attack','yakın':'melee','alan':'area','zincir':'chain','süreli':'over time','tuzak':'trap','lanet':'curse','nara':'warcry','minyon':'minion',
   'Gezgin Kayıkçı':'Wandering Boatman','Gezgin Demirci':'Wandering Smith','Gezgin Simyacı':'Wandering Alchemist','Gezgin Ozan':'Wandering Bard','Demirci Garrod':'Garrod the Smith','Simyacı Ysolt':'Ysolt the Alchemist','Simyacı Wenna':'Wenna the Alchemist','Buz Mahzeni':'Ice Crypt','Kül Mahzeni':'Ash Crypt','Ozan Aric':'Aric the Bard','Oduncu Kerrick':'Kerrick the Woodcutter'});
  EN12D.rx.unshift([/^Yuva (\d+) · bir beceri seç$/,'Slot $1 · choose a skill'],[/^Temel saldırı · bir beceri seç$/,'Basic attack · choose a skill'],[/^(\d+)\. kat \/ (\d+) · Alan seviyesi (\d+)$/,'Floor $1 / $2 · Area level $3'],[/^(\d+)\. kat · Bölge Patronu$/,'Floor $1 · Region boss'],[/^(\S+) · Alan seviyesi (\d+)$/,'$1 · Area level $2'],
   [/^Hasarın tamamı ateş olur, %(\d+) daha fazla, tutuşturur\.$/,'All damage becomes fire, $1% more, and ignites.']);
  try{TC12.clear();}catch(e){}}
 const dok=()=>typeof tch131==='function'&&tch131();
 /* ---------- kilitli yuva ---------- */
 function yuva(){const L=document.querySelectorAll('#slots .hs.empty');for(const b of L){const v=b.querySelector('.lkv');let g=b.querySelector('.gl992');if(!v){if(g)g.remove();continue;}
   const i=[...b.parentElement.querySelectorAll('.hs')].indexOf(b),k=nextLocked(i>=0&&i<5?i:1);if(!k)continue;if(g&&g.dataset.k===k)continue;if(!g){g=document.createElement('span');g.className='gl992';g.setAttribute('aria-hidden','true');b.insertBefore(g,b.firstChild);}
   g.dataset.k=k;g.style.setProperty('--ec',ELC[SKILLS[k].el]||'#a08060');g.innerHTML=`<svg viewBox="0 0 24 24">${ICON[SKILLS[k].ic]||ICON.empty}</svg>`;}}
 /* ---------- karşılaştırma çubukları ---------- */
 function cubuk(){for(const c of document.querySelectorAll('.cmpStats:not([data-c992])')){c.dataset.c992='1';const D=[...c.children].filter(d=>d.tagName==='DIV'&&d.children.length>=3);
   for(const d of D){const n=(d.children[1].textContent||'').split('→').map(x=>parseFloat(x));if(n.length<2||!isFinite(n[0])||!isFinite(n[1]))continue;const f=n[1]-n[0],o=Math.min(1,Math.abs(f)/Math.max(1,Math.abs(n[0]),Math.abs(n[1]))*1.6);d.classList.add('ck992',f>0?'ar':'az');d.style.setProperty('--o',(8+o*92).toFixed(0)+'%');}}}
 function kart(){for(const u of document.querySelectorAll('.deltaList637:not([data-c992])')){u.dataset.c992='1';let m=0;const L=[...u.children].map(l=>{const b=l.querySelector('strong'),v=b?Math.abs(parseFloat(b.textContent.replace(',','.'))):0;return[l,isFinite(v)?v:0];});for(const[,v]of L)m=Math.max(m,v);if(!m)continue;for(const[l,v]of L){l.classList.add('ck992',l.classList.contains('gain637')?'ar':'az');l.style.setProperty('--o',(10+Math.sqrt(v/m)*90).toFixed(0)+'%');}}}
 /* ---------- beceri gösterisi ---------- */
 const W=240,H=220;let R=null;
 function kur(){if(R)return R;const T=THREE,s=new T.Scene(),L=(c,g,x,y,z)=>{const l=new T.DirectionalLight(c,g);l.position.set(x*6,y*6,z*6);s.add(l,l.target);return[l,x*6,y*6,z*6];};
  s.add(new T.HemisphereLight(0xdccfb8,0x33241c,.5));const ls=[L(0xffd2a0,1.3,-.7,.9,1),L(0x7fb2c8,.5,1,.3,.7),L(0xffe3bd,1,-.6,.8,-1)];const rt=new T.WebGLRenderTarget(W,H);rt.texture.encoding=T.sRGBEncoding;
  return R={s,ls,rt,cam:new T.PerspectiveCamera(25,W/H,.1,40),px:new Uint8Array(W*H*4),im:null,vp:new T.Vector4(),sc:new T.Vector4(),cc:new T.Color()};}
 function cek(cv,son){if(S.bek&&performance.now()-S.bek<1500)return false;const r=P.rig&&P.rig.root,par=r&&r.parent;if(!par)return false;const K=kur(),x=cv.getContext('2d');
  const sira=par.children.indexOf(r),rt0=renderer.getRenderTarget(),st=renderer.getScissorTest(),ac=renderer.autoClear,ca=renderer.getClearAlpha(),sh=renderer.shadowMap.autoUpdate,vis=r.visible;renderer.getViewport(K.vp);renderer.getScissor(K.sc);renderer.getClearColor(K.cc);
  const d6=THREE.ShaderLib.standard.uniforms.d678,D6=d6&&d6.value,d0=D6?D6[12]:0,a=P.face+.62,px=r.position.x,py=r.position.y,pz=r.position.z;
  try{if(D6)D6[12]=0;K.s.environment=scene.environment;K.s.add(r);r.visible=true;for(const[l,lx,ly,lz]of K.ls){const c=Math.cos(a),q=Math.sin(a);l.position.set(px+lx*c+lz*q,py+ly,pz-lx*q+lz*c);l.target.position.set(px,py+1,pz);}
   K.cam.position.set(px+Math.sin(a)*5.6,py+1.9,pz+Math.cos(a)*5.6);K.cam.lookAt(px,py+1.14,pz);
   renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(K.rt);renderer.setScissorTest(false);renderer.autoClear=true;renderer.setClearColor(0,0);renderer.render(K.s,K.cam);S.bek=performance.now();PANEL995.oku(K.rt,W,H,im=>{S.bek=0;x.putImageData(im,0,0);if(son)son();});
  }finally{if(D6)D6[12]=d0;r.visible=vis;par.add(r);const z=par.children;z.splice(z.indexOf(r),1);z.splice(sira,0,r);renderer.shadowMap.autoUpdate=sh;renderer.setRenderTarget(rt0);renderer.setViewport(K.vp);renderer.setScissor(K.sc);renderer.setScissorTest(st);renderer.autoClear=ac;renderer.setClearColor(K.cc,ca);}
  return true;}
 function etki(x,s,t){const c=ELC[s.el]||'#e8c890',g=s.tags||[],h=t<.35?0:(t-.35)/.65;x.save();x.globalCompositeOperation='lighter';x.strokeStyle=x.fillStyle=c;x.shadowColor=c;x.shadowBlur=14;const al=h>0?1-h:0;x.globalAlpha=al;x.lineCap='round';
  if(h>0){if(g.includes('chain')){x.lineWidth=3;x.beginPath();x.moveTo(134,98);for(let i=1;i<8;i++)x.lineTo(134+i*14,98+((i*37+((t*20)|0)*17)%23-11));x.stroke();}
   else if(g.includes('projectile')){const p=134+h*100;x.beginPath();x.arc(p,98,7,0,7);x.fill();x.lineWidth=5;x.globalAlpha=al*.5;x.beginPath();x.moveTo(p-34*Math.min(1,h*3),98);x.lineTo(p,98);x.stroke();}
   else if(g.includes('area')){x.lineWidth=6*(1-h)+1;x.beginPath();x.ellipse(120,186,20+h*92,6+h*24,0,0,7);x.stroke();}
   else if(g.includes('melee')||g.includes('attack')){x.lineWidth=9*(1-h)+1;x.beginPath();x.arc(120,112,66,-1.3+h*.7,.2+h*1.1);x.stroke();}
   else for(let i=0;i<9;i++){x.beginPath();x.arc(84+i*9,190-h*(60+(i*37)%50),2.4,0,7);x.fill();}}
  else{x.globalAlpha=t/.35*.7;x.beginPath();x.arc(134,98,3+t*14,0,7);x.fill();}x.restore();}
 function gosteri(dt){const d=SKSEL!=null&&document.querySelector('#panel .skd');if(!d||(P.cls!=='sovalye'&&P.cls!=='cadi')||P.dead){S.sk=null;return;}const k=P.load[SKSEL],s=k&&SKILLS[k];if(!s)return;
  let cv=d.querySelector('canvas.gs992');if(!cv){cv=document.createElement('canvas');cv.className='gs992';cv.width=W;cv.height=H;cv.setAttribute('aria-hidden','true');d.appendChild(cv);}
  if(S.sk!==k){S.sk=k;S.at=1.2;}S.at+=dt;
  if(S.at>1.7&&!P.act&&!(P.busy>0)){S.at=0;P.act=s.anim||'cast';P.actSk=s;P.actStamp=(P.actStamp||0)+1;P.actT=0;P.actDur=.62;}
  const t0=performance.now(),t=S.at/.62;if(cek(cv,()=>{if(t<1.5)etki(cv.getContext('2d'),s,Math.min(1,t/1.5));})){S.n++;}S.ms=performance.now()-t0;}
 if(AK)XTICK.push(dt=>{if(S.err>3||!P||(S.t-=dt)>0)return;S.t=.25;try{if(!PANEL)yuva();if(typeof OG131!=='undefined'&&OG131.dev==='kb'&&dok())OG131.dev='ptr';}catch(e){S.err++;console.warn('992',e);}});
 /* panel açıkken tek oyunculuda oyun durur, XTICK işlemez: paneli kendi saatiyle sürer; panel kapalıyken yalnız bir koşul bakar */
 let bos=0,cu=0;if(AK)setInterval(()=>{const acik=PANEL==='skills'&&MODE==='play'&&!document.hidden&&P&&P.rig;if(!acik&&S.sk){S.sk=null;if(!NET.on)P.act=null;}if(!PANEL||S.err>3||!P)return;
  try{if((cu=(cu+1)%4)===0){cubuk();kart();}if(!acik||S.ms>40&&(bos=(bos+1)%3))return;const dt=.08;gosteri(dt);if(S.sk&&!NET.on){if(P.act){P.actT+=dt;if(P.actT>=P.actDur)P.act=null;}updatePlayerVisual(dt);}}catch(e){S.err++;console.warn('992',e);}},80);
 return{AK,S,cubuk,yuva,gosteri,isit:()=>cek(Object.assign(document.createElement('canvas'),{width:W,height:H}))};
})();
