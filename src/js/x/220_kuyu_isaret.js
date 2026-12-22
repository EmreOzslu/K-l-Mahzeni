/* x220 · Kül Kuyusu / meydan yön bulma. Tek mat atlas; ışık, çarpışma ve kare kancası yok. */
(()=>{
 const W=1024,H=512,CW=512,CH=128;
 let material,updateAtlas;
 function atlas(){
  if(material)return material;
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d');
  const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=2;
  material=new THREE.MeshLambertMaterial({map:tex,alphaTest:.55});
  const line=(p,color,width)=>{
   g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(p[0],p[1]);
   for(let k=2;k<p.length;k+=2)g.lineTo(p[k],p[k+1]);g.stroke();
  };
  const arrow=(x,y,d)=>{
   g.save();g.translate(x,y);g.rotate(d*Math.PI/2);
   line([0,11,0,-11,-6,-5],'#ded2b6',3);
   line([0,-11,6,-5],'#ded2b6',3);
   g.restore();
  };
  // Stylized broken rim of the Great Cap; readable by shape, not glow.
  function brokenCap(){
    g.fillStyle='#302b24';g.beginPath();g.ellipse(184,62,104,37,0,0,Math.PI*2);g.fill();
    g.fillStyle='#716454';g.beginPath();g.ellipse(184,60,96,31,0,0,Math.PI*2);g.fill();
    g.strokeStyle='#a49374';g.lineWidth=5;g.beginPath();g.ellipse(184,60,90,27,0,0,Math.PI*2);g.stroke();
    for(const [x,y] of [[114,58],[153,42],[217,42],[253,58],[152,77],[211,77]]){
     g.fillStyle='#332b22';g.beginPath();g.ellipse(x,y,7,4,0,0,Math.PI*2);g.fill();
    }
    const split=[165,19,176,35,205,42,175,57,199,64,181,77,192,101];
    line(split,'#2c251f',15);line(split,'#d5a26d',5);
  }
  const routes=[
   [['Kül Kuyusu','Ash Well',0],['Çarşı','Bazaar',-1],['Talimhane','Barracks',1],['Mühürhane','Sealhouse',-1]],
   [['Han','Inn',0],['Demirhane','Smithy',-1],['Simyahane','Alchemist',1]]
  ];
  updateAtlas=()=>{
   g.clearRect(0,0,W,H);
   g.textAlign='center';g.textBaseline='middle';
   routes.forEach((group,i)=>group.forEach(([tr,en,d],j)=>{
    const row=i===0?j:4+j,x=(row%2)*CW,y=(row>>1)*CH;
    g.save();g.translate(x,y);
    g.beginPath();g.moveTo(38,6);g.lineTo(474,6);g.lineTo(506,36);g.lineTo(506,92);
    g.lineTo(474,122);g.lineTo(38,122);g.lineTo(6,92);g.lineTo(6,36);g.closePath();
    g.fillStyle='#483d31';g.fill();g.strokeStyle='#827361';g.lineWidth=4;g.stroke();
    line([119,104,399,104],'#6e604c',2);
    arrow(80,61,d);
    const lore=i===0&&j===0&&SET.wellLoreJack20!==false;
    g.font=(lore?'750 47px':'750 53px')+' KMCinzel, Cinzel, Georgia, serif';
    g.fillStyle='#e3d5b9';g.fillText(tk21(tr,en),lore?242:285,64,lore?254:346);
    if(lore){
     // Reuse the sign's existing world-space quad, keeping its route arrow.
     g.save();g.translate(320,2);g.scale(.56,.88);brokenCap();g.restore();
    }
    g.restore();
   }));
   // Onaylı kuyu kronolojisi, yıl VII: taş-demir Büyük Kapak içeriden çatladı.
   // Aynı atlas hücresi, aynı dört basamak, yalnız kül tutmuş kapak rölyefi.
   g.save();g.translate(512,384);
   g.fillStyle='#49443b';g.fillRect(8,8,496,112);
   g.strokeStyle='#6c6454';g.lineWidth=3;g.strokeRect(14,14,484,100);
   const m=SET.wellLoreJack20!==false;
   for(let k=0;k<3;k++){
    const x=99+k*156;
    if(!m){
     for(const [a,b] of [[-.84,.55],[.78,2.65],[2.84,4.97]]){
      g.strokeStyle='#292722';g.lineWidth=5;g.beginPath();g.ellipse(x,64,31,26,0,a,b);g.stroke();
     }
     line([x-9,76,x,57,x+9,76],'#918775',4);line([x,55,x,39],'#302b23',5);
     line([x-40,87,x-34,81],'#675f50',3);line([x+40,87,x+34,81],'#675f50',3);
    }
   }
   if(m){
    brokenCap();
    g.font='700 64px Georgia, serif';g.fillStyle='#baa27b';g.fillText('VII',394,65,136);
    line([321,92,467,92],'#908269',3);
   }
   g.restore();
   tex.needsUpdate=true;
  };
  updateAtlas();
  if(document.fonts)document.fonts.load('750 53px KMCinzel','Kül Kuyusu Çarşı Mühürhane').then(updateAtlas).catch(()=>{});
  return material;
 }
 function install(z){
  if(!z||!z.k21||!z.group||z.group.getObjectByName('kuyu-isaret220'))return;
  const pos=[],uv=[],idx=[];
  function quad(x,y,z,w,h,cell,flat=false){
   const n=pos.length/3,a=w/2,b=h/2;
   for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    pos.push(x+a*u,y+(flat?0:.9*b*v),z-(flat?1:.44)*b*v);
    uv.push(((cell%2)*CW+2+(u===1?CW-4:0))/W,1-((cell>>1)*CH+2+(v===1?0:CH-4))/H);
   }
   idx.push(n,n+1,n+2,n,n+2,n+3);
  }
  const cx=K21.cx,cz=K21.cz;
  // Levhalar mevcut iki fener direğine takılır; zeminde yeni direk/engel yok.
  const lamps=[[67.5,[0,1,2,3]],[292.5,[4,5,6]]];
  for(const[a,rows]of lamps){
   const r=a*Math.PI/180,x=cx+Math.cos(r)*9.6,zz=cz+Math.sin(r)*9.6;
   rows.forEach((cell,i)=>quad(x,2.42-i*.53,zz+.19,2.38,.49,cell));
  }
  // Basamakların üst yüzeyindeki içe işlenmiş adak işaretleri. Dört yan, yalnız mat renk.
  for(const ox of [-1.06,1.06]){
   for(const oz of [-1,1])quad(cx+ox,.318,cz+oz*4.68,.85,.23,7,true);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();
  const mesh=new THREE.Mesh(geo,atlas());mesh.name='kuyu-isaret220';mesh.userData.k21=1;mesh.userData.dyn17=1;
  z.group.add(mesh);
 }
 const boot=build21;
 build21=function(z){const r=boot.apply(this,arguments);install(z);return r;};
 install(TOWN);
})();
