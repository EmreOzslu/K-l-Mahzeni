/* 942 · Zifiri Kat: fenerin burada yanmaz, hiçbir şey görünmez. Yol boyunca asılı çanlara vurdukça ses dalgası yayılır; geçtiği yerde duvarların
   hattı, düşmanlar ve sandıklar bir anlığına çizilir, sonra yine kararır. Çan uyuyanları da uyandırır.
   Adil kalsın diye: yanındaki iki adım hep seçilir, vurduğun yerden küçük bir yankı çıkar, saldıran düşmanın gözleri yanar, yer uyarıları karanlığın üstünde
   görünür ve sıradaki çan uzaktan solgun bir kıvılcım gibi durur.
   Çizim: ekranı kaplayan tek yarı saydam geçiş (dalga, duvar hattı ve düşman noktaları aynı gölgelendiricide), ışık ve nesne eklemez. Kapatma: ?c942=0 */
{
 const {T}=ARA940,DN=5,EN=10,CN=6;let ORT=null,MT=null;
 const U={ip:{value:new THREE.Matrix4()},c:{value:new THREE.Vector3()},h:{value:null},b:{value:new THREE.Vector2(1,1)},p:{value:new THREE.Vector3()},t:{value:0},
  d:{value:Array.from({length:DN},()=>new THREE.Vector4(0,0,0,0))},e:{value:Array.from({length:EN},()=>new THREE.Vector4(0,0,0,0))},cn:{value:Array.from({length:CN},()=>new THREE.Vector4(0,0,0,0))},ka:{value:1},gr:{value:null}};
 function malzeme(){if(MT)return;U.gr.value=SB830.gurultu();
  MT=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,fog:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
   vertexShader:'uniform mat4 ip;uniform vec3 c;varying vec3 r;void main(){vec4 q=ip*vec4(position.xy,1.,1.);r=q.xyz/q.w-c;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D h,gr;uniform vec3 c,p;uniform vec2 b;uniform float t,ka;uniform vec4 d[${DN}];uniform vec4 e[${EN}];uniform vec4 cn[${CN}];varying vec3 r;
  float du(vec2 q){return texture2D(h,q/b).r;}
  void main(){float k=c.y/max(.001,-r.y);vec2 w=c.xz+r.xz*k;
   float n=texture2D(gr,w*.21+t*.01).r;
   /* yankı: ön yüz ince bir halka, arkasında sönen iz */
   float iz=0.,on=0.;for(int i=0;i<${DN};i++){vec4 q=d[i];if(q.w<=0.)continue;float m=length(w-q.xy)+(n-.5)*.35,g=q.z-m;on+=q.w*exp(-g*g*5.);iz=max(iz,q.w*step(0.,g)*exp(-g*.13));}
   /* duvar hattı yalnız yankının değdiği yerde okunur */
   vec3 s0=vec3(.42,.78,.80),o=vec3(0.);
   if(iz+on>.004){float a0=du(w),s=.085,kn=0.;kn=max(kn,abs(a0-du(w+vec2(s,0.))));kn=max(kn,abs(a0-du(w-vec2(s,0.))));kn=max(kn,abs(a0-du(w+vec2(0.,s))));kn=max(kn,abs(a0-du(w-vec2(0.,s))));
    float s2=.26,ky=0.;ky=max(ky,abs(a0-du(w+vec2(s2,0.))));ky=max(ky,abs(a0-du(w-vec2(s2,0.))));ky=max(ky,abs(a0-du(w+vec2(0.,s2))));ky=max(ky,abs(a0-du(w-vec2(0.,s2))));
    /* taş derzi: yerde ince ızgara, duvar içinde tarama */
    vec2 f=abs(fract(w)-.5);float dz=smoothstep(.46,.5,max(f.x,f.y))*(1.-step(.5,a0)),ta=step(.75,a0)*smoothstep(.35,.5,abs(fract((w.x+w.y)*1.6)-.5))*.5;
    o=s0*(kn*1.15*iz+ky*.20*iz+(dz*.16+ta*.10)*iz*(.6+.8*n)+on*(.10+.34*step(a0,.5)*(.5+n)));}
   /* yakın çevre ve kahraman */
   float m=length((w-p.xz-vec2(0.,-.45))*vec2(1.,.86)),ya=1.-smoothstep(1.15,2.9,m+(n-.5)*.5);
   float ac=clamp(max(ya*.86,iz*.46),0.,1.);
   /* düşman: kırmızı karaltı ve iki göz */
   for(int i=0;i<${EN};i++){vec4 q=e[i];if(q.w<=0.)continue;vec2 v=(w-q.xy)/max(.8,q.z)-vec2(0.,-.55);if(dot(v,v)>6.)continue;float l=length(v*vec2(1.25,.62)),om=smoothstep(.62,.18,length((v-vec2(0.,.25))*vec2(1.,.8))),bs=smoothstep(.34,.16,length(v-vec2(0.,-.42)));o+=vec3(.95,.13,.05)*q.w*(max(om*.34,bs*.42)*(.65+.7*n)+exp(-l*l*3.)*.10);vec2 g=vec2(abs(v.x)-.115,v.y+.43);o+=vec3(1.,.55,.2)*q.w*(smoothstep(.06,.025,length(g*vec2(.8,1.15)))*1.7+exp(-dot(g,g)*90.)*.35);ac=max(ac,q.w*.55*exp(-l*l*1.6));}
   /* çanlar, sandıklar, çıkış: z renk türü */
   for(int i=0;i<${CN};i++){vec4 q=cn[i];if(q.w<=0.)continue;vec2 v=w-q.xy;if(dot(v,v)>16.)continue;float l=length(v-vec2(0.,-.9));vec3 k0=q.z<.5?vec3(1.,.70,.28):vec3(.25,.95,.80);o+=k0*q.w*(exp(-l*l*2.2)*.55+exp(-l*3.2)*.18);ac=max(ac,q.w*.7*exp(-l*l*.9));}
   float al=(1.-ac)*.992*ka;gl_FragColor=vec4(o*ka,al);
 #include <encodings_fragment>
 }`});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  ORT=new THREE.Mesh(g,MT);ORT.frustumCulled=false;ORT.renderOrder=900;ORT.name='zifir942';ORT.userData.keep12=1;ORT.userData.dyn=1;ORT.castShadow=ORT.receiveShadow=false;
  const vp=new THREE.Matrix4();ORT.onBeforeRender=(r,s,cm)=>{vp.multiplyMatrices(cm.projectionMatrix,cm.matrixWorldInverse).invert();U.ip.value.copy(vp);U.c.value.setFromMatrixPosition(cm.matrixWorld);};}
 /* ---------- plan: 3×4 düğümlük ızgarada başlangıçtan çıkışa kıvrılan yol, iki çıkmaz sandık odası ---------- */
 function kurZ(z){malzeme();const W=62,H=78,g=ARA940.izgara(z,W,H),G=z.grid,X=[12,31,50],Yy=[66,48,30,12],bas=RI(0,2),yol=[[bas,0]];let x=bas;
  for(let y=0;y<4;y++){const hedef=y===3?x:pick([0,1,2].filter(v=>v!==x));while(x!==hedef){x+=Math.sign(hedef-x);yol.push([x,y]);}if(y<3)yol.push([x,y+1]);}
  const an=([a,b])=>a+b*3,gez=new Set(yol.map(an)),bosl=[];for(let i=0;i<12;i++)if(!gez.has(i))bosl.push([i%3,(i/3)|0]);
  const cik=bosl.filter(([a,b])=>yol.some(([c,d],i)=>i>0&&i<yol.length-1&&Math.abs(a-c)+Math.abs(b-d)===1)).sort(()=>chance(.5)?1:-1).slice(0,2),R0=[];
  const od=([a,b],s)=>{const w=s||RI(7,10),h=s||RI(7,9),cx=X[a]+RI(-1,1),cy=Yy[b]+RI(-1,1),r=ARA940.oda(cx-(w>>1),cy-(h>>1),w,h);g.kutu(r.x,r.y,w,h,0);r.d=[a,b];return r;};
  const bag=(p,q)=>{const x0=p.cx,y0=p.cy,x1=q.cx,y1=q.cy;if(p.d[1]===q.d[1]){g.kutu(Math.min(x0,x1),y0-1,Math.abs(x1-x0)+1,3,0);g.kutu(x1-1,Math.min(y0,y1)-1,3,Math.abs(y1-y0)+3,0);}else{g.kutu(x0-1,Math.min(y0,y1),3,Math.abs(y1-y0)+1,0);g.kutu(Math.min(x0,x1)-1,y1-1,Math.abs(x1-x0)+3,3,0);}};
  for(let i=0;i<yol.length;i++){R0.push(od(yol[i],i===0?9:i===yol.length-1?11:0));if(i)bag(R0[i-1],R0[i]);}
  const sand=[];for(const c of cik){const r=od(c,7),k=R0.filter((q,i)=>i>0&&i<R0.length-1&&Math.abs(q.d[0]-c[0])+Math.abs(q.d[1]-c[1])===1)[0];bag(k,r);sand.push(r);}
  z.rooms=R0.concat(sand);z.exitRoom=R0[R0.length-1];z.start={x:R0[0].cx+.5,z:R0[0].cy+2.2};
  const wk=[];for(const r of R0.slice(1)){if(r.w>8&&r.h>7&&chance(.6)){for(const[a,b]of[[r.x+1,r.y+1],[r.x+r.w-2,r.y+r.h-2]])if(G[b*W+a]===0&&Math.abs(a-r.cx)>2&&Math.abs(b-r.cy)>1){G[b*W+a]=1;z.pil.add(b*W+a);wk.push([a,b]);}}}
  buildTiles(z);const k=kit557(z),M=k.M;
  /* çanlar: başlangıç, yolun her iki odasında bir, çıkıştan önceki oda */
  const can=[],ck=(r,i)=>{const cx=r.cx+.5,cy=r.cy-.6,b=can942(z,k,cx,cy);can.push({x:cx,z:cy,g:b,a:0,bek:0,sal:0,cal:0,i});};
  R0.forEach((r,i)=>{if(i===R0.length-1)return;if(i%2===0||i===R0.length-2)ck(r,i);});while(can.length>CN-1)can.splice(1+((can.length-2)>>1),1);
  for(const r of sand){addChest(z,r.cx+.5,r.cy+.5,false);k.bones(r.x+1.5,r.y+1.5,4);}
  for(const r of R0.slice(1)){if(chance(.7))k.bones(r.x+R(1.5,r.w-1.5),r.y+R(1.5,r.h-1.5),3);if(chance(.5))brk557(z,pick(['urn','barrel','crate']),r.x+.8,r.y+.8);}
  lore557(z,R0[0].cx-2.5,R0[0].cy+.5,T('Kör bekçinin taşı','The blind warden’s stone'),T('“Gözünü kapat, çanı dinle. Duvar sana nerede olduğunu söyler. Uyuyanlara da.”','“Close your eyes and listen to the bell. The wall will tell you where it stands. It tells the sleepers too.”'));
  k.B.flush(z);
  const e=z.exitRoom,ex=addExit(z,e.cx+.5,e.cy-1.5,'bossexit');ex.label=T('Alt kata in','Descend');ex.act=()=>ARA940.bitir(z);
  const dt=new Uint8Array(W*H*4);for(let i=0;i<W*H;i++){const v=G[i]===0?0:255;dt[i*4]=v;dt[i*4+1]=dt[i*4+2]=0;dt[i*4+3]=255;}const tx=new THREE.DataTexture(dt,W,H,THREE.RGBAFormat);tx.magFilter=tx.minFilter=THREE.NearestFilter;tx.needsUpdate=true;
  z.k942={can,sand,R0,DL:[],tx,W,H,ka:0,vur:0,cal:0,yk:new Map(),bulundu:0};}
 /* ayaklı çan: iki direk, kiriş, sallanan tunç */
 function can942(z,k,x,q){const M=k.M;for(const s of[-1,1]){k.box(M.woodD,x+s*.95,1.05,q,.18,2.1,.18);k.box(M.stoneD,x+s*.95,.1,q,.42,.2,.6);}k.box(M.woodD,x,2.12,q,2.4,.2,.2);const g=new THREE.Group();g.position.set(x,2,q);g.userData.dyn=1;g.userData.keep12=1;mesh(RG.cone,M.bronze,g,0,-.5,0,.44,.78,.44);mesh(RG.cyl,M.bronze,g,0,-.88,0,.47,.08,.47);mesh(RG.sph,M.bronze,g,0,-.16,0,.2,.16,.2);mesh(RG.sph,M.iron,g,0,-.86,0,.09,.1,.09);z.group.add(g);return g;}
 /* dalga {x,z,r,v,en,g} */
 const dalga=(z,x,q,en,v,g)=>{const L=z.k942.DL;if(L.length>=DN){let i=0;for(let j=1;j<L.length;j++)if(L[j].g*(1-L[j].r/L[j].en)<L[i].g*(1-L[i].r/L[i].en))i=j;L.splice(i,1);}L.push({x,z:q,r:.2,v,en,g,s:0});};
 function cal(z,c){const K=z.k942;if(c.bek>0||P.dead)return;c.bek=1.6;c.sal=1;c.cal++;K.cal++;sfx('bell');shake(.16);dalga(z,c.x,c.z,31,14.5,1);ringFx(c.x,c.z,0xffcf80,.4,2.4,.5);
  if(!guestNet()){const x=c.x,q=c.z;after(.9,()=>{if(Z!==z)return;let n=0;for(const e of z.enemies.slice().sort((a,b)=>Math.hypot(a.x-x,a.z-q)-Math.hypot(b.x-x,b.z-q)))if(!e.dead&&!e.aggro&&n<3&&Math.hypot(e.x-x,e.z-q)<19){e.aggro=true;n++;}});}
  if(K.cal===1)ARA940.satir('Ses duvarlara çarpıp geri geliyor. Işık sönmeden yolu aklında tut.','The sound strikes the walls and returns. Learn the way before it fades.');}
 function tikZ(z,dt){const K=z.k942;if(!ORT.parent||ORT.parent!==z.group)z.group.add(ORT);U.h.value=K.tx;U.b.value.set(K.W,K.H);U.t.value=z.t940;U.p.value.set(P.x,0,P.z);K.ka=Math.min(1,K.ka+dt*.9);U.ka.value=K.ka;if(!K.sin){K.sin=1;document.body.classList.add('zif942');}
  /* dalgalar */
  for(let i=K.DL.length-1;i>=0;i--){const w=K.DL[i];w.r+=w.v*dt*(1-.35*Math.min(1,w.r/w.en));if(w.r>w.en){w.r=w.en;}if(w.r>=w.en*.985||w.s>0){w.s+=dt;}if(w.s>2.4)K.DL.splice(i,1);}
  for(let i=0;i<DN;i++){const w=K.DL[i],v=U.d.value[i];if(!w){v.w=0;continue;}v.set(w.x,w.z,w.r+w.s*5,w.g*Math.max(0,1-w.s/2.4)*(w.en<8?1-.6*w.r/w.en:1));}
  /* düşman parıltısı */
  let n=0;for(const e of z.enemies){if(e.dead){continue;}let y=e.y942||0;y=Math.max(0,y-dt*.55);for(const w of K.DL){const d=Math.hypot(e.x-w.x,e.z-w.z);if(d<w.r&&d>w.r-1.4&&w.s<=0)y=Math.max(y,w.g);}const d=Math.hypot(e.x-P.x,e.z-P.z);if(e.aggro&&d<9)y=Math.max(y,e.act?.95:.32);e.y942=y;if(y>.02&&d<22&&n<EN)U.e.value[n++].set(e.x,e.z,Math.max(.7,e.r*2.6),y);}for(;n<EN;n++)U.e.value[n].w=0;
  /* çanlar ve çıkış */
  let j=0;for(const c of K.can){c.bek-=dt;if(c.sal>0){c.sal=Math.max(0,c.sal-dt*.35);c.g.rotation.z=Math.sin(z.t940*7)*.55*c.sal;}const d=Math.hypot(c.x-P.x,c.z-P.z);U.cn.value[j++].set(c.x,c.z,0,(d<34?(c.cal?.16:.34):0)*(.8+.2*Math.sin(z.t940*2.2+c.i))+c.sal*.6);
   /* çalınmamış çan arada bir kendiliğinden inler */if(!c.cal&&d<26&&(c.in=(c.in==null?2+c.i:c.in)-dt)<=0){c.in=5.5;dalga(z,c.x,c.z,4.5,4,.34);}}
  {const e=z.exitRoom,x=e.cx+.5,q=e.cy-1.5,d=Math.hypot(x-P.x,q-P.z);for(const w of K.DL)if(!K.bulundu&&w.en>9&&Math.hypot(x-w.x,q-w.z)<w.r)K.bulundu=1;U.cn.value[j++].set(x,q,1,d<8?.9:K.bulundu?.5:0);}
  for(;j<CN;j++)U.cn.value[j].w=0;
  /* yer uyarıları karanlığın üstünde */
  for(const o of z.tele)if(!o.u942&&o.g){o.u942=1;o.g.traverse(m=>{if(m.material){m.renderOrder=910;m.material.depthTest=false;}});}
  if(P.roll>0&&!K.yv){K.yv=1;dalga(z,P.x,P.z,3.6,8,.4);}else if(!(P.roll>0))K.yv=0;if(K.vur>0)K.vur-=dt;
  if((K.hd=(K.hd||0)-dt)<=0){K.hd=.25;let c=0;for(const q of K.can)if(q.cal)c++;ARA940.hud(T('Zifiri kat · çanlar ','Pitch-dark floor · bells ')+c+'/'+K.can.length);}}
 function girZ(z){const K=z.k942,tur=ARA940.turler(z,e=>!/exploder|summoner/.test(e.ai)&&!/golem/.test(e.rig));
  for(const c of K.can){const it=ARA940.is(z,c.x,c.z,T('Çana vur','Strike the bell'),()=>cal(z,c),2.3);it.can=c;it.kind='can942';}
  K.R0.forEach((r,i)=>{if(!i)return;const n=(i===K.R0.length-1?4:2+(i%2))+Math.min(2,Math.floor(z.floor/60));for(let j=0;j<n;j++){const p=randIn(z,r,1.2);if(p)spawnEnemy(z,pick(tur),p.x,p.z,0,{hpMul:.85});}});
  {const r=K.R0[K.R0.length-1],p=randIn(z,r,2);if(p)spawnEnemy(z,pick(tur),p.x,p.z,2,{hpMul:.8});}for(const r of K.sand){const p=randIn(z,r,1.2);if(p)spawnEnemy(z,pick(tur),p.x,p.z,1,{});}}
 /* silah sesi: isabet küçük bir yankı bırakır; çanın dibindeki savuruş çanı çalar */
 ON.add('hit',e=>{const z=Z;if(!z||z.ara940!=='zifiri'||!z.k942||z.k942.vur>0)return;z.k942.vur=.22;dalga(z,e.x,e.z,5.2,10,.62);},0,'zifiri942');
 ON.add('skill',()=>{const z=Z;if(!z||z.ara940!=='zifiri'||!z.k942)return;for(const c of z.k942.can)if(Math.hypot(c.x-P.x,c.z-P.z)<2.5)cal(z,c);},0,'zifiri942s');
 ARA940.ekle('zifiri',{ad:['Zifiri Kat','The Pitch-Dark Floor'],alt:['Fenerin burada yanmıyor. Çanı bul.','Your lantern will not burn here. Find the bell.'],kur:kurZ,gir:girZ,tik:tikZ,sil(z){document.body.classList.remove('zif942');if(ORT&&ORT.parent)ORT.parent.remove(ORT);for(let i=0;i<DN;i++)U.d.value[i].w=0;}},942);
}
