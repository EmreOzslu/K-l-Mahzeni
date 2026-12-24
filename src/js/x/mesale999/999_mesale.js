/* 999 · V9-MESALE · Meşale: beceriler ışık kaynağı olur, mahzen %20 daha karanlık.
     Şövalye  Savaş Narası'ndan sonra kılıç 30 sn meşaledir (güç 12 sn, 1078).
     Cadı     Ateş Topu düğmesine tek dokunuş kibrit çakar: asanın ucunda 25 sn alev. Basılı tutunca şarj olur, bırakınca atılır (94_grip10 CHG10).
     Işık     oyuncunun kendi ışığı (torch + LANT) büyür; yeni ışık yok, kare başına yeni nesne yok. Yanmıyorken mahzen ekranda %20 daha karanlık:
              görüntünün çoğu ışıktan gelmediği için (su, köz, sis) asıl kısma son geçişin pozlamasında (900 ex); o geçiş kapalıysa ışıklar daha çok kısılır.
   Kapatma: ?c999=0 (eski karanlık, dokunuş eskisi gibi normal atış) */
const MES999=(()=>{
 const AK=acik710(999),SURE=25,ESIK=.22,POZ=.82,GUC=2.3,ERIM=1.65,TM=11;
 const S={k:0,m:1,son:-9,ip:0,yan:0,f:null,oz:0,lw:-1,lr:0,ew:-1,er:0,ky:.88,xw:-1,xr:1};
 const mahzen=z=>!!(AK&&z&&z.kind==='dungeon'&&!z.world);
 const yanan=()=>!!(AK&&P&&!P.dead&&P.buff&&(P.buff.mesale>0||P.cls==='sovalye'&&P.buff.nara>0));
 /* ortam ışığı: bölge ışığı kurulurken bir kez (99f_light10 çağırır) */
 const son=()=>typeof SIN900!=='undefined'&&SIN900.on()&&SIN900.S.mats.size>0&&(typeof on138!=='function'||on138());
 function karart(z){if(mahzen(z)){S.ky=son()?.88:.62;hemi.intensity*=S.ky;dirL.intensity*=S.ky;}}
 function ses(){if(!SET.sound||!AU.ctx||AU.ctx.state!=='running')return;try{
  /* çöpün kutuya sürtünmesi, tutuşma nefesi, ardından ince çıtırtı */
  nz(.1,2300,.2,1.3,5600,'bandpass');nz(.035,6200,.09,1,3800,'highpass',.075);
  nz(.5,1700,.2,.6,360,'lowpass',.1);tone(118,.26,'triangle',.07,62,.1);
  for(let i=0;i<4;i++)nz(.012,R(2600,5200),.07,2.4,1800,'bandpass',.32+i*.09+Math.random()*.05);}catch(e){}}
 function sonus(){if(SET.sound&&AU.ctx&&AU.ctx.state==='running')try{nz(.24,900,.07,.7,190,'lowpass');}catch(e){}if(!LOW&&S.f)smoke(S.f.position.x,S.f.position.y,S.f.position.z,2,[.3,.28,.26],.4,.7);}
 function kibrit(){
  if(!AK||!P||P.dead||P.ail.frozen>0||!Z||Z.kind==='town')return false;
  if(T-S.son<.5&&T>=S.son)return true;S.son=T;
  buff('mesale',SURE,T16('Meşale','Torchlight'),'#ffb050');ses();S.oz=1;
  const o=uc();sparks(o.x,o.y,o.z,[[1,.86,.5],[1,.5,.14]],LOW?5:12,2.6,.35,.06);flashFx(o.x,o.y,o.z,0xffb060,.7,.12);
  if(S.ip<2){S.ip++;msg(T16('Alev asanın ucunda yanıyor · fırlatmak için <b>basılı tut</b>','The flame burns on your staff · <b>hold</b> to throw it'));}
  return true;}
 /* alevin yeri: asa dikken başı; değnek, küre ya da sarkan asa: avucun üstü */
 const U=new THREE.Vector3(),V=new THREE.Vector3();
 function uc(){const r=P.rig,W=r&&r.weapon;if(!W||!W.parent)return U.set(P.x,1.35,P.z);W.updateWorldMatrix(true,false);U.setFromMatrixPosition(W.matrixWorld);
  if(r.wm10==='staff'){V.set(0,0,1.2).applyMatrix4(W.matrixWorld);if(V.y>U.y+.35)return U.copy(V);}U.y+=.2;return U;}
 function alevKur(){
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},g:{value:0}},
   vertexShader:'varying vec2 v;uniform float g;void main(){v=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 y=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);p.xyz+=vec3(1.,0.,0.)*(position.x*.34*g)+y*((position.y+.36)*.56*g);p.z+=.12;gl_Position=projectionMatrix*p;}',
   fragmentShader:`varying vec2 v;uniform float t,g;
    void main(){float y=v.y,s=sin(y*9.-t*11.)*.5+sin(y*17.-t*17.+1.7)*.3;float x=(v.x-.5)*2.+s*.2*y;
     float en=.62*pow(max(0.,1.-y),.75)*smoothstep(0.,.16,y)+.02;en*=1.+.12*sin(t*23.);
     float d=abs(x)/en,a=1.-smoothstep(.35,1.,d),c=1.-smoothstep(.0,.62,d+y*.75);
     float r=length(vec2((v.x-.5)*1.7,y-.26)),h=pow(max(0.,1.-r*1.75),2.)*.5;
     vec3 k=mix(vec3(1.,.27,.03),vec3(1.,.86,.46),c);gl_FragColor=vec4(k*a*1.25+vec3(1.,.42,.1)*h,min(1.,a+h)*g);}`});
  S.f=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m);S.f.frustumCulled=false;S.f.renderOrder=7;S.f.name='alev999';S.f.visible=false;scene.add(S.f);}
 function gorsel(dt){
  if(!AK||MODE!=='play'||!P||!Z)return;
  const y=yanan(),mz=mahzen(Z);if(S.yan&&!y&&P.cls!=='sovalye')sonus();S.yan=y;
  S.k+=((y?1:0)-S.k)*(1-Math.exp(-(y?7:2.2)*dt));if(S.k<.003)S.k=0;S.oz=Math.max(0,S.oz-dt*2.6);
  const u=S.k*(1+Math.sin(T*13)*.03+Math.sin(T*7.3)*.04);
  S.m=lerp(mz?S.ky:1,GUC,u)+S.oz*.5;torch.intensity*=S.m;torch.distance=TM*lerp(1,ERIM,S.k);
  /* oyuncu feneri (17_gfx her karede kendi değerine yürür): ölçek yalnız çizim için eklenir, XTICK başında ham değer geri konur */
  const h=LANT.intensity===S.lw?S.lr:LANT.intensity,e=LANT.distance===S.ew?S.er:LANT.distance;S.lr=h;S.er=e;
  LANT.intensity=S.lw=h*lerp(mz?S.ky:1,GUC*.85,S.k);LANT.distance=S.ew=e*lerp(1,ERIM,S.k);
  if(typeof SIN900!=='undefined'){const x=SIN900.U.ex,h9=x.value===S.xw?S.xr:x.value;S.xr=h9;x.value=S.xw=h9*(mz?lerp(POZ,1,S.k):1);}
  /* asa ucundaki alev */
  const al=P.buff.mesale>0&&P.cls!=='sovalye'/* 579 kendi alevini kılıçta çizer */&&!P.dead&&P.rig&&P.rig.root.visible;
  if(!al&&!S.f)return;if(!S.f)alevKur();const f=S.f;
  f.visible=!!al;if(!al)return;f.position.copy(uc());f.material.uniforms.t.value=T;
  f.material.uniforms.g.value=Math.min(1,P.buff.mesale/1.5)*(1+.35*S.oz)*(CHG10.on?1+.5*Math.min(1,CHG10.c):1);
  if(!LOW&&chance(dt*9))PA.emit(f.position.x+R(-.05,.05),f.position.y+.15,f.position.z+R(-.05,.05),R(-.2,.2),R(.7,1.5),R(-.2,.2),R(.35,.7),R(.03,.06),1,R(.45,.75),.14,-.3);}
 if(AK){HAMLE980.gorsel.push(gorsel);XTICK.unshift(()=>{if(LANT.intensity===S.lw)LANT.intensity=S.lr;if(LANT.distance===S.ew)LANT.distance=S.er;});}
 return{S,AK,ESIK,SURE,kibrit,yanan,karart,mahzen,
  erim:()=>1+(ERIM-1)*S.k};
})();
