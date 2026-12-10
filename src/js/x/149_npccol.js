/* x149 · Kasabada içinden geçme yok (Emre 2026-12-10): (1) oyuncu kasaba NPC'lerinin içinden geçmez (yumuşak itme);
   (2) kasaba NPC'leri katı hücreye (bina/duvar) giremez: kayar, sıkışırsa evine döner; (3) kasabadaki katı dekor (fıçı, sandık, araba, heykel…)
   kurulumda bir kez taranıp çarpışma dairesi olur. Kare başına tahsis yok; yalnız oyuncuya yakın NPC'lere bakılır. */
const NC149={r:.26,pr:.32,box:new THREE.Box3(),v:new THREE.Vector3()};
function ncList149(f){try{for(const o of HK29.list)if(o.root&&o.root.visible&&!o.hid)f(o);}catch(e){}try{for(const o of TL10.act)if(o.rig&&o.root&&o.root.visible)f(o);}catch(e){}}
XTICK.push(dt=>{if(!Z||Z.kind!=='town'||!P||P.dead)return;const r=NC149.r,k=Math.min(1,dt*14);
 ncList149(o=>{
  /* NPC duvar koruması */
  if(o.cx149==null){o.cx149=o.x;o.cz149=o.z;}
  if(blocked(o.x,o.z,r)){if(!blocked(o.x,o.cz149,r))o.z=o.cz149;else if(!blocked(o.cx149,o.z,r))o.x=o.cx149;else{o.x=o.cx149;o.z=o.cz149;}
   o.st149=(o.st149||0)+dt;if(o.st149>2&&o.hx!=null&&!blocked(o.hx,o.hz,r)){o.x=o.hx;o.z=o.hz;o.st149=0;}
   o.root.position.x=o.x;o.root.position.z=o.z;}else o.st149=0;
  o.cx149=o.x;o.cz149=o.z;
  /* oyuncu–NPC ayırma (yalnız oyuncu itilir; NPC rotası bozulmaz) */
  const dx=P.x-o.x,dz=P.z-o.z;if(Math.abs(dx)>1.2||Math.abs(dz)>1.2)return;const d=Math.hypot(dx,dz),mn=r+NC149.pr;if(d>=mn||d<.001)return;
  const ov=(mn-d)*k;moveEnt(P,dx/d*ov,dz/d*ov,NC149.pr);});});
/* kasaba katı dekoru: kurulumda bir kez (zone değişince), Z.group'un doğrudan çocukları içinden boyu ≥ .6 m, taban yarıçapı .2–1.1 m olanlar */
function propCol149(z){if(!z||z.kind!=='town'||z.pc149||!z.group||!z.grid)return;z.pc149=1;colZ10(z);const B=NC149.box,c=NC149.v;let n=0;
 for(const g of z.group.children){if(n>=160)break;if(!g.visible||g.isLight||g.userData.noCol149)continue;let m=0;g.traverse(o=>{if(o.isMesh)m++;});if(!m||m>60)continue;
  B.setFromObject(g);if(B.isEmpty())continue;const h=B.max.y-B.min.y,rx=(B.max.x-B.min.x)/2,rz=(B.max.z-B.min.z)/2,rr=Math.max(rx,rz);
  if(h<.6||B.min.y>.4||rr<.2||rr>1.1||Math.min(rx,rz)<rr*.35)continue;B.getCenter(c);
  if(Math.hypot(c.x-P.x,c.z-P.z)<1.2)continue;if(!colOk10(z,c.x,c.z,rr*.8))continue;
  const cc={x:c.x,z:c.z,r:rr*.8};z.col10.push(cc);const x0=Math.floor(c.x-cc.r),x1=Math.floor(c.x+cc.r),y0=Math.floor(c.z-cc.r),y1=Math.floor(c.z+cc.r);
  for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const kk=gy*4096+gx;let L=z.colG10.get(kk);if(!L)z.colG10.set(kk,L=[]);L.push(cc);}n++;}}
/* 95_col10 kasabayı atlıyor: kasabada oyuncu için daire itmesini aç (NPC'ler kendi rotalarında) */
XTICK.push(()=>{if(!Z||Z.kind!=='town'||!P||P.dead)return;if(!Z.pc149){try{propCol149(Z);}catch(e){Z.pc149=1;}}
 if(!Z.colG10)return;const gx=Math.floor(P.x),gy=Math.floor(P.z);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const L=Z.colG10.get((gy+j)*4096+gx+i);if(!L)continue;for(const c of L)if(!c.off)pushOut10(P,NC149.pr,c.x,c.z,c.r,c);}});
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
/* Emre 2026-12-10: ayarlar açıkken çarpının hemen solunda ana menü butonu (ayarlardaki 'slots' akışının aynısı) */
(function(){const c=document.getElementById('pClose');if(!c)return;const b=document.createElement('button');b.className='btn';b.id='pHome149';
 b.setAttribute('aria-label','Ana menü');b.title='Ana menü';
 b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h5v-5.5h3V20h5V9.5"/></svg>';
 b.onclick=()=>{try{save();closePanel();MODE='title';$('#hud').classList.add('hide');showTitle();showSlots();}catch(e){}};c.parentNode.insertBefore(b,c);
 const st=document.createElement('style');st.textContent='#pHome149{order:3;display:none;padding:0 8px;line-height:0;margin-right:4px}#pHome149.on+#pClose{margin-left:6px!important}#pHome149.on{display:inline-flex!important;align-items:center;justify-content:center}html body.mob #panel #pHome149{min-height:calc(30px/var(--pz,1))!important;min-width:calc(34px/var(--pz,1))!important}';document.head.appendChild(st);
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
{const _say=say;say=function(name,lines,col){const M=document.body.classList.contains('mob')?80:120,L=[];for(const l of(lines||[]))for(const p of split149(l,M))L.push(p);return _say.call(this,name,L,col);};}
/* mahzende diyalog süresi 2,6 sn'ye kesiliyordu: parça kısa olsa da okunacak kadar kalsın */
{const _dn=dlgNext;dlgNext=function(){const r=_dn.apply(this,arguments);try{if(DLG.on){const p=document.querySelector('#dlg p');const n=p?p.textContent.length:0;DLG.t=Math.max(DLG.t,1.6+n*.05);}}catch(e){}return r;};}
