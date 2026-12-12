/* 196 · Ağır Arbalet: yıpranmış ahşap ve kesik köşeli demir bir lonca arması.
   Yüksek nadirlikte kare saçağın altında demirci damgası. İki opak parça. */
{
 const cache=[];
 function carve(rich){
  const iron=0x515462,dusk=0x292837,rim=0x899094,ash=0x9e6743,oak=0x70402c,grain=0x422e29,brass=0xbd8553;
  const list=[],marks=[],cube=new THREE.BoxGeometry(1,1,1);
  function block(tint,x,y,z,w,h,l,a=0){
   const p=PT(cube,x,y,z,0,a,0,w,h,l);p.tint=tint;list.push(p);
  }
  block(oak,0,0,.205,.094,.089,.733);
  block(ash,0,.046,.201,.086,.013,.688);
  for(let i=0;i<7;i++)block(i%3?oak:grain,(i%3-1)*.023,.053,(i*.19% .61)-.071,.006,.004,.06+.026*(i%4),.04);
  block(dusk,0,0,-.122,.109,.108,.102);
  block(rim,0,0,-.153,.112,.109,.019);
  block(iron,0,.018,.453,.219,.127,.233);
  block(dusk,0,.08,.455,.187,.025,.207);
  block(ash,0,.094,.468,.119,.015,.157);
  for(const d of [-1,1]){
   block(iron,.05*d,0,.113,.018,.094,.132);
   block(brass,.059*d,.008,.088,.009,.067,.022);
   block(grain,.16*d,.015,.447,.126,.079,.094);
   block(ash,.16*d,.058,.447,.092,.011,.066);
   // Küt uçlu, birbirinden kopuk iki basamak; kare oyuklar açık bırakılır.
   block(iron,.234*d,.012,.494,.244,.072,.052);
   block(rim,.226*d,.049,.505,.197,.009,.013);
   block(iron,.319*d,.015,.403,.078,.079,.187);
   block(dusk,.319*d,.015,.318,.09,.091,.063);
   block(rim,.319*d,.062,.334,.069,.008,.024);
   block(iron,.271*d,.011,.372,.095,.072,.044);
   block(brass,.317*d,.056,.451,.046,.009,.046,Math.PI/4);
   block(dusk,.317*d,.061,.451,.023,.006,.023,Math.PI/4);
   block(brass,.067*d,.026,.567,.022,.098,.021);
   for(const z of [.399,.464])marks.push(PT(cube,.027*d,0,z-.453,0,.53*d,0,.066,.013,.018));
   if(rich){
    block(dusk,.104*d,.065,.398,.053,.121,.181);
    block(rim,.103*d,.121,.404,.042,.025,.171);
    block(brass,.103*d,.135,.445,.044,.01,.031);
    block(iron,.075*d,.115,.315,.126,.05,.064,.38*d);
    block(rim,.072*d,.144,.315,.102,.013,.022,.38*d);
    block(ash,.268*d,.011,.558,.097,.059,.096);
    block(iron,.294*d,.017,.589,.09,.078,.087);
    block(brass,.301*d,.058,.589,.035,.009,.063);
   }
  }
  if(rich){
   block(iron,0,.135,.339,.119,.049,.106);
   block(brass,0,.161,.339,.075,.013,.075,Math.PI/4);
   block(dusk,0,.17,.339,.045,.008,.045,Math.PI/4);
   block(rim,0,.177,.339,.022,.006,.022);
  }
  const g=mergeParts(list),rgb=[],c=new THREE.Color();
  for(const p of list){
   c.setHex(p.tint).convertSRGBToLinear().multiplyScalar(.72);
   for(let i=0;i<cube.index.count;i++)rgb.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));return [g,mergeParts(marks)];
 }
 function make(it){
  const i=+(it.rar>=2),[body,glyph]=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const part=(g,opts,y=0,z=0)=>{const o=mesh(g,new THREE.MeshPhongMaterial(opts),w,0,y,z);o.material.userData.tx13=1;o.userData.ol=1;return o;};
  part(body,{vertexColors:true,flatShading:true,shininess:19,specular:0x131319,emissive:0x030303});
  const mark=part(glyph,{color:0x9a6438,shininess:31,specular:0x1d1711},.114,.453);
  w.kor182={mark,t:0,shots:new WeakSet(),marks:new WeakSet()};return w;
 }
 // Kıyamet ile aynı ilk temas filtresi; bu eşyanın kendi damgası ve atışları.
 const kit={m:'xbow',base:'Ağır Arbalet',cls:'arbalet',make,projectile:KIT182.get('Kıyamet Arbaleti').projectile,life:.17,shine(k){
  const u=k.t/k.kit.life,p=4*u*(1-u);
  k.mark.position.y=.114+.027*p;k.mark.scale.z=1+.23*p;
  k.mark.material.specular.setHex(0x1d1711).addScalar(.26*u*u);
 }};
 KIT182.set(kit.base,kit);
 // Yaylım Ateşi aynı s ve aynı türü kullanır; yalnız doğrudan üretilenleri işaretle.
 const cast=uCast,proj=ARCH.proj;
 uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.b_atis)k.shots.add(s);
  return out;
 };
 ARCH.proj=function(s){
  const k=P?.rig?.weapon?.kor182,n=PROJ.length,out=proj.apply(this,arguments);
  if(k?.kit===kit&&k.shots.has(s))for(let i=n;i<PROJ.length;i++){
   const p=PROJ[i];if(p.s===s&&p.own==='p'&&p.kind==='arrowbig')k.marks.add(p);
  }
  return out;
 };
}
