/* 696 · Suret: Tanrı Çağrısı ölçeri dolunca şövalye Kül Devi'ne, cadı Fırtına Ecesi'ne dönüşür (12 sn).
   Şövalye büyür, zırhının altından kor damarlar yanar, sırtından alev kanatlar açılır; adımları yeri çatlatır, vuruşu alev dalgası atar.
   Cadı yerden yükselir, arkasında ay halkası döner; çevresindekilere kendiliğinden zincir şimşek iner.
   Hasar +%45, hız +%15, saldırı/büyü hızı +%20 (yalnız surette). Giriş: ağır çekim, yakın kamera, ışık sütunu, sınıf damgası.
   Hazır olunca beceri çubuğunun üstünde damga düğmesi belirir (Y · kumanda L1+R1). Basılmazsa 12 sn sonra ya da can %35 altındayken kendiliğinden.
   Sv 10. Diğer sınıflar eski çağrıyı kullanır. Kapatma: SET.suret696=false ya da ?c696=0. */
const SURET696=(()=>{
 const off=/[?&]c696=0\b/.test(location.search),S={t:0,st:0,haz:0,cls:'',o:1,b:1,n:0,err:0,ad:0,zn:0,vu:0,L:[],k:0,btn:null,yk:0},SURE=12,T3=THREE;
 const on=()=>!off&&SET.suret696!==false&&P&&(P.cls==='sovalye'||P.cls==='cadi')&&P.lvl>=10&&P.rig&&P.rig.kg170;
 const tt=(a,b)=>typeof LANG12!=='undefined'&&LANG12==='en'?b:a,az=()=>{try{return KOR182.reduce.matches;}catch(_){return false;}};
 const AD={sovalye:()=>[tt('KAZAN DEVİ','THE ASH COLOSSUS'),tt('Ocak seni hatırladı.','The hearth remembers you.')],cadi:()=>[tt('FIRTINA ECESİ','QUEEN OF THE STORM'),tt('Gökyüzü diz çöker.','The sky kneels.')]};
 const R={sovalye:[1.7,.5,.09],cadi:[.45,.95,1.7]},HX={sovalye:0xff7a1e,cadi:0x9fd6ff};
 const U={t:{value:0},g:{value:0},c:{value:new T3.Color()},m:{value:0}};
 const GU=`uniform float t,g,m;uniform vec3 c;float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`;
 const M={};
 function malz(){if(M.kab)return;const or={transparent:true,depthWrite:false,blending:T3.AdditiveBlending,uniforms:U,fog:false};
  M.kab=new T3.ShaderMaterial({...or,vertexShader:`#include <common>\n#include <skinning_pars_vertex>\nvarying vec3 N,V,O;void main(){vec3 objectNormal=normal;\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\nvec3 transformed=position;\n#include <skinning_vertex>\nO=position;N=normalize(normalMatrix*objectNormal);vec4 q=modelViewMatrix*vec4(transformed,1.);q.xyz+=N*.012;V=-q.xyz;gl_Position=projectionMatrix*q;}`,
   fragmentShader:GU+`varying vec3 N,V,O;void main(){float f=pow(1.-abs(dot(normalize(N),normalize(V))),2.2),y=n1(O.xy*9.+vec2(0.,-t*.9))*.6+n1(O.zy*21.+vec2(t*.3,-t*1.6))*.4,d=smoothstep(.075,0.,abs(y-.5));vec3 r=c*(f*.55+d*.7*(.6+.4*sin(t*4.+O.y*7.)));gl_FragColor=vec4(r*g,1.);}`});
  M.kan=new T3.ShaderMaterial({...or,side:T3.DoubleSide,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:GU+`varying vec2 v;void main(){float a=0.,k=0.;/* sekiz alev tüy, kökten yelpaze */for(int i=0;i<8;i++){float f=float(i),an=1.42-f*.235+.05*sin(t*2.2+f*.6),L=(.99-.062*f)*(.35+.65*g)*(.94+.06*sin(t*5.+f*2.));vec2 d=vec2(cos(an),sin(an)),p=v-vec2(.02,.36);float u=dot(p,d)/L,w=dot(p,vec2(-d.y,d.x));w+=(n1(vec2(u*5.-t*3.2,f*7.))-.5)*.07*u;float e=.05*sin(clamp(u,0.,1.)*3.1416*.92+.12)*(1.-u*.35),q=smoothstep(e,e*.25,abs(w))*step(0.,u)*smoothstep(1.,.72,u);a=max(a,q*(1.-u*.45));k=max(k,smoothstep(e*.4,0.,abs(w))*step(0.,u)*(1.-u)*q);}
    float n=.65+.5*n1(vec2(v.x*9.-t*2.,v.y*9.-t*1.3));gl_FragColor=vec4((c*a*n+vec3(1.,.8,.5)*k*.8)*g*.85,1.);}`});
  M.hal=new T3.ShaderMaterial({...or,side:T3.DoubleSide,vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:GU+`varying vec2 v;float hk(float r,float R,float w){return smoothstep(w,0.,abs(r-R));}void main(){float r=length(v),A=atan(v.y,v.x),a=0.;a+=hk(r,.78,.014)+.35*hk(r,.78,.09);float B=A+t*.35;a+=hk(r,.86,.02)*step(.35,fract(B*3.8197))*.8;a+=hk(r,.68,.03)*step(.8,fract((A-t*.5)*5.7296))*.9;
    /* hilal */float o=smoothstep(.62,.605,r)*smoothstep(.505,.52,length(v-vec2(.0,.2)));a+=o*.55*(.7+.3*n1(v*7.+t));
    /* halkadan taşan şimşek */float q=(n1(vec2(A*4.+floor(t*11.)*3.1,2.))-.5)*.3+(n1(vec2(A*17.,floor(t*11.)*1.7))-.5)*.1,b=smoothstep(.028,0.,abs(r-.82-q))*step(.55,n1(vec2(A*1.6,floor(t*7.)*5.3)));vec3 z=c*a*.62+(c*.5+.55)*b*1.1;gl_FragColor=vec4(z*g,1.);}`});
  M.yer=new T3.ShaderMaterial({...or,vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:GU+`varying vec2 v;void main(){float r=length(v),A=atan(v.y,v.x),s=1.-smoothstep(.75,1.,r),a;if(m<.5){/* çatlak ve kor */float y=n1(v*5.5+3.)*.6+n1(v*13.)*.4;a=smoothstep(.05,0.,abs(y-.5))*s*(1.1-r*.6)*(.7+.3*sin(t*3.+r*9.))+.12*(1.-r)*s;}
    else{float k=6.2832/6.,q=abs(mod(A+t*.25,k)-k*.5);a=smoothstep(.02,0.,abs(r-.9))+smoothstep(.012,0.,abs(r-.8))+smoothstep(.016,0.,abs(r*cos(q)-.55))*step(r,.8)+smoothstep(.016,0.,abs(r-.42));a=a*.42+.1*(1.-r)*s;}gl_FragColor=vec4(c*a*g*.6,1.);}`});
  M.sut=new T3.ShaderMaterial({...or,side:T3.DoubleSide,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:GU+`uniform float s;varying vec2 v;void main(){float n=n1(vec2(v.x*26.,v.y*3.-t*6.))*.6+n1(vec2(v.x*60.,v.y*7.-t*11.))*.4;gl_FragColor=vec4((c*.8+.25)*n*pow(1.-v.y,1.4)*s,1.);}`,uniforms:{...U,s:{value:0}}});
  const ek=(g,m,o)=>{const q=new T3.Mesh(g,m);q.frustumCulled=false;q.renderOrder=o;q.visible=false;q.userData.keep12=1;q.name='suret696';scene.add(q);return q;};
  const kg=new T3.BufferGeometry(),p=[],uv=[],ix=[];for(const s of [1,-1])for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){p.push(s*(.06+x*1.95),(y-.36)*2.5,-.16-x*.75);uv.push(x,y);}ix.push(0,1,2,0,2,3,4,6,5,4,7,6);kg.setAttribute('position',new T3.Float32BufferAttribute(p,3));kg.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));kg.setIndex(ix);
  S.kan=ek(kg,M.kan,6);S.hal=ek(new T3.PlaneGeometry(3.5,3.5),M.hal,6);S.yer=ek(new T3.PlaneGeometry(5.6,5.6),M.yer,1);S.yer.rotation.x=-Math.PI/2;S.sut=ek(new T3.CylinderGeometry(.95,1.35,9,20,1,true),M.sut,7);}
 function kabuk(){for(const m of S.L)if(m.parent)m.parent.remove(m);S.L.length=0;const K=P.rig.kg170,A=[];K.s.traverse(o=>{if(o.isSkinnedMesh&&o.visible&&(o.layers.mask&1)&&o.material&&!o.material.transparent&&!/sac|base/.test(o.name))A.push(o);});
  for(const o of A.slice(0,8)){const m=new T3.SkinnedMesh(o.geometry,M.kab);m.bindMode=o.bindMode;m.position.copy(o.position);m.quaternion.copy(o.quaternion);m.scale.copy(o.scale);m.bind(o.skeleton,o.bindMatrix);m.frustumCulled=false;m.renderOrder=5;m.name='suret696k';m.userData.ol=1;m.userData.h76=1;o.parent.add(m);S.L.push(m);}}
 function perde(){const a=AD[P.cls](),d=document.createElement('div');d.className='sr696 '+P.cls;d.innerHTML=`<i></i><div>${dmg()}<b>${a[0]}</b><small>${a[1]}</small></div>`;document.body.appendChild(d);setTimeout(()=>d.remove(),2300);}
 const dmg=()=>P.cls==='sovalye'?'<svg viewBox="0 0 48 48"><path d="M24 3l3 8v19h-6V11zM14 30h20v3H14zM22 33h4v9l-2 3-2-3z"/><path d="M13 27C5 22 12 15 8 7c8 4 11 11 9 20zM35 27c8-5 1-12 5-20-8 4-11 11-9 20z"/></svg>':'<svg viewBox="0 0 48 48"><path d="M30 5A20 20 0 1 0 43 32 17 17 0 0 1 30 5z"/><path d="M33 9l-9 15h7l-5 14 14-19h-8l6-10z"/></svg>';
 function basla(){
  malz();S.cls=P.cls;S.t=SURE;S.st=1;S.k=0;S.n++;CALL=0;S.haz=0;S.ad=S.zn=0;S.b=P.rig.yaw.scale.x/(S.o||1);U.c.value.setRGB(...R[S.cls]);U.m.value=S.cls==='cadi'?1:0;S.rig=P.rig;kabuk();perde();dugme();
  P.ifr=Math.max(P.ifr||0,1.8);hitstop(.14);slowmo(.75);if(!az()){shake(.8);S.yk=1.1;}sfx('myth');after(.3,()=>sfx('boom'));calcStats();P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.3);
  const s=uS();ringFx(P.x,P.z,HX[S.cls],.4,8,.7);if(s)hitArea(P.x,P.z,6.5,Object.assign({},s,{call:1}),2.6,{kb:9});if(typeof CEHRE678!=='undefined'&&CEHRE678.on())CEHRE678.dalga(P.x,P.z,HX[S.cls],1.2,14,1.1);
  for(let i=0;i<qn(46);i++){const a=Math.random()*6.28,v=3+Math.random()*7;PA.emit(P.x,.4,P.z,Math.cos(a)*v,2+Math.random()*5,Math.sin(a)*v,.9,.14,R[S.cls],-3,1.4,0);}}
 function bitir(pat){if(!S.st)return;S.st=0;S.t=0;for(const m of S.L)if(m.parent)m.parent.remove(m);S.L.length=0;for(const k of ['kan','hal','yer','sut'])if(S[k])S[k].visible=false;S.o=1;if(typeof PELERIN694!=='undefined')PELERIN694.S.ol=1;if(S.rig&&S.rig.yaw)S.rig.yaw.scale.setScalar(S.b);if(P)calcStats();dugme();
  if(pat&&P&&!P.dead&&Z&&Z.kind!=='town'){const s=uS();ringFx(P.x,P.z,HX[S.cls],.3,6,.5);if(s)hitArea(P.x,P.z,5,Object.assign({},s,{call:1}),1.8,{kb:6});}}
 XSTAT.push(add=>{if(S.st&&P&&P.cls===S.cls){add('allMore',45);add('aspd',20);add('cspd',20);add('move',15);}});
 const hazir=()=>on()&&CALL>=100&&!S.st&&inDungeon()&&!P.dead&&!(typeof EL1133!=='undefined'&&EL1133.calisir());
 {const g=godCall;godCall=function(){if(!on())return g.apply(this,arguments);if(!hazir())return;/* 36'nın kendiliğinden çağrısı: oyuncuya basma payı bırakır */if(S.haz>12||P.hp<ST.maxHp*.35)basla();};}
 function bas(){if(hazir()&&MODE==='play'&&!PANEL)basla();}
 addEventListener('keydown',e=>{if(e.key.toLowerCase()==='y'&&!e.repeat&&hazir()&&!/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))bas();},true);
 function dugme(){let b=S.btn;if(!b){b=S.btn=document.createElement('button');b.id='sb696';b.type='button';b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();bas();});(document.getElementById('hud')||document.body).appendChild(b);}
  const h=hazir()?1:S.st?2:0,k=h+P.cls;if(S.bk===k)return;S.bk=k;b.className=h?(h===2?'akt ':'haz ')+P.cls:'';b.setAttribute('aria-label',h===1?AD[P.cls]()[0]+' · Y':'');b.innerHTML=h?`<svg class="hk" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29"/></svg>${dmg()}${h===1&&!MOBILE?'<kbd>Y</kbd>':''}`:'';}
 {const c=document.createElement('style');c.textContent=`#sb696{display:none;position:fixed;left:50%;bottom:calc(92px + env(safe-area-inset-bottom));width:58px;height:58px;margin-left:-29px;padding:0;border:0;border-radius:50%;background:radial-gradient(circle at 50% 38%,#3a1c10,#120a07 70%);box-shadow:0 0 0 1px #000,0 0 22px #ff7a1e88;z-index:24;pointer-events:auto;cursor:pointer;touch-action:manipulation}
#sb696.haz,#sb696.akt{display:block}#sb696.haz{animation:sb696 1.5s ease-in-out infinite}#sb696 svg{position:absolute;inset:11px;fill:#ffb35c;filter:drop-shadow(0 0 5px #ff6a1a)}#sb696 .hk{inset:0;fill:none;stroke:#e0a04a;stroke-width:2.5;filter:none}#sb696.akt{pointer-events:none;opacity:.9}#sb696.akt .hk{stroke-dasharray:183;animation:sb696h ${SURE}s linear forwards;stroke:#ffd08a;stroke-width:4;transform:rotate(-90deg)}
#sb696.cadi{background:radial-gradient(circle at 50% 38%,#1c2c4a,#080c16 70%);box-shadow:0 0 0 1px #000,0 0 22px #7fc4ff88}#sb696.cadi svg{fill:#cfeaff;filter:drop-shadow(0 0 5px #5ab0ff)}#sb696.cadi .hk{fill:none;stroke:#a8c8e8;filter:none}#sb696 kbd{position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);font:600 11px/1 inherit;color:#f3dcb0;background:#1a100a;border:1px solid #8a6434;border-radius:3px;padding:2px 6px}
@keyframes sb696{50%{transform:scale(1.09)}}@keyframes sb696h{to{stroke-dashoffset:183}}
.sr696{position:fixed;inset:0;z-index:60;pointer-events:none;display:flex;align-items:center;justify-content:center;text-align:center}.sr696 i{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%,transparent 22%,#0a0402d9 78%);animation:sr696v 2.2s ease-out both}.sr696>div{position:relative;margin-top:-27vh;animation:sr696b 2.2s cubic-bezier(.2,.8,.2,1) both}.sr696 svg{width:58px;height:58px;fill:#ffb35c;filter:drop-shadow(0 0 14px #ff5a10);display:block;margin:0 auto 4px}
.sr696 b{display:block;font:700 clamp(30px,6.4vw,74px)/1 Cinzel,serif;color:#ffe2b4;text-shadow:0 0 26px #ff6a1acc,0 3px 0 #2a0c02;letter-spacing:.14em;animation:sr696h 2.2s cubic-bezier(.1,.7,.1,1) both}.sr696 small{display:block;margin-top:8px;font:italic 400 clamp(13px,1.7vw,20px)/1.2 'EB Garamond',serif;color:#e2c69a;letter-spacing:.06em}.sr696.cadi i{background:radial-gradient(ellipse at 50% 46%,transparent 22%,#03060fd9 78%)}.sr696.cadi svg{fill:#d6eeff;filter:drop-shadow(0 0 14px #4aa0ff)}.sr696.cadi b{color:#eef6ff;text-shadow:0 0 26px #4a9cffcc,0 3px 0 #040c22}.sr696.cadi small{color:#bdd0e4}
@keyframes sr696v{0%{opacity:0}14%,62%{opacity:1}100%{opacity:0}}@keyframes sr696b{0%{opacity:0;transform:scale(1.5)}13%{opacity:1;transform:scale(1)}72%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}@keyframes sr696h{0%{letter-spacing:.6em}16%{letter-spacing:.17em}100%{letter-spacing:.2em}}
@media(prefers-reduced-motion:reduce){#sb696.haz,.sr696 b{animation:none}}`;document.head.appendChild(c);}
 const v=new T3.Vector3();
 function yakinlar(r){const L=[];for(const e of Z.enemies)if(!e.dead&&!e.ally){const d=dist(e.x,e.z,P.x,P.z);if(d<r+e.r)L.push([d,e]);}return L.sort((a,b)=>a[0]-b[0]).map(a=>a[1]);}
 function vurus(dt){if(Z.kind==='town')return;
  if(S.cls==='cadi'){S.zn-=dt;if(S.zn<=0){S.zn=.55;const s=uS(),L=yakinlar(9).slice(0,3);if(s&&L.length){let q=[P.x,1.9,P.z];const s2=Object.assign({},s,{call:1});for(const e of L){const h=[e.x,1,e.z];boltFx([new T3.Vector3(...q),new T3.Vector3(...h)],HX.cadi,2);dealHit(e,s2,.8,{kb:1});q=h;}}}}
  else{const m=INP.mv.x||INP.mv.z;S.zn-=dt*(m?1:.45);if(S.zn<=0){S.zn=.5;const s=uS();ringFx(P.x,P.z,HX.sovalye,.4,3,.35);if(FGOV.lv<3)smoke(P.x,.1,P.z,2);if(!az())shake(.12);if(s)hitArea(P.x,P.z,2.9,Object.assign({},s,{call:1}),.55,{kb:2});if(m)decal(TEX.scorch,P.x,P.z,1.3,0xffa060,.7,3);}}}
 ON.add('hit',(e,s,d)=>{if(!S.st||!e||!s||s.call||s.cosm||S.vu>0||!Z||Z.kind==='town')return;S.vu=.28;if(S.cls==='sovalye'){const x=e.x,z=e.z;fireBurst(x,.6,z,.7);const q=uS();if(q)hitArea(x,z,1.9,Object.assign({},q,{call:1}),.35,{kb:1});}},0,'suret696');
 XTICK.push(dt=>{if(S.err||!P)return;try{
  if(S.vu>0)S.vu-=dt;S.kt=(S.kt||0)-dt;const h=hazir();S.haz=h?S.haz+dt:0;if(S.kt<=0||(h&&S.haz<=dt)){S.kt=.3;dugme();}
  if(!S.st)return;if(!P.rig||S.rig!==P.rig||P.cls!==S.cls||MODE!=='play'){if(P.rig&&S.rig!==P.rig&&P.cls===S.cls&&MODE==='play'){S.rig=P.rig;S.b=P.rig.yaw.scale.x;kabuk();}else{bitir(0);return;}}
  if(P.dead){bitir(0);return;}S.t-=dt;if(S.t<=0){bitir(1);return;}
  S.k+=dt;const a=Math.min(1,S.k/.7),e=1-Math.pow(1-a,3),son=Math.min(1,S.t/.8),G=e*son;U.t.value+=dt;U.g.value=G*(.92+.08*Math.sin(U.t.value*9));
  S.o=S.cls==='sovalye'?1+.32*G:1+.1*G;P.rig.yaw.scale.setScalar(S.b*S.o);if(typeof PELERIN694!=='undefined')PELERIN694.S.ol=S.o;
  if(S.yk>0){S.yk-=dt;cam.zoom=Math.min(cam.zoom,.6);}
  const kd=S.cls==='cadi',gy=typeof gY10==='function'?gY10(P.x,P.z):0;if(kd&&!P.riding&&!(P.roll>0))P.rig.root.position.y=.42*G+.07*Math.sin(U.t.value*2.4)*G;
  const Y=gy+(kd?.42*G:0),yw=P.rig.yaw.rotation.y;S.yer.visible=true;S.yer.position.set(P.x,gy+.06,P.z);
  if(kd){S.hal.visible=true;S.hal.position.set(P.x,Y+1.45,P.z);S.hal.quaternion.copy(camera.quaternion);S.hal.translateZ(-.5);S.hal.scale.setScalar(.5+.5*G);}
  else{S.kan.visible=true;S.kan.position.set(P.x,Y+1.45*S.o,P.z);S.kan.rotation.set(0,yw,0);const f=1+.09*Math.sin(U.t.value*(P.moving||INP.mv.x||INP.mv.z?6:2.6));S.kan.scale.set(f*S.o,S.o*(2-f),S.o);}
  S.sut.visible=S.k<1.3;if(S.sut.visible){S.sut.position.set(P.x,gy+4.5,P.z);M.sut.uniforms.s.value=Math.max(0,1-S.k/1.3)*.9;}
  S.ad+=dt*(FGOV.lv<2?26:9);while(S.ad>1){S.ad--;const q=Math.random()*6.28,r=.3+Math.random()*.9;PA.emit(P.x+Math.cos(q)*r,Y+Math.random()*1.6,P.z+Math.sin(q)*r,0,.8+Math.random()*1.4,0,.7,.07,R[S.cls],.4,1,0);}
  vurus(dt);
 }catch(e){S.err=1;console.warn('c696',e);try{bitir(0);}catch(_){}}});
 return {S,basla,bitir,hazir,on};
})();
