/* 836 · Uçuruma at: boşluğa yakın düşmana ağır vur ya da takla atıp göm: duvarın üstünden, pencereyse camı kırarak uçurumdan düşer.
   Takla ile atılan düşman canı ne olursa olsun ölür (patron, lord, seçkin ve bekçi hariç). Ganimeti kenarda kalır. Dibe düşen her beden Dipteki'ni (839) besler.
   Öldürme killEnemy üzerinden yürür: deneyim, ganimet, görev ve ağ aynı. Uçuş yalnız gövdenin çiziminde. Misafir oyuncuda takla itmesi kapalı. Kapatma: ?d836=0 */
const UCM836=(()=>{
 const AK=SB830.acik(836),S={L:[],n:0,cam:0,bek:0,uyari:0},G=15,on=()=>AK&&SB830.on()&&Z&&Z.uc832&&!Z.pvp;
 const h=(z,x,y)=>cellAt(z,Math.floor(x),Math.floor(y));
 const bosta=(z,x,y)=>{const i=Math.floor(x),j=Math.floor(y);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const c=cellAt(z,i+a,j+b);if(c===0||c===2)return false;}return true;};
 /* yol: {x,z tepe noktası, h tepe yüksekliği, p pencere, dx,dz} */
 function yol(z,x,y,dx,dz,uz){const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;let en=null,ep=1e9;
  for(const p of z.pen834||[]){const a=p.x-x,b=p.z-y,d=Math.hypot(a,b);if(d>uz+1.1||d<.2)continue;const k=(a*dx+b*dz)/d;if(k<.45)continue;const q=d*(1.6-k);if(q<ep){ep=q;en={x:p.x,z:p.z,h:2.75,p,dx:a/d,dz:b/d};}}
  if(en)return en;
  for(const s of[0,.45,-.45,.85,-.85]){const c=Math.cos(s),n=Math.sin(s),u=dx*c-dz*n,v=dx*n+dz*c;let t=.3,w=-1;for(;t<=uz;t+=.2){const k=h(z,x+u*t,y+v*t);if(k===2){/* dipsiz çukur (767): kenardan doğrudan düşer; su, buz ve lav çukuru tutar */if(z.dip767&&h(z,x+u*(t+.7),y+v*(t+.7))===2)return{x:x+u*(t+.6),z:y+v*(t+.6),h:.75,p:null,dx:u,dz:v};return null;}if(k===1){w=t;break;}}
   if(w<0)continue;const wx=x+u*(w+.5),wz=y+v*(w+.5);if(z.dolu834&&z.dolu834.has(Math.floor(wz)*z.W+Math.floor(wx))||z.pil&&z.pil.has(Math.floor(wz)*z.W+Math.floor(wx)))continue;let ok=0;for(let q=w+1;q<=w+2.6;q+=.3){const k=h(z,x+u*q,y+v*q);if(k===0||k===2){ok=0;break;}if(bosta(z,x+u*q,y+v*q)){ok=1;break;}}
   if(ok)return{x:wx,z:wz,h:1.95,p:null,dx:u,dz:v};}
  return null;}
 const kok=e=>e.rig&&e.rig.root;
 function at(e,Y,hiz){const r=kok(e);if(!r||e.uc836)return false;const d=Math.hypot(Y.x-e.x,Y.z-e.z),v=Math.max(7,Math.min(13,hiz||9)),t1=Math.max(.16,d/v),y0=.1;
  const o={e,r,x:e.x,z:e.z,y:y0,vx:(Y.x-e.x)/t1,vz:(Y.z-e.z)/t1,vy:(Y.h-y0+.5*G*t1*t1)/t1,t:0,t1,p:Y.p,gec:0,s:(Math.random()<.5?-1:1)*(5+Math.random()*4),rx:r.rotation.x,rz:r.rotation.z,boy:.9*(e.d&&e.d.sc||1)};
  e.uc836=o;e.fling=0;e.dvx=e.dvz=0;S.L.push(o);S.n++;
  try{tone(420,1.5,'sawtooth',.025,70,.12);}catch(_){}
  if(typeof CMB750!=='undefined'&&!SB830.sakin()&&S.bek<=0){S.bek=2.2;CMB750.agir(.32);CMB750.yakin(.9,.4);}
  return true;}
 function kirCam(p){if(p.kirik)return;p.kirik=1;S.cam++;const z=Z,m=new THREE.Matrix4().makeScale(0,0,0);for(const o of z.group.children)if(o.name==='cam834'&&p.i<o.count){o.setMatrixAt(p.i,m);o.instanceMatrix.needsUpdate=true;}
  const K=[[1,.45,.12],[1,.72,.28],[.85,.12,.07],[.2,.85,.75]],n=MOBILE?26:48;for(let i=0;i<n;i++){const a=(Math.random()-.5)*1.5,k=K[i&3],s=2+Math.random()*5,y=1.6+Math.random()*2.6;PA.emit(p.x+(p.dz?a:0),y,p.z+(p.dx?a:0),p.dx*s*(i%3?1:-.5)+(Math.random()-.5)*3,Math.random()*3.4,p.dz*s*(i%3?1:-.5)+(Math.random()-.5)*3,.7+Math.random()*.8,.05+Math.random()*.10,k,9,.4,-.05);}
  flashFx(p.x,2.9,p.z,0xffa850,1.7,.22);shake(.3);try{for(const[f,t]of[[2900,0],[3700,.03],[2300,.07],[4400,.11],[3100,.17]])tone(f,.22,'triangle',.05,f*.55,t,1);sfx('smash');}catch(_){}}
 const _e=new THREE.Euler();
 function tik(dt){if(S.bek>0)S.bek-=dt;for(let i=S.L.length-1;i>=0;i--){const o=S.L[i];o.t+=dt;o.x+=o.vx*dt;o.z+=o.vz*dt;o.y+=o.vy*dt;o.vy-=G*dt;
   if(!o.gec&&o.t>=o.t1){o.gec=1;if(o.p)kirCam(o.p);else{smoke(o.x,1.3,o.z,3,[.3,.27,.24],.7,1);}o.vx*=.55;o.vz*=.55;}
   if(o.y<-14.5||o.t>4||Z!==o.zn&&o.zn){S.L.splice(i,1);if(o.r)o.r.visible=false;o.e.gone=o.e.gone||1;if(o.y<-10){dip(o.x,o.z);ON.emit('dibe',o.e,o.x,o.z);}}}}
 /* kor denizine çarpma: aşağıdan yükselen parlama ve kıvılcım */
 function dip(x,z){flashFx(x,-13.6,z,0xff7a28,3.2,.6);for(let i=0;i<(MOBILE?14:26);i++){const a=Math.random()*6.28,s=1+Math.random()*3;PA.emit(x,-14,z,Math.cos(a)*s,6+Math.random()*7,Math.sin(a)*s,.9+Math.random()*.9,.16+Math.random()*.2,[1,.42+Math.random()*.3,.1],3.5,.3,-.1);}try{tone(62,.7,'sine',.10,34,.02);}catch(_){}}
 function ciz(){for(const o of S.L){if(!o.r)continue;const k=o.t*o.s;o.r.visible=true;o.r.position.set(o.x,o.y,o.z);o.r.rotation.x=o.rx+k*.8;o.r.rotation.z=o.rz+k*.35;o.r.updateMatrixWorld(true);}}
 const uygun=e=>e&&!e.boss&&!e.lord&&!e.mapBoss&&!e.guard&&!e.ally&&!e.nem&&e.pvp==null&&!(e.rar>=2)&&!e.uc836&&!e.rise&&e.rig&&(!Z.arena||!Z.bossOn);
 if(AK){
  /* ağır öldürmede yol varsa gövde parçalanmaz, bütün hâlde uçar */
  {const _k=killEnemy;killEnemy=function(e,s,i){let Y=null,hz=8;try{if(e&&!e.dead&&on()&&uygun(e)&&!(e.ail&&e.ail.frozen>0)){const kb=Math.hypot(e.kb&&e.kb[0]||0,e.kb&&e.kb[1]||0);if(e.at836)Y=e.at836;else if(i&&(i.big||i.over>.12||i.crit||i.force>1.05||kb>4)&&(i.dx||i.dz))Y=yol(Z,e.x,e.z,i.dx,i.dz,2.7);if(Y){hz=8.5+Math.min(4.5,(i&&i.over||0)*4);i={dx:Y.dx,dz:Y.dz,over:.05,force:1.2,el:'phys'};}}}catch(x){if(!S.err){S.err=1;console.warn('836',x);}Y=null;}
    const r=_k.call(this,e,s,i);if(Y&&e.dead&&!e.gone&&at(e,Y,hz))e.uc836.zn=Z;return r;};}
  XTICK.push(dt=>{if(S.L.length)tik(dt);if(!on()||P.dead)return;
   /* takla ile it */
   if((P.roll>0||P.dashS)&&!(NET.on&&!NET.host)){const dx=P.roll>0?P.rdx:Math.sin(P.face),dz=P.roll>0?P.rdz:Math.cos(P.face);for(const e of Z.enemies){if(e.dead||e.gone)continue;const a=e.x-P.x,b=e.z-P.z,q=a*a+b*b,rr=1.05+(e.r||.35)*.5;if(q>rr*rr||a*dx+b*dz<-.15||!uygun(e))continue;const Y=yol(Z,e.x,e.z,dx,dz,2.5);if(!Y)continue;
      e.at836=Y;e.hp=0;shake(.22);hitstop(.05);try{sfx('slam');}catch(_){}ringFx(e.x,e.z,0xffb060,.3,1.8,.25);dmgNum(e.x,e.z,T16('UÇURUMA','INTO THE ABYSS'),'crit',true,2);killEnemy(e,null,{dx,dz,over:.1,force:2,el:'phys'});
      if(!SET.uc836g){SET.uc836g=1;saveSet();msg(T16('Boşluğa yakın düşmana takla at ya da ağır vur: uçurumdan düşer.','Roll into or heavy-hit an enemy near the void: it falls.'));}}}
   /* ilk ipucu: kenarda düşman varken bir kez */
   else if(!SET.uc836i&&P.lvl<12&&(S.uyari-=dt)<=0){S.uyari=.7;for(const e of Z.enemies){if(e.dead||!e.aggro||!uygun(e)||Math.hypot(e.x-P.x,e.z-P.z)>3.5)continue;if(yol(Z,e.x,e.z,e.x-P.x,e.z-P.z,2.4)){SET.uc836i=1;saveSet();msg(T16('Düşman uçurumun kenarında. Üstüne takla at, aşağı uçsun.','The enemy stands at the edge. Roll into it and send it down.'));break;}}}});
  {const _r=render;render=function(){if(S.L.length)ciz();return _r.apply(this,arguments);};}
 }
 return{S,yol,at,on};
})();
