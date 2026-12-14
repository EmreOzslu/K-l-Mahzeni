 // 407 · Kül Şövalyesi. Zırh seçimi pozdan önce, kumaş ise omurganın
 // SON pozundan sonra. Tek yükleme aralığı; per-frame nesne / ek çizim yok.
 function stage407(K,s,f){
  let h=K.drape407;
  if(!h){
   const base=K.parts.kg_base,sk=base?.skeleton,i=sk?.bones.findIndex(o=>o.name==='spine_03');
   if(!(i>=0))return false;
   h=K.drape407={base,sk,i,m:new THREE.Matrix4(),inv:new THREE.Matrix4(),v:new THREE.Vector3(),
    l:sk.bones.find(o=>o.name==='lowerarm_l'),r:sk.bones.find(o=>o.name==='lowerarm_r'),
    frames:Array.from({length:5},()=>new THREE.Matrix4()),
    arm:['upperarm_l','lowerarm_l','hand_l','upperarm_r','lowerarm_r','hand_r'].map(n=>({b:sk.bones.find(o=>o.name===n),p:new THREE.Vector3()})),
    panel:null,staged:false,x:0,z:0,vx:0,vz:0,clock:0};
   h.safe=i===4&&h.arm.every(o=>o.b)&&sk.bones[1].name==='pelvis'&&sk.bones[2].name==='spine_01'&&sk.bones[3].name==='spine_02';
  }
  s.f=f;h.staged=true;return true;
 }
{
 const reduced=typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)");
 function smooth407(x){x=clamp(x,0,1);return x*x*(3-2*x);}
 function cut407(f){
  const {lo,hi,b,w,pos}=f,n=pos.count,top=f.top??f.geom.boundingBox.max.y;
  const cut=f.cut407=new Float32Array((hi-lo)*6);
  const rise=f.forged||n===6991?null:f.rise532=new Float32Array(hi-lo);
  for(let i=lo,k=0;i<hi;i++,k+=6){
   if(n===3524&&i>=1891&&i<1945){cut[k]=-1;continue;}
   const x=b[i*3],y=b[i*3+1],z=b[i*3+2],ax=Math.abs(x),u=clamp((top-y-.045)/f.length,0,1);
   const edge=clamp(ax/(.23+.108*u),0,1),roll=edge*edge;
   // Çırağın pelerini, Ejder sancakları ve Kıyamet farklı yaka eğrilerinde.
   // Üst sırayı astarın altına sok; bir sonraki sıra metalin üstüne döner.
   const d=top-y,pin=f.forged?i<f.geom.userData.seam:d<.016;
   if(rise&&z<-.04)rise[i-lo]=(n===14097?.031:.019)*(1-smooth407((d-.010)/.115))*(1-smooth407((ax-.11)/.10));
   const collar=f.forged?0:1-smooth407((d-.018)/.089);
   const throat=n===14097?.112+.043*roll:n===3068?.149-.024*roll:n===3524?.118-.009*roll:.11-.04*roll;
   const shoulder=smooth407((y-1.36)/.105),taper=smooth407((y-.74)/.48);
   const width=1-(n===6991?.18:n===3524?.14:n===3068?.10:.062)*taper;
   const outside=n===3524?.221:n===3068?.212:n===6991?.184:.187;
   const back=outside+Math.max(0,1.33-y)*.135-roll*(.029-.018*shoulder);
   const rest=f.forged?z:Math.min(z,-back)+.68*Math.max(0,-back-z-.024)*taper;
   cut[k]=x*width*(1-(n===3524?.43:.18)*collar);
   const baseZ=rest*(1-collar)-throat*collar,seat=f.seat532,si=(i-lo)*2;
   cut[k+1]=baseZ+(seat?Math.min(.036,Math.max(0,seat[si]-baseZ))*seat[si+1]:0);
   cut[k+2]=pin?0:smooth407((d-.04)/.32)*Math.min(1,w[(i-lo)*4]*1.62);
   cut[k+3]=pin?0:smooth407((1.22-y)/.62);
   cut[k+4]=pin?0:smooth407((y-.72)/.45)*smooth407((top-y-.018)/.15)*roll;
   cut[k+5]=pin?0:smooth407((d-.016)/.087);
  }
  return cut;
 }
 function elbow407(h,b){
  if(!b)return 0;
  const p=h.v.setFromMatrixPosition(b.matrixWorld).applyMatrix4(h.inv);
  return smooth407((-p.z-.025)/.149)*smooth407((.43-Math.abs(p.x))/.19);
 }
 // Kalkan kabuğu ve kollar göğüs koordinatlarında. 4 taşıyıcı kemik
 // matrisini bir kere çıkar; GLB'nin tamamını CPU'da tekrar skinleme.
 function guard407(h,f,i,j,free,town){
  const a=f.pos.array,x=a[j],y=a[j+1],z=a[j+2];
  if(!free||y<.55)return;
  const u=f.geom.attributes.skinIndex.array,w=f.geom.attributes.skinWeight.array;
  let X=0,Y=0,Z=0,xx=0,xz=0,zx=0,zz=0,sum=0;
  for(let k=i*4;k<i*4+4;k++){
   const t=w[k];if(!t)continue;
   const m=h.frames[u[k]]?.elements;if(!m)return;
   sum+=t;xx+=m[0]*t;xz+=m[8]*t;zx+=m[2]*t;zz+=m[10]*t;
   X+=t*(m[4]*y+m[12]);Y+=t*(m[1]*x+m[5]*y+m[9]*z+m[13]);Z+=t*(m[6]*y+m[14]);
  }
  if(!sum)return;
  X=(X+xx*x+xz*z)/sum;Y/=sum;Z=(Z+zx*x+zz*z)/sum;
  let dx=0,dz=0;
  // Hızlı dönüşte pelvis göğsü yakalayana kadar etek avuçtan içeri
  // kıvrılmasın. İki uçta sönümle; baş aşağı taklada zorla düzleştirme.
  if(Z>-.188&&Y<1.4&&Y>.68&&(town||Math.abs(X)<.18&&Y>1.12)){
   dz=-Math.max(0,Z+.164)*smooth407((Y-.68)/.19)*smooth407((1.40-Y)/.20);
   if(!town)dz*=smooth407((.18-Math.abs(X))/.04)*smooth407((Y-1.12)/.08);
  }
  if(Y>.70&&Math.abs(X)>.065){
   const sign=X>0?1:-1,offset=sign===1?0:3;
   // Üst ve alt kol kapsülleri: hareket hızlı da olsa kumaşı kolun dışına
   // atmak yerine, sırta doğru topluyoruz.
   for(let u=0;u<4;u++){
    if(u===2&&dx===0)break;
    const k=offset+(u&1),p=h.arm[k].p,b=h.arm[k+1].p;
    const tx=b.x-p.x,ty=b.y-p.y,tz=b.z-p.z;
    const d=clamp(((X+dx-p.x)*tx+(Y-p.y)*ty+(Z+dz-p.z)*tz)/Math.max(.001,tx*tx+ty*ty+tz*tz),0,1);
    const vx=sign*(p.x+d*tx-X-dx),vy=p.y+d*ty-Y,vz=p.z+d*tz-Z-dz;
    const dist=vx*vx+vy*vy+vz*vz;
    if(dist>.0256)continue;
    const e=.88*vx+.475*vz,dist2=dist-e*e;
    const pad=Math.min(.155,Math.max(0,Math.sqrt(Math.max(0,.013225-dist2))-e))*smooth407((.0256-dist)/.013);
    dx-=sign*pad*.88;dz-=pad*.475;
   }
  }
  // Kalkanın içi z=-.386. Sivri ucun altındaki etek serbest.
  if(town&&Z+dz<-.318){
   const gap=.345+Math.max(0,.835-Y)*1.44;
   const excess=-Z-dz-gap;
   if(excess>-.024)dz+=excess<.024?(excess+.024)**2/.096:excess;
  }
  if(!(dx||dz))return;
  const det=xx*zz-xz*zx;
  if(det<=.35*sum*sum)return;
  const k=free*sum/det;
  a[j]+=clamp((zz*dx-xz*dz)*k,-.205,.205);
  a[j+2]+=clamp((xx*dz-zx*dx)*k,-.228,.24);
 }
 function drape407(r,K,h){
  const s=K.flow213,f=s.f;
  if(!f||!K.s.visible||MODE!=='play')return;
  const armor=K.parts.kg_armor,start=K.parts.kg_start_armor;
  if(f.forged?!K.forged223?.cape?.visible:
    !(armor?.visible&&armor.geometry===f.geom||start?.visible&&start.geometry===f.geom||K.panel213?.visible))return;
  const t=T,dt=t-s.t;
  if(dt===0&&h.panel===f)return;
  const {lo,hi,pos,b,w,length}=f,a=pos.array,c=f.cut407||cut407(f),rise=f.rise532;
  h.m.copy(h.sk.bones[h.i].matrixWorld).multiply(h.sk.boneInverses[h.i]).multiply(h.base.bindMatrix);
  const m=h.m.elements,yaw=r.yaw.rotation.y,heading=Math.atan2(m[8],m[10]);
  h.inv.copy(h.m).invert();
  const dx=P.x-s.px,dz=P.z-s.pz,dist2=dx*dx+dz*dz;
  const town=Z?.kind==='town'&&K.mount213?.a.visible;
  const quiet=!!reduced?.matches,light=LOW||(typeof FGOV!=='undefined'&&FGOV.lv>=2);
  if(h.panel!==f||!Number.isFinite(heading)||dt<0||dt>.18||dist2>2.25||town!==h.town){
   h.x=h.z=h.vx=h.vz=s.x=s.z=s.vx=s.vz=0;
  }else if(dt>0){
   const speed=Math.min(1,Math.sqrt(dist2)/(5.2*dt)),side=(dx*Math.cos(yaw)-dz*Math.sin(yaw))/dt;
   const body=angDiff(heading,h.heading)/dt,turn=angDiff(yaw,s.yaw)/dt;
   const tx=clamp(.022*body+.014*turn-.025*side,-.205,.205);
   const tz=.265*speed+Math.min(.084,Math.abs(body)*.008);
   const steps=Math.ceil(dt*90),d=dt/steps;
   // İki bağlı, sönümlü yay: önce omuz altı hareketlenir; etek arkadan
   // yetişir ve fren anında bir kere usulca ters yöne döner.
   for(let j=0;j<steps;j++){
    h.vx+=((tx-h.x)*238-23*h.vx)*d;h.x+=h.vx*d;
    h.vz+=((tz-h.z)*200-21*h.vz)*d;h.z+=h.vz*d;
    s.vx+=((h.x-s.x)*121-13*s.vx)*d;s.x+=s.vx*d;
    s.vz+=((h.z-s.z)*107-14*s.vz)*d;s.z+=s.vz*d;
   }
   h.clock=(h.clock+dt*(3.1+speed*6.3))%(2*Math.PI);
  }
  h.panel=f;h.town=town;h.heading=heading;s.t=t;s.px=P.x;s.pz=P.z;s.yaw=yaw;
  const left=elbow407(h,h.l),right=elbow407(h,h.r);
  const amp=quiet||light?0:.008+.074*s.z,cs=Math.cos(h.clock),sn=Math.sin(h.clock);
  const scale=Math.min(1.065,length)*(quiet?.37:1),drift=quiet||light?0:.009*Math.sin(t*1.65);
  const short=!!f.forged;
  const guard=!light&&h.safe;
  if(guard){
   for(let k=1;k<4;k++)h.frames[k].copy(h.inv).multiply(h.sk.bones[k].matrixWorld).multiply(h.sk.boneInverses[k]).multiply(h.base.bindMatrix);
   for(let k=0;k<6;k++)h.arm[k].p.setFromMatrixPosition(h.arm[k].b.matrixWorld).applyMatrix4(h.inv);
  }
  for(let i=lo,j=lo*3,k=0,l=0;i<hi;i++,j+=3,k+=6,l+=4){
   if(c[k]===-1)continue;
   const x=c[k],lower=c[k+3],swing=c[k+2],pull=(x>0?left:right)*c[k+4];
   const mix=swing*scale*(town?(short?.22:.09+.91*lower):1);
   const wave=amp*(sn*w[l+3]-cs*w[l+2]);
   const side=mix*(h.x+(s.x-h.x)*lower+drift+wave);
   const rear=mix*Math.max(0,.008+h.z+(s.z-h.z)*lower+wave+.39*x*s.x);
   const lift=(.12*rear+(rear*rear+side*side)*w[l+1])*.9;
   a[j]=x*(1-.23*pull)+side;
   a[j+1]=b[j+1]+lift+(rise?rise[i-lo]:0);
   a[j+2]=c[k+1]-rear-.015*pull;
   if(guard)guard407(h,f,i,j,c[k+5],town);
  }
  pos.updateRange.offset=lo*3;pos.updateRange.count=(hi-lo)*3;pos.needsUpdate=true;
  if(short&&!light)f.geom.computeVertexNormals();
 }
 // 214 iki eli yerleştirip 388 kalkanı taşıdıktan sonra bir kere çöz.
 const before407=u170;
 u170=function(r){
  const out=before407.apply(this,arguments),K=r?.kg170,h=K?.drape407;
  if(h?.staged){h.staged=false;drape407(r,K,h);}
  return out;
 };
}

