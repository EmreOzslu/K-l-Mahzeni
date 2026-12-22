/* 201 · Kuzgun Yayı. Alacakaranlık ağacında biri uyanık, biri uyuyan iki baş;
   nadirde ense telekleri belirir. Sol el pozuna ve oyun kurallarına dokunmaz. */
{
 const cache=[];
 function carve(rich){
  const bark=[0x925c42,0x54342f,0x37272b,0x704435],ink=[0x555768,0x2b303e,0x131521,0x3d3d51],
   felt=[0x988164,0x615046,0x423437,0x78644d],beak=[0xc4ab78,0x917452,0x664635,0xab8655],
   slate=[0x79798a,0x525568,0x333a4e,0x606779];
  const v=[[],[]],rgb=[[],[]],c=new THREE.Color();
  function tri(a,b,q,col,i){
   v[i].push(...a,...b,...q);c.setHex(col).convertSRGBToLinear().multiplyScalar(.65);
   for(let j=0;j<3;j++)rgb[i].push(c.r,c.g,c.b);
  }
  function fold(p,rows,d=1,i=0){
   let prev,wide;
   for(const [y,z,w,h,x=0]of rows){
    const row=[[x+h,y*d,z],[x,y*d,z-w*d],[x-h,y*d,z],[x,y*d,z+w*d]];
    if(prev)for(let j=0;j<4;j++){
     const n=(j+1)%4;
     if(wide)tri(prev[j],prev[n],row[n],p[j],i);
     if(w)tri(prev[j],row[n],row[j],p[j],i);
    }
    prev=row;wide=w;
   }
  }
  fold(felt,[[-.16,0,0,0],[-.096,0,.037,.036],[.118,0,.036,.036],[.151,0,0,0]]);
  for(const d of [-1,1]){
   fold(bark,[[.057,0,0,0],[.134,.017,.052,.036],[.249,.068,.058,.041],
    [.332,.08,.039,.03],[.421,.042,.048,.034],[.54,-.034,.035,.033],[.58,-.057,0,0]],d);
   for(const y of [.087,.118,.147])fold(felt,[[y-.017,0,0,0],[y,.008,.046,.046],[y+.021,.019,0,0]],d);
   fold(ink,[[.18,.035,0,0],[.236,.055,.047,.051],[.268,.075,.044,.049],[.31,.075,0,0]],d);
   fold(beak,[[.211,.06,0,0],[.246,.063,.03,.059],[.281,.068,0,0]],d);
   const top=d===1,h=top?.556:.529;
   function head(p,rows){fold(p,rows.map(([y,...r])=>[y+h,...r]),d);}
   head(ink,[[-.125,.038,0,0],[-.043,-.036,.073,.044],[.034,-.044,.088,.058],[.092,-.059,.049,.036],[.105,-.069,0,0]]);
   head(felt,[[.037,-.031,0,0],[.068,-.049,.081,.052],[.083,-.055,.073,.043],[.111,-.071,0,0]]);
   head(beak,top?[[-.059,.108,0,0],[.001,.057,.056,.038],[.048,.022,.038,.031],[.055,-.022,0,0]]:
    [[-.083,.061,0,0],[-.017,.043,.045,.03],[.026,.019,.031,.027],[.04,-.02,0,0]]);
   head(top?beak:slate,[[.005,-.025,0,0],[.028,-.023,top?.02:.031,.059],[.041,-.032,0,0]]);
   if(rich){
    for(let j=0;j<(top?3:2);j++){
     const z=-.216+j*.079,y=-.19-.042*j;
     head(j%2?ink:slate,[[y,z,0,0],[y+.097,z+.055,.035,.019],[-.054,-.112+j*.054,.031,.022],[.035,-.051,0,0]]);
    }
   }
  }
  // Sadece iki kısa tüy, başın altındaki yerel noktadan birlikte salınır.
  fold(ink,[[-.181,.115,0,0],[-.107,.051,.034,.019],[-.035,.03,.032,.026],[.022,0,0,0]],1,1);
  fold(slate,[[-.136,.157,0,0],[-.06,.091,.033,.021],[.01,0,0,0]],1,1);
  return v.map((a,i)=>{
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb[i],3));
   g.computeVertexNormals();return g.rotateY(.58);
  });
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  function part(g,y=0){
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:13,specular:0x121119,emissive:0x030304});
   m.userData.tx13=1;const o=mesh(g,m,w,0,y);o.userData.ol=1;return o;
  }
  part(geo[0]);w.kor182={plume:part(geo[1],.55),t:0,shots:new WeakSet()};return w;
 }
 // 190 ile aynı doğrudan Hızlı Ok denetimi; izlenen atışlar bu modele ait.
 const kit={base:'Kuzgun Yayı',cls:'avci',m:'bow',make,projectile:KIT182.get('Gölge Yayı').projectile,life:.21,shine(k){
  const u=k.t/k.kit.life;
  k.plume.rotation.x=1.3*u*(1-u);
  k.plume.material.specular.setHex(0x121119).addScalar(.17*u*u);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,r=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.a_hizli)k.shots.add(s);
  return r;
 };
}
