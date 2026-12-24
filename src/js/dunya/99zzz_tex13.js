/* ================= Alfa 1.2+ · Doku yayılımı (Emre'nin son 10 sayfası: assets/tex/n*_*, fx_*)
   • Sahne eşyaları: ahşap, koyu ahşap, taş, koyu taş, metal
   • Düşman ve NPC gövdeleri iskelet türüne göre: insan (kumaş/deri + ten; çürümüş: solgun ten), iskelet (kemik), hayvan (kürk / pul),
     golem (volkanik kaya), cübbeli (koyu kumaş); kahramanlar hMat üzerinden (99zzz_tex12 TX12.kind)
   • Silahlar: metal kısım çelik (nadirde şam çeliği), ahşap/deri kısım sap sargısı
   • Su: dalga yansıması dokusu, yavaş akış
   Doku rengi malzeme rengiyle çarpılır; ortalama parlaklık telafi edilir → sınıf/düşman renkleri korunur, yalnız yüzey dokusu gelir. ================= */
function tx13(m,n,keepCol){if(!m||!n||m.transparent||m.userData.tx13)return;m.userData.tx13=1;txSet12(m,n);
 if(!keepCol&&m.color){const A=TX12.avg[n];const l=A?(A[0]*.3+A[1]*.59+A[2]*.11):.55;m.color.multiplyScalar(clamp(.6/Math.max(.2,l),.8,2.2));}}
/* ---- sahne eşyaları ---- */
{const _pm=propMats;propMats=function(){const M=_pm.apply(this,arguments);try{if(TX12.on&&M&&!M.tx13){M.tx13=1;txSet12(M.wood,'em_wood');txSet12(M.woodD,'nh_wood_0');txSet12(M.stone,'nw_stone_1');txSet12(M.stoneD,'nf_slate_0');txSet12(M.metal,'ni_hammer_1');}}catch(e){}return M;};}
/* ---- düşman ve NPC gövdeleri ---- */
const RIGT13={hum:['ni_cloth_0','nc_skin_0'],robe:['ni_cloth_1','nc_skin_1'],skel:['nc_bone_0','nc_bone_1'],beast:['nc_fur_0','nc_fur_1'],golem:['nf_volc_0','nf_crack_0']};
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);try{if(!TX12.on||!r||!o||o.hero||r.hero)return r;let T=RIGT13[o.rig];if(!T)return r;
  if(o.rig==='hum'&&o.pose==='zombie')T=['ni_leather_1','nc_pale_0'];if(o.rig==='beast'&&(o.tusks||o.antlers)===undefined&&hash2((o.col|0)&4095,7,3)<.35)T=['nc_scale_0','nc_scale_1'];
  const M=r.mats||[];if(M[0])tx13(M[0],T[0]);if(M[1]&&M[1]!==M[0])tx13(M[1],T[1]);if(M[2])tx13(M[2],o.rig==='skel'?'nc_bone_1':'ni_leather_0');}catch(e){}return r;};}
/* ---- silahlar ---- */
{const _sw=setWeapon;setWeapon=function(r,m,col){const x=_sw.apply(this,arguments);try{if(!TX12.on||!r||!r.weapon)return x;r.weapon.traverse(o=>{const mt=o.material;if(!o.isMesh||!mt||Array.isArray(mt)||mt.transparent||mt.isMeshBasicMaterial)return;
  const metal=(mt.metalness||0)>=.4||(mt.color&&Math.abs(mt.color.r-mt.color.b)<.08&&mt.color.r>.35);tx13(mt,metal?(hash2((col|0)&4095,3,1)<.3?'nh_damask_0':(hash2((col|0)&4095,5,2)<.5?'nh_steel_0':'nh_steel_1')):(mt.color&&mt.color.r>mt.color.b*1.4?'nh_wrap_0':'nh_wood_0'),true);});}catch(e){}return x;};}
/* ---- su ---- */
const WTR13={L:new Set(),zones:new Map(),owned:new WeakSet()};
function waterOwn13(z,t){let a=WTR13.zones.get(z);if(!a){a=new Set();WTR13.zones.set(z,a);}a.add(t);WTR13.L.add(t);}
function water13(z){if(!z||!z.group||typeof TEX==='undefined'||!TEX.water||(!TX12.on&&!WTR13.L.size))return;z.group.traverse(o=>{const m=o.material;if(!o.isMesh||!m||!m.map)return;
 if(WTR13.owned.has(m.map)){waterOwn13(z,m.map);return;}
 if(!TX12.on||m.userData.w13||m.map.image!==TEX.water.image)return;
 const t=GORSEL744.doku('assets/tex/fx_water_0_diff.webp');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.copy(m.map.repeat).multiplyScalar(.5);t.encoding=THREE.sRGBEncoding;/* waterFree13 owns this texture even before the image arrives. */t.userData.cache12=1;m.map=t;m.color.setHex(0x9cc4c0);m.needsUpdate=true;m.userData.w13=1;WTR13.owned.add(t);waterOwn13(z,t);});}
{const _sz=switchZone;switchZone=function(z,p){const r=_sz.apply(this,arguments);try{water13(z);}catch(e){}return r;};}
// Park edilmiş kale ve zindanın suyu eski hızında kalır. Yalnız kapanmış bölgenin
// animasyon/GPU sahibi kalkar; 40 kayıt sınırı canlı suyu donduramaz.
function waterFree13(z){if(z===TOWN||z===Z||z===DZ)return;const a=WTR13.zones.get(z);if(!a)return;WTR13.zones.delete(z);
 for(const t of a){let live=false;for(const other of WTR13.zones.values())if(other.has(t)){live=true;break;}if(!live){WTR13.L.delete(t);t.dispose();}}}
{const _dz=disposeZone;disposeZone=function(z){const r=_dz.apply(this,arguments);if(z&&z!==TOWN&&WTR13.zones.has(z))setTimeout(()=>waterFree13(z),1200);return r;};}
XTICK.push(dt=>{for(const t of WTR13.L){t.offset.x+=dt*.012;t.offset.y+=dt*.007;}});
