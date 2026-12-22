/* 184 · Mezar Gürzü ve Yer Kıran. Geometri kuşanınca bir kez üretilir.
   İki kapalı yüzey: gövde ve yalnız temasta değişen kakmalar. */
{
 const cache=[],fire=new THREE.Color(0xcf5011),stone=0x40404a,coal=0x24232b,slate=0x606171,iron=0x878990,silver=0xc6bfaf,
  oak=0x6a4230,copper=0x9c5635,brass=0xcd9655,ivory=0xf2d394,jade=0x377578;
 function form(axe,rich){
  const pos=[[],[]],rgb=[[],[]],c=new THREE.Color();
  function tri(a,b,d,col,i){
   pos[i].push(...a,...b,...d);c.setHex(col).convertSRGBToLinear().multiplyScalar(.62);
   for(let j=0;j<3;j++)rgb[i].push(c.r,c.g,c.b);
  }
  // Z boyunca kesitler; sıfır yarıçaplı uçlar birer kapak.
  function turn(rows,col,i=0){
   let prev;
   for(const [z,r] of rows){
    const ring=Array.from({length:8},(_,j)=>[r*Math.cos(j*Math.PI/4),r*Math.sin(j*Math.PI/4),z]);
    if(prev)for(let j=0;j<8;j++){
     const k=(j+1)%8;
     if(prev[0][0])tri(prev[j],prev[k],ring[k],col,i);
     if(r)tri(prev[j],ring[k],ring[j],col,i);
    }
    prev=ring;
   }
  }
  // İki yüzde aynı desen, kenarlarda koyu kesit. Gürzde eksen çevresine dizilir.
  function plate(points,y,col,i=0,angle=0){
   const a=Math.cos(angle),b=Math.sin(angle),v=points.map(([x,z])=>new THREE.Vector2(x,z));
   if(THREE.ShapeUtils.isClockWise(v))v.reverse();
   const ring=d=>v.map(({x,y:z})=>[x*a-d*b,x*b+d*a,z]),l=ring(-y),r=ring(y);
   for(const [j,k,h]of THREE.ShapeUtils.triangulateShape(v,[])){tri(l[j],l[k],l[h],col,i);tri(r[h],r[k],r[j],col,i);}
   for(let j=0;j<v.length;j++){
    const k=(j+1)%v.length;
    tri(l[j],r[j],r[k],stone,i);tri(l[j],r[k],l[k],stone,i);
   }
  }
  // GRIP15'in ikinci el hedefi z=-.21; yalnız baltada arka sargıyı uzat.
  const rim=axe||rich?brass:iron,tail=axe?-.16:0;
  turn([[-.16+tail,0],[-.132+tail,.036],[.15,.034],[.39,.025],[.6,.039],[.63,0]],oak);
  turn([[-.176+tail,0],[-.15+tail,.047],[-.116+tail,.042],[-.11+tail,.031]],rim);
  for(let z=axe?-.24:-.09;z<.12;z+=.05)turn([[z-.024,.031],[z-.018,.04],[z+.024,.036]],coal);
  turn([[.128,.03],[.145,.045],[.17,.041],[.18,.027]],rim);
  if(!axe){
   // Çan formunu çevreleyen altı yivli taş dilim.
   turn([[.39,0],[.43,.054],[.52,.086],[.645,.099],[.7,.069],[.746,.033],[.76,0]],stone);
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3;
    plate([[.04,.43],[.12,.52],[.154,.64],[.123,.702],[.067,.739],[.043,.692]],.024,slate,0,a);
    plate([[.06,.47],[.113,.527],[.145,.643],[.116,.691],[.091,.698],[.124,.633],[.099,.552]],.026,silver,0,a);
    if(rich){
     plate([[.064,.511],[.109,.608],[.096,.668],[.079,.634]],.028,brass,0,a);
     plate([[.068,.692],[.164,.75],[.122,.672]],.022,brass,0,a);
    }
   }
   turn([[.382,.024],[.406,.064],[.445,.066],[.46,.048]],rim);
   turn([[.684,.075],[.709,.09],[.731,.064],[.74,.042]],rich?brass:0xb08856,1);
   if(rich){
    turn([[.304,.022],[.344,.047],[.377,.037],[.407,.051]],stone);
    turn([[.328,.036],[.343,.05],[.356,.043]],brass);
    turn([[.728,.04],[.768,.055],[.789,.04],[.849,0]],brass);
   }else turn([[.735,.024],[.754,.05],[.77,.043],[.79,0]],iron);
  }else{
   // Bazalt hilalin basamaklı kırığı, aralıklarından bakır fay geçer.
   turn([[.29,.023],[.393,.05],[.696,.067],[.845,.043],[.912,0]],stone);
   turn([[.38,.03],[.404,.061],[.446,.054],[.458,.034]],copper);
   plate([[-.185,.609],[-.233,.73],[-.185,.821],[-.079,.789],[.023,.857],[.124,.809],[.247,.916],[.208,.788],[.36,.686],[.323,.59],[.288,.606],[.304,.534],[.215,.414],[.121,.375],[.163,.526],[.098,.603],[-.033,.569],[-.115,.653]],.035,stone);
   plate([[.247,.916],[.339,.831],[.388,.709],[.365,.608],[.341,.629],[.346,.574],[.282,.454],[.203,.393],[.121,.375],[.217,.478],[.292,.586],[.284,.676],[.229,.775]],.026,silver);
   plate([[.248,.872],[.325,.79],[.346,.684],[.319,.606],[.293,.626],[.299,.552],[.202,.426],[.238,.532],[.266,.647],[.226,.739]],.037,copper);
   plate([[-.165,.633],[-.206,.734],[-.17,.79],[-.04,.759],[-.033,.609],[-.11,.683]],.043,slate);
   plate([[-.22,.699],[-.23,.733],[-.185,.821],[-.077,.789],[-.167,.775]],.045,brass);
   plate([[.041,.689],[.246,.819],[.308,.704],[.252,.62],[.158,.487],[.192,.574],[.124,.638]],.045,coal);
   plate([[.001,.918],[.057,.8],[.139,.74],[.06,.63],[.002,.464],[-.054,.608],[-.109,.706],[-.059,.798]],.064,brass);
   plate([[0,.856],[.081,.716],[.004,.537],[-.077,.708]],.068,coal);
   plate([[0,.796],[.053,.712],[.002,.605],[-.042,.708]],.073,jade,1);
   plate([[-.012,.726],[.003,.779],[.015,.715],[.006,.661]],.074,ivory,1);
   plate([[.084,.692],[.15,.737],[.169,.705],[.282,.761],[.235,.696],[.173,.669],[.152,.701]],.05,brass,1);
   plate([[.15,.7],[.194,.641],[.219,.643],[.255,.556],[.207,.617],[.173,.613]],.051,copper,1);
   plate([[-.082,.707],[-.138,.74],[-.2,.721],[-.125,.712],[-.119,.694]],.05,brass,1);
  }
  return pos.map((p,i)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb[i],3));g.computeVertexNormals();return g;});
 }
 function make(it){
  const axe=it.uid==='n_yar',rich=it.rar>=2,id=axe?2:+rich,w=new THREE.Group(),geo=cache[id]||(cache[id]=form(axe,rich));
  w.name=axe?'Yer Kıran':'Mezar Gürzü';w.userData.silah72=1;
  const part=g=>{const m=new THREE.MeshPhongMaterial({vertexColors:true,shininess:20,specular:0x19171a,emissive:0x030303});m.userData.tx13=1;
   const node=mesh(g,m,w);node.userData.ol=1;return node;};
  part(geo[0]);w.kor182={edge:part(geo[1]),t:0,cast:null};return w;
 }
 KIT182.set('Mezar Gürzü',{m:'mace',base:'Mezar Gürzü',make,life:.13,shine(k){
  const u=k.t/k.kit.life;k.edge.position.z=.009*u*Math.sin((1-u)*Math.PI*2);
  k.edge.material.specular.setHex(0x19171a).addScalar(.48*u*u);
 }});
 KIT182.set('n_yar',{m:'axe',base:'Cellat Baltası',make,life:.19,shine(k){
  const u=k.t/k.kit.life;k.edge.scale.x=1+.12*u;
  k.edge.material.emissive.setHex(0x030303).lerp(fire,u*u);
 }});
}
