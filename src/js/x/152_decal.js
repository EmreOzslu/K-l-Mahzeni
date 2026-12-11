/* ===== x152 · Yer çıkartması ve çevresel hikâye (V1-15) =====
   Kat girişinde kalıcı, tavanlı yer lekeleri: kan, kül/is, sürüklenme izi, yosun/çamur.
   Tür başına tek InstancedMesh (4 çizim çağrısı), ortak önbellekli doku+materyal; kare başına kod yok.
   Kemik+eşya kümeleri: bir lekenin üstünde bones + devrik kova/sandık. Yerleşim kat seed'inden (seeded). */
const DC152={cap:40,lowCap:10,tex:{},mat:{},geo:null,kinds:['k','u','s','m'],
 /* biyom ağırlıkları [kan,kül,sürükleme,yosun/çamur] ve leke tonu */
 bio:[{w:[3,3,2,0],c:[[58,12,10],[46,42,38],[52,14,10],[40,40,32]]},
  {w:[2,1,2,3],c:[[54,16,14],[44,46,44],[50,18,14],[28,46,40]]},
  {w:[1,0,1,6],c:[[50,16,12],[40,40,36],[46,18,14],[40,50,24]]},
  {w:[2,5,1,1],c:[[60,14,8],[32,26,22],[56,16,10],[44,32,22]]},
  {w:[2,3,2,1],c:[[52,12,16],[48,42,50],[50,14,16],[34,30,38]]}]};
function dcTex152(k){if(DC152.tex[k])return DC152.tex[k];
 const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
 /* deterministik doku gürültüsü (dokuya Math.random karışmaz) */
 let s=k.charCodeAt(0)*977+13;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
 const blob=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,'+a+')');q.addColorStop(.55,'rgba(255,255,255,'+a*.55+')');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();};
 if(k==='k'){blob(64,64,34,.95);for(let i=0;i<9;i++){const a=rn()*6.283,d=18+rn()*22;blob(64+Math.cos(a)*d,64+Math.sin(a)*d,6+rn()*13,.8);}for(let i=0;i<7;i++)blob(10+rn()*108,10+rn()*108,1.5+rn()*2.5,.7);}
 else if(k==='u'){for(let i=0;i<26;i++){const a=rn()*6.283,d=rn()*30;blob(64+Math.cos(a)*d,64+Math.sin(a)*d,8+rn()*16,.5);}for(let i=0;i<14;i++)blob(14+rn()*100,14+rn()*100,2+rn()*4,.45);}
 else if(k==='s'){for(let i=0;i<14;i++){const t=i/13;blob(8+t*112,64+Math.sin(t*5)*10,7-3*t+rn()*2,.85-.35*t);}for(let i=0;i<5;i++)blob(20+rn()*90,64+(rn()-.5)*30,1.5+rn()*2,.5);}
 else{for(let i=0;i<30;i++){const a=rn()*6.283,d=rn()*36;blob(64+Math.cos(a)*d,64+Math.sin(a)*d,5+rn()*12,.45);}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return DC152.tex[k]=t;}
function dcMat152(k){return DC152.mat[k]||(DC152.mat[k]=new THREE.MeshBasicMaterial({map:dcTex152(k),transparent:true,depthWrite:false,opacity:k==='u'||k==='m'?.55:.72,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));}
function dcGeo152(){if(!DC152.geo){DC152.geo=new THREE.PlaneGeometry(1,1);DC152.geo.rotateX(-Math.PI/2);}return DC152.geo;}
function dcFree152(z,x,y,r){const n=[[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,-r*.7],[r*.7,-r*.7],[-r*.7,r*.7]];
 for(const[a,b]of n)if(cellAt(z,Math.floor(x+a),Math.floor(y+b))!==0)return false;return true;}
function dcDress152(z){if(!z||z.dc152||z.kind!=='dungeon'||!z.rooms||!z.rooms.length||z.train||typeof THREE==='undefined')return;
 z.dc152=1;const cap=LOW?DC152.lowCap:DC152.cap,B=DC152.bio[Math.min((z.act|0),4)]||DC152.bio[0];
 const list=[];/* {k,x,y,s,rot,col} */
 const cl=LOW?0:(MID?3:4);
 seeded((z.seed|0)^0x5ec41,()=>{
  const wt=B.w,tot=wt[0]+wt[1]+wt[2]+wt[3];
  const kind=()=>{let r=Math.random()*tot;for(let i=0;i<4;i++){if((r-=wt[i])<0)return i;}return 0;};
  const spot=(r,pad,sz)=>{for(let t=0;t<14;t++){const x=r.x+pad+Math.random()*Math.max(.1,r.w-pad*2),y=r.y+pad+Math.random()*Math.max(.1,r.h-pad*2);if(dcFree152(z,x,y,sz*.5))return[x,y];}return null;};
  const rooms=z.rooms,put=(ki,x,y,s,rot)=>{const cc=B.c[ki];const j=.75+Math.random()*.5;list.push({k:DC152.kinds[ki],x,y,s,rot,col:[cc[0]*j,cc[1]*j,cc[2]*j]});};
  /* hikâye kümeleri: leke + kemik + devrik eşya (spawn odası hariç) */
  const props=[];const ord=rooms.map((r,i)=>i).filter(i=>i>0);
  for(let i=ord.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]];}
  for(let n=0;n<cl&&n<ord.length;n++){const r=rooms[ord[n]];if(r.w<5||r.h<5)continue;const p=spot(r,1.6,2.4);if(!p)continue;
   put(Math.random()<.7?0:1,p[0],p[1],1.9+Math.random()*.8,Math.random()*6.28);
   put(2,p[0]+(Math.random()-.5)*1.2,p[1]+(Math.random()-.5)*1.2,1.8,Math.random()*6.28);
   props.push({k:'bones',x:p[0]-.1,y:p[1]+.05,t:0});props.push({k:'bones',x:p[0]+.55,y:p[1]-.35,t:0});
   props.push({k:Math.random()<.5?'barrel':'crate',x:p[0]+.5,y:p[1]+.65,t:1});}
  /* serpiştirilmiş yaşanmışlık lekeleri */
  let guard=0;while(list.length<cap&&guard++<90){const r=rooms[Math.floor(Math.random()*rooms.length)];if(r.w<4||r.h<4)continue;
   const ki=kind(),sz=ki===2?1.9+Math.random()*1.2:1.3+Math.random()*1.5;const p=spot(r,1,sz);if(!p)continue;put(ki,p[0],p[1],sz,Math.random()*6.28);
   if(list.length>=(LOW?cap:cap-4)&&!LOW)break;}
  z.dc152p=props.map(o=>{const g=propMesh(o.k,z,o.x,o.y);if(g&&o.t){g.rotation.z=.9+Math.random()*.4;g.rotation.y=Math.random()*6.28;g.position.y=.12;}return g;});
 });
 const gy=typeof gY10==='function'?gY10:()=>0,D=new THREE.Object3D(),C=new THREE.Color();
 for(const k of DC152.kinds){const a=list.filter(o=>o.k===k);if(!a.length)continue;
  const im=new THREE.InstancedMesh(dcGeo152(),dcMat152(k),a.length);im.renderOrder=2;im.frustumCulled=false;
  a.forEach((o,i)=>{D.position.set(o.x,gy(o.x,o.y,z)+.022+i*.0003,o.y);D.rotation.set(0,o.rot,0);D.scale.set(o.s,1,o.s*(k==='s'?.7:1));D.updateMatrix();im.setMatrixAt(i,D.matrix);C.setRGB(o.col[0]/255,o.col[1]/255,o.col[2]/255);im.setColorAt(i,C);});
  im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;z.group.add(im);}
 z.dc152n=list.length;}
{const _ef=enterFloor;enterFloor=function(){const b=Z;const r=_ef.apply(this,arguments);try{if(Z!==b&&Z&&Z.kind==='dungeon')dcDress152(Z);}catch(e){console.warn('dc152',e);}return r;};}
