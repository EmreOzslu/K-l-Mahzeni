/* 579 · Köz Öfkesi ve iki sınıfın beceri oyunculuğu. Zaman kaynağı oyun saati.
   Nara'nın kalan süresi tek otorite. Sancak, bekleme ve süre değiştiricileri korunur. */
const KOR579=(()=>{
 // Işık rengi, çıkış biçimi, temas perdesi (Hz), gövde yayı, dönüş, darbe itkisi.
 const book={
  s_yarma:[0xffba69,'cut',122,.13,.28,1.3],
  s_ezici:[0xff9133,'split',74,.38,.13,1.9],
  s_nara:[0xff5717,'rise',87,-.34,.12,0],
  s_hamle:[0xff7322,'burst',85,.32,-.18,2.1],
  s_kasirga:[0xffc38c,'coil',143,.12,.37,1.08],
  s_alev:[0xff4816,'fan',114,.15,-.29,1.65],
  s_kalkan:[0xf7dba1,'lance',91,.29,.24,2.25],
  s_deprem:[0xd89056,'fault',61,.42,.09,2.25],
  s_kanli:[0xff293f,'cut',108,.18,-.33,1.5],
  s_demir:[0x9fbdce,'shell',185,.13,.05,0],
  s_kilic:[0xffad32,'lance',208,-.14,.36,1.45],
  s_yeryarigi:[0xff5225,'split',82,.34,-.15,1.05],
  s_totem:[0xffca81,'rise',78,.23,.18,1.32],
  s_gok:[0xb0ceff,'fork',94,.32,.05,1.96],
  s_zincir:[0xff6814,'fork',165,.08,-.26,1.22],
  s_kiyamet:[0xff4216,'crown',57,-.32,.16,2.45],
  c_kivilcim:[0x8bcbff,'fork',362,.09,.19,1.35],
  c_atestopu:[0xff5c18,'burst',101,.21,-.27,1.85],
  c_buzhalka:[0x99edff,'crown',283,-.19,.18,1.44],
  c_zincir:[0xb38dff,'fork',425,.12,-.24,1.28],
  c_buzmizrak:[0x65dfff,'lance',532,.16,.33,1.65],
  c_alevduvar:[0xff8326,'rise',138,-.11,.16,1.04],
  c_isin:[0x86caff,'coil',314,.16,-.32,1.5],
  c_kar:[0xceeaff,'snow',612,-.23,-.17,1.05],
  c_yorunge:[0xe2aaff,'coil',479,.04,.38,1.05],
  c_goktasi:[0xff4512,'fault',66,-.38,-.08,2.45],
  c_ejder:[0xff992a,'fan',132,.31,.12,1.65],
  c_buzkalkan:[0x67bddb,'shell',386,-.12,-.15,0],
  c_tesla:[0x9b84ff,'rise',241,.23,.14,1.22],
  c_yildirim:[0xe3d6ff,'fork',195,-.29,.27,1.38],
  c_atesyag:[0xff8133,'snow',93,-.18,-.26,1.16],
  c_sifir:[0xd0ffff,'crown',648,-.35,.06,1.8]
 };
 for(const row of Object.values(book)){
  const h=row[0];row.push([(h>>16)/255,(h>>8&255)/255,(h&255)/255]);
 }
 const active=()=>MODE==='play'&&!!P&&!P.dead&&Z?.kind==='dungeon'&&(P.cls==='sovalye'||P.cls==='cadi');
 const rage=()=>P?.cls==='sovalye'&&P.buff?.nara>0&&!P.dead;
 /* 1078: güç bitince kılıç meşale olarak yanmayı sürdürür; alev namlunun dibine çekilir ki gücün bittiği görülsün */
 const lit=()=>rage()||P?.cls==='sovalye'&&P.buff?.mesale>0&&!P.dead;
 const KAT=SKILLS.s_nara.p.kat;
 const effects=()=>!SET.nf12&&FX13.on&&fxLv110()>0&&VURUS428.lv()>0;
 const quiet=()=>KOR182.reduce.matches||SET.shake===false;
 const sound=()=>SET.sound&&AU.ctx?.state==='running';
 const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
 // skillInst has already applied the ordinary 1.30 war cry bonus.
 // Snapshot fire with the cast so projectiles don't gain or lose it in flight.
 function imbue(s){
  if(!s?.atk||!s.pk||!book[s.key]||s.cosm||!rage()||s.kor579)return s;
  const p=s.pk,base=(p.phys||0)+(p.cold||0)+(p.fire||0)+(p.light||0);
  if(base>0){
   p.fire=(p.fire||0)+base*(KAT/1.3-1);
   s.total=base*KAT/1.3;
   s.ign=Math.max(s.ign||0,.72);s.kor579=true;
  }
  return s;
 }
 const orange=[1,.27,.025],gold=[1,.79,.32],white=[1,.94,.79];
 let nextSound=-1,nextFire=-1,lastHit=-1,nextFx=-1,nextDebris=-1;
 function voice(row,el,hot,hit){
  if(!sound()||hit&&T<nextSound)return;
  const f=row[2],v=hot?1:hit?.71:.42;
  if(hit)nextSound=T+(LOW?.115:.079);
  // Attack, body, and a delayed low tail. No gain tripling on phone speakers.
  tone(f,.16,'triangle',.105*v,f*.43);
  if(hot||el==='fire'){
   nz(.31,920,.16*v,.72,135,'lowpass');
   nz(.065,3250,.075*v,1.6,880,'bandpass',.033);
  }else if(el==='cold'){
   tone(f*3.7,.24,'sine',.052*v,f*2.83,.026);
   nz(.12,4600,.065*v,2.2,1900,'highpass');
  }else if(el==='light'){
   nz(.074,5900,.11*v,1.4,1600,'bandpass');tone(f*2,.092,'sawtooth',.034*v,f,.019);
  }else nz(.09,2450,.104*v,2.5,520,'bandpass');
  if(hit||hot)tone(hot?108:86,.32,'sine',.21*v,38,.034);
 }
 // One bounded particle pass. At impact the same pattern is anchored on the
 // actual target, including chained, delayed, and area impacts.
 function plume(row,x,y,z,face,hot,contact){
  if(!effects()||quiet())return;
  const form=row[1],n=LOW?6:hot?21:contact?13:10;
  const dx=Math.sin(face),dz=Math.cos(face);
  for(let i=0;i<n;i++){
   const u=i/(n-1),k=i%3,a=u*6.2832+face;
   let f=0,l=0,h=0,s=0,v=0,b=0;
   switch(form){
    case 'cut':l=(u-.5)*1.7;f=.39-l*l*.46;v=1.6+k;b=(u-.5)*5;break;
    case 'split':f=u*1.26;l=(i%2?1:-1)*.17*u;v=1+4*u;b=l*11;break;
    case 'rise':l=(u-.5)*1.1;v=3.4+k;h=k*.14;break;
    case 'burst':s=5*Math.sin(a);b=5*Math.cos(a);v=k+1;break;
    case 'coil':l=.68*Math.sin(a);f=.68*Math.cos(a);h=u*.7;s=-l*6;b=f*6;v=1.3;break;
    case 'fan':s=5*Math.cos(u-.5);b=(u-.5)*7;v=k*.52;break;
    case 'lance':f=u*.97;l=.085*Math.sin(a*2);s=6;v=.5+k*.4;break;
    case 'fault':s=3*Math.sin(a);b=3*Math.cos(a);v=3+k*1.6;h=-.34;break;
    case 'shell':f=.56*Math.sin(a);l=.56*Math.cos(a);v=2.8;h=.26*k;s=-f;b=-l;break;
    case 'fork':f=u*.78;l=.19*Math.sin(i*4.3);h=.37*u;b=l*12;v=2-4*u;s=2;break;
    case 'crown':f=.72*Math.sin(a);l=.72*Math.cos(a);s=3*f;b=3*l;v=2.5+2*k;break;
    case 'snow':l=1.35*Math.sin(a);f=1.35*Math.cos(a);h=1.4+u*.84;v=-4-k;s=-1;break;
   }
   PA.emit(x+dx*f+dz*l,y+h,z+dz*f-dx*l,dx*s+dz*b,v,dz*s-dx*b,.22+.056*k,
    (hot?.123:.086)*(1+.21*k),hot?(k?orange:gold):k?row[6]:white,4,1.9,form==='rise'?-.94:1.1);
  }
 }
 // Add only the extra impulse for this contact. Scaling accumulated velocity
 // would launch an enemy farther on every hit of a whirl or persistent zone.
 const prior=new WeakMap();
 function measure(e,s){
  if(!e?.kb||!book[s?.key]||s.cosm||s.call||!active())return;
  let v=prior.get(e);if(!v){v={};prior.set(e,v);}
  v.s=s;v.x=e.kb[0];v.z=e.kb[1];
 }
 function impulse(e,s,o,row,hot){
  if(!e.kb||e.boss||e.lord||e.pvp!=null||e.gone||isPuppet(e)||e.ail?.frozen>0)return;
  const dx=e.x-(o?.fx??P.x),dz=e.z-(o?.fz??P.z),len=Math.hypot(dx,dz);
  const v=prior.get(e);
  if(!v||v.s!==s)return;
  const burst=hot&&!s.sk?.tags?.includes('dot')&&!s.sk?.tags?.includes('totem')&&s.sk?.a!=='whirl';
  const factor=row[5]*(burst?3.6:1);
  if(!(factor>1))return;
  const ux=len>.001?dx/len:Math.sin(P.face),uz=len>.001?dz/len:Math.cos(P.face);
  const projected=(e.kb[0]-v.x)*ux+(e.kb[1]-v.z)*uz;
  const base=projected>.01?projected:(o?.kb||(s.atk?2.5:1.2));
  const push=base*(factor-1)*(e.mid?.55:1);
  const vx=ux*push,vz=uz*push;
  if(e.dead){
   if(!quiet()&&e.fling){
    const extra=Math.min(1,Math.max(0,23-Math.hypot(e.dvx||0,e.dvz||0))/push);
    e.dvx=(e.dvx||0)+vx*extra;e.dvz=(e.dvz||0)+vz*extra;
   }
   return;
  }
  const cap=burst?36:13;
  const old=Math.hypot(e.kb[0],e.kb[1]);
  const mag=Math.min(1,Math.max(0,cap-old)/Math.max(.01,push));
  e.kb[0]+=vx*mag;e.kb[1]+=vz*mag;
 }
 function scatter(e,face,crit){
  if(!effects()||quiet()||!GORE437.lv()||e.boss||e.lord||e.pvp!=null||isPuppet(e)||T<nextDebris||DEB.length>90)return;
  const k=e.d?.rig||e.rig?.kind;
  if(k==='wraith'||k==='golem'||k==='skel'||e.ail?.frozen>0)return;
  nextDebris=T+(LOW?.31:.17);
  const n=GORE437.lv()===1||LOW?2:crit||e.dead?5:4;
  for(let i=0;i<n;i++){
   const a=face+(i-(n-1)/2)*.55,speed=3.4+(i%3)*1.15;
   spawnDebris(e.x,.79,e.z,Math.sin(a)*speed,2.2+i*.66,Math.cos(a)*speed,'gore',0x721917);
  }
 }
 function hit(e,s,dmg,crit,o){
  const row=book[s?.key];
  if(!row||!active()||!e||s.cosm||s.call||s.fin436||!(dmg>0)||NET.cosm)return;
  const hot=!!s.kor579,face=Math.atan2(e.x-P.x,e.z-P.z);
  impulse(e,s,o,row,hot);
  if(hot){lastHit=T;scatter(e,face,crit);}
  voice(row,s.sk?.el,hot,true);
  if(T>=nextFx){
   nextFx=T+(LOW?.095:.044);
   plume(row,e.x,.84,e.z,face,hot,true);
  }
 }
 let cast=null;
 function start(i){
  if(!active())return;
  const id=P.load[i],row=book[id];if(!row)return;
  cast={row,id,stamp:P.actStamp,player:P,rig:P.rig,zone:Z};
  const cry=id==='s_nara',hot=cry||rage()&&SKILLS[id].tags.includes('attack');
  if(cry){
   lastHit=-1;nextFire=T+.25;
   if(sound()){playS('el_rage',.84);nz(.67,220,.22,.74,1610,'lowpass');}
  }
  voice(row,SKILLS[id].el,hot,false);
  plume(row,P.x,.77,P.z,P.face,hot,false);
 }
 const q=new THREE.Quaternion(),q2=q.clone(),delta=q.clone(),euler=new THREE.Euler();
 const dir=new THREE.Vector3(),axis=dir.clone(),up=dir.clone(),startPoint=dir.clone(),tip=dir.clone();
 function aim(b,end,x,y,z,w){
  if(!b||!end||!w)return;
  b.getWorldQuaternion(q);
  dir.set(x,y,z).normalize().applyQuaternion(q.invert());
  axis.copy(end.position).normalize();
  delta.setFromUnitVectors(axis,dir);
  b.quaternion.multiply(q2.identity().slerp(delta,w)).normalize();

 }
 function phase(){
  if(!cast||cast.player!==P||cast.zone!==Z||cast.stamp!==P.actStamp||P.actSk!==SKILLS[cast.id]||
    !P.act||P.roll>0||P.act==='rollstrike'||P.hurt>0||!(P.actDur>0))return -1;
  return clamp(TEMAS272.phase(P)/P.actDur,0,1);
 }
 function pose(r,K,p){
  if(!cast||p!==P||cast.rig!==r||!active()||!K?.s?.visible||!K.bones||quiet()||r.gm)return;
  const u=phase();if(u<=0||u>=1)return;
  const bones=K.kor579||(K.kor579=Object.fromEntries(K.bones.map(o=>[o.n,o.b])));
  const chest=bones.spine_02;if(!chest)return;
  const row=cast.row,cry=cast.id==='s_nara';
  const peak=clamp((p.actContact07||p.actDur*.49)/p.actDur,.29,.74);
  const prep=Math.sin(Math.PI*clamp(u/peak,0,1));
  const drive=Math.sin(Math.PI*clamp((u-peak*.72)/(1-peak*.72),0,1));
  const k=drive-.72*prep,weight=smooth(u/.34)*smooth((1-u)/.23);
  chest.quaternion.multiply(q.setFromEuler(euler.set(cry?-.22*weight:row[3]*k*.61,row[4]*k*.71,row[4]*prep*.27,'YXZ')));

  const dx=Math.sin(p.face),dz=Math.cos(p.face);
  if(cry){
   // KG170 maps the right-hand grip to the GLB's left arm.
   aim(bones.upperarm_l,bones.lowerarm_l,.31*dz+.17*dx,.93,-.31*dx+.17*dz,weight);
   aim(bones.lowerarm_l,bones.hand_l,.19*dx,1,.19*dz,weight);
   aim(bones.upperarm_r,bones.lowerarm_r,-.8*dz+.28*dx,-.48,.8*dx+.28*dz,weight*.73);
   if(bones.head)bones.head.quaternion.multiply(q.setFromEuler(euler.set(-.24*weight,0,0)));
  }else if(p.cls==='cadi'){
   const rise=row[1]==='rise'||row[1]==='snow'||row[1]==='crown'||row[1]==='fault';
   const side=row[1]==='shell'||row[1]==='coil'?.82:row[4];
   aim(bones.upperarm_l,bones.lowerarm_l,dx+dz*side,rise?.78:-.22,dz-dx*side,drive*.54);
   aim(bones.lowerarm_l,bones.hand_l,dx*.85,rise?1.4:.16+prep,dz*.85,drive*.62);
   aim(bones.lowerarm_r,bones.hand_r,dx*.51-dz*side,.44+prep,dz*.51+dx*side,weight*.46);
  }
  chest.updateWorldMatrix(true,true);
 }
 // A single reusable camera-facing ribbon. Both ends are sampled after grip IK;
 // fire rises in world space even when the sword goes horizontal.
 let flame=null;
 function makeFlame(){
  const geo=new THREE.PlaneGeometry(1,1,4,32);
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
   side:THREE.DoubleSide,uniforms:{base:{value:startPoint},endP:{value:tip},clock:{value:0},power:{value:0},front:{value:0}},
   vertexShader:`uniform vec3 base,endP;uniform float clock,power;
    varying vec2 v;
    void main(){
     v=uv;float u=uv.y;
     vec3 ray=endP-base;
     vec3 side=cross(ray,cameraPosition-base);
     side/=max(.001,length(side));
     float w=(.23+.15*power)*(.9+.1*sin(u*16.-clock*8.));
     vec3 p=mix(base,endP,u)+side*(uv.x*2.-1.)*w;
     p.y+=abs(uv.x-.5)*(.42+.17*sin(27.*u-clock*9.));
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
   fragmentShader:`uniform float clock,power,front;varying vec2 v;
    void main(){
     float wave=sin(19.*v.y-clock*9.)*.12+sin(43.*v.y-clock*13.)*.07;
     float x=abs(v.x*2.-1.+wave);
     float tongue=.68+.16*sin(29.*v.y-clock*9.+3.*v.x)+.13*cos(18.*v.x+7.*v.y-clock*5.);
     float edge=1.-smoothstep(.04,tongue,x);
     float core=1.-smoothstep(.015,.24,x);
     float a=smoothstep(0.,.07,v.y)*(1.-smoothstep(.9,1.,v.y))*(1.-smoothstep(front,front+.08,v.y));
     gl_FragColor=vec4(mix(vec3(1.,.135,.012),vec3(1.,.92,.43),core),a*edge*(.87+.35*power));
    }`});
  const m=new THREE.Mesh(geo,mat);m.name='Köz Öfkesi';m.frustumCulled=false;m.renderOrder=8;return m;
 }
 let tilted=null;
 const before=q.clone(),afterLift=q.clone();
 function restore(){
  if(tilted&&tilted.quaternion.equals(afterLift)){tilted.quaternion.copy(before);tilted.updateWorldMatrix(true,false);}
  tilted=null;
 }
 function hide(){
  restore();if(flame?.parent)flame.removeFromParent();
 }
 // A single moving spell focus on the free palm, even with a staff equipped.
 let focus=null;
 function charge(r){
  const u=cast&&cast.rig===r&&active()&&P.cls==='cadi'?phase():-1;
  // For targeted staff casts the new visible focus is at the fitted crown, not in both places.
  if(!(u>0&&u<.92)||!r.handL||r.kgw||quiet()||!effects()||
    typeof ASA589!=='undefined'&&ASA589.ownsFocus(r)){
   if(focus?.parent)focus.removeFromParent();
   return;
  }
  if(!focus){
   const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{hue:{value:new THREE.Vector3()},clock:{value:0},mode:{value:0},energy:{value:0}},
    vertexShader:`varying vec2 v;void main(){v=2.*uv-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform vec3 hue;uniform float clock,mode,energy;
     void main(){
      float r=length(v),a=atan(v.y,v.x+.00001),k=clock;
      float rays=pow(abs(cos(3.*a+k)),14.);
      float d=r-.44;
      if(mode<.5)d+=.086*sin(5.*a-5.*k+4.*r)+.06*sin(9.*a+9.*k);
      else if(mode<1.5)d+=.065*abs(sin(3.*a+k))-.31*rays;
      else d+=.074*sin(7.*a+k*13.)+.062*cos(17.*a-k*21.)+.029*sin(41.*a);
      float arc=1.-smoothstep(.012,.072,abs(d));
      float glow=pow(max(0.,1.-r),2.);
      float core=1.-smoothstep(.025,.17,r);
      gl_FragColor=vec4(mix(hue,vec3(1.),core+.28*arc),energy*(arc*.84+glow+core));
     }`});
   focus=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
   focus.name='Fırtına odağı';focus.renderOrder=8;
  }
  if(!focus.parent)scene.add(focus);
  const f=focus.material.uniforms,el=P.actSk.el;
  const k=smooth(u/.26)*smooth((.92-u)/.46);
  f.clock.value=T;f.energy.value=k;f.hue.value.fromArray(cast.row[6]);
  f.mode.value=el==='fire'?0:el==='cold'?1:2;
  r.handL.getWorldPosition(focus.position);
  focus.position.y+=.095;
  camera.getWorldQuaternion(focus.quaternion);
  focus.scale.setScalar((.29+.56*k)*(1+.08*Math.sin(T*17)));
 }
 function blade(r,sample){
  if(focus?.parent||cast&&P?.cls==='cadi')charge(r);
  restore();
  if(!active()||!lit()||!r||r!==P.rig||!r.weapon?.visible||r.weapon.parent!==r.handR||r.kgw||P.riding){hide();return;}
  if(!effects()){hide();return;}
  const w=r.weapon,u=cast?.id==='s_nara'?phase():-1;
  const lift=u>0&&!quiet()?smooth(u/.34)*smooth((1-u)/.23):0;
  w.updateWorldMatrix(true,false);
  const point=sample(w,r.wm10==='spear'?3:0).tip;
  if(lift>0){
   tilted=w;before.copy(w.quaternion);
   w.getWorldQuaternion(q);
   up.set(.17*Math.sin(P.face),1,.17*Math.cos(P.face)).normalize().applyQuaternion(q.invert());
   delta.setFromUnitVectors(axis.copy(point).normalize(),up);
   w.quaternion.multiply(q2.identity().slerp(delta,lift));afterLift.copy(w.quaternion);
   w.updateWorldMatrix(true,true);
  }
  startPoint.copy(point).multiplyScalar(.065).applyMatrix4(w.matrixWorld);
  tip.copy(point).applyMatrix4(w.matrixWorld);
  if(!flame)flame=makeFlame();
  if(!flame.parent)scene.add(flame);
  const f=flame.material.uniforms,calm=quiet();
  f.clock.value=calm?0:T;
  f.power.value=calm?0:Math.max(lift,1-clamp((T-lastHit)/.22,0,1));
  const hot=rage(),want=u>=0?smooth((u-.05)/.54):hot?1:.42;
  f.front.value=u>=0||hot?want:Math.max(want,f.front.value-.03);
  if(lift>.97&&!calm&&!cast.flared){
   cast.flared=true;
   plume(cast.row,tip.x,tip.y-.23,tip.z,P.face,true,false);
  }
  if(T>=nextFire){
   nextFire=T+(LOW?.115:.054)*(hot?1:2);
   if(!calm){
    for(let j=0;j<(LOW||!hot?2:5);j++){
     const v=(j+.5)/5,a=13*T+j*2.4;
     dir.lerpVectors(startPoint,tip,((v+T*.62)%1)*f.front.value);
     PA.emit(dir.x,dir.y,dir.z,.32*Math.sin(a),1.03+v,.32*Math.cos(a),.23+.12*v,.086+.044*v,j%2?gold:orange,-1.8,1,-.94);
    }
   }
  }
 }
 let crackle=-1;
 function tick(){
  if(cast&&(!active()||cast.zone!==Z||cast.player!==P||cast.rig!==P.rig)){
   cast=null;nextSound=nextFire=lastHit=nextFx=nextDebris=-1;
   if(focus?.parent)focus.removeFromParent();
  }
  if(!active()||!lit()){
   if(flame?.parent||tilted)hide();
   crackle=-1;return;
  }
  if(T>=crackle&&sound()){
   crackle=T+.54+.11*Math.sin(T*7);
   nz(.73,285,rage()?.061:.03,.78,149,'lowpass');if(rage())nz(.056,2300,.026,1.8,900,'bandpass',.12);
  }
 }
 ON.add('preHit',measure,-90,'kor579');
 ON.add('skill',start,-3,'kor579');
 ON.add('hit',hit,-3,'kor579');
 XTICK.push(tick);
 return {book,imbue,blade,pose,tick,hide};
})();
{const prev579=skillInst;skillInst=function(){return KOR579.imbue(prev579.apply(this,arguments));};}
{const stance579=applyStance180;applyStance180=function(r,K,p=P){
 const ret=stance579.apply(this,arguments);KOR579.pose(r,K,p);return ret;
};}
