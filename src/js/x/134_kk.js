/* V1-08 · KayKit Dungeon Remastered (CC0) modüler duvar kiti. Zindan/harita duvarı: kutu duvar önce kurulur (çarpışma/görüş/LOW yedeği), parçalar yüklüyse kutular gizlenip
   duvar hücre koşularından (4'lü düz, 2'li yarım, tekli uç, sütun) tür başına TEK InstancedMesh kurulur. Varyantlar hash2 ile (seeded, misafir aynı). Üretim: tools/kaykit.py */
const KK134={names:['wall','wall_cracked','wall_broken','wall_half','wall_endcap','wall_corner','pillar','column'],A:null,tries:0,pend:[],on:false};
const kkM134=new THREE.Matrix4(),kkQ134=new THREE.Quaternion(),kkP134=new THREE.Vector3(),kkS134=new THREE.Vector3(),kkY134=new THREE.Vector3(0,1,0),kkC134=new THREE.Color(),kkN134=new THREE.Matrix4();
function kkOk134(){return (SET.kk===true||/[?&]kk=1/.test(location.search))&&!LOW&&SET.q!=='low'&&!!THREE.GLTFLoader;} /* V1-08: FPS kapısı geçene dek varsayılan KAPALI (kalite RED 1/2: kare -%12, üçgen +%60); ?kk=1 ya da SET.kk=true */
function kkLoad134(){if(KK134.A||KK134.loading||!kkOk134())return;KK134.loading=1;
 Promise.all(KK134.names.map(n=>loadGLB('kk/'+n).then(a=>{let me=null;a.scene.traverse(o=>{if(!me&&o.isMesh)me=o;});if(!me)throw 'kk';const b=a.box,sz=new THREE.Vector3();b.getSize(sz);
   const nm=new THREE.Matrix4().makeTranslation(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2).multiply(me.matrixWorld);return[n,{g:me.geometry,m:me.material,nm,sx:sz.x,sy:sz.y,sz:sz.z}];}))).then(L=>{KK134.A=Object.fromEntries(L);const P=KK134.pend;KK134.pend=[];P.forEach(z=>kkApply134(z));}).catch(e=>{KK134.loading=0;KK134.tries++;console.warn('kk',e);});}
function kkApply134(z){try{if(!KK134.A||!z||!z.group||z.kk134||z.kind==='town'||(ACTS[z.act]&&ACTS[z.act].outdoor)||!kkOk134())return;const A=KK134.A,M=actMats(z.act),W=z.W;if(!M||!M.wall)return;
  const bod=[],cap=[];for(const o of z.group.children){if(!o.isInstancedMesh||o.userData.ter10||o.geometry.type!=='BoxGeometry')continue;if(o.material===M.wall)bod.push(o);else if(o.material===M.cap)cap.push(o);}
  if(!bod.length||z.group.children.some(o=>o.isInstancedMesh&&o.material===M.wall&&!o.userData.ter10&&o.geometry.type!=="BoxGeometry"&&o.geometry.type!=="DodecahedronGeometry"))return;
  const cell=new Map();let bad=0;
  for(const o of bod)for(let k=0;k<o.count;k++){o.getMatrixAt(k,kkM134);kkM134.decompose(kkP134,kkQ134,kkS134);const cx=Math.floor(kkP134.x),cy=Math.floor(kkP134.z);
   if(kkS134.x>1.01||kkS134.y<.5||kkS134.y>4||Math.abs(kkS134.x-kkS134.z)>.01){bad++;break;}
   const col=new THREE.Color(1,1,1);if(o.instanceColor)o.getColorAt(k,col);cell.set(cy*W+cx,{x:cx,y:cy,h:kkS134.y,b:kkP134.y-kkS134.y/2,pl:kkS134.x<.9,c:col,u:0});}
  if(bad||!cell.size){return;}
  const L={};const put=(t,cx,cz,n,ry,h,b,cs)=>{const a=A[t];(L[t]||(L[t]=[])).push([a,cx,cz,n,ry,h,b,cs]);};
  const avg=(cs)=>{const c=new THREE.Color(0,0,0);cs.forEach(o=>c.add(o.c));c.multiplyScalar(.95/cs.length);if(!z.biome5){c.r*=1.06;c.b*=.86;}return c;};
  const take=(x,y,n,dx,dy)=>{const cs=[];for(let i=0;i<n;i++)cs.push(cell.get((y+dy*i)*W+x+dx*i));cs.forEach(o=>o.u=1);return cs;};
  const ok=(x,y)=>{const o=cell.get(y*W+x);return o&&!o.u&&!o.pl;};
  /* Ölçek: doku çekilmesin diye parça uzunluğu ~ duvar yüksekliği (h); koşu k parçaya bölünür (en az bozulan k), kalınlık 1 hücre. */
  const run=(x,y,dx,dy,rot,min)=>{let n=0;while(ok(x+dx*n,y+dy*n))n++;if(n<min)return 1;const cs=take(x,y,n,dx,dy),hh=cs.reduce((s,o)=>s+o.h,0)/n,bb=cs.reduce((s,o)=>s+o.b,0)/n;
   let k=1,bs=9;for(let q=1;q<=n;q++){const e=Math.abs(Math.log(n/q/hh));if(e<bs){bs=e;k=q;}}
   for(let j=0;j<k;j++){const a=Math.round(j*n/k),e=Math.round((j+1)*n/k),m=e-a;if(m<1)continue;const sub=cs.slice(a,e),v=hash2(x+dx*a,y+dy*a,z.id*7+3);
    put(m===1?'wall_half':v<.1?'wall_cracked':v<.22?'wall_broken':'wall',x+.5+dx*(a+e-1)/2,y+.5+dy*(a+e-1)/2,m,rot,hh,bb,avg(sub));}return n;};
  for(let y=0;y<z.H;y++)for(let x=0;x<W;){if(ok(x,y))x+=run(x,y,1,0,0,2);else x++;}
  for(let x=0;x<W;x++)for(let y=0;y<z.H;){if(ok(x,y))y+=run(x,y,0,1,Math.PI/2,2);else y++;}
  for(const o of cell.values()){if(o.u)continue;const v=hash2(o.x,o.y,z.id*7+5);
   if(o.pl)put(v<.5?'pillar':'column',o.x+.5,o.y+.5,.78,0,o.h,o.b,avg([o]));
   else put('pillar',o.x+.5,o.y+.5,1,0,o.h,o.b,avg([o]));}
  const C=(typeof PF12!=='undefined'&&PF12.chunk)||24,B={};
  for(const t in L)for(const it of L[t]){const key=t+'|'+Math.floor(it[1]/C)+','+Math.floor(it[2]/C);(B[key]||(B[key]=[])).push(it);}
  for(const key in B){const arr=B[key],t=key.split('|')[0],a=arr[0][0],im=new THREE.InstancedMesh(a.g,a.m,arr.length);
   arr.forEach(([a,cx,cz,n,ry,h,b,cs],k)=>{kkQ134.setFromAxisAngle(kkY134,ry);kkP134.set(cx,b+.05,cz);
    const sq=t==='pillar'||t==='column',w=sq?n:(t==='wall_endcap'||t==='wall_corner'?1:n);kkS134.set(w/a.sx,h/a.sy,(sq?n:1)/a.sz);if(!sq&&t!=='wall_endcap'&&t!=='wall_corner')kkS134.x=n/a.sx;
    kkM134.compose(kkP134,kkQ134,kkS134).multiply(a.nm);im.setMatrixAt(k,kkM134);im.setColorAt(k,cs);});
   im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;im.userData.kk134=1;im.userData.keep12=1;if(typeof sph12==='function')sph12(im);z.group.add(im);}
  bod.concat(cap).forEach(o=>z.group.remove(o));z.kk134=1;}catch(e){console.warn('kk134',e);}}
{const _bt=buildTiles;buildTiles=function(z){const r=_bt.apply(this,arguments);try{if(z&&z.kind!=='town'&&kkOk134()){if(KK134.A)kkApply134(z);else{KK134.pend.push(z);kkLoad134();}}}catch(e){console.warn('kk134',e);}return r;};}
setTimeout(kkLoad134,700);
