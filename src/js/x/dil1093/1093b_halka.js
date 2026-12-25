/* 1093b · Sözün halkası: söylenen cümle, söyleyenin ayağının dibinde kendi harfleriyle bir halka olur, döner ve söner. Bozuk cümlenin harfleri sıradan çıkmıştır.
   Cümle başına bir tuval doku ve bir düz ağ; kurulu durur, yalnız söylenince görünür. Işık yok, karede iş yalnız halka açıkken. */
const HALKA1093=(()=>{
 const D=DIL1093,S={L:[],err:null,t:1},R=256;
 function ciz(i,c){const q=S.L[i],an=c?c.join('|')+T16('t','e'):'';if(!q||q.an===an)return;q.an=an;const g=q.g;g.clearRect(0,0,R*2,R*2);if(!c){q.x.needsUpdate=true;return;}
  const boz=!!D.denet(c),renk=boz?'#ff7a5c':D.KEL.e[c[2]].r;let t=D.metin(c).replace(/[.]$/,'').toLocaleUpperCase(T16('tr','en'));const bir=t+' · ';let u=bir;while(u.length<17)u+=bir;
  g.save();g.translate(R,R);g.fillStyle=renk;g.strokeStyle=renk;g.textAlign='center';g.textBaseline='middle';const n=u.length;g.font=`700 ${Math.min(62,Math.PI*2*R*.78/n*1.22)|0}px Cinzel,Georgia,serif`;g.globalAlpha=1;
  for(let k=0;k<n;k++){g.save();g.rotate(k/n*Math.PI*2+(boz?Math.sin(k*7.3)*.035:0));g.translate(0,-R*.79+(boz?Math.sin(k*12.9)*9:0));if(boz)g.rotate(Math.sin(k*4.1)*.4);g.fillText(u[k],0,0);g.restore();}
  g.globalAlpha=.6;g.lineWidth=3;for(const r of[.62,.96]){g.beginPath();if(boz)g.setLineDash([22,9,5,13]);g.arc(0,0,R*r,0,Math.PI*2);g.stroke();}g.setLineDash([]);
  /* içteki çentikler: koşul, özne, yüklem. Belirteç varsa dördüncü */g.globalAlpha=.8;const s=c[3]?4:3;for(let k=0;k<s;k++){const a=k/s*Math.PI*2-Math.PI/2;g.beginPath();g.moveTo(Math.cos(a)*R*.62,Math.sin(a)*R*.62);g.lineTo(Math.cos(a)*R*.50,Math.sin(a)*R*.50);g.stroke();}
  g.restore();q.x.needsUpdate=true;}
 function kur(){if(S.L.length||!D.cadi()||!scene)return;const geo=new THREE.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);
  for(let i=0;i<3;i++){const cv=document.createElement('canvas');cv.width=cv.height=R*2;const x=new THREE.CanvasTexture(cv);x.anisotropy=2;const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:x,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,fog:false}));m.visible=false;m.name='halka1093';m.renderOrder=3;m.frustumCulled=false;m.userData.ol=1;m.userData.dyn17=1;scene.add(m);S.L.push({m,x,g:cv.getContext('2d'),an:null,t:0,b:0});}}
 function hazir(){if(!D.cadi())return;kur();const r=D.rec();for(let i=0;i<S.L.length;i++)ciz(i,r.c[i]);}
 D.S.soyle=(i,c,boz)=>{if(!S.L.length)hazir();const q=S.L[i];if(!q)return;ciz(i,c);q.t=1.5;q.b=boz?1:0;q.m.visible=true;q.m.position.set(P.x,.09+i*.012,P.z);};
 if(D.AK)XTICK.push(dt=>{dt=dt||.016;if(S.L.length)for(let i=0;i<3;i++){const q=S.L[i];if(!q.m.visible)continue;q.t-=dt;if(q.t<=0||!P){q.m.visible=false;continue;}const k=1-q.t/1.5,az=SET.nf12||KOR182.reduce.matches;q.m.material.opacity=Math.min(1,k*9)*(1-k*k*k);const o=(5.0+i*1.1)*(az?1:.86+.2*k);q.m.scale.set(o,1,o);if(!az)q.m.rotation.y=(i%2?-1:1)*k*(q.b?1.8:.5);q.m.position.x=P.x;q.m.position.z=P.z;}
  if((S.t-=dt)>0)return;S.t=2;if(D.cadi()&&!S.err)try{hazir();}catch(e){S.err=String(e&&e.stack||e);console.warn('1093 halka',e);}});
 return{S,hazir,ciz};
})();
