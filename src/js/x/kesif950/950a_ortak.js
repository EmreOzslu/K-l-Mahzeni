/* 950 · Keşif paketi ortağı (12 kanarya, 13 büyük av, 14 külden önceki kat, 15 feneri kıs): ayar satırı, kat uygunluğu, yürüme uzaklığı alanı
   ve işaret çizeri (nota, ünlem, hançer, zzz: tek InstancedMesh, kameraya dönük, ışıksız). Kapatma: ?c950=0 (kanarya) ?c952=0 ?c954=0 ?c955=0 */
const KSF950=(()=>{
 const T=(a,b)=>T16(a,b),AY={};
 /* KAPALI: yalnız Emre'nin onayıyla kapalı başlatılan modül numaraları (şimdilik yok; 1078, 1100, 1105 açık). Deneme: ?cNNN=1. Kayıtları silinmez */
 const KAPALI={},UQ=new URLSearchParams(location.search),secik=n=>KAPALI[n]?SET['k'+n]===true||SET['k'+n]!==false&&UQ.get('c'+n)==='1':SET['k'+n]!==false;
 const acik=n=>acik710(n)&&(typeof SET==='undefined'?!KAPALI[n]:secik(n));
 /* özel iş konabilir mi: elle kurulu 1-2 (557), 5'li dönüm katları (713), patron, bölüm bekçisi (25), eğitim, giriş ve arena katları hariç */
 const donum=z=>!!(z.boss||z.hand557||z.prolog10||z.train||z.pvp||z.eski955||z.kuyu||(z.el713&&!z.ds767)||(z.ff||z.floor)%5===0);
 const uygun=z=>!!(z&&z.kind==='dungeon'&&realFloor(z)&&!donum(z));
 /* sade kat: ayrıca 268'in dönüm (Diyar Bekçisi) ve güvenli oda katı değil. Av ve eski kat yalnız buralarda başlar */
 const sade=z=>{if(!uygun(z))return false;const p=plan268(z.floor);return !p.donum&&!p.safe;};
 /* Kat sırası: her sistem kendi başına zar atınca tek kata yedi karşılaşma düşüyordu (ölçüldü: 7. kat). Karşılaşmalar tek yerden yer ister:
    eski dolgular (kayıkçı, lejyon, lanet sunağı, zar, 77'nin odası) kat başına en çok 2; canlı dünyanınkiler (inişçi, yalancı dirilen, korkuluk, eser) usta ve kuşatılmış ekiple birlikte en çok 2.
    Yer bulamayan kaybolmaz: kendi kaydı durur, bir kez geri çevrilen ikincide yerini alır. */
 const DOLGU={charon:1,legion:1,curse5:1,bet5:1,ev7:1},BEK=new WeakMap(); /* erteleme yalnız o karakterin belleğinde kalır */
 function yer(z,k){if(!z||!z.floor)return true;const q=z.sira950||(z.sira950={d:0,y:0,v:{}});if(DOLGU[k]&&q.v[k])return false;/* aynı dolgu iki kez düşmez */if(q.v[k]!==undefined)return q.v[k];if(DOLGU[k])return q.v[k]=q.d<2&&!!++q.d;
  let s=q.y;try{if(typeof USTA1134!=='undefined'&&USTA1134.on()){const r=USTA1134.rec(),u=r&&USTA1134.burada(r,z.floor);if(u&&(!r.l[u]||r.o[u]))s++;}}catch(e){}const ek=typeof CK1078!=='undefined'&&CK1078.dy()&&CK1078.gercek(z)&&!z.boss&&P&&P.k1078&&P.k1078.ekp;if(ek&&ek.some&&ek.some(e=>e.d==='kayip'&&e.f===z.floor))s++;
  let b=P&&BEK.get(P);if(!b){b=Object.create(null);if(P&&typeof P==='object')BEK.set(P,b);}
  if(s<2||(b[k]|0)>=1){b[k]=0;q.y++;return q.v[k]=true;}b[k]=(b[k]|0)+1;return q.v[k]=false;}
 const tohum=(a,b)=>{let h=Math.imul((a|0)^Math.imul((b|0)+1,0x9e3779b1),0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);return(h^(h>>>16))>>>0;};
 const RNG=a=>{a=a>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};};
 /* hedefe yürüme uzaklığı: her açık hücrede adım sayısı (dört yön) */
 function alan(z,x,y){const W=z.W,H=z.H,g=z.grid,d=new Int16Array(W*H).fill(-1),q=new Int32Array(W*H),s=(y|0)*W+(x|0);if(!(s>=0&&s<g.length))return d;d[s]=0;q[0]=s;let i=0,n=1;
  while(i<n){const k=q[i++],v=d[k]+1,a=k%W;if(a>0&&d[k-1]<0&&g[k-1]===0){d[k-1]=v;q[n++]=k-1;}if(a<W-1&&d[k+1]<0&&g[k+1]===0){d[k+1]=v;q[n++]=k+1;}if(k>=W&&d[k-W]<0&&g[k-W]===0){d[k-W]=v;q[n++]=k-W;}if(k+W<g.length&&d[k+W]<0&&g[k+W]===0){d[k+W]=v;q[n++]=k+W;}}return d;}
 /* alandan k adım ötedeki nokta: yönü duvarın içinden değil yoldan gösterir */
 const IL=[0,0];
 function ileri(z,d,x,y,k){const W=z.W;let c=(y|0)*W+(x|0),v=d[c];if(!(v>=0)){IL[0]=x;IL[1]=y;return -1;}const u=v;while(k-->0&&v>0){let b=c;for(const n of[c-1,c+1,c-W,c+W])if(d[n]>=0&&d[n]<v){v=d[n];b=n;}if(b===c)break;c=b;}IL[0]=c%W+.5;IL[1]=(c/W|0)+.5;return u;}
 /* ---------- işaretler ---------- */
 const N=28,I=[];let M=null,A=null,B=null;
 function doku(){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.lineCap='round';g.lineJoin='round';
  const iki=f=>{g.strokeStyle='rgba(20,10,2,.95)';g.lineWidth=30;f(1);g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=17;f(0);};
  const bas=(x,y,o)=>{g.save();g.translate(x,y);g.rotate(-.35);g.beginPath();g.ellipse(0,0,o?23:17,o?18:12,0,0,7);g.fillStyle=o?'rgba(20,10,2,.95)':'#fff';g.fill();g.restore();};
  iki(o=>{g.beginPath();g.moveTo(66,92);g.lineTo(66,26);g.quadraticCurveTo(92,36,92,62);g.stroke();bas(50,94,o);});
  iki(o=>{g.beginPath();g.moveTo(178,94);g.lineTo(178,34);g.lineTo(228,24);g.lineTo(228,84);g.moveTo(178,50);g.lineTo(228,40);g.stroke();bas(163,96,o);bas(213,86,o);});
  iki(o=>{g.beginPath();g.moveTo(320,22);g.lineTo(320,76);g.stroke();g.beginPath();g.arc(320,102,o?17:11,0,7);g.fillStyle=o?'rgba(20,10,2,.95)':'#fff';g.fill();});
  iki(o=>{g.beginPath();g.moveTo(448,18);g.lineTo(448,78);g.moveTo(426,78);g.lineTo(470,78);g.moveTo(448,82);g.lineTo(448,108);g.stroke();});
  const t=new THREE.CanvasTexture(c);t.anisotropy=2;return t;}
 function kur(){const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);
  A=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);B=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);A.setUsage(THREE.DynamicDrawUsage);B.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a1',A);g.setAttribute('a2',B);g.instanceCount=0;
  M=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{t:{value:doku()}},transparent:true,depthWrite:false,depthTest:false,fog:false,toneMapped:false,
   vertexShader:'attribute vec4 a1,a2;varying vec2 u;varying vec4 k;void main(){u=vec2((uv.x+floor(a2.w))*.25,uv.y);k=vec4(a2.xyz,fract(a2.w)*1.02);vec4 p=viewMatrix*vec4(a1.xyz,1.);p.xy+=position.xy*a1.w;gl_Position=projectionMatrix*p;}',
   fragmentShader:'uniform sampler2D t;varying vec2 u;varying vec4 k;void main(){vec4 c=texture2D(t,u);if(c.a<.02)discard;gl_FragColor=vec4(c.rgb*k.rgb,c.a*k.a);}'}));
  M.frustumCulled=false;M.renderOrder=40;M.name='isaret950';M.userData.keep12=1;}
 /* tür: 0 nota, 1 çift nota, 2 ünlem, 3 hançer */
 function isaret(tur,x,y,z,b,renk,sure,vx,vy,vz,sal){if(I.length>=N)I.shift();I.push({tur,x,y,z,b,r:(renk>>16&255)/255,g:(renk>>8&255)/255,m:(renk&255)/255,s:sure,t:0,vx:vx||0,vy:vy||0,vz:vz||0,sal:sal||0});}
 /* sürekli işaret: her kare yeniden bildirilir (en çok 10) */
 const SB=[];let sn=0;function surekli(tur,x,y,z,b,renk,al){if(sn>=10)return;const o=SB[sn]||(SB[sn]={});sn++;o.tur=tur;o.x=x;o.y=y;o.z=z;o.b=b;o.r=(renk>>16&255)/255;o.g=(renk>>8&255)/255;o.m=(renk&255)/255;o.al=al;}
 function kare(dt){if(!I.length&&!sn&&(!M||!M.visible))return;if(!M)kur();const a=A.array,b=B.array;let n=0;
  const yaz=(o,x,y,al)=>{const i=n*4;a[i]=x;a[i+1]=y;a[i+2]=o.z;a[i+3]=o.b;b[i]=o.r;b[i+1]=o.g;b[i+2]=o.m;b[i+3]=o.tur+Math.max(0,Math.min(.97,al));n++;};
  for(let i=I.length-1;i>=0;i--){const o=I[i];o.t+=dt;if(o.t>=o.s){I.splice(i,1);continue;}o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;const k=o.t/o.s;if(n<N)yaz(o,o.x+Math.sin(o.t*6)*o.sal,o.y,Math.min(1,o.t*7)*(1-k*k));}
  for(let i=0;i<sn&&n<N;i++)yaz(SB[i],SB[i].x,SB[i].y,SB[i].al);sn=0;
  M.visible=n>0;M.geometry.instanceCount=n;if(n){A.needsUpdate=B.needsUpdate=true;if(M.parent!==scene)scene.add(M);}}
 /* ---------- ayar satırları ---------- */
 const ayar=(n,ad,ac)=>{AY[n]=[ad,ac];};
 {const _sh=setHTML;setHTML=function(){let h=_sh.apply(this,arguments);for(const n in AY){const a=secik(n),[ad,ac]=AY[n];h+=`<div class="li"><span>${T(ad[0],ad[1])}<br><small style="opacity:.7">${T(ac[0],ac[1])}</small></span><button class="btn sm${a?' pri':''}" data-b950="${n}">${a?T('Açık','On'):T('Kapalı','Off')}</button></div>`;}return h;};}
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-b950]');if(b){const k='k'+b.dataset.b950;SET[k]=!secik(b.dataset.b950);saveSet();try{if(P)calcStats();}catch(_){}renderPanel();}});
 /* ekran yönü oku: dünyadaki yön → ↑ ↗ → … */
 const OK=['↑','↗','→','↘','↓','↙','←','↖'];
 const ok=(dx,dz)=>{const m=camera.matrixWorld.elements,l=Math.hypot(m[0],m[2])||1,kx=m[0]/l,kz=m[2]/l,s=dx*kx+dz*kz,y=dx*kz-dz*kx;return OK[Math.round(Math.atan2(s,y)/.7854+8)%8];};
 const ses=()=>AU.ctx&&AU.ctx.state==='running'&&SET.sound&&SET.sfxVol!==0;
 /* söz verilmiş ödül: eleğe (53, 415) takılmaz. Eşsiz ve İlahi yine oyunun ganimet saatine (418) bağlı; sabit verilen tek parça hariç */
 const odul=(it,x,z,sabit)=>{if(it){it._k=1;sabit?CAD418.fixed(it,x,z):dropItem(it,x,z);}};
 const nadir=(r,yedek)=>CAD418.ready(r)?r:yedek;
 return{odul,nadir,T,acik,yer,donum,uygun,sade,tohum,RNG,alan,ileri,IL,isaret,surekli,kare,ayar,ok,ses,I};
})();
