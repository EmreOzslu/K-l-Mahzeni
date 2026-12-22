"""V9-B27 · oda yankısı, uzak düşman sesinin yönü (çıkıştan sol/sağ ve ön/arka ölçümü), duvar arkası boğukluğu."""
from ad710_ortak import kos
G = "const wait=ms=>new Promise(r=>setTimeout(r,ms));const bek=async(f,n=200)=>{for(let i=0;i<n;i++){if(f())return true;await wait(100)}return false};const temiz=()=>{BOON_OPEN=false;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    await t.pg.mouse.click(5, 5)
    await J("auInit();AU.ctx.resume();SET.sound=true;SET.mus603='klasik';P.lvl=30;P.ifr=1e6;calcStats();loadSamples();enterFloor(4,21);await bek(()=>Z.floor===4);temiz();await bek(()=>SMP.groanM&&SMP.groanM.length);return 1")
    r = await J("""const o={};for(const e of Z.enemies)e.dead=true;Z.enemies.length=0;SES737.kapat();const ac=[...Z.rooms].sort((a,b)=>b.w*b.h-a.w*a.h),al=ac.map(r=>[r,SES737.sinif(r)]);
      for(const k of ['salon','oda','koridor']){const q=al.find(x=>x[1]===k);if(q){P.x=q[0].cx+.5;P.z=q[0].cy+.5;}else if(k==='koridor'){let ok=0;for(let y=1;y<Z.H&&!ok;y++)for(let x=1;x<Z.W&&!ok;x++)if(cellAt(Z,x,y)===0&&!SES737.odaBul(x+.5,y+.5)){P.x=x+.5;P.z=y+.5;ok=1;}if(!ok)continue;}else continue;await bek(()=>SES737.S.oda===k,120);o[k]=SES737.S.oda;}
      const w={};for(const k in SES737.IR){const b=SES737.S.ir[k].getChannelData(0);let i=b.length-1;let e=0,T0=0;for(const v of b)T0+=v*v;for(;i>0&&e<T0*.001;i--)e+=b[i]*b[i];w[k]=Math.round(i/44100*100)/100;}return [o,w]""")
    t.ok(all(k == v for k, v in r[0].items()) and len(r[0]) >= 2 and r[1]['koridor'] < r[1]['oda'] < r[1]['salon'], f'yankı oda boyuna göre {r}')
    r = await J("""const c=AU.ctx,sp=c.createChannelSplitter(2),A=[0,1].map(()=>{const a=c.createAnalyser();a.fftSize=4096;return a;});let cur=null;const S=SES737.S;const rm=[...Z.rooms].sort((a,b)=>b.w*b.h-a.w*a.h)[0];const px=rm.cx+.5,pz=rm.cy+.5;P.x=px;P.z=pz;SES737.yon();
      A.forEach((a,i)=>sp.connect(a,i));const olc=async(x,z)=>{SES737.kapat();const e=spawnEnemy(Z,'zombie',x,z,0,{});if(!e)return null;e.spd=0;e.aggro=false;e.x=x;e.z=z;S.sira=0;S.gec.delete(e);SES737.yon();if(!SES737.cal(e))return null;const v=S.v[S.v.length-1];v.p.connect(sp);const E=[0,0];let hf=0,lf=0;const d=new Float32Array(4096),F=new Float32Array(2048);for(let i=0;i<26;i++){await wait(45);A.forEach((a,k)=>{a.getFloatTimeDomainData(d);for(const q of d)E[k]+=q*q;});A[0].getFloatFrequencyData(F);for(let j=2;j<2048;j++){const p=10**(F[j]/10);if(isFinite(p)){if(j*c.sampleRate/4096>2500)hf+=p;else lf+=p;}}}try{v.p.disconnect(sp);}catch(_){}const s=Object.assign({},S.son);killEnemy(e);Z.enemies=Z.enemies.filter(q=>q!==e);return {lr:Math.round(10*Math.log10((E[1]+1e-12)/(E[0]+1e-12))*10)/10,top:E[0]+E[1],hf:hf/(lf+1e-12),x:Math.round(s.x*100)/100,z:Math.round(s.z*100)/100,duvar:s.duvar};};
      camera.updateMatrixWorld();const m=camera.matrixWorld.elements,l=Math.hypot(m[0],m[2]),kx=m[0]/l,kz=m[2]/l,R0=Math.min(rm.w,rm.h)/2-1.2,D=Math.max(3.6,Math.min(5,R0));
      const sag=await olc(px+kx*D,pz+kz*D),sol=await olc(px-kx*D,pz-kz*D),on=await olc(px+kz*D,pz-kx*D),arka=await olc(px-kz*D,pz+kx*D);
      /* ekranda gerçekten sağda mı? */const a=toScreen(px+kx*D,1,pz+kz*D)[0],b=toScreen(px,1,pz)[0],yu=toScreen(px+kz*D,0,pz-kx*D)[1]<toScreen(px,0,pz)[1];
      return [sag,sol,on,arka,a>b,yu]""")
    sag, sol, on, arka, ek, yu = r
    t.ok(ek and sag and sol and sag['lr'] > 3 and sol['lr'] < -3, f'sağdaki ses sağdan, soldaki soldan (dB farkı) {sag} {sol}')
    t.ok(yu and on['z'] < -.8 and arka['z'] > .8 and abs(on['lr']) < 4 and abs(arka['lr']) < 4, f'ön ve arka ortada, ayrı süzülür {on} {arka}')
    r = await J("""const S=SES737.S,P0=[P.x,P.z];let ac=null,kp=null;SES737.yon();const dene=(x,z)=>{SES737.kapat();const e=spawnEnemy(Z,'zombie',x,z,0,{});e.x=x;e.z=z;e.spd=0;e.aggro=false;const y=SES737.yol(e);S.gec.delete(e);SES737.cal(e);const v=S.v[S.v.length-1];const o=v?{k:y.k,f:Math.round(v.f.frequency.value),dz:Math.round(v.dz*100)/100,d:Math.round(y.d)}:null;Z.enemies=Z.enemies.filter(q=>q!==e);return o;};
      for(let r=9;r<=15&&!kp;r++)for(let i=0;i<32&&!kp;i++){const a=i*.19635,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(cellAt(Z,Math.floor(x),Math.floor(z))===0&&!losClear(P.x,P.z,x,z))kp=dene(x,z);}ac=dene(P.x+3.8,P.z);
      /* kendi kendine: uzaktaki gerçek düşman ses verir, ölünce susar */SES737.kapat();for(let i=0;i<4;i++){const e=spawnEnemy(Z,'hound',P.x+(i%2?4:-4),P.z+(i>1?3:-3),0,{});e.spd=0;e.dmg=0;}const n0=S.n;await wait(6000);const n1=S.n,en=S.v.length;for(const e of Z.enemies)e.dead=true;await wait(1500);return [ac,kp,n1-n0,en,S.v.length]""")
    t.ok(r[0] and r[1] and r[0]['k'] == 0 and r[1]['k'] >= 1 and r[1]['f'] <= 1500 and r[0]['f'] == 9000 and r[1]['dz'] < r[0]['dz'], f'duvar arkası boğuk ve kısık {r[:2]}')
    t.ok(r[2] >= 1 and r[4] == 0, f'gerçek düşmanlar ses veriyor, ölünce susuyor {r[2:]}')
kos(f, q='?lang=tr', raf=60)
