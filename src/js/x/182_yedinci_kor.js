/* 182 · Yedinci Kor. Eşya kimliği n_kor; Kül Palası'nın sıradan sürümü, ganimet ve yedinci vuruş kuralı değişmez. */
const KOR182={geo:null,hot:new THREE.Color(0xffa035),reduce:matchMedia('(prefers-reduced-motion: reduce)')};
function shape182(){
 // Kırık kemerler, çift renkli sırt ve yedi baklava. Ortak geometri; renkler yüzlere işlenir.
 const p=[],c=[],j=[],f=[],steel=[0xe5ded1,0x8293a2,0x445466,0xc6d3d8],gold=[0xffdf9b,0xc08447,0x864833,0xd7aa62],iron=[0x61606a,0x302b36,0x1d2130,0x525564];
 const tri=(out,a,b,d,col)=>{out.push(...a,...b,...d);if(out===p){const t=new THREE.Color(col).convertSRGBToLinear().multiplyScalar(.6);for(let i=0;i<3;i++)c.push(t.r,t.g,t.b);}};
 function sweep(rows,pal,out=p){
  let prev;
  for(const [z,x,w,h]of rows){
   const ring=[[1,0],[.68,.7],[0,1],[-.68,.7],[-1,0],[-.68,-.7],[0,-1],[.68,-.7]].map(([u,v])=>[x+u*w,v*h,z]);
   if(prev)for(let i=0;i<8;i++){
    const k=(i+1)%8,col=pal[i<4?i:7-i];
    if(prev[0][0]!==prev[4][0])tri(out,prev[i],prev[k],ring[k],col);
    if(w)tri(out,prev[i],ring[k],ring[i],col);
   }
   prev=ring;
  }
 }
 sweep([[-.22,0,0,0],[-.18,0,.054,.044],[-.115,0,.032,.029],[.12,0,.032,.029],[.15,0,0,0]],iron);
 for(const z of [-.16,-.105,-.054,0,.055,.105])sweep([[z-.014,0,0,0],[z,0,.04,.037],[z+.014,0,0,0]],gold);
 sweep([[.08,0,0,0],[.147,0,.108,.043],[.31,0,.116,.044],[.38,0,.087,.038],[.84,0,.077,.03],[.91,0,.086,.029],[1.15,0,0,0]],steel);
 sweep([[.13,0,0,0],[.24,0,.056,.056],[.44,0,.04,.049],[.91,0,.027,.039],[1.06,0,0,0]],iron);
 for(const a of [-1,1]){
  sweep([[.048,0,0,0],[.114,.06*a,.079,.062],[.184,.165*a,.055,.044],[.25,.208*a,.032,.027],[.345,.191*a,0,0]],gold);
  sweep([[.158,.072*a,0,0],[.27,.105*a,.043,.034],[.36,.119*a,.022,.025],[.485,.148*a,0,0]],iron);
  sweep([[.175,.082*a,0,0],[.23,.136*a,.015,.023],[.32,.193*a,0,0]],gold);
  sweep([[.22,.06*a,0,0],[.31,.058*a,.022,.049],[.5,.037*a,.009,.044],[.88,.023*a,.006,.035],[1,.016*a,0,0]],gold);
  sweep([[0,.046*a,0,0],[.064,.117*a,.032,.044],[.19,.204*a,0,0]],gold,f);
 }
 for(let i=0;i<7;i++){
  const z=.19+.107*i,h=.061-i*.003,w=i?.017:.039;
  for(const side of [-1,1]){
   const off=h*side,u=[0,off,z+.043],d=[0,off,z-.043],a=[-w*side,off,z],b=[w*side,off,z],tip=[0,off*1.14,z];
   const rim=[u,b,d,a],bezel=rim.map(([x,y,Z])=>[x*1.55,y*.69,z+(Z-z)*1.23]);
   for(let n=0;n<4;n++){
    const k=(n+1)%4;
    tri(j,rim[n],rim[k],tip);
    tri(p,rim[n],bezel[n],bezel[k],gold[n]);tri(p,rim[n],bezel[k],rim[k],gold[n]);
   }
  }
 }
 const geo=arr=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));g.computeVertexNormals();return g;};
 const metal=geo(p);metal.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
 return [metal,geo(j),geo(f)];
}
function makeKor182(){
 const [body,inlay,arc]=KOR182.geo||(KOR182.geo=shape182()),w=new THREE.Group();
 w.name='Yedinci Kor';w.userData.silah72=1;
 const m=new THREE.MeshPhongMaterial({vertexColors:true,shininess:32,specular:0x1d1712,emissive:0x040304});
 m.userData.tx13=1;mesh(body,m,w).userData.ol=1;
 const gem=mesh(inlay,new THREE.MeshBasicMaterial({color:0xb21a02}),w);
 const flare=mesh(arc,new THREE.MeshBasicMaterial({color:0xffc361,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),w);
 flare.visible=false;w.kor182={gem,flare,t:0,cast:null};return w;
}
// Tek kuşanma ve temas yolu: eşsizler uid, normal eşyalar taban adı ile seçilir.
const KIT182=new Map([['n_kor',{m:'sword',base:'Kül Palası',make:makeKor182,life:.22,shine:shine182}]]);
function kit182(it){return it&&KIT182.get(it.uid||it.base);}
{const base=weaponMesh;weaponMesh=function(m,col){
 const it=P?.eq?.weapon,d=kit182(it);
 if(d&&d.m===m&&d.base===WSEED&&P.cls===(d.cls||'sovalye')&&!VK72.cur&&!(VK72.over['silah:'+m]&&!VK72.noOver)){
  const w=d.make(it);w.kor182.kit=d;return w;
 }
 return base.apply(this,arguments);};}
// Genel rünler oyma ve açık kemerlerin üzerine bir kez daha basılmasın.
{const ornament=wOrn38;wOrn38=function(w){return w?.kor182?null:ornament.apply(this,arguments);};}
function shine182(k){
 const u=k.t/.22;
 k.gem.material.color.setHex(0xb21a02).lerp(KOR182.hot,u*u);
 const a=k.flare;a.visible=u>0&&!LOW&&!SET.nf12&&!KOR182.reduce.matches;
 if(a.visible){a.position.z=.18+.8*(1-u);a.scale.setScalar(.65+.35*u);a.material.opacity=u*.8;}
}
// İlk yuva yayları: kopya/yankı yerine kabul edilen özgün saldırı örneğini izle.
{const combo=mOnCombo;mOnCombo=function(s,i){
 const k=P?.rig?.weapon?.kor182;
 if(k?.kit.arc&&P.pend&&s.sk===SKILLS[k.kit.arc]){k.cast=s;k.stamp=P.actStamp;}
 return combo.apply(this,arguments);};}
ON.add('skill',idx=>{
 const k=P?.rig?.weapon?.kor182;
 if(!k||k.kit.projectile)return;
 if(k.kit.arc){if(idx!==0||k.stamp!==P.actStamp)k.cast=null;}
 else k.cast=idx===0&&yarma17(P)?CH17.cast:null;
},0,'kor182');
function pulse182(k){
 if(!FX13.on||SET.nf12||KOR182.reduce.matches)return;
 k.t=k.kit.life;k.kit.shine(k);
}
ON.add('hit',(e,s,dmg,crit,o)=>{
 const k=P?.rig?.weapon?.kor182;
 if(k?.kit.projectile){
  if(dmg>0&&kit182(P.eq?.weapon)===k.kit&&k.kit.projectile(k,e,s,o))pulse182(k);
  return;
 }
 if(!k||!s||s!==k.cast||kit182(P.eq?.weapon)!==k.kit||o?.fx!==P.x||o?.fz!==P.z||!(dmg>0))return;
 if(k.kit.arc){
  if(MODE!=='play'||P.cls!==k.kit.cls||P.dead||P.roll>0||P.pend||!P.act||P.actStamp!==k.stamp||P.actSk!==s.sk||P.combo!==s.combo)return;
 }else if(s!==CH17.cast||!CH17.hit||!yarma17(P))return;
 k.cast=null;pulse182(k);
},-1,'kor182');
XTICK.push(dt=>{const k=P?.rig?.weapon?.kor182;if(!k?.t)return;k.t=Math.max(0,k.t-dt);k.kit.shine(k);});
