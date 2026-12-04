/* UP19 · Alfa 1.3.1 · Dokuya dokunmayan iki his iyileştirmesi (GITHUB_ADAYLAR / ALFA13 çekme planından ayıklandı)
 1) Kalabalık ayrışması: düşmanlar artık tek noktaya yığılıp üst üste binmiyor; oyuncunun çevresine dağılıp sarıyorlar.
    Sabit dizili ızgara karması (Int32Array, kare başına sıfır ayırma), duvar çarpışması moveEnt ile korunur, boss itilmez itar.
    Yalnız ev sahibi/tek oyuncu çalıştırır (istemcide düşman konumu ağdan gelir). FGOV.lv>=2 veya LOW: 2 karede bir.
 2) Travma sarsıntısı: kamera sarsıntısı kare başına rastgele titreme yerine pürüzsüz çok-frekanslı gürültü + hafif dönme (roll);
    güç aynı (shake² eğrisi, SET.shake/shkM saygılı), yalnız titreme yerine "darbe" gibi hissettirir. Yüksek Hz ekranda daha temiz.
 Ölçü: ek çizim çağrısı 0, JS ~0.05 ms (60 düşmanda). */
const UP19={on:1,sep:1,trauma:1,t:0,fr:0,n:0};
{const HN=1024,MX=512,CS=1.6;const head=new Int32Array(HN),nxt=new Int32Array(MX),L19=[];
 const hk=(cx,cz)=>((cx*73856093)^(cz*19349663))&(HN-1);
 function sep19(dt){const Ls=Z&&Z.enemies;if(!Ls||Ls.length<2||Z.kind==='town')return;
  if(NET.on&&!NET.host)return;
  const lite=LOW||(typeof FGOV!=='undefined'&&FGOV.lv>=2);UP19.fr^=1;if(lite&&UP19.fr)return;const k=lite?2:1;
  L19.length=0;for(let i=0;i<Ls.length&&L19.length<MX;i++){const e=Ls[i];if(e.dead||e.rise||!e.rig||!e.rig.root.visible)continue;L19.push(e);}
  const n=L19.length;UP19.n=n;if(n<2)return;head.fill(-1);
  for(let i=0;i<n;i++){const e=L19[i],h=hk(Math.floor(e.x/CS),Math.floor(e.z/CS));nxt[i]=head[h];head[h]=i;}
  const pmax=Math.min(.12,dt*k*3.2);
  for(let i=0;i<n;i++){const a=L19[i],cx=Math.floor(a.x/CS),cz=Math.floor(a.z/CS),ra=a.r||.5;
   for(let ox=-1;ox<=1;ox++)for(let oz=-1;oz<=1;oz++){let j=head[hk(cx+ox,cz+oz)];
    while(j>=0){if(j>i){const b=L19[j],dx=b.x-a.x,dz=b.z-a.z,rr=(ra+(b.r||.5))*.92,d2=dx*dx+dz*dz;
      if(d2<rr*rr){const d=Math.sqrt(d2)||.001,ov=Math.min(pmax,(rr-d)*.5),ux=d2>1e-6?dx/d:Math.sin(i*2.4),uz=d2>1e-6?dz/d:Math.cos(i*2.4);
       const fa=a.boss?0:(b.boss?2:1),fb=b.boss?0:(a.boss?2:1);
       if(fa&&!a.act)moveEnt(a,-ux*ov*fa,-uz*ov*fa,ra);if(fb&&!b.act)moveEnt(b,ux*ov*fb,uz*ov*fb,b.r||.5);}}
     j=nxt[j];}}}
  for(let i=0;i<n;i++){const e=L19[i];e.rig.root.position.x=e.x;e.rig.root.position.z=e.z;}}
 const _ue=updateEnemies;updateEnemies=function(dt){const r=_ue.apply(this,arguments);if(UP19.sep&&MODE==='play')try{sep19(dt);}catch(e){UP19.sep=0;}return r;};}
{/* travma sarsıntısı: orijinal rastgele titremeyi sıfırlayıp kendi gürültümüzü ekliyoruz */
 const _uc=updateCamera;updateCamera=function(dt,snap){if(!UP19.trauma||SET.shake===false)return _uc.apply(this,arguments);
  const s0=cam.shake;cam.shake=0;const r=_uc.apply(this,arguments);cam.shake=Math.max(0,s0-dt*2.2);
  if(s0>.001){UP19.t+=dt;const t=UP19.t,a=s0*s0*.6*(SET.shkM==null?1:SET.shkM)*.5,
   nx=Math.sin(t*41+1.3)*.6+Math.sin(t*67+4.1)*.4,ny=Math.sin(t*47+2.7)*.6+Math.sin(t*73+.4)*.4,nz=Math.sin(t*43+5.2)*.6+Math.sin(t*61+3.3)*.4,nr=Math.sin(t*37+.9)*.7+Math.sin(t*59+2.2)*.3;
   camera.position.x+=nx*a;camera.position.y+=ny*a*.8;camera.position.z+=nz*a;camera.rotation.z+=nr*a*.045;}
  return r;};}
