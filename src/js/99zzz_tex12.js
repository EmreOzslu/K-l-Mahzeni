/* ================= Alfa 1.2+ · Emre'nin doku paketleri (assets/tex/em_*: renk + türetilmiş normal + pürüzlülük, döşenebilir)
   Zindan zemin/duvar (bölgeye göre), Kül Kalesi zemini ve çatıları, açık dünya toprağı (yöne göre), kahraman kumaşı/pelerini/derisi/zincir zırhı.
   Önceden gerçek dokular yalnız Orta/Yüksek kalitede yükleniyordu; telefonlar Düşük'e düştüğü için hiç doku görmüyordu.
   Artık her kalitede renk haritası uygulanır; normal/pürüzlülük Orta ve üstünde. ================= */
const TX12={on:SET.tex12!==false,
 dun:{0:['em_cobble','em_crackstone','em_brick'],1:['em_mossflag','em_slate','em_ruinbrick'],2:['em_leaves','em_mudtrack','em_caverock'],3:['em_lavarock','em_emberrock','em_caverock'],4:['em_slate','em_crackstone','em_ruinbrick'],town:['em_cobble','em_mossflag','em_brick']},
 world:{bozkir:['em_drygrass','em_mudtrack','em_cliff'],kuzey:['em_ash','em_gravel','em_cliff'],dogu:['em_ashember','em_cracked','em_caverock'],bati:['em_cracked','em_mud','em_cliff']},
 kind:{cloth:'em_linen',velvet:'em_damask',wool:'em_clothblack',burlap:'em_linen',leather:'em_leather',leather2:'em_straps',pants:'em_leather',chain:'em_chain',fur:'em_fur'},
 cur:{}};
function txFull12(){return !LOW&&SET.q!=='low';}
function txSet12(m,n,tint){if(!m||!n)return;try{m.map=pbr(n,'diff');if(txFull12()){m.normalMap=pbr(n,'nor');if(m.normalScale)m.normalScale.set(1.1,1.1);if(m.isMeshStandardMaterial){m.roughnessMap=pbr(n,'rough');m.roughness=1;}}m.bumpMap=null;m.needsUpdate=true;}catch(e){}}
function txZone12(z){if(!TX12.on||!z)return;const key=z.kind==='town'?'town':z.act;let L=TX12.dun[key];if(z.world)L=TX12.world[z.dir10||'bozkir']||L;if(!L)return;const M=actMats(key);const sig=L.join();if(TX12.cur[key]===sig)return;TX12.cur[key]=sig;
 const tf=z.kind==='town'?.7:z.world?.75:.72;txSet12(M.floor[0],L[0]);txSet12(M.floor[1],L[1]||L[0]);txSet12(M.wall,L[2]);txSet12(M.cap,L[2]);
 for(const m of[M.floor[0],M.floor[1]])if(m&&m.color){const c=m.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.55)*tf,lerp(c.g/mx,1,.55)*tf,lerp(c.b/mx,1,.55)*tf);}
 if(M.wall&&M.wall.color){const c=M.wall.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.5)*.8,lerp(c.g/mx,1,.5)*.8,lerp(c.b/mx,1,.5)*.8);}
 /* çatılar (Kül Kalesi evleri ve köy/şehir katları): arduvaz kiremit */if(z.group){const rm=new Set();z.group.traverse(o=>{const g=o.geometry;if(o.isMesh&&g&&g.parameters&&g.parameters.radialSegments===4&&g.type==='ConeGeometry'&&o.material&&!rm.has(o.material)){rm.add(o.material);txSet12(o.material,'em_roof');}});}}
{const _sz=switchZone;switchZone=function(z,p){try{txZone12(z);}catch(e){console.warn('tex12',e);}return _sz.apply(this,arguments);};}
setTimeout(()=>{try{if(Z)txZone12(Z);if(TOWN)txZone12(TOWN);}catch(e){}},0);
/* kahraman malzemeleri: Düşük kalitede de doku; zincir gömlek artık zincir örgüsü (eskiden dokusuzdu); kumaşlar nötr gri → sınıf/pelerin rengi aynen uygulanır */
{const _hm=hMat;hMat=function(kind,col,o){const m=_hm.apply(this,arguments);try{if(!TX12.on||!m)return m;const t=TX12.kind[kind];if(t){txSet12(m,t);if(kind==='chain'&&m.isMeshStandardMaterial){m.metalness=.7;m.roughness=.45;m.roughnessMap=null;}}
  else if(LOW&&(kind==='plate'||kind==='rust')&&!m.map){m.map=pbr(kind==='rust'?'metal_plate_02':'metal_plate','diff');m.needsUpdate=true;}}catch(e){}return m;};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Çizim dokular (zemin, duvar, kumaş) <button class="btn sm" data-tx12="1">${TX12.on?'Açık':'Kapalı'}</button></div><small style="opacity:.7">Yeniden açılışta tam uygulanır.</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tx12]');if(!b)return;TX12.on=!TX12.on;SET.tex12=TX12.on;saveSet();b.textContent=TX12.on?'Açık':'Kapalı';});
