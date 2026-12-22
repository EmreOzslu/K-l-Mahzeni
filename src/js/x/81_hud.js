/* ===== x81 · HUD · Emre'nin "mobil yatay/dikey HUD" tasarımına göre düzen =====
   1) Menü düğmeleri (#drwb10, #bMenu26): ☰ yazısı karo zeminin altında kalıyordu → SVG simge (yalnız simge, %85 opak)
   2) Saat/pil/gün hapı: daha küçük ve saydam; kademe satırının (#ml17) altına, haritanın soluna (üst üste binmez)
   3) Diyalog: mobil yatayda joystik ile iksirlerin arasında, kompakt ve yarı saydam (tasarımdaki "dialogue-box")
   4) Sınıf seçimi vitrini: tüm boy + 3/4 açı (kamera render öncesi son kez ayarlanır)
   60 FPS: konumlar saniyede bir ve yalnız değişince yazılır. */
const MENU81='<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2.5 4h11M2.5 8h11M2.5 12h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
function menuIco81(){for(const id of['drwb10','bMenu26']){const b=document.getElementById(id);if(!b||b.querySelector('svg'))continue;
 for(const n of[...b.childNodes])if(n.nodeType===3&&/☰/.test(n.textContent))n.remove();b.insertAdjacentHTML('afterbegin',MENU81.replace('<svg','<svg class="m81"'));}}
setInterval(menuIco81,1000);
/* saat hapı: ml17'nin altına */
const HD81={t:0,pos:''};
XTICK.push(()=>{const n=performance.now();if(n<HD81.t||MODE!=='play')return;HD81.t=n+1000;if(document.body.classList.contains('hud-pc')||document.body.classList.contains('hud-mob'))return;const t=document.getElementById('tl77'),m=document.getElementById('mmw');if(!t||!m)return;
 const r=m.getBoundingClientRect(),l=document.getElementById('ml17');const lr=l?l.getBoundingClientRect():null;
 const top=Math.round(lr&&lr.height?Math.max(r.top,lr.bottom+3):r.top+2),right=Math.round(innerWidth-r.left+4);
 /* V3-19: dar dikeyde süre etiketi sol üst sayaçlara (#xhud2) ve can satırına (#pst10) biniyordu → onların altına iner */
 let tp=top;const tw=t.offsetWidth||70,tl=innerWidth-right-tw;for(const id of ['xhud2','pst10']){const xh=document.getElementById(id);if(!xh)continue;const xr=xh.getBoundingClientRect();if(xr.width&&xr.height&&tl<xr.right+4&&innerWidth-right>xr.left&&tp<xr.bottom+2&&tp+16>xr.top)tp=Math.round(xr.bottom+4);}
 const p=tp+','+right;
 if(p!==HD81.pos){HD81.pos=p;t.style.top=tp+'px';t.style.right=right+'px';}});



/* sınıf seçimi vitrini: kamera geri + 3/4 açı (baş kesilmesin, tüm boy + üst boşluk). Son söz render öncesi, yalnız create'te. */
{const _r=renderer.render;renderer.render=function(sc,cam){try{if(MODE==='create'&&!window.CR150&&cam===camera&&P&&P.rig&&!document.body.classList.contains('smp26')){
 const ph=innerHeight<500,d=ph?6.4:6.6;camera.position.set(30.2+d*.18,ph?1.7:1.8,33.4+d*.98);camera.lookAt(30.2+(ph?.05:.12),ph?1.0:.97,33.4);
 P.rig.yaw.rotation.y=-.52+CRV34.off+Math.sin(T*.55)*.08;}}catch(e){}return _r.apply(this,arguments);};}
/* yatay mobil can/ruh kümesi (tasarım "vitals-cluster"): etiket + sayı üstte, 4 px ince çubuk; yalnız değişince yazılır */
const VT81={t:0,s:'',l:''};
XTICK.push(()=>{const n=performance.now();if(n<VT81.t||MODE!=='play'||!P||typeof ST==='undefined')return;VT81.t=n+200;const d=document.getElementById('pst10');if(!d)return;
 const h=d.querySelector('.hp'),m=d.querySelector('.mp');if(!h||!m)return;const res=(CLASSES[P.cls]||{}).res||'';const l=T76('can81')+'|'+(res||T76('ruh81'));
 if(l!==VT81.l){VT81.l=l;h.dataset.l=T76('can81');m.dataset.l=res?res.charAt(0).toUpperCase()+res.slice(1):T76('ruh81');}
 const s=Math.round(P.mp)+'/'+Math.round(ST.maxMp||0);if(s!==VT81.s){VT81.s=s;const b=m.querySelector('b');if(b)b.textContent=s;}});
Object.assign(T76D,{can81:['Can','Life'],ruh81:['Ruh','Soul']});
