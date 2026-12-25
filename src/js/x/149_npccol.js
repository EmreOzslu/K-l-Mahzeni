/* x149 · Kasabada içinden geçme yok (Emre 2026-12-10): (1) oyuncu kasaba NPC'lerinin içinden geçmez (yumuşak itme);
   (2) kasaba NPC'leri katı hücreye (bina/duvar) giremez: kayar, sıkışırsa evine döner; (3) kasabadaki katı dekor (fıçı, sandık, araba, heykel…)
   kurulumda bir kez taranıp çarpışma dairesi olur. Kare başına tahsis yok; yalnız oyuncuya yakın NPC'lere bakılır. */
const NC149={r:.26,pr:.32,box:new THREE.Box3(),v:new THREE.Vector3()};
function ncList149(f){
 const active=o=>o.root&&o.root.parent===Z.group&&o.root.visible&&!o.hid;
 try{for(const o of HK29.list)if(active(o))f(o,true);}catch(e){}
 try{for(const o of TL10.act)if(o.rig&&active(o))f(o,true);}catch(e){}
 // Kuyu muhafızları kendi devriyesini yönetir; yalnız oyuncu ayırmasına katılır.
 try{for(const o of SEH145.guards)if(active(o))f(o,false);}catch(e){}
}
XTICK.push(dt=>{if(!Z||Z.kind!=='town'||!P||P.dead)return;const r=NC149.r,k=Math.min(1,dt*14);
 ncList149((o,wall)=>{
  /* NPC duvar koruması */
  if(wall){
   if(o.cx149==null){o.cx149=o.x;o.cz149=o.z;}
   if(blocked(o.x,o.z,r)){if(!blocked(o.x,o.cz149,r))o.z=o.cz149;else if(!blocked(o.cx149,o.z,r))o.x=o.cx149;else{o.x=o.cx149;o.z=o.cz149;}
    o.st149=(o.st149||0)+dt;if(o.st149>2&&o.hx!=null&&!blocked(o.hx,o.hz,r)){o.x=o.hx;o.z=o.hz;o.st149=0;}
    o.root.position.x=o.x;o.root.position.z=o.z;}else o.st149=0;
   o.cx149=o.x;o.cz149=o.z;
  }
  /* oyuncu–NPC ayırma (yalnız oyuncu itilir; NPC rotası bozulmaz) */
  const dx=P.x-o.x,dz=P.z-o.z;if(Math.abs(dx)>1.2||Math.abs(dz)>1.2)return;const d=Math.hypot(dx,dz),mn=r+NC149.pr;if(d>=mn||d<.001)return;
  const ov=(mn-d)*k;moveEnt(P,dx/d*ov,dz/d*ov,NC149.pr);});});
/* kasaba katı dekoru: kurulumda bir kez (zone değişince), Z.group'un doğrudan çocukları içinden boyu ≥ .6 m, taban yarıçapı .2–1.1 m olanlar */
function propCol149(z){if(!z||z.kind!=='town'||z.pc149||!z.group||!z.grid)return;z.pc149=1;colZ10(z);const B=NC149.box,c=NC149.v;let n=0;
 // Aktörlerin o andaki konumunu kalıcı dekor dairesi sanma.
 const moving=new Set();
 const mark=list=>{for(const o of list||[])if(o.root)moving.add(o.root);};
 if(typeof HK29!=='undefined')mark(HK29.list);
 if(typeof TL10!=='undefined')mark(TL10.act);
 if(typeof SEH145!=='undefined')mark(SEH145.guards);
 for(const g of z.group.children){if(n>=160)break;if(!g.visible||g.isLight||g.userData.noCol149||moving.has(g))continue;let m=0;g.traverse(o=>{if(o.isMesh)m++;});if(!m||m>60)continue;
  B.setFromObject(g);if(B.isEmpty())continue;const h=B.max.y-B.min.y,rx=(B.max.x-B.min.x)/2,rz=(B.max.z-B.min.z)/2,rr=Math.max(rx,rz);
  if(h<.6||B.min.y>.4||rr<.2||rr>1.1||Math.min(rx,rz)<rr*.35)continue;B.getCenter(c);
  if(Math.hypot(c.x-P.x,c.z-P.z)<1.2)continue;if(!colOk10(z,c.x,c.z,rr*.8))continue;
  const cc={x:c.x,z:c.z,r:rr*.8,owner149:g};z.col10.push(cc);const x0=Math.floor(c.x-cc.r),x1=Math.floor(c.x+cc.r),y0=Math.floor(c.z-cc.r),y1=Math.floor(c.z+cc.r);
  for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const kk=gy*4096+gx;let L=z.colG10.get(kk);if(!L)z.colG10.set(kk,L=[]);L.push(cc);}n++;}}
function liveCol149(z,c){const g=c.owner149;return !c.off&&(!g||(g.parent===z.group&&g.visible));}
/* 95_col10 kasabayı atlıyor: kasabada oyuncu için daire itmesini aç (NPC'ler kendi rotalarında) */
XTICK.push(()=>{if(!Z||Z.kind!=='town'||!P||P.dead)return;if(!Z.pc149){try{propCol149(Z);}catch(e){Z.pc149=1;}}
 if(!Z.colG10)return;const gx=Math.floor(P.x),gy=Math.floor(P.z);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const L=Z.colG10.get((gy+j)*4096+gx+i);if(!L)continue;for(const c of L)if(liveCol149(Z,c))pushOut10(P,NC149.pr,c.x,c.z,c.r,c);}});
/* Emre 2026-12-10: kasaba NPC'leri %6 büyük (hayvanlar hariç), bir kez */
XTICK.push(()=>{if(!Z||Z.kind!=='town')return;const up=g=>{if(g&&!g.userData.s149){g.userData.s149=1;g.scale.multiplyScalar(1.06);}};
 try{for(const o of HK29.list)if(o.root)up(o.root);}catch(e){}
 try{for(const o of TL10.act)if(o.rig&&o.root&&!/dog|horse|rat|raven|cat|goat|hen|pig/.test(o.kind||''))up(o.root);}catch(e){}
 try{for(const it of Z.inter)if(it.g&&/npc|selvi/.test(it.kind||''))up(it.g);}catch(e){}});
/* Emre 2026-12-10: karakter bir nesnenin arkasında kalınca aura çerçevesiyle görünür. Tek sprite, yalnız örtülen piksellerde çizilir
   (depthFunc GreaterDepth): karakter açıktayken hiçbir şey çizilmez. Oyuncunun önüne (kameraya doğru) .55 m kaydırılır ki kendi gövdesini örtmesin. */
const AU149={s:null,v:new THREE.Vector3()};
function auTex149(){const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');
 const gr=g.createRadialGradient(32,64,6,32,64,60);gr.addColorStop(0,'rgba(107,148,148,0.10)');gr.addColorStop(.55,'rgba(107,148,148,0.22)');gr.addColorStop(.8,'rgba(150,200,196,0.75)');gr.addColorStop(.9,'rgba(107,148,148,0.25)');gr.addColorStop(1,'rgba(107,148,148,0)');
 g.save();g.translate(32,64);g.scale(.5,1);g.translate(-32,-64);g.fillStyle=gr;g.beginPath();g.arc(32,64,62,0,Math.PI*2);g.fill();g.restore();const t=new THREE.CanvasTexture(c);return t;}
XTICK.push(()=>{try{if(!P||!P.rig||!P.rig.root)return;if(!AU149.s){const m=new THREE.SpriteMaterial({map:auTex149(),transparent:true,depthWrite:false,depthTest:true,fog:false});m.depthFunc=THREE.GreaterDepth;
  const s=new THREE.Sprite(m);s.scale.set(1.25,2.5,1);s.renderOrder=999;s.frustumCulled=false;AU149.s=s;scene.add(s);}
 const s=AU149.s;s.visible=!P.dead&&P.rig.root.visible&&MODE==='play';if(!s.visible)return;
 const v=AU149.v;v.set(camera.position.x-P.x,camera.position.y-1.05,camera.position.z-P.z).normalize().multiplyScalar(.55);s.position.set(P.x+v.x,1.05+v.y,P.z+v.z);}catch(e){}});
/* V9-A06: seçkin düşman ve patron duvar arkasındayken kızıl çerçeveyle belli olur. En çok 3 sprite; yalnız kamera yönündeki hücre doluysa açılır. */
const AU684={L:[],t:0};
XTICK.push(dt=>{try{if((AU684.t-=dt)<=0){AU684.t=.12;let n=0;if(MODE==='play'&&P&&!P.dead&&Z&&Z.kind==='dungeon'&&AU149.s){
   const cx=camera.position.x-P.x,cz=camera.position.z-P.z,q=Math.hypot(cx,cz)||1,ux=cx/q,uz=cz/q;
   for(const e of Z.enemies){if(n>=3)break;if(e.dead||!(e.boss||e.champ||e.rar>=2)||Math.abs(e.x-P.x)>11||Math.abs(e.z-P.z)>11)continue;
    if(!blocked(e.x+ux*.9,e.z+uz*.9,.05)&&!blocked(e.x+ux*1.6,e.z+uz*1.6,.05))continue;
    let s=AU684.L[n];if(!s){const m=AU149.s.material.clone();m.depthFunc=THREE.GreaterDepth;m.color.setHex(0xff7a55);s=new THREE.Sprite(m);s.renderOrder=998;s.frustumCulled=false;scene.add(s);AU684.L.push(s);}
    s.userData.e=e;n++;}}
  for(let i=0;i<AU684.L.length;i++){AU684.L[i].visible=i<n;if(i>=n)AU684.L[i].userData.e=null;}}
 for(const s of AU684.L){const e=s.userData.e;if(!s.visible||!e)continue;const k=e.boss?1.7:1.15,v=AU149.v;v.set(camera.position.x-e.x,camera.position.y-k,camera.position.z-e.z).normalize().multiplyScalar(.55*k);s.scale.set(1.25*k,2.5*k,1);s.position.set(e.x+v.x,1.05*k+v.y,e.z+v.z);}}catch(e){}});
/* Emre 2026-12-10: ayarlar açıkken çarpının hemen solunda ana menü butonu (ayarlardaki 'slots' akışının aynısı) */
(function(){const c=document.getElementById('pClose');if(!c)return;const b=document.createElement('button');b.className='btn';b.id='pHome149';
 b.setAttribute('aria-label','Ana menü');b.title='Ana menü';
 b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h5v-5.5h3V20h5V9.5"/></svg>';
 b.onclick=()=>{try{save();closePanel();MODE='title';$('#hud').classList.add('hide');showTitle();showSlots();}catch(e){}};c.parentNode.insertBefore(b,c);
 const st=document.createElement('style');st.textContent='#pHome149{order:3;display:none;padding:0 8px;line-height:0;margin-right:4px}#pHome149.on+#pClose{margin-left:10px!important}#pHome149.on{display:inline-flex!important;align-items:center;justify-content:center}html body.mob #panel #pHome149{min-height:calc(30px/var(--pz,1))!important;min-width:calc(34px/var(--pz,1))!important}';document.head.appendChild(st);
 const up=()=>b.classList.toggle('on',PANEL==='set');{const _r=renderPanel;renderPanel=function(){const r=_r.apply(this,arguments);up();return r;};}
 {const _c=closePanel;closePanel=function(){const r=_c.apply(this,arguments);up();return r;};}XTICK.push(up);})();
/* Emre 2026-12-10: hasar flaşı #lowhp'yi doğrudan .9 yapıyor, setS önbelleği '0' sandığı için can dolunca kızıllık kalıyordu: önbellekle uyuşmazsa söndür */
XTICK.push(()=>{const el=document.getElementById('lowhp');if(!el||typeof HC==='undefined')return;const k='#lowhpopacity',s=el.style.opacity;if(s===''||String(HC[k])===s)return;
 const n=(+s||0)-.035;if(n<=.02){el.style.opacity='0';HC[k]='0';}else el.style.opacity=n.toFixed(3);});
/* Emre 2026-12-10: uzun konuşma satırları kutuya sığmayıp yarım kalıyordu: cümle sonundan (yoksa virgül/noktalı virgülden, en son boşluktan) ~90 karakterlik parçalara bölünür */
function split149(s,M){s=String(s||'').replace(/\s+/g,' ').trim();if(s.length<=M)return s?[s]:[];
 const sen=s.match(/[^.!?…]+(?:[.!?…]+["”’)]?|$)\s*/g)||[s],out=[];let cur='';
 const cut=t=>{const r=[];while(t.length>M){let c=-1,re=/[;:,—–]\s/g,m;while((m=re.exec(t))&&m.index<M)c=m.index+m[0].length;if(c<M*.4){c=t.lastIndexOf(' ',M);if(c<1)c=M;}r.push(t.slice(0,c).trim());t=t.slice(c).trim();}if(t)r.push(t);return r;};
 for(const x0 of sen){const x=x0.trim();if(!x)continue;if((cur?cur.length+1:0)+x.length<=M){cur=cur?cur+' '+x:x;continue;}if(cur)out.push(cur);cur='';
  if(x.length<=M)cur=x;else{const r=cut(x);cur=r.pop();out.push(...r);}}if(cur)out.push(cur);return out;}
{const _say=say;say=function(name,lines,col,vk){if(vk||dlgPassive146())return _say.apply(this,arguments);const M=document.body.classList.contains('mob')?80:120,L=[];for(const l of(lines||[]))for(const p of split149(l,M))L.push(p);return _say.call(this,name,L,col);};}
/* mahzende diyalog süresi 2,6 sn'ye kesiliyordu: parça kısa olsa da okunacak kadar kalsın */
{const _dn=dlgNext;dlgNext=function(){const r=_dn.apply(this,arguments);try{if(DLG.on){const p=document.querySelector('#dlg p');const n=p?p.textContent.length:0;DLG.t=Math.max(DLG.t,1.6+n*.05);}}catch(e){}return r;};}
/* Emre 2026-12-10: portal ışınlanması belli olmuyordu. Döküm sırasında yükselen ışık sütunu + sarmal kıvılcım + nabız halkası ve
   yükselen uğultu; çıkışta beyaz parlama + vınlama + çan; varışta ters vınlama, halka patlaması ve sönen sütun. Tek mesh, kısa ömür. */
const TP149={beam:null,geo:null,tex:null,t:0,col:0xd8cdb4,pulse:0,snd:0};
function tpTex149(){if(TP149.tex)return TP149.tex;const c=document.createElement('canvas');c.width=4;c.height=128;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,128);
 gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.35,'rgba(255,255,255,.55)');gr.addColorStop(.85,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,.4)');g.fillStyle=gr;g.fillRect(0,0,4,128);
 TP149.tex=new THREE.CanvasTexture(c);return TP149.tex;}
function tpBeam149(x,z,col,life,grow){if(!TP149.geo)TP149.geo=new THREE.CylinderGeometry(.62,.85,7,24,1,true);
 const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0,alphaMap:tpTex149(),blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
 const b=new THREE.Mesh(TP149.geo,m);b.position.set(x,3.5,z);b.renderOrder=998;
 return addFx(b,life,(o,k)=>{const a=grow?Math.min(1,k*1.6)*.7:(1-k)*.85;o.material.opacity=a;o.scale.set(grow?1-k*.35:1+k*.6,1,grow?1-k*.35:1+k*.6);o.rotation.y+=.04;});}
function tpSnd149(kind){try{if(typeof auInit==='function')auInit();if(!AU.ctx||SET.sfx===false)return;
 if(kind==='cast'){nz(2.4,260,.09,4,2600,'bandpass');tone(98,2.4,'sine',.07,196);tone(147,2.4,'triangle',.035,294,0,true);for(let i=0;i<5;i++)tone(880*Math.pow(1.122,i),.5,'sine',.035,0,.35+i*.42,true);}
 else if(kind==='go'){nz(.55,3200,.22,1.2,180,'bandpass');tone(64,.6,'sine',.28,36);tone(1320,1.1,'triangle',.09,1760,.05,true);tone(1980,.9,'sine',.05,0,.12,true);}
 else{nz(.5,220,.18,1.2,2600,'bandpass');tone(523,1.2,'sine',.06,0,.05,true);tone(784,1.2,'sine',.045,0,.15,true);}}catch(e){}}
{const _tp=townPortal;townPortal=function(){const a=P.tpCast||0,b=P.tpBack||0;const r=_tp.apply(this,arguments);
  if((P.tpCast>0&&!a)||(P.tpBack>0&&!b)){TP149.col=P.tpBack>0?0xd8cdb4:0xffa040;TP149.t=2.5;TP149.pulse=0;TP149.beam=tpBeam149(P.x,P.z,TP149.col,2.5,1);tpSnd149('cast');}
  else if(!(P.tpCast>0)&&!(P.tpBack>0)&&TP149.beam){TP149.beam.visible=false;TP149.beam=null;TP149.t=0;}return r;};}
XTICK.push(dt=>{if(!TP149.t)return;const on=P.tpCast>0||P.tpBack>0;if(!on){if(TP149.beam){TP149.beam.visible=false;TP149.beam=null;}TP149.t=0;return;}
 dt=dt||.016;TP149.t=Math.max(0,TP149.t-dt);const k=1-TP149.t/2.5,C=TP149.C||(TP149.C=new THREE.Color());C.set(TP149.col);const c=[C.r,C.g,C.b],w=TP149.W||(TP149.W=[1,1,1]);
 if(TP149.beam)TP149.beam.position.set(P.x,3.5,P.z);
 for(let i=0;i<2+(k*3|0);i++){const a=performance.now()*.006+i*2.1,r=.75-k*.35;PA.emit(P.x+Math.cos(a)*r,.15,P.z+Math.sin(a)*r,-Math.sin(a)*.9,2.2+k*2.5,Math.cos(a)*.9,.9,.09+k*.05,Math.random()<.3?w:c,-.5,1.5,0);}
 TP149.pulse-=dt;if(TP149.pulse<=0){TP149.pulse=.5-k*.3;ringFx(P.x,P.z,TP149.col,1.4,.4,.45,.07,.8);}});
function tpArrive149(col){try{const x=P.x,z=P.z,C=new THREE.Color(col),c=[C.r,C.g,C.b];tpBeam149(x,z,col,1.1,0);ringFx(x,z,col,.3,3.2,.7,.07,.9);ringFx(x,z,0xffffff,.2,1.8,.45,.09,.7);
 flashFx(x,1.1,z,0xffffff,1.6,.3);sparks(x,1,z,[c,[1,1,1]],36,6,.7,.12,2);tpSnd149('in');}catch(e){}}
for(const fn of['goTown','returnToDungeon']){const _f=window[fn];if(typeof _f!=='function')continue;window[fn]=function(){const from=Z,col=fn==='goTown'?0xffa040:0xd8cdb4;
  try{if(TP149.beam){TP149.beam.visible=false;TP149.beam=null;}TP149.t=0;flashFx(P.x,1.1,P.z,0xffffff,2,.25);tpSnd149('go');}catch(e){}
  const r=_f.apply(this,arguments);if(Z!==from)setTimeout(()=>tpArrive149(col),60);return r;};}
/* gece testi: kasabada dönüş portalının yanında ctx kafesi seçiyordu → açık dönüş portalı öncelikli */
{const _ni149=nearestInter;nearestInter=function(){const b=_ni149.apply(this,arguments);try{if(Z&&typeof TOWN!=='undefined'&&Z===TOWN&&TOWN.back&&!TOWN.back.hidden&&b!==TOWN.back&&P&&!P.dead&&dist(TOWN.back.x,TOWN.back.z,P.x,P.z)<TOWN.back.r+.4)return TOWN.back;}catch(e){}return b;};}
/* gece testi 3: zindan ince diyaloğu buff simgelerinin üstüne biniyordu → diyalog açıkken buff'lar diyalogun 6 px altına iner (4 Hz, yalnız değişince yazar) */
{let y149=0,x149=0;/* 700: kare içinde değil, kare sonrası kuyruğunda ölçer (zorla yerleşim hesabı ~3 ms'ydi) */setInterval(()=>{if(MODE!=='play')return;try{const d=document.getElementById('dlg'),b=document.getElementById('buffs');if(!b)return;let y=0,x=0;
 if(b.childElementCount&&d&&d.classList.contains('on')&&
    (d.classList.contains('thin146')||!document.body.classList.contains('hud-mob'))){
  const r=d.getBoundingClientRect(),q=b.getBoundingClientRect();const top=q.top-y149;if(r.width>0&&r.bottom>top-2&&r.left<q.right+40)y=Math.round(r.bottom+6-top);
  /* inince fener düğmesinin altında kalıyordu: düğmenin sağına geçer */const f=y&&document.getElementById('fk952'),g=f&&f.getBoundingClientRect();if(g&&g.width&&g.bottom>top+y&&g.top<top+y+q.height)x=Math.max(0,Math.round(g.right+6-(q.left-x149)));}
 if(y!==y149||x!==x149){y149=y;x149=x;b.style.translate=y?x+'px '+y+'px':'';}}catch(e){}},250);}
