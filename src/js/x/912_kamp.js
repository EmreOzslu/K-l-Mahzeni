/* 912 · Yol Kampı (V4-07, gece 7/10): zindanın ortasında terk edilmiş bir gezgin kampı. Taş halkalı ateş, çadır, yatak rulosu, sandıklar, örs.
 Kamp ateşi: bir kez dinlenilir (can, mana, kalkan ve iksirler dolar; kat boyunca "Dinlenmiş": +%10 hasar). Tüccar sandığı: kasabaya dönmeden
 satış ve demirci işleri (demirci paneli). Her 10 katın 9.'sunda kesin, diğer patronsuz katlarda %16 şansla çıkar; misafir oyuncuda çıkmaz.
 Ateş ışığı 904 havuzuna kendiliğinden katılır. Kapatma: ?c912=0. */
const KAMP912=(()=>{
 const off=/[?&]c912=0/.test(location.search);
 const S={G:null,err:0,L:[],t:0};
 const T=(a,b)=>typeof T16==='function'?T16(a,b):a;
 function res(){if(S.G)return S.G;const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9,flatShading:true},o||{}));
  const rockG=new THREE.TorusGeometry(.62,.16,4,9);rockG.rotateX(Math.PI/2);rockG.translate(0,.08,0);
  const logG=new THREE.CylinderGeometry(.07,.08,1.0,5);logG.rotateZ(Math.PI/2);logG.translate(0,.12,0);
  const flaG=new THREE.ConeGeometry(.28,.8,7);flaG.translate(0,.48,0);const fla2G=new THREE.ConeGeometry(.16,.55,6);fla2G.translate(.08,.38,.06);
  const tentG=new THREE.ConeGeometry(1.05,1.35,4);tentG.rotateY(Math.PI/4);tentG.translate(0,.85,0);
  const bedG=new THREE.CylinderGeometry(.18,.18,1.3,8);bedG.rotateZ(Math.PI/2);bedG.translate(0,.18,0);
  S.G={rockG,logG,flaG,fla2G,tentG,bedG,boxG:new THREE.BoxGeometry(.7,.55,.55),box2G:new THREE.BoxGeometry(.5,.4,.5),anvG:new THREE.BoxGeometry(.6,.22,.3),anvBG:new THREE.BoxGeometry(.26,.32,.24),
   stoneM:propMats().stoneD,woodM:propMats().woodD,clothM:mkMat(0x241a12,{r:.95}),bedM:mkMat(0x4a2018,{r:.95}),ironM:propMats().metal,
   flM:new THREE.MeshBasicMaterial({color:0xff8a32,transparent:true,opacity:.9,depthWrite:false,toneMapped:false}),fl2M:new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.85,depthWrite:false,toneMapped:false})};return S.G;}
 const add=(g,geo,m,x,y,z,ry)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y||0,z);if(ry)o.rotation.y=ry;g.add(o);return o;};
 function fireMk(g){const G=res();add(g,G.rockG,G.stoneM,0,0,0);add(g,G.logG,G.woodM,0,0,0,.6);add(g,G.logG,G.woodM,0,.04,0,-.7);
  g.userData.fl=[add(g,G.flaG,G.flM,0,0,0),add(g,G.fla2G,G.fl2M,0,0,0)];
  add(g,G.tentG,G.clothM,-2.8,0,-1.9,.3);add(g,G.bedG,G.bedM,-1.2,0,.9,.4);}
 function chestMk(g){const G=res();add(g,G.boxG,G.woodM,0,.28,0);add(g,G.box2G,G.woodM,.55,.2,.35,.5);add(g,G.anvBG,G.ironM,-.75,.16,.2);add(g,G.anvG,G.ironM,-.75,.43,.2);}
 function place(z,ax,ay){if(!z||z.kind!=='dungeon'||z.boss||z.rift||guestNet())return false;let p=ax!=null?{x:ax,z:ay}:null;for(let i=0;i<16&&!p;i++){const q=rndSpot(z);if(q&&(typeof blocked!=='function'||!blocked(q.x,q.z,3))&&!(z.inter||[]).some(o=>Math.hypot(o.x-q.x,o.z-q.z)<7))p=q;}if(!p)return false;
  const f=inter(z,p.x,p.z,'kamp912',T('Yol Kampı · ateşte dinlen','Road Camp · rest by the fire'),0xff8a32,function(){if(this.used)return;this.used=true;
   P.hp=ST.maxHp;P.mp=ST.maxMp;if(ST.maxEs)P.es=ST.maxEs;try{if(Array.isArray(P.fl))for(let i=0;i<P.fl.length;i++)P.fl[i]=Math.max(P.fl[i],P.flMax||P.fl[i]);}catch(e){}
   z.kamp912=1;buffOn('kamp912',9999);this.label=T('Yol Kampı · ateş sönükleşti','Road Camp · embers');bigMsg(T('DİNLENDİN','RESTED'),'#ffc070');try{sfx('heal');}catch(e){}
   const g=this.g;after(.4,()=>{try{for(const o of g.userData.fl||[])o.scale.setScalar(.55);}catch(e){}});},fireMk);
  const c=inter(z,p.x+2.1,p.z+.8,'kamp912s',T('Tüccar Sandığı · sat ve onar','Trader\u2019s Chest · sell and smith'),0xd8b070,function(){try{openNpc('smith');PTAB='sell';if(typeof renderPanel==='function')renderPanel();}catch(e){console.warn(e);}},chestMk);
  S.L.push({z,f,c});return true;}
 if(!off){ON.add('floor',()=>{try{const z=Z;if(z&&z.kind==='dungeon'&&!z.boss&&!z.kamp912r&&!guestNet()){z.kamp912r=1;const ff=z.ff||z.floor||0;
   if(ff>=3&&(ff%10===9||Math.random()<.16))after(.6,()=>{if(Z===z)place(z);});}}catch(e){if(++S.err<3)console.warn('kamp912',e);}},0,'kamp912');
  XSTAT.push(add=>{if(BUFF.kamp912>0&&Z&&Z.kamp912)add('allMore',10);});
  XTICK.push(dt=>{if(!S.L.length)return;S.t+=dt;for(let i=S.L.length-1;i>=0;i--){const o=S.L[i];if(o.z!==Z){if(!Z||Z.kind==='town')S.L.splice(i,1);continue;}
   const fl=o.f.g.userData.fl;if(fl){const k=(o.f.used?.55:1)*(1+.09*Math.sin(S.t*11)+.06*Math.sin(S.t*17.3));fl[0].scale.set(k,k*(1+.12*Math.sin(S.t*9)),k);fl[1].scale.setScalar(k*.95);}}});}
 return {S,place};
})();
