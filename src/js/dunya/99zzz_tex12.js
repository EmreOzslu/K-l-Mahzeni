/* ================= Alfa 1.2+ · Emre'nin doku paketleri (assets/tex/em_*: renk + türetilmiş normal + pürüzlülük, döşenebilir)
   Zindan zemin/duvar (bölgeye göre), Kül Kalesi zemini ve çatıları, açık dünya toprağı (yöne göre), kahraman kumaşı/pelerini/derisi/zincir zırhı.
   Önceden gerçek dokular yalnız Orta/Yüksek kalitede yükleniyordu; telefonlar Düşük'e düştüğü için hiç doku görmüyordu.
   Artık her kalitede renk haritası uygulanır; normal/pürüzlülük Orta ve üstünde. ================= */
const TX12={on:SET.tex12!==false,
 /* bölge: [zemin, zemin lekesi, duvar, duvar lekesi] — lekeler ton eşlenip yumuşak, seyrek karışır */
 /* bölge: [zemin (1K gerçek PBR), zemin lekesi, duvar (1K), duvar lekesi] — lekeler ton eşlenip yumuşak, seyrek karışır */
 dun:{0:['monastery_stone_floor','em_crackstone','medieval_blocks_05','nw_dbrick_0'],1:['mossy_cobblestone','em_mossflag','old_stone_wall','em_ruinbrick'],2:['forest_ground_04','em_leaves','dark_rock','sx_cave_0'],
  3:['burned_ground_01','em_lavarock','castle_wall_varriation','nw_brick_0'],4:['monastery_stone_floor','nf_mosaic_0','medieval_wall_02','sx_castle_wall_1'],town:['tw_cobble','tw_flag_0','castle_wall_varriation','nw_stone_1']},
 world:{bozkir:['grass_path_3','nf_dirt_0','dark_rock','em_cliff'],kuzey:['burned_ground_01','nf_volc_1','dark_rock','sx_rock_face_0'],dogu:['dirt_floor','nf_clay_0','dark_rock','em_caverock'],bati:['brown_mud_leaves_01','nf_leaves_0','dark_rock','em_cliff']},
 kind:{cloth:'rough_linen',velvet:'velour_velvet',wool:'wool_boucle',burlap:'hessian_230',leather:'brown_leather',leather2:'fabric_leather_01',pants:'fabric_leather_02',chain:'ni_chain_0',fur:'nc_fur_0',plate:'metal_plate',rust:'rusty_metal_02',skin:'nc_skin_0'},
 avg:{"tw_brick":[0.269, 0.257, 0.245],"tw_cobble":[0.261, 0.256, 0.243],"tw_flag_0":[0.268, 0.262, 0.255],"tw_flag_1":[0.266, 0.254, 0.24],"bark_brown_02":[0.372,0.337,0.249],"brown_leather":[0.704,0.704,0.704],"brown_mud_leaves_01":[0.396,0.329,0.2],"burned_ground_01":[0.384,0.336,0.285],"castle_wall_varriation":[0.536,0.5,0.417],"cobblestone_floor_04":[0.541,0.492,0.383],"dark_rock":[0.128,0.111,0.093],"dirt_floor":[0.715,0.549,0.39],"dirty_carpet":[0.699,0.699,0.699],"em_ash":[0.36,0.359,0.391],"em_ashember":[0.366,0.361,0.383],"em_autumn":[0.5,0.34,0.264],"em_brick":[0.4,0.37,0.34],"em_caverock":[0.369,0.371,0.358],"em_chain":[0.499,0.484,0.475],"em_cliff":[0.432,0.369,0.31],"em_clothblack":[0.595,0.586,0.59],"em_clothgreen":[0.608,0.601,0.57],"em_clothred":[0.692,0.547,0.55],"em_cobble":[0.38,0.368,0.364],"em_cracked":[0.407,0.37,0.336],"em_crackstone":[0.377,0.369,0.365],"em_damask":[0.697,0.555,0.53],"em_drygrass":[0.427,0.37,0.314],"em_emberrock":[0.41,0.344,0.353],"em_fur":[0.614,0.583,0.565],"em_gravel":[0.395,0.369,0.343],"em_lavarock":[0.398,0.352,0.359],"em_leather":[0.648,0.586,0.555],"em_leaves":[0.422,0.362,0.312],"em_linen":[0.636,0.589,0.574],"em_moss":[0.42,0.419,0.256],"em_mossflag":[0.393,0.396,0.323],"em_mud":[0.415,0.368,0.329],"em_mudtrack":[0.405,0.37,0.337],"em_pebble":[0.368,0.368,0.367],"em_roof":[0.366,0.366,0.379],"em_ruinbrick":[0.409,0.365,0.337],"em_runepanel":[0.39,0.374,0.348],"em_slate":[0.368,0.368,0.374],"em_straps":[0.616,0.57,0.554],"em_swamp":[0.384,0.388,0.337],"em_wetrock":[0.367,0.368,0.356],"em_wood":[0.479,0.353,0.28],"fabric_leather_01":[0.664,0.664,0.664],"fabric_leather_02":[0.689,0.689,0.689],"forest_ground_04":[0.417,0.353,0.265],"fx_blood_0":[0.161,0.058,0.061],"fx_blood_1":[0.128,0.051,0.052],"fx_bolt_0":[0.193,0.226,0.257],"fx_ember_0":[0.147,0.11,0.078],"fx_frost_0":[0.447,0.5,0.534],"fx_frost_1":[0.556,0.604,0.623],"fx_poison_0":[0.231,0.271,0.201],"fx_rune_0":[0.212,0.224,0.239],"fx_smoke_0":[0.163,0.161,0.154],"fx_water_0":[0.1,0.154,0.172],"grass_path_3":[0.45,0.406,0.3],"hessian_230":[0.735,0.735,0.735],"leafy_grass":[0.592,0.516,0.349],"medieval_blocks_05":[0.632,0.513,0.382],"medieval_wall_02":[0.387,0.338,0.27],"medieval_wood":[0.451,0.407,0.362],"metal_plate_02":[0.5,0.5,0.5],"metal_plate":[0.611,0.611,0.611],"monastery_stone_floor":[0.398,0.336,0.279],"mossy_cobblestone":[0.466,0.423,0.298],"nc_bone_0":[0.489,0.464,0.43],"nc_bone_1":[0.502,0.465,0.416],"nc_fur_0":[0.586,0.582,0.574],"nc_fur_1":[0.586,0.577,0.566],"nc_pale_0":[0.467,0.47,0.446],"nc_pale_1":[0.468,0.467,0.448],"nc_scale_0":[0.596,0.586,0.569],"nc_scale_1":[0.606,0.59,0.56],"nc_skin_0":[0.622,0.581,0.557],"nc_skin_1":[0.632,0.579,0.549],"nf_ashsnow_0":[0.471,0.459,0.453],"nf_ashsnow_1":[0.468,0.458,0.457],"nf_clay_0":[0.514,0.456,0.413],"nf_clay_1":[0.522,0.454,0.406],"nf_cobble_0":[0.495,0.465,0.422],"nf_cobble_1":[0.492,0.464,0.426],"nf_crack_0":[0.465,0.46,0.458],"nf_crack_1":[0.465,0.46,0.456],"nf_dirt_0":[0.484,0.462,0.436],"nf_dirt_1":[0.484,0.462,0.437],"nf_flag_0":[0.473,0.463,0.446],"nf_flag_1":[0.47,0.464,0.451],"nf_forest_0":[0.483,0.456,0.436],"nf_forest_1":[0.516,0.453,0.403],"nf_grass_0":[0.497,0.467,0.414],"nf_grass_1":[0.514,0.466,0.401],"nf_gravel_0":[0.477,0.457,0.444],"nf_gravel_1":[0.485,0.457,0.435],"nf_leaves_0":[0.501,0.455,0.421],"nf_leaves_1":[0.497,0.458,0.427],"nf_mosaic_0":[0.495,0.466,0.419],"nf_mosaic_1":[0.49,0.466,0.427],"nf_moss_0":[0.502,0.49,0.39],"nf_moss_1":[0.492,0.475,0.409],"nf_mud_0":[0.478,0.464,0.44],"nf_mud_1":[0.477,0.465,0.418],"nf_packed_0":[0.488,0.46,0.434],"nf_packed_1":[0.491,0.46,0.432],"nf_pebble_0":[0.468,0.465,0.433],"nf_pebble_1":[0.478,0.468,0.426],"nf_sand_0":[0.474,0.468,0.44],"nf_sand_1":[0.48,0.466,0.436],"nf_slate_0":[0.459,0.459,0.463],"nf_slate_1":[0.457,0.456,0.469],"nf_volc_0":[0.466,0.456,0.459],"nf_volc_1":[0.451,0.446,0.48],"nh_damask_0":[0.581,0.577,0.571],"nh_steel_0":[0.582,0.583,0.589],"nh_steel_1":[0.588,0.587,0.585],"nh_wood_0":[0.497,0.46,0.422],"nh_wrap_0":[0.551,0.457,0.375],"ni_chain_0":[0.552,0.543,0.534],"ni_cloth_0":[0.578,0.577,0.59],"ni_cloth_1":[0.576,0.576,0.576],"ni_hammer_0":[0.585,0.583,0.582],"ni_hammer_1":[0.586,0.583,0.58],"ni_leather_0":[0.604,0.583,0.57],"ni_leather_1":[0.591,0.587,0.58],"np_door_0":[0.492,0.46,0.431],"np_pillar_0":[0.471,0.463,0.448],"nr_slate_0":[0.459,0.458,0.466],"nr_slate_1":[0.494,0.461,0.426],"nr_wood_0":[0.505,0.464,0.413],"nr_wood_1":[0.488,0.465,0.429],"nw_brick_0":[0.516,0.467,0.399],"nw_brick_1":[0.504,0.47,0.408],"nw_dbrick_0":[0.48,0.475,0.428],"nw_dbrick_1":[0.482,0.471,0.426],"nw_stone_0":[0.467,0.469,0.445],"nw_stone_1":[0.472,0.471,0.439],"old_planks_02":[0.382,0.333,0.277],"old_stone_wall":[0.528,0.466,0.388],"rough_linen":[0.667,0.667,0.667],"rusty_metal_02":[0.642,0.642,0.642],"rusty_metal_04":[0.46,0.46,0.46],"rusty_metal":[0.593,0.593,0.593],"sx_bark_0":[0.416,0.368,0.328],"sx_bark_1":[0.428,0.368,0.316],"sx_brick_ruin_0":[0.537,0.476,0.417],"sx_brick_ruin_1":[0.53,0.473,0.423],"sx_burlap_0":[0.457,0.466,0.479],"sx_burlap_1":[0.557,0.473,0.374],"sx_castle_wall_0":[0.52,0.476,0.433],"sx_castle_wall_1":[0.522,0.479,0.429],"sx_cave_0":[0.529,0.487,0.395],"sx_cave_1":[0.505,0.474,0.436],"sx_cliff_0":[0.529,0.478,0.422],"sx_cliff_1":[0.523,0.476,0.43],"sx_cloth_dark_0":[0.263,0.263,0.291],"sx_cloth_dark_1":[0.276,0.279,0.261],"sx_drape_0":[0.457,0.437,0.418],"sx_drape_1":[0.462,0.438,0.411],"sx_dun_wall_0":[0.5,0.49,0.427],"sx_dun_wall_1":[0.531,0.502,0.396],"sx_floor_ash_0":[0.327,0.326,0.329],"sx_floor_ash_1":[0.323,0.32,0.339],"sx_floor_cobble_0":[0.506,0.476,0.447],"sx_floor_cobble_1":[0.496,0.476,0.457],"sx_floor_flag_0":[0.481,0.475,0.475],"sx_floor_flag_1":[0.485,0.476,0.473],"sx_floor_moss_0":[0.389,0.387,0.394],"sx_floor_moss_1":[0.39,0.388,0.393],"sx_floor_soil_0":[0.42,0.352,0.304],"sx_floor_soil_1":[0.406,0.342,0.304],"sx_iron_0":[0.468,0.43,0.391],"sx_iron_1":[0.444,0.43,0.414],"sx_knit_0":[0.474,0.43,0.384],"sx_knit_1":[0.475,0.429,0.384],"sx_leather_0":[0.406,0.362,0.344],"sx_leather_1":[0.415,0.364,0.333],"sx_linen_0":[0.273,0.273,0.272],"sx_linen_1":[0.286,0.275,0.257],"sx_plate_0":[0.519,0.46,0.427],"sx_plate_1":[0.484,0.469,0.452],"sx_rock_face_0":[0.513,0.472,0.439],"sx_rock_face_1":[0.552,0.475,0.402],"sx_scratch_0":[0.456,0.458,0.469],"sx_scratch_1":[0.469,0.456,0.438],"sx_verdigris_0":[0.525,0.453,0.369],"sx_verdigris_1":[0.458,0.447,0.429],"sx_wall_block_0":[0.528,0.478,0.424],"sx_wall_block_1":[0.525,0.478,0.427],"sx_wall_stone_0":[0.525,0.477,0.428],"sx_wall_stone_1":[0.52,0.478,0.433],"sx_wood_0":[0.491,0.423,0.375],"sx_wood_1":[0.531,0.423,0.338],"velour_velvet":[0.751,0.751,0.751],"wool_boucle":[0.677,0.677,0.677]},
 cur:{}};
/* harita ortam gölgesi: duvar ızgarası bulanıklaştırılıp dokuya yazılır → zemin duvar diplerinde ve köşelerde koyulaşır */
TX12.gao={value:null};TX12.shade613={value:0};TX12.q={value:(LOW||SET.q==='low')?0:(HIGH?1:.5)};TX12.qb=TX12.q.value;/* 60 FPS şiarı: 0 tek örnek · .5 yalnız renk stokastik · 1 tam (leke+detay+stokastik normal); FPS yöneticisi (69_fps) kademeyi düşürür */TX12.gsz={value:new THREE.Vector2(1,1)};
function gao13(z){if(!z||!z.grid||!z.W)return null;if(z.gao13)return z.gao13;const W=z.W,H=z.H;let a=new Float32Array(W*H),b=new Float32Array(W*H);for(let k=0;k<W*H;k++)a[k]=z.grid[k]!==0?1:0;
 // Same nine terms, row-major addition order and Float32 rounding after each pass.
 // Only border pixels need out-of-range checks; reuse the two scratch buffers.
 const inner=Number.isInteger(W)&&Number.isInteger(H)&&W>=3;
 const edge=(x,y)=>{let s=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=W||Y>=H){s+=1;continue;}s+=a[Y*W+X];}return s/9;};
 for(let it=0;it<3;it++){for(let y=0;y<H;y++){const row=y*W;
  if(!inner||y===0||y===H-1){for(let x=0;x<W;x++)b[row+x]=edge(x,y);continue;}
  b[row]=edge(0,y);for(let x=1;x<W-1;x++){const k=row+x,u=k-W,l=k+W;
   b[k]=(a[u-1]+a[u]+a[u+1]+a[k-1]+a[k]+a[k+1]+a[l-1]+a[l]+a[l+1])/9;}
  b[row+W-1]=edge(W-1,y);
 }const tmp=a;a=b;b=tmp;}
 // Keep wall-side occlusion during bilinear filtering, without shading open pits.
 const d=new Uint8Array(W*H*4),dungeon=z.kind==='dungeon';
 for(let k=0;k<W*H;k++){
  const v=z.grid[k]!==0?(dungeon&&z.grid[k]===1?255:0):Math.min(255,Math.round(Math.min(1,a[k]*1.35)*255));d[k*4]=d[k*4+1]=d[k*4+2]=v;d[k*4+3]=255;}
 const t=new THREE.DataTexture(d,W,H,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;t.userData={W,H};return z.gao13=t;}
(function(){const d=new Uint8Array([0,0,0,255]);const t=new THREE.DataTexture(d,1,1,THREE.RGBAFormat);t.needsUpdate=true;TX12.gao.value=t;})();
/* ton eşleme: lekenin ortalama rengi ana dokuya çekilir → cırtlak/karo geçiş olmaz (bilinmeyen doku: nötr) */
function tone13(a,b){const A=TX12.avg[a],B=TX12.avg[b];if(!A||!B)return[1,1,1];return[0,1,2].map(i=>clamp(A[i]/Math.max(.03,B[i]),.5,2));}
function txFull12(){return !LOW&&SET.q!=='low';}
function txSet12(m,n,tint){if(!m||!n)return;try{m.map=pbr(n,'diff');if(txFull12()){m.normalMap=pbr(n,'nor');if(m.normalScale)m.normalScale.set(1.1,1.1);if(m.isMeshStandardMaterial){m.roughnessMap=pbr(n,'rough');m.roughness=1;}}m.bumpMap=null;m.needsUpdate=true;}catch(e){}}
function txZone12(z){if(!TX12.on||!z)return;const key=z.kind==='town'?'town':z.act;let L=TX12.dun[key];if(z.world)L=TX12.world[z.dir10||'bozkir']||L;if(!L)return;const M=actMats(key);const sig=L.join();if(TX12.cur[key]===sig)return;TX12.cur[key]=sig;
 const tf=z.kind==='town'?.46:z.world?.75:.72;txSet12(M.floor[0],L[0]);txSet12(M.floor[1],L[0]);txSet12(M.wall,L[2]);txSet12(M.cap,L[2]);TX12.cur.L=L;
 const ds=z.kind==='town'?.82:.55;for(const m of[M.floor[0],M.floor[1]])if(m&&m.color){const c=m.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,ds)*tf,lerp(c.g/mx,1,ds)*tf,lerp(c.b/mx,1,ds)*tf);if(z.kind==='town'&&m.normalScale)m.userData.ns13=1;}
 if(M.wall&&M.wall.color){const c=M.wall.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.72)*.56,lerp(c.g/mx,1,.72)*.56,lerp(c.b/mx,1,.72)*.56);}
 /* çatılar (Kül Kalesi evleri ve köy/şehir katları): arduvaz kiremit */if(z.group){const rm=new Set();z.group.traverse(o=>{const g=o.geometry;if(o.isMesh&&g&&g.parameters&&g.parameters.radialSegments===4&&g.type==='ConeGeometry'&&o.material&&!rm.has(o.material)){rm.add(o.material);txSet12(o.material,rm.size%2?'nr_slate_0':'nr_wood_0');}});}}
{const _sz=switchZone;switchZone=function(z,p){try{txZone12(z);}catch(e){console.warn('tex12',e);}return _sz.apply(this,arguments);};}
setTimeout(()=>{try{if(Z)txZone12(Z);if(TOWN)txZone12(TOWN);}catch(e){}},0);
/* kahraman malzemeleri: Düşük kalitede de doku; zincir gömlek artık zincir örgüsü (eskiden dokusuzdu); kumaşlar nötr gri → sınıf/pelerin rengi aynen uygulanır */
{const _hm=hMat;hMat=function(kind,col,o){const m=_hm.apply(this,arguments);try{if(!TX12.on||!m)return m;const t=TX12.kind[kind];if(t){txSet12(m,t);if(/^n[ich]_/.test(t)&&!/hammer|steel|chain/.test(t)&&m.color&&!m.userData.cb13){m.userData.cb13=1;m.color.multiplyScalar(1.45);}if(kind==='chain'&&m.isMeshStandardMaterial){m.metalness=.7;m.roughness=.45;m.roughnessMap=null;}}
  else if(LOW&&(kind==='plate'||kind==='rust')&&!m.map){m.map=pbr(kind==='rust'?'metal_plate_02':'metal_plate','diff');m.needsUpdate=true;}}catch(e){}return m;};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Çizim dokular (zemin, duvar, kumaş) <button class="btn sm" data-tx12="1">${TX12.on?'Açık':'Kapalı'}</button></div><small style="opacity:.7">Yeniden açılışta tam uygulanır.</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tx12]');if(!b)return;TX12.on=!TX12.on;SET.tex12=TX12.on;saveSet();b.textContent=TX12.on?'Açık':'Kapalı';});
/* ---------- zemin/duvar tekrarını kır: dünya-uzayı UV + doku bombalama ----------
   Eskiden her 1×1 karo dokunun tamamını baştan gösteriyordu → belirgin ızgara. Şimdi:
   • UV dünya konumundan (yatay yüz xz, dikey yüz xy/zy) → doku karolar ve duvarlar boyunca kesintisiz akar
   • aynı doku 2. kez döndürülmüş + farklı ölçekte örneklenir, alçak frekanslı gürültüyle karıştırılır → desen tekrarı gözden kaybolur
   • geniş ölçekli ton/parlaklık değişimi (lekeler, aşınma) → büyük alanlar tekdüze görünmez */
const WUV12=new WeakSet();
/* stokastik döşeme: her doku hücresi 4 yön × 2 ayna = 8 temel varyant + rastgele kaydırma (sonsuz çeşit); 4 komşu hücre yumuşak karışır.
   Normal/pürüzlülük aynı dönüşümle örneklenir, normal yönü döndürmeye göre geri çevrilir → ışık ve gölge de tekrar etmez.
   Bölgenin 2. zemin dokusu geniş ölçekli gürültüyle araya karışır; derz/çatlak boşlukları koyulaşır (boşluk gölgesi). */
const WUVN12=`uniform float uQ12;uniform sampler2D map2_12;uniform float uM2_12;uniform vec3 uT12;uniform float uAO12;varying float vY12;uniform sampler2D uGAO12;uniform vec2 uGS12;uniform float uFl12;uniform float uShade613;uniform float uR12;uniform vec2 uC12;uniform sampler2D map3_12,nor2_12,nor3_12;float WA12=1.,WB12=0.,WC12=0.;
/* sinüssüz karma: piksel başına ~70 sin() gidiyordu */float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec4 hh12(vec2 p){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099));q+=dot(q,q.wzxy+33.33);return fract((q.xxyz+q.yzzw)*q.zywx);}
float n12(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),u.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),u.x),u.y);}
mat2 rot12(float h){float k=floor(h*4.);float c=k<.5?1.:(k<1.5?0.:(k<2.5?-1.:0.));float s=k<.5?0.:(k<1.5?1.:(k<2.5?0.:-1.));return mat2(c,s,-s,c);}
#if __VERSION__>=300
#define TS12(t,u,gx,gy) textureGrad(t,u,gx,gy)
#else
#define TS12(t,u,gx,gy) texture2D(t,u)
#endif
vec2 GX12,GY12;
void stInit12(vec2 uv){
#if __VERSION__>=300 || defined(GL_OES_standard_derivatives)
 GX12=dFdx(uv);GY12=dFdy(uv);
#else
 GX12=vec2(0.);GY12=vec2(0.);
#endif
}
vec4 st12(sampler2D t,vec2 uv){if(uQ12<.25)return texture2D(t,uv);if(uQ12<.75){vec2 u2=mat2(.8,.6,-.6,.8)*uv*.77+vec2(.37,.61);return mix(texture2D(t,uv),texture2D(t,u2),smoothstep(.3,.7,n12(uv*.21+u2*.07)));}vec2 ip=floor(uv),w=smoothstep(.27,.73,fract(uv));vec4 o=vec4(0.);
 /* ağırlığı sıfır olan komşu hücre okunmaz: hücrenin ortasında 4 yerine 1, kenarında 2 okuma */
 for(int j=0;j<2;j++)for(int i=0;i<2;i++){float ww=(i==0?1.-w.x:w.x)*(j==0?1.-w.y:w.y);if(ww<.004)continue;vec2 c=ip+vec2(float(i),float(j));vec4 h=hh12(c);mat2 R=rot12(h.x);vec2 fl=h.y>.5?vec2(-1.,1.):vec2(1.);
  o+=TS12(t,R*(uv*fl)+h.zw,R*(GX12*fl),R*(GY12*fl))*ww;}return o;}
vec3 st12N(sampler2D t,vec2 uv){
#ifdef LITE12
return texture2D(t,uv).xyz*2.-1.;
#endif
if(uQ12<.75)return texture2D(t,uv).xyz*2.-1.;vec2 ip=floor(uv),w=smoothstep(.27,.73,fract(uv));vec3 o=vec3(0.);
 for(int j=0;j<2;j++)for(int i=0;i<2;i++){float ww=(i==0?1.-w.x:w.x)*(j==0?1.-w.y:w.y);if(ww<.004)continue;vec2 c=ip+vec2(float(i),float(j));vec4 h=hh12(c);mat2 R=rot12(h.x);vec2 fl=h.y>.5?vec2(-1.,1.):vec2(1.);
  vec3 n=TS12(t,R*(uv*fl)+h.zw,R*(GX12*fl),R*(GY12*fl)).xyz*2.-1.;n.xy=(n.xy*R)*fl;o+=n*ww;}return normalize(o+vec3(0.,0.,.001));}`;
function wuv12(m,sc,m2,tone,ao){if(!m)return;const ud=m.userData;ud.m2u12=ud.m2u12||{value:null};ud.m2u12.value=m2||m.map;ud.t12=ud.t12||{value:new THREE.Vector3(1,1,1)};if(tone)ud.t12.value.set(tone[0],tone[1],tone[2]);ud.ao12=ud.ao12||{value:0};ud.ao12.value=ao||0;ud.r12=ud.r12||{value:0};ud.c12=ud.c12||{value:new THREE.Vector2(23,19)};ud.m3=ud.m3||{value:m.map};ud.n2=ud.n2||{value:m.normalMap||m.map};ud.n3=ud.n3||{value:m.normalMap||m.map};
 if(WUV12.has(m))return;WUV12.add(m);const prev=m.onBeforeCompile;const U2=ud.m2u12,UT=ud.t12,UA=ud.ao12;
 /* r147: sc/uAO12/uFl12 malzeme uniform değeridir. Standart kancada ilk
    ao modu için ortak GLSL programı. uFl12 derleme anında kurulur:
    aynı malzeme ao modunu değiştirirse eski ayrı anahtar kullanılır.
    LITE12 gerçek kaynak ayrımı, özel önceki kanca eski yol. */
 const stock=String(THREE.REVISION)==='147'&&prev===THREE.Material.prototype.onBeforeCompile&&m.customProgramCacheKey===THREE.Material.prototype.customProgramCacheKey,ilkAO=UA.value>0;
 m.onBeforeCompile=function(sh,r){if(prev&&prev!==THREE.Material.prototype.onBeforeCompile)try{prev.call(this,sh,r);}catch(e){}
  sh.uniforms.uS12={value:sc};sh.uniforms.uQ12=TX12.q;sh.uniforms.map2_12=U2;sh.uniforms.uM2_12={value:1};sh.uniforms.uT12=UT;sh.uniforms.uAO12=UA;sh.uniforms.uGAO12=TX12.gao;sh.uniforms.uGS12=TX12.gsz;sh.uniforms.uFl12={value:UA.value>0?0:1};sh.uniforms.uShade613=TX12.shade613;sh.uniforms.uR12=ud.r12;sh.uniforms.uC12=ud.c12;sh.uniforms.map3_12=ud.m3;sh.uniforms.nor2_12=ud.n2;sh.uniforms.nor3_12=ud.n3;
  sh.vertexShader=sh.vertexShader.replace('#include <uv_pars_vertex>','#include <uv_pars_vertex>\nuniform float uS12;varying vec2 vW12;varying float vY12;').replace('#include <uv_vertex>',`#include <uv_vertex>
  {vec4 w=vec4(position,1.0);
   #ifdef USE_INSTANCING
   w=instanceMatrix*w;
   #endif
   w=modelMatrix*w;vec3 nw12=normal;
   #ifdef USE_INSTANCING
   nw12=mat3(instanceMatrix)*nw12;
   #endif
   vec3 an=abs(normalize(mat3(modelMatrix)*nw12));/* dünya normali: döndürülmüş kayalarda eksen seçimi kopmaz */vec2 q=an.y>.5?w.xz:(an.x>.5?vec2(w.z,-w.y):vec2(w.x,-w.y));
   #ifdef USE_UV
   vUv=q*uS12;
   #endif
   vW12=w.xz;vY12=w.y;}`);
  /* include'lar açılmadan aranan satırlar bulunamaz: önce ilgili parçaları aç */
  let f0=sh.fragmentShader;for(const k of['map_fragment','normal_fragment_maps','roughnessmap_fragment'])f0=f0.replace('#include <'+k+'>',THREE.ShaderChunk[k]);sh.fragmentShader=f0;
  let f=sh.fragmentShader.replace('#include <uv_pars_fragment>','#include <uv_pars_fragment>\nvarying vec2 vW12;\n'+(TX12.qb<.75?'#define LITE12 1\n':'')+WUVN12);
  f=f.replace('vec4 sampledDiffuseColor = texture2D( map, vUv );',`stInit12(vUv);float m12=0.;
#ifndef LITE12
if(uQ12>.75)m12=smoothstep(.5,.85,n12(vW12*.11)*.6+n12(vW12*.37+5.)*.3+n12(vW12*1.3+9.)*.1)*.7*uM2_12;
#endif

   vec4 sampledDiffuseColor;
   if(uR12<.5){sampledDiffuseColor=st12(map,vUv);if(m12>.02){vec4 l2_12=st12(map2_12,vUv*1.13+vec2(.31,.17));l2_12.rgb*=mix(vec3(1.),uT12,.85);sampledDiffuseColor=mix(sampledDiffuseColor,l2_12,m12);}}
   if(uR12>.5){/* Kül Kalesi bölgeleri: meydan büyük döşeme, bazı mahalleler dikdörtgen taş, sokaklar küçük kaldırım */
    float wob=(n12(vW12*.35)-.5)*2.2;WB12=1.-smoothstep(8.5,12.,length(vW12-uC12)+wob);
    WC12=smoothstep(.46,.58,n12(vW12*.075+3.7)*.8+n12(vW12*.3)*.2)*(1.-WB12);WA12=1.-WB12-WC12;
    sampledDiffuseColor=vec4(0.);if(WA12>.002)sampledDiffuseColor+=st12(map,vUv)*WA12;if(WB12>.002)sampledDiffuseColor+=st12(map2_12,vUv*.85+vec2(.21,.63))*WB12;if(WC12>.002)sampledDiffuseColor+=st12(map3_12,vUv*.9+vec2(.57,.11))*WC12;}
   {float lm=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11));sampledDiffuseColor.rgb*=mix(.55,1.,smoothstep(.015,.22,lm));}
   
#ifndef LITE12
if(uQ12>.75){float lm0=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11));float dl=dot(texture2D(map,mat2(.8,.6,-.6,.8)*vUv*3.3+vec2(.17,.43)).rgb,vec3(.3,.59,.11));sampledDiffuseColor.rgb*=clamp(1.+(dl-lm0)*.38,.75,1.25);}
#endif

   if(uFl12>.5){
    vec4 field524=texture2D(uGAO12,vW12/uGS12);
    float ga=field524.r;sampledDiffuseColor.rgb*=mix(1.,.42,ga*ga*(3.-2.*ga));
    // Alpha 255 marks a legacy/neutral AO texture. GBA otherwise stores linear RGB gain.
    if(field524.a<.999){
     sampledDiffuseColor.rgb*=field524.gba*(255./128.);
     // Read detail only where the stone is already shaded; no new texture sample or light.
     if(uShade613>0.){
      float y613=dot(sampledDiffuseColor.rgb,vec3(.2126,.7152,.0722));
      float mask613=(1.-smoothstep(.047,.185,y613))*smoothstep(.003,.039,y613);
      sampledDiffuseColor.rgb*=1.+uShade613*mask613;
     }
    }
   }
   sampledDiffuseColor.rgb*=mix(.84,1.08,n12(vW12*.09+7.3))*mix(.94,1.04,n12(vW12*.55+3.1));
   sampledDiffuseColor.rgb*=mix(1.,mix(.55,1.,smoothstep(.0,1.3,vY12)),uAO12);
   if(uAO12>0.)sampledDiffuseColor.rgb*=.82;`);
  f=f.replace('vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;','vec3 mapN=vec3(0.,0.,.001);if(uR12>.5){if(WA12>.002)mapN+=st12N(normalMap,vUv)*WA12;if(WB12>.002)mapN+=st12N(nor2_12,vUv*.85+vec2(.21,.63))*WB12;if(WC12>.002)mapN+=st12N(nor3_12,vUv*.9+vec2(.57,.11))*WC12;mapN=normalize(mapN);}else mapN=st12N(normalMap,vUv);');
  f=f.replace('#include <color_fragment>','#include <color_fragment>\n if(uAO12>0.){float lw=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(lw),diffuseColor.rgb,.5);}');
  sh.fragmentShader=f;};
 m.customProgramCacheKey=function(){return(stock&&(UA.value>0)===ilkAO?'wuv18_shared':'wuv18_'+sc+(UA.value>0?'w':'f'))+(TX12.qb<.75?'L':'');};if(m.normalScale)m.normalScale.set(m.userData.ns13?2:1.3,m.userData.ns13?2:1.3);m.needsUpdate=true;}
{const _tz=txZone12;txZone12=function(z){const r=_tz.apply(this,arguments);try{if(!TX12.on||!z)return r;const M=actMats(z.kind==='town'?'town':z.act);
  const key=z.kind==='town'?'town':z.act;let L=TX12.dun[key];if(z.world)L=TX12.world[z.dir10||'bozkir']||L;try{const g=gao13(z);if(g){TX12.gao.value=g;TX12.gsz.value.set(g.userData.W,g.userData.H);}}catch(e){}if(!L)return r;const f2=pbr(L[1],'diff'),w2=L[3]?pbr(L[3],'diff'):null;
  const ft=tone13(L[0],L[1]);wuv12(M.floor[0],.42,f2,ft,0);wuv12(M.floor[1],.42,f2,ft,0);
  for(const fm of[M.floor[0],M.floor[1]]){const ud=fm.userData;if(z.kind==='town'){ud.r12.value=1;ud.m3.value=pbr('tw_brick','diff');ud.n2.value=pbr('tw_flag_0','nor');ud.n3.value=pbr('tw_brick','nor');ud.c12.value.set(30,26);fm.color.setRGB(.92,.9,.87);if(fm.normalScale)fm.normalScale.set(1.6,1.6);}else ud.r12.value=0;}const wt=tone13(L[2],L[3]);wuv12(M.wall,.5,w2,wt,1);wuv12(M.cap,.5,w2,wt,.001);}catch(e){console.warn('wuv12',e);}return r;};}
setTimeout(()=>{try{if(Z)txZone12(Z);if(TOWN)txZone12(TOWN);}catch(e){}},50);
