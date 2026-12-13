/* ===== x154 · Hacimsel ışık ve toz (V1-16) =====
   Zindan: kat başına ≤8 sahte ışık huzmesi (tek InstancedMesh, tek yüzlü çapraz quadlar) + zemin lekesi (tek InstancedMesh)
   + huzme içinde süzülen ≤192 toz (tek Points; hareket köşe gölgelendiricisinde). Kale: pencere önü sıcak hale (tek InstancedMesh).
   Gerçek ışık yok, kare başına new yok; LOW'da kapalı. Yerleşim kat seed'inden (seeded), bölge grubuyla kalkar. */
const LT154={cap:8,dust:24,mat:{},geo:{},tex:{},t:0,pulse:[],dm:null,uT:{value:0}};
var WN154=WN154||[];/* kale pencereleri (var: kale bu modülden önce kurulur, TDZ olmasın): [x,y,z,nx,nz] (kale21 win() doldurur) */
function lxTex154(k){if(LT154.tex[k])return LT154.tex[k];const c=document.createElement('canvas'),g=c.getContext('2d');
 if(k==='b'){c.width=32;c.height=128;const im=g.createImageData(32,128);
  for(let y=0;y<128;y++){const v=y/127;/* v=0 tepe */const fv=Math.min(1,v*5)*(.35+.65*Math.sin(Math.min(1,v*1.15)*1.4+.2)*(1-v*.35))*Math.min(1,(1-v)*6);
   for(let x=0;x<32;x++){const u=Math.abs(x/31-.5)*2,fu=Math.pow(Math.max(0,1-u*u),1.6),a=Math.max(0,Math.min(1,fu*fv));const o=(y*32+x)*4;im.data[o]=im.data[o+1]=im.data[o+2]=255;im.data[o+3]=a*255;}}
  g.putImageData(im,0,0);}
 else{c.width=c.height=64;const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64);}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return LT154.tex[k]=t;}
function lxMat154(k){if(LT154.mat[k])return LT154.mat[k];
 const o={map:lxTex154(k==='h'?'p':k),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:true};
 if(k==='b'){o.color=0x86a8b6;o.opacity=.15;}else if(k==='p'){o.color=0x86a8b6;o.opacity=.2;o.polygonOffset=true;o.polygonOffsetFactor=-4;o.polygonOffsetUnits=-4;}
 else{o.color=0xffa850;o.opacity=.6;}
 return LT154.mat[k]=new THREE.MeshBasicMaterial(o);}
/* huzme: tepe x=-1.5 kaymış, 0..1 yükseklik; iki çapraz quad × iki yüz (FrontSide, tek geçiş) */
function lxBeamGeo154(){if(LT154.geo.b)return LT154.geo.b;const P=[],U=[],I=[];
 for(const a of[0,Math.PI/2]){const ca=Math.cos(a),sa=Math.sin(a);
  const V=[[-.8,0,0,1],[.8,0,0,1],[.32-1.5,1,0,0],[-.32-1.5,1,0,0]];/* x,y,_,v */
  const b0=P.length/3;for(const[x,y,,v]of V){P.push(x*ca,y,-x*sa);U.push(x>0||(y===1&&x>-1.5)?1:0,1-v);}
  I.push(b0,b0+1,b0+2,b0,b0+2,b0+3);
  const b1=P.length/3;for(const[x,y,,v]of V){P.push(x*ca,y,-x*sa);U.push(x>0||(y===1&&x>-1.5)?1:0,1-v);}
  I.push(b1,b1+2,b1+1,b1,b1+3,b1+2);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return LT154.geo.b=g;}
function lxFlat154(rot){const k=rot?'f':'q';if(!LT154.geo[k]){const g=new THREE.PlaneGeometry(1,1);if(rot)g.rotateX(-Math.PI/2);LT154.geo[k]=g;}return LT154.geo[k];}
function lxFree154(z,x,y,r){for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]])if(cellAt(z,Math.floor(x+a),Math.floor(y+b))!==0)return false;return true;}
function lxDust154(){if(LT154.dm)return LT154.dm;const m=new THREE.PointsMaterial({size:.07,map:typeof softTex==='function'?softTex():null,color:0xb8d0d8,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending});
 m.onBeforeCompile=s=>{s.uniforms.uT=LT154.uT;s.vertexShader='uniform float uT;attribute vec3 aD;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;float ph=aD.x;transformed.x+=sin(uT*.31+ph*6.28)*.35;transformed.z+=cos(uT*.27+ph*9.1)*.35;transformed.y=mod(position.y-uT*aD.y*.12+ph*3.,2.6)+.2;');};
 return LT154.dm=m;}
function lxDress154(z){if(!z||z.lt154||z.kind!=='dungeon'||!z.rooms||!z.rooms.length||z.train||typeof THREE==='undefined'||LOW)return;z.lt154=1;
 const L=[];/* {x,y,rot,s} */
 seeded((z.seed|0)^0x71e154,()=>{const idx=z.rooms.map((r,i)=>i).filter(i=>z.rooms[i].w>=5&&z.rooms[i].h>=5);
  for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
  const n=Math.min(LT154.cap,Math.max(1,Math.round(idx.length*.5)),idx.length);
  for(let q=0;q<idx.length&&L.length<n;q++){const r=z.rooms[idx[q]];
   for(let t=0;t<10;t++){const x=r.x+1.5+Math.random()*(r.w-3),y=r.y+1.5+Math.random()*(r.h-3);if(lxFree154(z,x,y,1.1)){L.push({x,y,rot:Math.random()*6.283,s:.85+Math.random()*.35,b:.6+Math.random()*.4});break;}}}});
 if(!L.length)return;
 // Per-depth temperature, with a warm edge light in alternating rooms.
 const palette=[0xb8d9fa,0xfec08a,0x91dccc,0xc4afff];
 const tone=palette[Math.abs((z.ff||1)-1)%palette.length];
 lxMat154('b').color.setHex(tone);lxDust154().color.setHex(tone);
 const gy=typeof gY10==='function'?gY10:()=>0,D=new THREE.Object3D(),C=new THREE.Color(),n=L.length;
 const bm=new THREE.InstancedMesh(lxBeamGeo154(),lxMat154('b'),n);bm.name='lt154b';const pm=new THREE.InstancedMesh(lxFlat154(1),lxMat154('p'),n);
 L.forEach((o,i)=>{const y0=gy(o.x,o.y,z);D.position.set(o.x,y0,o.y);D.rotation.set(0,o.rot,0);D.scale.set(o.s,3.1,o.s);D.updateMatrix();bm.setMatrixAt(i,D.matrix);
  D.position.set(o.x,y0+.03+i*.0004,o.y);D.rotation.set(0,o.rot,0);D.scale.set(2.6*o.s,1,2.6*o.s);D.updateMatrix();pm.setMatrixAt(i,D.matrix);
  C.setRGB(o.b,o.b,o.b);pm.setColorAt(i,C);
  if(i%3===1)C.setRGB(o.b,o.b*.72,o.b*.48);
  bm.setColorAt(i,C);});
 for(const m of[bm,pm]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.frustumCulled=false;m.renderOrder=3;z.group.add(m);}
 /* toz: huzme gövdesinde, kaymaya göre eğik başlangıç; hareket köşe gölgelendiricisinde */
 const N=n*LT154.dust,pos=new Float32Array(N*3),ad=new Float32Array(N*3);let k=0;
 seeded((z.seed|0)^0x2d154,()=>{L.forEach(o=>{const c=Math.cos(o.rot),s=Math.sin(o.rot);for(let j=0;j<LT154.dust;j++){const h=Math.random(),w=(Math.random()-.5)*1.1*o.s,lx=w-1.5*h*o.s;
   pos[k*3]=o.x+lx*c;pos[k*3+1]=h*2.6;pos[k*3+2]=o.y-lx*s;ad[k*3]=Math.random();ad[k*3+1]=.4+Math.random()*.9;k++;}});});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aD',new THREE.BufferAttribute(ad,3));
 const pt=new THREE.Points(g,lxDust154());pt.frustumCulled=false;pt.renderOrder=4;z.group.add(pt);z.lt154n=n;z.air154={bm,pm,pt,tone};}
function lxHalo154(z){if(!z||z.hl154||z.kind!=='town'||LOW||typeof THREE==='undefined')return;z.hl154=1;
 const L=[];
 for(const h of z.houses||[]){if(!h.n3)continue;const cx=h.cx!=null?h.cx:h.x+h.w/2,cz=h.cz!=null?h.cz:h.y+h.h/2,ry=h.ry!=null?h.ry:Math.atan2(30-cx,26-cz),sn=Math.sin(ry),cs=Math.cos(ry),w=h.w,d=h.h;
  for(const kx of[-1,1]){const lx=kx*Math.min(w/2-1.15,2.5),lz=d/2+.5;L.push([cx+lx*cs+lz*sn,2.81,cz-lx*sn+lz*cs,ry,1]);}}
 for(const o of WN154)L.push([o[0],o[1],o[2],Math.atan2(o[3],o[4]),.8]);
 WN154.length=0;if(!L.length)return;
const m=new THREE.InstancedMesh(lxFlat154(0),lxMat154('h'),L.length);m.name='hl154';const D=new THREE.Object3D(),C=new THREE.Color();
 L.forEach((o,i)=>{D.position.set(o[0],o[1],o[2]);D.rotation.set(0,o[3],0);D.scale.set(2.8*o[4],2.2*o[4],1);D.updateMatrix();m.setMatrixAt(i,D.matrix);const j=.7+((i*37)%10)/33;C.setRGB(j,j*.97,j*.9);m.setColorAt(i,C);});
 m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.frustumCulled=false;m.renderOrder=3;z.group.add(m);z.hl154n=L.length;}
{const _ef=enterFloor;enterFloor=function(){const b=Z;const r=_ef.apply(this,arguments);try{if(Z!==b&&Z&&Z.kind==='dungeon')lxDress154(Z);}catch(e){console.warn('lt154',e);}return r;};}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='town')lxHalo154(z);else if(z&&z.kind==='dungeon')lxDress154(z);}catch(e){console.warn('lt154',e);}return r;};}
XTICK.push(dt=>{if(LOW||!Z||!Z.lt154n)return;const air=Z.air154;if(!air)return;
 const quiet=SET.nf12||KOR182.reduce.matches;
 air.pt.visible=!quiet&&FGOV.lv<2&&FX13.on;
 air.bm.visible=air.pm.visible=FGOV.lv<3&&FX13.on;
 if(LT154.zone!==Z){LT154.zone=Z;air.bm.material.color.setHex(air.tone);air.pt.material.color.setHex(air.tone);}
 if(!quiet)LT154.t+=dt;
 LT154.uT.value=LT154.t;
 const s=Math.sin(LT154.t*.53)+.28*Math.sin(LT154.t*1.37);
 air.bm.material.opacity=.235+.038*s;air.pm.material.opacity=.13+.016*s;});
