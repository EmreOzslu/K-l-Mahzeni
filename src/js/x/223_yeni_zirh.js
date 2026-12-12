/* 223 · Kül İşliği: eight Blender bind poses, six distinct signed silhouettes per armor and head slot. */
const GEAR223=(()=>{
 // [waist, shoulder, head, face center, cut, base textile, leather, forged metal, polished edge, class pigment]
 const rows={
  sovalye:[1.055,1.512,1.720,.043,0,0x514b43,0x594639,0x586269,0xb1afb0,0xc67644],
  bekci:  [1.055,1.513,1.721,.044,1,0x45433a,0x675142,0x58615c,0xaca089,0x72a799],
  avci:   [1.052,1.508,1.721,.043,2,0x535040,0x5b4939,0x4e5e4f,0xada786,0xacb17a],
  arbalet:[1.054,1.508,1.722,.044,3,0x545052,0x594232,0x596065,0xad9c82,0xc78d58],
  rahibe: [1.012,1.414,1.632,.036,4,0x6d6056,0x58433b,0x76645e,0xc1a894,0xb991aa],
  dansci: [1.012,1.404,1.609,.038,5,0x5d5363,0x5f4650,0x5b637c,0xbcc6d3,0x969acc],
  cadi:   [1.010,1.416,1.634,.036,6,0x575462,0x4a424f,0x56687a,0xb9b9b0,0x80b5cb],
  rahip:  [1.052,1.516,1.722,.043,7,0x594746,0x5d3f36,0x655f58,0xb2a085,0xb77079]
 };
 const metals=[.02,.08,.24,.45,.66,.74],rough=[.98,.92,.82,.72,.57,.51];
 const cache=new Map(),col=new THREE.Color(),pi=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
 const colors=new Map();
 function rgb(c){if(!colors.has(c)){col.setHex(c).convertSRGBToLinear();colors.set(c,[col.r,col.g,col.b]);}return colors.get(c);}
 function builder(ref){
  const p=[],cc=[],ix=[],skin=[],wt=[],bone=Object.fromEntries(ref.skeleton.bones.map((b,i)=>[b.name,i]));
  function v(x,y,z,c,k,w){
   const i=p.length/3,a=rgb(c);
   p.push(x,y,z);cc.push(a[0]*k,a[1]*k,a[2]*k);
   if(typeof w==='string'){skin.push(bone[w],0,0,0);wt.push(1,0,0,0);}
   else {skin.push(bone[w[0]],bone[w[1]],0,0);wt.push(1-w[2],w[2],0,0);}
   return i;
  }
  function weave(r,closed=false,flip=false){
   for(let y=1;y<r.length;y++)for(let i=closed?0:1;i<r[y].length;i++){
    const j=(i+r[y].length-1)%r[y].length,a=r[y-1][j],b=r[y-1][i],c=r[y][i],d=r[y][j];
    if(flip)ix.push(a,c,b,a,d,c);else ix.push(a,b,c,a,c,d);
   }
  }
  function disk(cx,cy,cz,rx,ry,depth,c,b,orient=1,steps=6){
   const r=[];for(const [level,z,shade] of [[.08,depth,1.3],[.68,depth*.8,1.08],[1,0,.82]])r.push(Array.from({length:steps},(_,j)=>{
    const a=j/steps*2*pi;return v(cx+Math.cos(a)*rx*level,cy+Math.sin(a)*ry*level,cz+z*orient,c,shade,b);
   }));weave(r,true,orient<0);
  }
  function leaf(list,c,edge,w,back=false){
   const rows=list.map(([x,y,z,dx,dy,dept])=>[-1,-.7,0,.7,1].map((u,i)=>
    v(x+u*dx,y+u*dy,z+(back?-1:1)*(1-Math.abs(u))*dept,i===0||i===4?edge:c,i===2?1.07:.87,typeof w==='function'?w(y):w)));
   weave(rows,false,back);
  }
  function finish(){const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));
   g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(skin,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(wt,4));
   g.setIndex(ix);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return g;
  }
  return {v,weave,disk,leaf,finish};
 }
 function armor(b,r,t){
  const [wa,sh,, ,clz,cloth,hide,iron,edge,pig]=r, h=sh-wa,small=h<.43;
  const w=(small?.167:.202)*(clz===5?.92:clz===1?1.04:1), f=small?.197:.218;
  const color=t===0?cloth:t===1?hide:t===2?iron:t===3?cloth:t===4?iron:clz===1||clz===4?edge:iron;
  const trim=t===0?hide:t===1?cloth:t===2?hide:t===3?pig:edge;
  function bone(y){const u=(y-wa)/h;return u<.25?['pelvis','spine_01',cl(u/.25)]:u<.48?['spine_01','spine_02',cl((u-.25)/.23)]:['spine_02','spine_03',cl((u-.48)/.23)];}
  function point(u,k,d=0){
   const v=Math.abs(k);
   const cut=[.012*Math.cos(k*4),.027*v,.028*k,-.02*v,.022*Math.cos(k*4),.044*k,.013*Math.sin(k*7),-.02*(1-v)][clz];
   const dy=(u<.19?cut*(1-u/.19):0)+(u>=.82?(-.077+Math.abs(k)*.078)*((u-.82)/.18):0);
   const x=w*k*(.89+.15*Math.sin(u*pi)+.13*u+(t>=3?.075*u:0));
   const zf=f-.014*Math.sin(u*4)+.006*Math.sin(k*pi*3+t)-(u>.82?(u-.82)*.33:0);
   return [x,wa+u*h+dy,zf-(zf-.023)*v**3.6+d];
  }
  // Open armholes are defined by shoulder straps rather than a rigid shoulder tube.
  const fit=[];
  for(const back of [false,true]){
   const fill=[0,.055,.18,.34,.50,.68,.81,.9,1].map((u,i)=>Array.from({length:17},(_,j)=>{
    const k=j/8-1,[x,y,z]=point(u,k);
    const v=Math.abs(k), fold=t===0?.02*Math.cos(k*41+i*1.1):.012*Math.sin(k*21+i*1.9);
    const z2=back?-(small?.128:.126)-(t>=3?.02:.006)+(v**3.8)*.13-fold:z+fold*.32;
    const c=i===0||i===8||j===0||j===16?trim:color;
    return b.v(x,y,z2,c,.93+.1*Math.cos(k*17+i)+.11*v,bone(y));
   }));
   b.weave(fill,false,back);fit.push(fill);
  }
  // Dressmaker's side seams close the lower torso, but leave actual armholes.
  for(const j of [0,16])b.weave(fit[0].slice(0,6).map((row,i)=>[row[j],fit[1][i][j]]),false,j===0);
  const strip=(points,c=trim,e=edge,back=false)=>b.leaf(points,c,e,bone,back);
  const mark=(u,k,rx,ry,c=pig,depth=.014,n=6)=>{const [x,y,z]=point(u,k,.03);b.disk(x,y,z,rx,ry,depth,c,bone(y),1,n);};
  // Each tier changes construction, not hue: wrapped work cloth, diagonal harness,
  // lap-seamed cuirass, articulated mantle, broad forged panoply, and class relic.
  if(t===0){
   const sig=[.37,-.72,.62,-.44,-.19,.54,-.52,.03][clz];
   const patch=[[.15,sig,.02],[.25,sig-.08,.03],[.41,sig+.08,.031]].map(([y,x,d])=>[...point(y,x,d),d*.9,0,.005]);
   strip(patch,hide,trim);
   for(let i=0;i<4;i++) mark(.23+i*.027,sig+.071,.003,.006,trim,.004,4);
   for(let i=0;i<9;i++) mark(.085+.012*Math.cos(i),-.8+i*.18,.007,.003,hide,.004,4);
  }
  if(t===1)for(let j=0;j<(clz%2?2:1);j++){
   const d=[1,-1,1,-1,1,-1,-1,1][clz];
   const p=[[.04,-.78],[.28,-.45],[.54,.09],[.76,.57],[.99,.74]].map(([u,k])=>[...point(u,k*d+j*.12,.019+j*.007),.031+clz*.001,-.013*d,.012]);
   strip(p,cloth,trim);
   mark(.54,.09*d+j*.12,.025,.03,t===1?iron:edge,.015,4);
  }
  if(t>=2)for(let j=0;j<(t===2?4:5);j++){
   const y=.19+j*.128, n=t===2&&clz%2?.52:.79;
   for(const s of [-1,1]){
    const tilt=(clz%3-1)*.063;
    const p=[[y-.029,.07],[y,.43],[y+.068+tilt,n]].map(([u,k])=>[...point(u,k*s,.017+j*.002),.015*s,.028+(clz%3)*.005,.017]);
    strip(p,t===3?hide:iron,t===2?hide:trim);
   }
  }
  if(t>=3)for(const s of [-1,1]){
   const radial=[.77,.77,.89,.9,.72,.92,.70,.88][clz], y=sh-.012, side=w*(.90+(clz===1?.11:0));
   const fin=(t-2)*(.025+.012*(clz%3));
   // Open segmented shoulder at spine; beyond the shoulder follows upper arm.
   const pad=i=>{
    const spread=[0,.018,.04,.064][i]*(t===3?1:1.28);
    const zz=[-.113,-.059,.013,.080,.115][(clz+i*2)%5];
    const rise=fin*(clz===5||clz===6?1.22:.52);
    b.leaf([[s*side*.67,y-.043+i*.008,.080+zz*.25,.032,.008,.014],
      [s*(side+spread),y+i*.005+rise,zz,.046,.022,.049],
      [s*(side+(spread+fin)*radial),y-.064+i*.017+rise,zz-.071,.014+.003*i,.008,.016]],i%2?trim:iron,t>=4?edge:hide,['spine_03',s>0?'upperarm_l':'upperarm_r',.34+i*.095]);
   };
   for(let i=0;i<t-1;i++)if(t!==3||clz!==2||s===1)pad(i);
  }
  if(t>=3){
   // Eight insignia silhouettes: riveted cross, clasp chain, feather, arrow,
   // lance rays, paired crescents, forked storm, and open blood seal.
   const sgn=[[[0,-.19],[0,.20]], [[-.42,0],[.42,0]]];
   const sig=[
    sgn, [[[-.32,-.11],[0,.21],[.32,-.11]], [[-.32,-.11],[0,-.28],[.32,-.11]]],
    [[[-.51,.19],[-.18,.12],[.13,-.12],[.42,-.27]], [[-.22,.12],[.04,.24],[.17,.22]]],
    [[[-.52,-.19],[0,.14],[.52,-.19]], [[0,-.2],[0,.37]]],
    [[[-.41,-.22],[-.2,-.11],[0,.34]], [[0,.34],[.2,-.11],[.41,-.22]]],
    [[[-.51,.13],[-.22,.3],[-.09,-.16]], [[.51,.13],[.22,.3],[.09,-.16]]],
    [[[-.26,.33],[.14,.09],[-.09,-.04],[.14,-.32]], [[.14,.09],[.45,.27]]],
    [[[-.36,-.20],[0,.34],[.36,-.20]], [[.36,-.20],[0,-.29],[-.36,-.20]]]
   ][clz];
   for(const st of sig)strip(st.map(([k,y])=>[...point(.60+y*.68,k,.053),.008+t*.002,.009,.012]),t===3?pig:trim,iron);
   if(t>=4)mark(.56,0,.023+(clz%3)*.007,.033,pig,.027,clz===1?8:4);
  }
 }
 // Gerçek sırt dikişine oturan tek parça yün. Omuz hattı zırhın üst
 // sırasındaki 13 düğümle aynı koordinatlardadır. Üstte aralık yok.
 function mantle(ref,r,t){
  const [,sh,,,c,,,,,pig]=r,small=sh<1.46, b=builder(ref);
  const w=(small?.167:.202)*(c===5?.92:c===1?1.04:1);
  const len=(t===4?.39:.56)*[1,.76,.91,.72,1.06,.78,1.14,1.08][c];
  const dye=[0x683634,0x365350,0x465338,0x644037,0x643a4b,0x393959,0x2e485c,0x54222b][c];
  const folds=[0,.005,.045,.14,.24,.36,.48,.60,.73,.82,.903,.93,.955,.985,1];
  const rows=folds.map((u,i)=>Array.from({length:15},(_,j)=>{
   const k=j===0?-.75:j===14?.75:(j-7)*.125*(j===1||j===13?.945:1);
   const q=k/.75,v=Math.abs(q),wave=Math.cos(q*3.4*pi+.43*c+u*.83);
   const open=cl(u/.16),blend=open*open*(3-2*open);
   const top=sh-.077+Math.abs(k)*.078;
   const back=-(small?.128:.126)-.02+Math.abs(k)**3.8*.13-.012*Math.sin(k*21+15.2);
   const cut=[.084*v,.035*v*v,.085*q,.043*v+.03*q,.08*v-.025*q,
      .082*(1-v)**2-.047*q,.064*Math.cos(q*pi*1.4),.10*v*v][c];
   const drop=(t===4?.56:1)*u**3*(cut+.010*wave);
   const x=w*k*(1.095+u*(t===4?.33:.49)+.073*Math.sin(pi*u))+.01*wave*u;
   // Dar yakayı omuzun üstünden dışa sar; üst zırhın üçgenleri kumaştan çıkmasın.
   const y=top-(top-sh+.077)*blend-len*u+drop+(i===1?.01:0);
   const z=i?-.174-.049*u-.016*wave*(.47+.53*u)+.020*v**3:back;
   const stitch=!j||j===14||i===14||i===11&&t===5;
   const shade=stitch?.67:.79+.21*wave+.063*Math.sin(q*26+u*4);
   return b.v(x,y,z,stitch?pig:dye,shade,['spine_03','pelvis',.82*cl((u-.19)/.81)]);
  }));
  b.weave(rows);
  const g=b.finish();
  g.userData.seam=rows[0].length*2;
  g.attributes.position.setUsage(THREE.DynamicDrawUsage);
  g.attributes.normal.setUsage(THREE.DynamicDrawUsage);
  return g;
 }
 function helm(b,r,t){
  const [,,y,z,clz,cloth,hide,iron,edge,pig]=r;
  const small=y<1.7, rx=(small?.091:.108),rz=(small?.098:.116),h=small?.11:.12;
  const regent=t===5&&clz===0;
  const c=regent?0x273034:t<1?cloth:t<2?hide:iron, trim=regent?0x856b49:t<2?hide:t===2?cloth:edge,H='head';
  const defs=[
   [[.32,1.07],[.45,1.04],[.67,1],[.95,.76],[1.09,.25]],
   [[-.04,1.15],[.11,1.18],[.28,1.03],[.70,.89],[1.04,.57],[1.12,.08]],
   [[.07,1.15],[.15,1.2],[.3,1.04],[.74,.98],[1.07,.58],[1.16,.13]],
   [[-.19,1.12],[.07,1.16],[.41,1.14],[.73,.99],[1.11,.66],[1.26,.19]],
   [[-.27,1.2],[.08,1.19],[.54,1.14],[.89,.94],[1.16,.64],[1.25,.18]],
   [[-.32,1.22],[.01,1.21],[.56,1.14],[.94,.99],[1.17,.69],[1.29,.24]]
  ][t];
  const shell=defs.map(([f,w],i)=>Array.from({length:20},(_,j)=>{
   const a=2*pi*j/20,s=Math.sin(a),m=Math.cos(a),front=Math.max(0,m),back=Math.max(0,-m);
   const bend=(.35*front**5-(t>0?.44:0)*back**3)*(1-i/(defs.length-1));
   const bump=[0,.037,.12,.025,.085,.15,.125,.063][clz];
   const x=rx*s*w*(1+bump*Math.cos(a*2))*(1+.022*Math.cos(j*4+i));
   return b.v(x,y+h*(f+bend+.09*Math.sin(a*(clz%3+2))*i/defs.length),z+(rz*m*w+.017*front)*(1+.024*Math.cos(j*3)),
    i===0||i===1&&t>=2?trim:c,.9+.14*Math.sin(a*3+t),H);
  }));b.weave(shell,true);
  // Close crown without an open pixel hole in close-up.
  const apex=Array.from({length:20},(_,i)=>b.v(0,y+h*(defs.at(-1)[0]+.04),z,trim,.91,H));
  b.weave([shell.at(-1),apex],true);
  if(t===0){
   // Short frontal brow-binding and class-specific patched wrap seam. Face remains open.
   const k=[-.6,.5,.3,-.5,.1,-.18,.66,-.28][clz];
   b.leaf([[k*rx*.65,y+h*.59,z+rz*.87,rx*.06,.004,.004],[k*rx*.78,y+h*.81,z+rz*.69,rx*.07,.004,.005],[k*rx*.91,y+h*.94,z+rz*.48,rx*.04,.002,.003]],hide,cloth,H);
  }
  if(t>=1)for(const s of [-1,1]){
   const jaw=[-.54,-.65,-.42,-.4,-.62,-.26,-.41,-.58][clz]+(t===1?.13:0);
   if(t>=2||s===(clz%2?1:-1)) b.leaf([[s*rx*.78,y+h*.25,z+rz*.74,.027,0,.008],
    [s*rx*.9,y+h*.02,z+rz*.57,.033,-.014*s,.018],
    [s*rx*(.91-(clz%3)*.13),y+h*jaw,z+rz*(.19+(clz%3)*.17),.014,0,.005]],
    t===1?cloth:iron,trim,H);
  }
  if(t===2||t===3){
   // T2 face-open segmented visor; T3 signed brow with class-length crest.
   if(t===2)b.leaf([[-rx*.92,y+h*.31,z+rz*.65,.006,.012,.004],[0,y+h*.38,z+rz*1.28,.008,.019,.008],[rx*.92,y+h*.31,z+rz*.65,.006,.012,.004]],iron,trim,H);
   if(t===3)for(const s of [-1,1]){
    const u=clz%2?.16:.36;
    b.leaf([[s*rx*.17,y+h*.54,z+rz*1.15,.024,.005,.011],[s*rx*.71,y+h*.87,z+rz*.75,.025,.017,.016],[s*rx*(.92+u),y+h*(1.02+u),z-rz*.78,.008,.009,.003]],iron,trim,H);
   }
  }
  if(regent){
   // The forge regent's stepped crown: a central raised ridge, vented cheek guards and brass pinwork.
   const steel=0x464f51,soot=0x282d2b,brass=0xb09364,hot=0xcd9250;
   b.leaf([[0,y+h*.66,z+rz*1.04,.032,.003,.01],[0,y+h*.97,z+rz*.97,.039,.006,.015],
     [0,y+h*1.45,z+rz*.39,.039,.014,.017],[0,y+h*1.88,z-rz*.04,.023,.008,.011],[0,y+h*1.76,z-rz*.56,.006,.003,.005]],steel,brass,H);
   for(const sg of [-1,1]){
    b.leaf([[sg*.019,y+h*.66,z+rz*1.085,.019,.003,.008],[sg*.071,y+h*.73,z+rz*.93,.025,.007,.012],
      [sg*.117,y+h*.57,z+rz*.50,.017,.012,.007],[sg*.138,y+h*.46,z-rz*.24,.006,.011,.004]],soot,brass,H);
    b.leaf([[sg*.098,y+h*.59,z+rz*.71,.023,.004,.014],[sg*.124,y+h*.26,z+rz*.64,.023,.011,.016],
      [sg*.126,y-h*.08,z+rz*.54,.021,.016,.008],[sg*.094,y-h*.47,z+rz*.37,.008,.005,.01]],steel,brass,H);
    b.leaf([[sg*.129,y+h*.56,z+rz*.37,.018,.012,.008],[sg*.143,y+h*.80,z-rz*.29,.020,.016,.007],
      [sg*.111,y+h*1.23,z-rz*.70,.008,.020,.004]],iron,soot,H,true);
    for(let i=0;i<3;i++)b.disk(sg*(.054+i*.019),y+h*(.70-.026*i),z+rz*(1.052-i*.102),.004,.004,.009,hot,H,1,5);
   }
   b.disk(0,y+h*.74,z+rz*1.15,.015,.026,.010,hot,H,1,4);
   return;
  }
  if(t>=4){
   const crest=[
    [[.18,.57,.98],[.47,1.11,.76],[.55,1.71,.06],[.82,1.54,-.43]],
    [[.06,.51,1.04],[.43,1.27,.68],[.98,1.31,.03],[1.31,1.17,-.22]],
    [[.12,.78,.72],[.55,1.08,.47],[.91,1.39,-.29],[1.54,1.53,-.82]],
    [[.36,.68,.96],[.64,1.04,.65],[1.14,1.17,.04],[1.26,1.04,-.69]],
    [[.10,.61,.99],[.44,1.31,.48],[.54,1.8,-.24],[.73,1.91,-.66]],
    [[.17,.60,1.02],[.78,.94,.65],[1.32,1.34,-.03],[1.45,1.55,-.68]],
    [[.22,.65,1.02],[.77,1.14,.46],[.70,1.56,-.15],[1.16,1.49,-.61]],
    [[.08,.58,1.06],[.53,1.24,.5],[.89,1.68,.02],[.65,1.91,-.51]]
   ][clz];
   for(const s of [-1,1]) b.leaf(crest.map(([x,j,k],i)=>[s*x*rx*(t===5?1.02:.88),y+h*j*(t===5?1:.85),z+rz*k,.013+(i<2?.013:0),(i%2?.013:-.012)*s,.012+(.009*(i===1))]),t===4?iron:pig,trim,H);
   if(t===5) b.disk(0,y+h*.59,z+rz*1.19,.024,.032,.016,pig,H,1,clz===1?8:4);
  }
 }
 function bell243(b,r,slot){
  const [wa,sh,y,z]=r,body='spine_03',H='head',coal=0x393e38,iron=0x726b54,brass=0xac8d54;
  if(slot==='armor'){
   armor(b,r,5);
   // Sağdaki döküm çanı silueti, soldaki kısa ve geniş mafsal. Yüzeyde kabartma ve ayrı perçin hattı.
   b.leaf([[.053,sh-.067,.187,.036,.004,.015],[.145,sh-.025,.149,.062,.018,.038],
     [.223,sh-.044,.114,.068,.031,.060],[.243,sh-.149,.093,.046,.026,.041],[.224,sh-.193,.073,.027,.016,.018]],coal,brass,[body,'upperarm_l',.4]);
   b.leaf([[-.065,sh-.073,.176,.028,.011,.015],[-.138,sh-.076,.159,.051,.022,.022],
     [-.199,sh-.147,.127,.041,.024,.033],[-.190,sh-.178,.115,.02,.004,.012]],iron,brass,[body,'upperarm_r',.39]);
   b.leaf([[0,wa+.17,.243,.048,.007,.016],[0,wa+.251,.244,.071,.012,.031],[0,wa+.292,.245,.039,.008,.02],
     [0,wa+.338,.232,.024,.004,.015]],coal,brass,body);
   for(const side of [-1,1])for(let i=0;i<3;i++)b.disk(side*(.042+i*.03),wa+.285+.018*i,.247-.016*i,.008,.008,.006,brass,body,1,5);
  }else{
   helm(b,r,4);
   b.leaf([[0,y+.072,z+.103,.046,.004,.012],[0,y+.110,z+.10,.069,.005,.021],
    [0,y+.168,z+.055,.077,.010,.024],[0,y+.195,z-.016,.061,.012,.015],[0,y+.180,z-.072,.034,.003,.006]],coal,brass,H);
   for(const side of [-1,1]){
    b.leaf([[side*.071,y+.095,z+.089,.027,.005,.017],[side*.112,y+.072,z+.097,.022,.013,.020],
     [side*.133,y+.013,z+.071,.022,.014,.017],[side*.129,y-.052,z+.048,.016,.012,.006]],iron,brass,H);
    b.disk(side*.082,y+.087,z+.098,.011,.011,.010,brass,H,1,6);
   }
   b.disk(0,y+.124,z+.121,.014,.027,.011,brass,H,1,6);
  }
 }
 function active(cls,slot,t,ref){
  const row=rows[cls],bell=cls==='bekci'&&t===6;
  if(!row||!ref?.isSkinnedMesh||!Number.isInteger(t)||t<0||(t>5&&!bell))return null;
  const id=cls+'/'+slot+'/'+t,have=cache.get(id);if(have)return have;
  const b=builder(ref),m=Math.min(5,t);
  if(bell)bell243(b,row,slot);else if(slot==='armor')armor(b,row,t);else if(slot==='helm')helm(b,row,t);else return null;
  const geometry=b.finish(), material=new THREE.MeshStandardMaterial({
   vertexColors:true,metalness:metals[m],roughness:rough[m],side:THREE.DoubleSide,
   envMapIntensity:1.08
  });
  const base=ref.material;
  if(base?.userData?.rim170){material.userData.rim170=base.userData.rim170;material.userData.kafesTint=base.userData.kafesTint;
   material.onBeforeCompile=rim170;material.customProgramCacheKey=()=>'rim170-kafes';}
  const part={geometry,material,cape:slot==='armor'&&t>=4?mantle(ref,row,m):null};cache.set(id,part);return part;
 }
 // Yün ile metal aynı yansımayı paylaşmasın. Tüm sınıflarda tek mat malzeme.
 const wool=new THREE.MeshStandardMaterial({vertexColors:true,metalness:0,roughness:.98,
  envMapIntensity:.34,side:THREE.DoubleSide});
 const before=eq170;
 eq170=function(r,K){
  const ans=before(r,K), display=P?.rig===r&&MODE!=='create'&&P.cls===r.kgc;
  if(!display&&!K.forged223)return ans;
  if(K.forged223?.cape)K.forged223.cape.visible=false;
  for(const slot of ['armor','helm']){
   const id='kg_'+slot,ref=K.parts[id],d=display?P.eq?.[slot]?.km222:null;
   const current=d?.cls===r.kgc&&d.slot===slot?active(r.kgc,slot,d.tier,ref):null;
   const parts=K.forged223;let mesh=parts?.[slot];
   if(!current){if(mesh)mesh.visible=false;continue;}
   if(!mesh){
    mesh=ref.clone(false);mesh.name='km223_'+slot;mesh.bind(ref.skeleton,ref.bindMatrix);
    mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;
    ref.parent.add(mesh);(K.forged223||(K.forged223={}))[slot]=mesh;
   }
   if(mesh.geometry!==current.geometry){mesh.geometry=current.geometry;mesh.material=current.material;}
   mesh.visible=true;ref.visible=false;
   if(slot==='armor'){
    if(current.cape){
     const p=K.forged223;
     if(!p.cape){
      const o=p.cape=ref.clone(false);o.name='km223_cape';o.bind(ref.skeleton,ref.bindMatrix);
      o.material=wool;o.castShadow=false;o.frustumCulled=false;ref.parent.add(o);
     }
     p.cape.geometry=current.cape;p.cape.visible=true;
    }
    if(K.parts.kg_start_armor)K.parts.kg_start_armor.visible=false;
    if(K.panel213)K.panel213.visible=false;
    for(const v of K.kafes)v.visible=false;
   }
  }
  return ans;
 };
 return {rows,active};
})();
