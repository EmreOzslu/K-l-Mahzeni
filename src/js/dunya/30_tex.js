/* ================= DOKU DETAY PAKETİ =================
   1K PBR zemin/duvar · orman, kasaba ve dökümhane zemini · ağaç kabuğu · düşmanlarda gerçek kumaş/deri/metal · moloz ve döküntü */
ENVPBR[2]=Object.assign(['forest_ground_04','leafy_grass','old_stone_wall','leafy_grass'],{out:1});
ENVPBR[3]=['burned_ground_01','dark_rock','old_stone_wall','burned_ground_01'];
ENVPBR[1]=['mossy_cobblestone','old_stone_wall','castle_wall_varriation','dirt_floor'];
ENVPBR.town=['cobblestone_floor_04','grass_path_3','medieval_wall_02','mossy_cobblestone'];
/* zemin/duvar: daha keskin filtre */
{const _am3=actMats;actMats=function(a){const M=_am3(a);if(HIGH&&!M._an){M._an=1;let an;for(const m of [M.floor[0],M.floor[1],M.wall]){const map=m&&m.map;if(map){if(an===undefined)an=Math.min(8,renderer.capabilities.getMaxAnisotropy());map.anisotropy=an;}}}return M;};}
/* ağaç gövdesi kabuğu + kaya dokusu */
{const _bt3=buildTiles;buildTiles=function(z){_bt3(z);if(LOW)return;let barkDiff,barkNor;z.group.traverse(o=>{if(!o.isInstancedMesh||!o.geometry)return;const g=o.geometry;
 if(g.type==='CylinderGeometry'&&g.parameters&&Math.abs(g.parameters.radiusTop-.12)<.001){o.material=o.material.clone();o.material.map=barkDiff||(barkDiff=pbr('bark_brown_02','diff'));o.material.normalMap=HIGH||o.material.isMeshPhongMaterial?(barkNor||(barkNor=pbr('bark_brown_02','nor'))):null;o.material.color.setHex(0x9a8a7a);o.material.needsUpdate=true;}});
 if(z.kind==='dungeon'&&!z.world)rubble(z);};}
/* moloz, taş kırıntısı, kemik parçası: duvar diplerine */
function rubble(z){const W=z.W,H=z.H,grid=z.grid,spots=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=y*W+x;if(grid[k]!==0)continue;
 // Retain the four wall contacts with the spot; three fragments reuse them.
 const w=(grid[k+1]===1?1:0)|(grid[k-1]===1?2:0)|(grid[k+W]===1?4:0)|(grid[k-W]===1?8:0);if(w&&hash2(x,y,z.id+5)<.32)spots.push([x,y,w]);}
 if(!spots.length)return;const M=propMats();const n=Math.min(900,spots.length*3);const st=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),M.stone,n);const m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),c=new THREE.Color(),e=new THREE.Euler();let k=0;
 // The complete spot list remains available for the bone picks below.
 for(let j=0;j<spots.length&&k<n;j++){const[x,y,w]=spots[j];for(let i=0;i<3&&k<n;i++){let ox=R(.1,.9),oy=R(.1,.9);
  // Same right, left, down, up RNG call order, including opposing walls.
  if(w&1)ox=R(.7,.95);if(w&2)ox=R(.05,.3);if(w&4)oy=R(.7,.95);if(w&8)oy=R(.05,.3);
  const sc=R(.04,.14);e.set(R(0,3),R(0,3),R(0,3));q.setFromEuler(e);p.set(x+ox,sc*.5,y+oy);s.set(sc,sc*R(.5,.9),sc);m.compose(p,q,s);st.setMatrixAt(k,m);const v=R(.55,.95);c.setRGB(v,v*.96,v*.9);st.setColorAt(k,c);k++;}}
 st.userData.fine12=1;st.count=k;st.instanceColor.needsUpdate=true;z.group.add(st);
 /* kemik kırıntısı */const bn=Math.min(160,Math.floor(spots.length*.4));if(bn){const bi=new THREE.InstancedMesh(new THREE.CylinderGeometry(.018,.022,1,5),M.bone||mkMat(0xd8ccb0),bn);for(let i=0;i<bn;i++){const[x,y]=pick(spots);e.set(Math.PI/2,R(0,6),0);q.setFromEuler(e);p.set(x+R(.15,.85),.02,y+R(.15,.85));s.set(1,R(.12,.3),1);m.compose(p,q,s);bi.setMatrixAt(i,m);c.setRGB(1,1,1);bi.setColorAt(i,c);}bi.userData.fine12=1;z.group.add(bi);}}
/* düşmanlar ve NPC'ler: prosedürel kumaş/deri/metal → gerçek PBR */
const ENTEX={cloth:'rough_linen',leather:'brown_leather',metal:'metal_plate',chain:null,fur:null};
{const _br5=buildRig;buildRig=function(o){const r=_br5(o);if(LOW||(o&&o.hero))return r;try{const done=new Set();r.root.traverse(m=>{const mt=m.material;if(!mt||done.has(mt))return;const map=mt.map;if(!map)return;done.add(mt);
  for(const k in ENTEX){const n=ENTEX[k];if(!n||map!==CHTEX[k])continue;mt.map=pbr(n,'diff');if(mt.isMeshStandardMaterial||mt.isMeshPhongMaterial){mt.normalMap=pbr(n,'nor');mt.bumpMap=null;}mt.needsUpdate=true;break;}});}catch(e){}return r;};}
