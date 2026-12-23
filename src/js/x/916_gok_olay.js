/* 916 · V4-05'in eksik iki parçası (gece 9/10).
 A) Kül Yağmuru: katta bir süre sonra gökten kor taşları düşer. Her düşüş önce yerde büyüyen kor halkasıyla uyarır (1,1 sn), sonra patlar:
    halkadaki düşman yanar, oyuncu kaçmazsa canının %7'sini kaybeder (öldürmez, takla dokunulmazlığında yemez). 14 sn sürer, sonunda
    son düşen yerde "Göktaşı Çekirdeği" kalır: dokununca nadir ganimet. Uyarı halkaları tek InstancedMesh (12 yuva), patlama mevcut fireBurst.
 B) Gizli hazine odası: duvar dibinde ışıldayan bir çatlak; vurursan/dokunursan kırılır, arkasındaki kör noktada altın ışıklı küçük bir hazine yığını
    (2–3 eşya + altın) belirir. Katta en çok bir kez, çatlak yalnız yakına gelince parlar.
 İkisi de kat olayları havuzuna (FEV) katılır; misafir oyuncuda çalışmaz. Kapatma: ?c916=0. */
const OLAY916=(()=>{
 const off=/[?&]c916=0/.test(location.search),N=12;
 const S={m:null,U:{T:{value:0}},sl:[],ev:null,err:0,G:null};
 const T=(a,b)=>typeof T16==='function'?T16(a,b):a;
 function mk(){if(S.m)return;const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);const pr=new Float32Array(N);g.setAttribute('pr',new THREE.InstancedBufferAttribute(pr,1));g.attributes.pr.setUsage(THREE.DynamicDrawUsage);
  const m=new THREE.ShaderMaterial({uniforms:S.U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false,
   vertexShader:'attribute float pr;varying vec2 vU;varying float vP;void main(){vU=uv*2.-1.;vP=pr;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float T;varying vec2 vU;varying float vP;void main(){if(vP<=0.)discard;float r=length(vU);float edge=smoothstep(.06,0.,abs(r-.94));float fill=step(r,vP)*.28*(.6+.4*sin(T*20.));
float front=smoothstep(.05,0.,abs(r-vP))*.9;float a=(edge*.8+fill+front)*step(r,1.);gl_FragColor=vec4(vec3(1.,.42,.12)*a,1.);}`});
  S.m=new THREE.InstancedMesh(g,m,N);S.m.frustumCulled=false;S.m.renderOrder=4;S.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(S.m);
  for(let i=0;i<N;i++){S.sl.push({t:-1,x:0,z:0,r:1.4});S.m.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));}}
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),SC=new THREE.Vector3();
 function drop(x,z){mk();const i=S.sl.findIndex(s=>s.t<0);if(i<0)return;const s=S.sl[i];s.t=0;s.x=x;s.z=z;s.r=1.2+Math.random()*.6;V.set(x,.05,z);SC.set(s.r*2,1,s.r*2);M.compose(V,Q,SC);S.m.setMatrixAt(i,M);S.m.instanceMatrix.needsUpdate=true;}
 function boom(s){try{fireBurst(s.x,.3,s.z,s.r);}catch(e){}try{sfx('boom');}catch(e){}
  if(Math.hypot(P.x-s.x,P.z-s.z)<s.r&&!(P.ifr>0)&&!P.dead){P.hp=Math.max(1,P.hp-ST.maxHp*.07);}
  try{const k=uS();if(k)for(const e of Z.enemies)if(!e.dead&&Math.hypot(e.x-s.x,e.z-s.z)<s.r+(e.r||.4))dealHit(e,Object.assign({},k,{call:1}),2,{kb:2});}catch(e){}
  S.ev&&(S.ev.lx=s.x,S.ev.lz=s.z);}
 function ates(z){if(guestNet())return;after(6+Math.random()*10,()=>{if(Z!==z||P.dead||S.ev)return;mk();S.ev={z,t:14,nx:.4,lx:P.x,lz:P.z};banner(T('Kül Yağmuru','Ash Rain'),T('Gökten kor düşüyor · halkalardan kaç','Embers fall · dodge the rings'));try{sfx('roar');}catch(e){}});}
 function core(z,x,y){inter(z,x,y,'olay916',T('Göktaşı Çekirdeği · al','Meteor Core · take'),0xff7a2a,function(){if(this.used)return;this.used=true;this.g.visible=false;
  for(let k=0;k<3;k++)after(.12*k,()=>{try{dropLoot(x+R(-1,1),y+R(-1,1),2,false);}catch(e){}});bigMsg(T('GÖKTAŞI ÇEKİRDEĞİ','METEOR CORE'),'#ff9a4a');try{sfx('myth');}catch(e){}});}
 /* ---- B) gizli oda ---- */
 function res(){if(S.G)return S.G;const g=new THREE.PlaneGeometry(.9,1.6);g.translate(0,.8,0);
  const m=new THREE.ShaderMaterial({uniforms:S.U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false,
   vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float T;varying vec2 vU;void main(){float x=vU.x-.5+sin(vU.y*14.)*.06+sin(vU.y*31.)*.03;float c=smoothstep(.05,0.,abs(x))*smoothstep(0.,.15,vU.y)*smoothstep(1.,.75,vU.y);
float b=c*(.55+.45*sin(T*2.4))+c*c*.4;gl_FragColor=vec4(vec3(1.,.78,.35)*b,1.);}`});
  const gold=new THREE.MeshStandardMaterial({color:0xc8962e,metalness:.85,roughness:.35,emissive:0x3a2406});
  S.G={g,m,gold,pile:new THREE.ConeGeometry(.55,.4,9),coin:new THREE.CylinderGeometry(.09,.09,.02,8)};return S.G;}
 function wallSpot(z){for(let t=0;t<40;t++){const p=rndSpot(z);if(!p)continue;for(let a=0;a<8;a++){const ang=a*Math.PI/4,dx=Math.cos(ang),dz=Math.sin(ang);
    if(typeof blocked==='function'&&!blocked(p.x+dx*1.2,p.z+dz*1.2,.3)&&blocked(p.x+dx*2.4,p.z+dz*2.4,.3))return{x:p.x+dx*1.9,z:p.z+dz*1.9,ang,px:p.x,pz:p.z};}}return null;}
 function gizli(z){if(guestNet()||z.giz916)return;const w=wallSpot(z);if(!w)return;z.giz916=1;const G=res();
  const it=inter(z,w.px+Math.cos(w.ang)*1.1,w.pz+Math.sin(w.ang)*1.1,'giz916',T('Çatlak duvar · kır','Cracked wall · break'),0xffc860,function(){if(this.used)return;this.used=true;
    try{fireBurst(this.x,.6,this.z,1);sfx('boom');}catch(e){}const g=this.g;for(const c of g.children)c.visible=false;
    const h=new THREE.Group();h.position.set(this.x,0,this.z);const pl=new THREE.Mesh(G.pile,G.gold);pl.position.y=.2;h.add(pl);for(let i=0;i<7;i++){const c=new THREE.Mesh(G.coin,G.gold);c.position.set(R(-.8,.8),.02,R(-.8,.8));c.rotation.y=R(0,3);h.add(c);}
    z.group.add(h);z.lights.push({x:this.x,y:1,z:this.z,c:0xffc060,i:1.5,r:5});const x=this.x,y=this.z;
    for(let k=0;k<3;k++)after(.15*k+.3,()=>{try{dropLoot(x+R(-1,1),y+R(-1,1),k===0?3:2,false);}catch(e){}});P.gold+=Math.round(30*Math.pow(1.07,z.alvl||1));
    bigMsg(T('GİZLİ HAZİNE','HIDDEN TREASURE'),'#ffd27a');try{sfx('myth');}catch(e){}},
   g=>{const c=new THREE.Mesh(G.g,G.m);c.rotation.y=-w.ang+Math.PI/2;c.position.set(Math.cos(w.ang)*.75,0,Math.sin(w.ang)*.75);g.add(c);g.userData.c=c;});
  it.r=1.4;S.giz={it,z};}
 if(!off){if(typeof FEV!=='undefined'){FEV.atesYagmuru916=function(z){if(Math.random()<.6)ates(z);};FEV.gizliOda916=function(z){gizli(z);};}
  XTICK.push(dt=>{try{S.U.T.value=(S.U.T.value+dt)%1000;
   if(S.giz){const o=S.giz;if(o.z!==Z)S.giz=null;else{const c=o.it.g.userData.c;if(c)c.visible=!o.it.used&&Math.hypot(P.x-o.it.x,P.z-o.it.z)<9;}}
   if(!S.m)return;const E=S.ev;if(E){if(Z!==E.z||P.dead){S.ev=null;}else{E.t-=dt;E.nx-=dt;if(E.nx<=0&&E.t>0){E.nx=.3+Math.random()*.25;let x=P.x+R(-7,7),z=P.z+R(-6,6);if(Math.random()<.35){x=P.x+R(-1.5,1.5);z=P.z+R(-1.5,1.5);}drop(x,z);}
     if(E.t<=-1.3){S.ev=null;core(E.z,E.lx,E.lz);}}}
   const pr=S.m.geometry.attributes.pr;let ch=false;for(let i=0;i<N;i++){const s=S.sl[i];if(s.t<0){if(pr.array[i]!==0){pr.array[i]=0;ch=true;}continue;}s.t+=dt;
    if(s.t>=1.1){boom(s);s.t=-1;pr.array[i]=0;}else pr.array[i]=Math.max(.02,s.t/1.1);ch=true;}if(ch)pr.needsUpdate=true;}catch(e){if(++S.err<3)console.warn('olay916',e);}});}
 return {S,ates,gizli,drop};
})();
