/* 902 · Gök ve hava 2.0 (gece 2/10): yağmur, kar ve kül/kor yağışı tek çizim çağrısında, tamamen köşe gölgelendiricide.
 Damlalar dünyaya sabittir (oyuncu yürüyünce yüzmez), oyuncunun çevresinde 2R'lik döşemede sarar. Kare başı yalnız 4 uniform yazılır.
 Yağmurda şimşek: tam ekran perde (yalnız çakarken görünür) + gecikmeli gök gürültüsü. Kasabada her girişte hava değişir (kış: kar ağır basar),
 zindanda kat havası (Z.wx) ve Kızıl Dökümhane'de sürekli kor. Eski kare/kutu parçacık yağışı bu açıkken susar.
 Bütçe: +1 çizim, kare başı new/DOM yok, LOW'da kapalı, FGOV lv≥3 yarı yoğunluk. Kapatma: Ayarlar > Görüntü > Hava, ya da ?c902=0. */
const GOK902=(()=>{
 const off=/[?&]c902=0/.test(location.search);
 const S={k:'',z:null,obj:null,pts:null,u:null,fl:0,nx:9,el:null,town:'',err:0,n:0};
 const NR=1800,NP=1200;
 const VR=`uniform vec3 C;uniform float T,R,H,spd,len;uniform vec2 wind;attribute float e;attribute float s;varying float vA;
void main(){float sp=spd*(.8+.4*s);float y=H*(1.-fract(position.y+T*sp/H));vec2 w=position.xz*2.*R+wind*(T*(.8+.4*s));
vec2 l=mod(w-C.xz+R,2.*R)-R;vec3 p=vec3(C.x+l.x,C.y+y,C.z+l.y);vec3 v=normalize(vec3(wind.x,-sp,wind.y));p-=v*len*e;
float d=length(l)/R;/* damla kuyruğu solar; kahramanın önündeki sütun seyrelir ki yağmur onu örtmesin */vA=(1.-smoothstep(.55,1.,d))*(.05+.95*e)*smoothstep(0.,.6,y)*(.35+.65*s)*mix(.18,1.,smoothstep(1.5,5.5,length(vec2(l.x,(l.y-y*.9)*.6))));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
 const FR=`uniform vec3 col;uniform float op;varying float vA;void main(){gl_FragColor=vec4(col,op*vA);}`;
 const VP=`uniform vec3 C;uniform float T,R,H,spd,sz,md;uniform vec2 wind;attribute float s;varying float vA;varying float vS;
void main(){float sp=spd*(.7+.6*s);float y=H*(1.-fract(position.y+T*sp/H));vec2 w=position.xz*2.*R+wind*(T*(.6+.8*s));
w+=vec2(sin(T*1.3+s*20.),cos(T*1.1+s*17.))*(md>1.5?.9:.45);vec2 l=mod(w-C.xz+R,2.*R)-R;vec3 p=vec3(C.x+l.x,C.y+y,C.z+l.y);
vec4 mv=modelViewMatrix*vec4(p,1.);float d=length(l)/R;vA=(1.-smoothstep(.55,1.,d))*smoothstep(0.,.8,y);vS=s;
gl_PointSize=sz*(.6+.8*s)*300./max(1.,-mv.z);gl_Position=projectionMatrix*mv;}`;
 const FP=`uniform vec3 col;uniform float op,T,md;varying float vA;varying float vS;void main(){vec2 q=gl_PointCoord-.5;float r=length(q);
float a=smoothstep(.5,.12,r)*vA*op;vec3 c=col;if(md>1.5){float f=.55+.45*sin(T*(3.+vS*5.)+vS*40.);c=mix(vec3(.35,.32,.3),col,step(.72,vS))*mix(1.,f*1.6,step(.72,vS));}
gl_FragColor=vec4(c,a);}`;
 const MODE={yagmur:{t:'r',spd:16,len:.9,col:[.74,.70,.64],op:.34,w:[1.6,.7]},firtina:{t:'r',spd:22,len:1.3,col:[.74,.70,.66],op:.34,w:[3.2,1.2],sim:1},
  kar:{t:'p',md:1,spd:1.6,sz:.14,col:[.95,.97,1],op:.85,w:[.5,.2]},kul:{t:'p',md:2,spd:1.1,sz:.08,col:[1,.48,.16],op:.8,w:[.35,.15]}};
 const on=()=>!off&&SET.gok902!==0&&SET.q!=='low'&&!(typeof renderSafe03!=='undefined'&&renderSafe03);
 function geo(n,two){const g=new THREE.BufferGeometry(),m=two?2:1,p=new Float32Array(n*m*3),e=new Float32Array(n*m),s=new Float32Array(n*m);
  const r=(typeof seeded==='function')?Math.random:Math.random;
  for(let i=0;i<n;i++){const x=r(),y=r(),z=r(),q=r();for(let k=0;k<m;k++){const j=i*m+k;p[j*3]=x;p[j*3+1]=y;p[j*3+2]=z;e[j]=k;s[j]=q;}}
  g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('e',new THREE.BufferAttribute(e,1));g.setAttribute('s',new THREE.BufferAttribute(s,1));
  g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e5);return g;}
 function mk(){if(S.u)return;const U={C:{value:new THREE.Vector3()},T:{value:0},R:{value:13},H:{value:12},spd:{value:16},len:{value:.9},wind:{value:new THREE.Vector2(1.6,.7)},
  col:{value:new THREE.Vector3(.6,.7,.8)},op:{value:.4},sz:{value:.1},md:{value:1}};S.u=U;
  const base={uniforms:U,transparent:true,depthWrite:false,fog:false,toneMapped:false};
  S.obj=new THREE.LineSegments(geo(NR,true),new THREE.ShaderMaterial(Object.assign({vertexShader:VR,fragmentShader:FR},base)));
  S.pts=new THREE.Points(geo(NP,false),new THREE.ShaderMaterial(Object.assign({vertexShader:VP,fragmentShader:FP},base)));
  for(const o of [S.obj,S.pts]){o.frustumCulled=false;o.renderOrder=900;o.visible=false;o.matrixAutoUpdate=false;scene.add(o);}
  const d=document.createElement('div');d.id='gok902';d.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;background:radial-gradient(ellipse at 50% 20%,#fff1dc,#b8a183 70%);mix-blend-mode:screen;opacity:0;display:none';
  document.body.appendChild(d);S.el=d;}
 function pickTown(){const h=Math.random(),win=new Date().getMonth();const w=(win>=10||win<=1);
  return h<(w?.38:.12)?'kar':h<(w?.62:.42)?'yagmur':h<(w?.7:.52)?'firtina':h<(w?.8:.62)?'kul':'';}
 function want(){const z=Z;if(!z)return '';if(z.kind==='town'){if(S.z!==z){S.z=z;S.town=pickTown();}/* 1091: kül kışında ve ağır külde gökten kül iner */if(typeof ORTU1091!=='undefined'&&ORTU1091.S.kis)return 'kul';return S.town;}
  S.z=z;if(z.kind!=='dungeon'||z.boss&&z.bossE&&!z.wx)return '';const k=z.wx&&z.wx.k;if(k==='yagmur')return z.ff%5===0?'firtina':'yagmur';if(k==='kar')return 'kar';
  if(z.act===3)return 'kul';return '';}
 /* çakış yarım kalırsa (hava ya da kat değişti) perde ekranda asılı kalıyordu: grileşme */
 function sondur(){S.fl=0;if(S.el){S.el.style.opacity='0';S.el.style.display='none';}}
 function apply(k){S.k=k;sondur();const m=MODE[k];if(!m){S.obj.visible=S.pts.visible=false;return;}const U=S.u;U.spd.value=m.spd;U.len.value=m.len||0;U.col.value.set(m.col[0],m.col[1],m.col[2]);
  U.op.value=m.op;U.wind.value.set(m.w[0],m.w[1]);U.sz.value=m.sz||.1;U.md.value=m.md||0;S.obj.visible=m.t==='r';S.pts.visible=m.t==='p';S.nx=4+Math.random()*6;}
 function dens(){const half=(typeof FGOV!=='undefined'&&FGOV.lv>=3)||MOBILE;const f=half?.5:1;S.obj.geometry.setDrawRange(0,Math.floor(NR*f)*2);S.pts.geometry.setDrawRange(0,Math.floor(NP*f));S.n=f;}
 function flash(dt){const m=MODE[S.k];if(!m||!m.sim&&S.k!=='yagmur')return;S.nx-=dt;
  if(S.nx<=0){S.nx=(m.sim?5:9)+Math.random()*(m.sim?8:14);S.fl=.42;const big=Math.random()<.5;setTimeout(()=>{try{sfx(big?'boom':'roar');}catch(e){}},500+Math.random()*1100);}
  if(S.fl>0){S.fl-=dt;const t=S.fl,o=t>.34?.3:t>.28?.03:t>.2?.18:Math.max(0,t*.5);S.el.style.display='block';S.el.style.opacity=o.toFixed(3);if(S.fl<=0){S.el.style.opacity='0';S.el.style.display='none';}}}
 if(!off)XTICK.push(dt=>{try{if(!on()){if(S.fl>0)sondur();if(S.obj&&(S.obj.visible||S.pts.visible)){S.obj.visible=S.pts.visible=false;S.k='';}return;}
  mk();const w=S.force||want(),k=MODE[w]?w:'';if(k!==S.k){apply(k);dens();}if(!S.k)return;
  const U=S.u;U.T.value=(U.T.value+dt)%1000;U.C.value.set(P.x,0,P.z);flash(dt);}catch(e){if(++S.err<3)console.warn('gok902',e);}});
 if(!off){const _sh=setHTML;setHTML=function(){let h=_sh.apply(this,arguments);try{const T=typeof t27==='function'?t27:(a,b)=>a;
   const row=`<div class="li"><span>${T('Hava efektleri','Weather effects')}</span><button class="btn sm" data-gok902="1">${SET.gok902===0?T('Kapalı','Off'):T('Açık','On')}</button></div>`;
   h=h.includes('<!-- Emre 2026-12-10')?h.replace('<!-- Emre 2026-12-10',row+'<!-- Emre 2026-12-10'):h;}catch(e){}return h;};
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-gok902]');if(!t)return;SET.gok902=SET.gok902===0?1:0;try{saveSet();}catch(_){}
   const T=typeof t27==='function'?t27:(a,b)=>a;t.textContent=SET.gok902===0?T('Kapalı','Off'):T('Açık','On');},true);}
 return {S,on,MODE,set:k=>{S.force=k;}};
})();
