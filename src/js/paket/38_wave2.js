/* ================= DALGA 2: yol gösterme · ödül ritmi · sinematik atmosfer/ses · arayüz cilası + dinamik çözünürlük ================= */
/* --- 4) Yol gösterme: ana yol sıcak kor izleri, çıkışta turkuaz ışık sütunu --- */
function w2Path(z){if(!z||z.kind!=='dungeon'||z.w2p||!z.exitRoom||!z.grid)return;z.w2p=1;const W=z.W,s=z.rooms[0],e=z.exitRoom;const S=s.cy*W+s.cx,E=e.cy*W+e.cx;const prev=new Int32Array(W*z.H).fill(-1);prev[S]=S;const q=[S];let h=0;
 while(h<q.length){const c=q[h++];if(c===E)break;const x=c%W,y=(c/W)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+b)*W+x+a;if(prev[n]<0&&z.grid[n]===0){prev[n]=c;q.push(n);}}}
 if(prev[E]<0)return;const path=[];for(let c=E;c!==S;c=prev[c])path.push(c);path.reverse();
 const gm=new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});let k=0;
 for(let i=6;i<path.length-3;i+=7){const c=path[i],x=c%W+.5,y=((c/W)|0)+.5;const f=mesh(RG.oct,gm,z.group,x+R(-.25,.25),.12,y+R(-.25,.25),.07,.1,.07);z.anim.push({t:'flame',o:f,p:k++});decal(TEX.scorch,x,y,.7,0xffb060,.28,9999);}}
function w2Beacon(z){if(!z||z.w2b||!z.exitIt||z.exitIt.hidden)return;z.w2b=1;const ex=z.exitIt;const m=new THREE.Mesh(new THREE.CylinderGeometry(.55,.9,16,14,1,true),new THREE.MeshBasicMaterial({color:0x3fe0cc,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.set(ex.x,8,ex.z);z.group.add(m);z.w2bm=m;msg('<b style="color:#3fe0cc">İniş açıldı</b> · turkuaz ışık sütununu izle');}
{const _ef=enterFloor;enterFloor=function(f,s){const b=Z;_ef(f,s);if(Z!==b)try{w2Path(Z);w2Fog();}catch(e){console.warn('w2',e);}};}
/* --- 10) Ödül ritmi: nadir düşüş sahnesi + av ganimeti --- */
function w2Pillar(x,y,col,life){if(!Z)return;const z=Z;const m=new THREE.Mesh(new THREE.CylinderGeometry(.18,.32,9,10,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,4.5,y);z.group.add(m);
 const t0=T;const o={m,f(){const k=(T-t0)/life;m.material.opacity=.5*(1-k)*(.75+Math.sin(T*6)*.25);m.scale.x=m.scale.z=1+Math.sin(T*3)*.15;if(k>=1||Z!==z){z.group.remove(m);m.geometry.dispose();return true;}}};W2FX.push(o);}
const W2FX=[];
{const _di=dropItem;dropItem=function(it,x,z){const r=_di.apply(this,arguments);try{if(it&&it.rar>=3&&Z){const col=(typeof RCOL!=='undefined'&&RCOL[it.rar])||0xffa030;w2Pillar(x,z,col,it.rar>=4?16:10);if(it.rar>=4||it.myth||it.divine){SLOW=Math.max(SLOW||0,.45);shake(.3);sfx('unique');ringFx(x,z,col,.3,3.5,.7);}else sfx('drop3');}}catch(e){}return r;};}
let W2K=0;
{const _kw=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kw(e,s,i);if(!e||w||e.summon||!inDungeon())return;W2K++;if(W2K%120===0){const x=e.x,y=e.z;after(.4,()=>{bigMsg('AV GANİMETİ · '+W2K,'#ffc050');banner('Av Ganimeti',W2K+' av · altın ve ekipman şansı');dropItem(makeGear(Z.alvl+1,chance(.25)?4:3),x,y);dropGold(Math.round(R(40,90)*(1+Z.alvl*.4)),x+.8,y);});}};}
/* --- 14) Sinematik atmosfer: bölge sisi, süzülen kül, bölgeye göre ton ve yankı --- */
const W2TINT=[0x3a5a5a,0x5a3a2a,0x3a4a6a,0x5a2a3a,0x4a5a3a,0x3a3a5a];
let W2F=null;
function w2Fog(){if(LOW)return;if(!W2F){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');for(let i=0;i<90;i++){const x=Math.random()*256,y=Math.random()*256,r=R(20,60);for(let dx=-256;dx<=256;dx+=256)for(let dy=-256;dy<=256;dy+=256){
  const cx=x+dx,cy=y+dy;
  if(cx+r<=0||cy+r<=0||cx-r>=256||cy-r>=256)continue;
  const gr=g.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,'rgba(255,255,255,.22)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(cx-r,cy-r,r*2,r*2);}}
  const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(3,3);const m=new THREE.Mesh(new THREE.PlaneGeometry(70,70),new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:.17,depthWrite:false,fog:true}));m.rotation.x=-Math.PI/2;m.renderOrder=2;
  if(MOBILE){
   m.material.onBeforeCompile=sh=>{
    sh.uniforms.contrastFog610=contrastMobile610;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 fogLocal610;')
     .replace('#include <begin_vertex>','#include <begin_vertex>\nfogLocal610=position.xy;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float contrastFog610; varying vec2 fogLocal610;')
     .replace('#include <alphatest_fragment>','diffuseColor.a *= 1.0-.60*contrastFog610*(1.0-smoothstep(.55,1.75,length(fogLocal610)));\n#include <alphatest_fragment>');
   };
   m.material.customProgramCacheKey=()=> 'mobile-local-fog610';
  }
  W2F=m;}
 if(W2F.parent)W2F.parent.remove(W2F);if(!Z||Z.kind==='town')return;const col=Z.world?0x9a8a70:W2TINT[(Z.act||0)%W2TINT.length];W2F.material.color.setHex(col).multiplyScalar(Z.world?1.15:.38);
 W2F.material.opacity=Z.world?.17:.072;W2F.position.y=Z.world?.35:.22;scene.add(W2F);}
XTICK.push(dt=>{for(let i=W2FX.length-1;i>=0;i--)if(W2FX[i].f())W2FX.splice(i,1);
 if(Z&&Z.w2bm){Z.w2bm.material.opacity=.16+Math.sin(T*2)*.07;Z.w2bm.rotation.y+=dt*.4;}if(Z&&!Z.w2b&&Z.exitIt&&!Z.exitIt.hidden&&Z.kind==='dungeon')w2Beacon(Z);
 if(W2F&&W2F.parent&&P){
  W2F.visible=Z?.kind!=='town'&&FGOV.lv<2&&FX13.on;
  W2F.position.x=P.x;W2F.position.z=P.z;const mp=W2F.material.map;mp.offset.x=(T*.012+P.x/70*3)%1;mp.offset.y=(T*.008-P.z/70*3)%1;}
 /* süzülen kül */
 if(P&&Z&&Z.kind!=='town'&&!LOW&&chance(dt*(MID?6:10)))PA.emit(P.x+R(-9,9),R(3,6),P.z+R(-9,9),R(-.3,.3),R(-.5,-.2),R(-.3,.3),R(3,5),R(.035,.07),Z.world?[.55,.5,.45]:(chance(.25)?[.25,.9,.8]:[.6,.55,.5]),0,1,0);
 /* yankı: zindanda uzun, bozkırda kuru */
 if(AU&&AU.rvg&&Z){const tg=Z.kind==='town'?.2:Z.world?.1:Z.boss?.5:.42;AU.rvg.gain.value+=(tg-AU.rvg.gain.value)*Math.min(1,dt*2);}
 /* düşük can nabzı */
 if(P&&ST&&ST.maxHp){const low=!P.dead&&P.hp/ST.maxHp<.3&&MODE==='play';document.body.classList.toggle('w2low',low);}
});
/* --- 15) Arayüz cilası + dinamik çözünürlük --- */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button,.sq,.fk,[data-sa],[data-ch]');if(!b)return;try{if(navigator.vibrate&&(window.IS_APK||matchMedia('(pointer:coarse)').matches))navigator.vibrate(7);}catch(_){}b.classList.remove('w2tap');void b.offsetWidth;b.classList.add('w2tap');},true);
const W2DR={base:0,f:1,low:0,hi:0,t:0};
XTICK.push(dt=>{if(MODE!=='play'||typeof renderer==='undefined')return;if(!W2DR.base)W2DR.base=renderer.getPixelRatio();W2DR.t+=dt;if(W2DR.t<.5)return;W2DR.t=0;
 if(FPS<40){W2DR.low++;W2DR.hi=0;}else if(FPS>57){W2DR.hi++;W2DR.low=0;}else{W2DR.low=W2DR.hi=0;}
 let nf=W2DR.f;if(W2DR.low>=4){nf=Math.max(.6,W2DR.f-.1);W2DR.low=0;}else if(W2DR.hi>=10){nf=Math.min(1,W2DR.f+.05);W2DR.hi=0;}
 if(nf!==W2DR.f){W2DR.f=nf;renderer.setPixelRatio(W2DR.base*nf);try{renderer.setSize(innerWidth,innerHeight,false);if(typeof composer!=='undefined'&&composer&&composer.setSize)composer.setSize(innerWidth,innerHeight);}catch(e){}}});
SYSL.push(['✧','Yol ve Ödül','Ana yol sıcak kor izleriyle işaretli; iniş açılınca çıkıştan turkuaz ışık sütunu yükselir. Nadir eşyalar ışık huzmesiyle düşer, efsaneviler zamanı yavaşlatır. Her 120 avda bir Av Ganimeti. Zindanlar yankılanır, bozkır kurudur; oyun kare hızını korumak için çözünürlüğü kendiliğinden ayarlar.',null]);
