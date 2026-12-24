/* 691 · Fener gölgesi: kahraman, düşman ve yoldaşlar en yakın fenerlerden uzayan yumuşak beden gölgesi düşürür.
   Tek örnekli çizim (en çok 40 gölge). Gölge haritası ve malzeme başına maliyet yok: her beden-fener çifti için yere yatırılmış silüet,
   fenerin uzaklığına göre uzar, koyuluğu o fenerin yerdeki payı kadardır. Bacak, gövde, omuz, baş ve kol salınımı gölgelendiricide çizilir.
   Bekleyen köşe: duvarın içine giren kısmı duvar örter. LOW ve FGOV ≥3'te kapalı. Kapatma: SET.golge691=false, ?c691=0. */
const GOLGE691=(()=>{
 const off=/[?&]c691=0\b/.test(location.search),MAX=40,S={m:null,z:null,t:0,L:[],A:[],n:0,err:0};
 const on=()=>!off&&!LOW&&CEHRE678.on()&&SET.golge691!==false&&!(typeof GLG831!=='undefined'&&GLG831.acik())&&FGOV.lv<3;
 function kur(){
  const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1,1,1);g.index=q.index;g.attributes.position=q.attributes.position;
  S.a=new Float32Array(MAX*4);S.b=new Float32Array(MAX*4);S.ia=new THREE.InstancedBufferAttribute(S.a,4);S.ib=new THREE.InstancedBufferAttribute(S.b,4);S.c=new Float32Array(MAX*2);S.ic=new THREE.InstancedBufferAttribute(S.c,2);
  for(const a of [S.ia,S.ib,S.ic])a.setUsage(THREE.DynamicDrawUsage).onUpload(PSys.uploaded);g.setAttribute('ga',S.ia);g.setAttribute('gb',S.ib);g.setAttribute('gc',S.ic);
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
   /* ga: x, z, açı, boy (metre) · gb: yarıçap, koyuluk, adım evresi, tür (0 insan, 1 hayvan/kütle) · gc: dip ve uç zemin yüksekliği */
   vertexShader:`attribute vec4 ga,gb;attribute vec2 gc;varying vec2 v;varying vec4 k;void main(){float u=position.y+.5,w=gb.x*(2.3+u*1.5);vec2 d=vec2(sin(ga.z),cos(ga.z)),s=vec2(d.y,-d.x);
    v=vec2(position.x*2.,u);k=vec4(gb.y,gb.z,gb.w,ga.w/gb.x);vec2 p=ga.xy+d*(u*ga.w*1.08-gb.x*.35)+s*position.x*w;vec4 q=viewMatrix*vec4(p.x,mix(gc.x,gc.y,u)+.03,p.y,1.);gl_Position=projectionMatrix*q;
    /* derinlik 40 cm öne: engebeli taş ve moloz gölgeyi delmesin, duvar yine örtsün */q.xyz*=1.-.4/length(q.xyz);vec4 o=projectionMatrix*q;gl_Position.z=o.z/o.w*gl_Position.w;}`,
   fragmentShader:`varying vec2 v;varying vec4 k;
    float e(vec2 p,vec2 c,vec2 r,float s){float d=length((p-c)/r);return 1.-smoothstep(1.-s,1.+s,d);}
    void main(){float u=v.y,x=v.x*(1.+u*.65)*.95,s=.10+u*.55,a;
     if(k.z<.5){float sw=k.y*.16;
      a=max(e(vec2(x,u),vec2(-.17-sw*(1.-u*2.),.2),vec2(.17,.27),s+.12),e(vec2(x,u),vec2(.17+sw*(1.-u*2.),.2),vec2(.17,.27),s+.12));
      a=max(a,e(vec2(x,u),vec2(0.,.56),vec2(.46,.27),s));a=max(a,e(vec2(x,u),vec2(0.,.9),vec2(.2,.11),s+.1));
      a=max(a,e(vec2(x,u),vec2(-.52,.52+sw),vec2(.13,.24),s+.15)*.8);a=max(a,e(vec2(x,u),vec2(.52,.52-sw),vec2(.13,.24),s+.15)*.8);
     }else a=max(e(vec2(x,u),vec2(0.,.42),vec2(.72,.46),s),e(vec2(x,u),vec2(.1*k.y,.82),vec2(.34,.2),s+.1));
     a=max(a,e(vec2(x,u),vec2(0.,.05),vec2(.42,.09),.5));/* ayak dibi */
     a*=k.x*(1.-u*u*.55);if(a<.012)discard;gl_FragColor=vec4(.012,.009,.008,a);}`});
  const o=S.m=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=1;o.userData.keep12=1;o.name='golge691';o.matrixAutoUpdate=false;g.instanceCount=0;scene.add(o);
 }
 const yak=(a,b)=>a.g691-b.g691;
 function tara(){/* saniyede 5 kez: en yakın 12 fener, en yakın 13 beden */
  S.L.length=S.A.length=0;for(const l of Z.lights||[]){if(!isFinite(l.x)||!isFinite(l.z))continue;const q=(l.x-P.x)**2+(l.z-P.z)**2;if(q<300){l.g691=q;S.L.push(l);}}S.L.sort(yak);if(S.L.length>12)S.L.length=12;
  const ek=e=>{if(!e||e.dead||e===P||!e.rig||!e.rig.root)return;const q=(e.x-P.x)**2+(e.z-P.z)**2;if(q<190){e.g691=q;S.A.push(e);}};
  for(const e of Z.enemies||[])ek(e);for(const e of Z.allies||[])ek(e);if(Z.kind==='town')for(const e of Z.npcs||[])ek(e);S.A.sort(yak);if(S.A.length>13)S.A.length=13;
 }
 const W=[0,0,0,0,0,0,0,0,0,0,0,0];
 function beden(x,z,r,boy,ev,tur,kat){
  const L=S.L;let top=.16;for(let i=0;i<L.length;i++){const l=L[i],d=(l.x-x)**2+(l.z-z)**2,b=1-d/144;W[i]=b>0?Math.min(1.5,.5+(l.i||1)*.35)*b*b/(.55+d*.26):0;top+=W[i];}
  for(let k=0;k<2;k++){/* bedeni en çok etkileyen iki fener */
   let j=-1;for(let i=0;i<L.length;i++)if(W[i]>.035&&(j<0||W[i]>W[j]))j=i;if(j<0||S.n>=MAX)return;
   const l=L[j],dx=x-l.x,dz=z-l.z,d=Math.hypot(dx,dz),pay=W[j]/top;W[j]=0;if(d<.12)continue;
   const ly=Math.max(boy*1.12,(l.y||1.6)+.35,2.7),uz=Math.min(boy*1.9,boy*d/(ly-boy*.72)),al=Math.min(.84,pay*1.6)*kat*Math.min(1,d*1.6);if(al<.05)continue;
   const q=S.n++*4;S.a[q]=x;S.a[q+1]=z;S.a[q+2]=Math.atan2(dx,dz);S.a[q+3]=Math.max(r*1.6,uz);S.b[q]=r;S.b[q+1]=al;S.b[q+2]=ev;S.b[q+3]=tur;
   const c=q>>1,yf=typeof gY10==='function';S.c[c]=yf?gY10(x,z):0;S.c[c+1]=yf?gY10(x+dx/d*S.a[q+3],z+dz/d*S.a[q+3]):0;/* rampada gölge eğimi izler */}
 }
 XTICK.push(dt=>{
  if(!on()||!Z||!P||!P.rig||MODE!=='play'){if(S.m)S.m.visible=false;return;}
  try{
   if(!S.m)kur();S.m.visible=true;S.t-=dt;if(S.t<=0||S.z!==Z){S.t=.2;S.z=Z;tara();}
   S.n=0;const y=typeof gY10==='function'?gY10(P.x,P.z):0,now=performance.now()*.001;
   if(!P.dead){const p=P.rig.root.position,h=Math.max(0,p.y-y),yu=INP&&(P.moving||P.vx||P.vz)?1:.15;beden(p.x,p.z,.33,1.78,Math.sin(now*9)*yu,0,1/(1+h*1.5));}
   for(let i=0;i<S.A.length;i++){const e=S.A[i];if(e.dead||!e.rig?.root?.visible)continue;const sc=e.rig.root.scale.x||1,r=Math.max(.24,Math.min(1.5,(e.r||.4)*.8)),kut=e.d&&(e.d.quad||e.rig.q12)?1:0;
    beden(e.x,e.z,r,Math.min(4.6,kut?r*2.4:Math.max(1.2,1.72*sc)),Math.sin(now*7+i*1.7)*(e.moving||e.aggro?.8:.12),kut,1);}
   S.m.geometry.instanceCount=S.n;if(S.n){PSys.dirty(S.ia,0,S.n*4);PSys.dirty(S.ib,0,S.n*4);PSys.dirty(S.ic,0,S.n*2);}
  }catch(e){if(!S.err++)console.warn('c691',e);S.m&&(S.m.visible=false);}
 });
 return {S,on};
})();
