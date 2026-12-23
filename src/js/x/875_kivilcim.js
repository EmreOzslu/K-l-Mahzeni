/* 875 · Kıvılcım Oku: çatırtılı, yankılı, epik (Emre, 23 Ara 2026: "cadının temel saldırısı daha elemental çıtırtı yankılı ve epik gerekli")
   Teşhis: 774'ün kayıtları sürekli hışırtıydı (tek tek çatlayan boşalma yok, ayrılan yankı yok). Açık web demosunda ise 774 hiç bulunmuyor, hâlâ 336'nın .22 saniyelik sentezi çalıyordu.
   Ses (tools/ses875.py, yalnız CC0): atış, isabet, üçüncü vuruş ve ayrı yankı kuyruğu; stereo. Demo, beta ve APK aynı dosyaları kullanır.
     Üçleme bir cümledir: 1. ok · 2. ok biraz tiz · 3. ok gök gürültüsü. Kritik kendi gövdesini kalınlaştırır, gürültüyü üçüncüye bırakır.
     Kulak yorulmasın: tek yankı kuyruğu yaşar, yenisi eskisini kısar, seri atışta kuyruk alçalır.
   Görüntü: silah ucundan oka bağ, okun gövdesinden yere atlayan çatırtı, isabette dallanan damar ve sesin yankı vuruşlarıyla AYNI anda yeniden çakan zayıf halkalar.
     Tek örgü, tek çizim, ortak havuz; ışık, doku ve kare başına nesne yok. Hasar, menzil, zamanlama değişmez, çakan damar hasar alanı değildir (kısa ve hedefin dibinde kalır).
   774 ve 454 yedek olarak durur. Kapatma: SET.ses875=false (ses), SET.kiv875=false (görüntü), adreste ?k875=0 (ikisi). */
const KIV875=(()=>{
 const acik=!/[?&]k875=0\b/.test(location.search),S={a:0,i:0,g:0,y:0,yut:0,ark:0,zirve:0,yanki:0,hata:0};
 const kisa=()=>!!(SET.nf12||SET.motion180===false||KOR182.reduce.matches);
 const benim=s=>!!s&&s.key==='c_kivilcim'&&P?.cls==='cadi'&&!s.cosm&&!s.call&&!NET.cosm&&!P.dead&&MODE==='play';
 const TAP={y:[.138,.299,.484],g:[.172,.373,.603]};/* ses875.py yanki() vuruş anları */

 /* ---------- ses ---------- */
 const N={a:4,i:4,g:3,y:3},GUC={a:.76,i:.74,g:.90,y:.76},ARA={a:.05,i:.07,g:.5},EN=LOW?4:7,BAS=new WeakMap(),son={},once={},at=new WeakSet(),deg=new WeakSet();let canli=0,kuy=null,sonY=-9;
 const ad=k=>'hit875'+k;/* "hit" öneki: 89_perf10 bu kayıtları ilk sırada çözer */
 if(acik)for(const k in N)SMPB64[ad(k)]=Array.from({length:N[k]},(_,i)=>`@assets/kivilcim875/${k}${i+1}.mp3`);
 const sesAcik=()=>acik&&SET.ses875!==false&&AU.ctx&&AU.ctx.state==='running'&&AU.m&&SET.sound&&SET.sfxVol>0&&audible10();
 const hazir=k=>!!(typeof SMP!=='undefined'&&SMP[ad(k)]&&SMP[ad(k)].some(Boolean));
 /* mp3 çözücünün baştaki sessizliği tarayıcıya göre değişir: gerçek başlangıç kayıttan bir kez bulunur, ilk çatlak kesilmez */
 function basla(b){let o=BAS.get(b);if(o===undefined){const d=b.getChannelData(0),n=Math.min(d.length,b.sampleRate*.08|0);let m=0,i=0;for(let j=0;j<n;j++)m=Math.max(m,Math.abs(d[j]));m*=.12;while(i<n&&Math.abs(d[i])<m)i++;o=i<n?Math.max(0,i/b.sampleRate-.0015):0;BAS.set(b,o);}return o;}
 function cal(k,g,hz,yan){
  const c=AU.ctx,t=c.currentTime,L=SMP[ad(k)];if(k!=='y'){if(t-(son[k]??-9)<(ARA[k]||0))return true;if(canli>=EN){S.yut++;return true;}}
  let i=Math.floor(Math.random()*L.length);if(L.length>1&&i===once[k])i=(i+1)%L.length;const b=L[i];if(!b)return false;
  try{const a=c.createBufferSource(),v=c.createGain();a.buffer=b;a.playbackRate.value=hz*(.97+Math.random()*.06);v.gain.value=GUC[k]*g*(VOL10.ok?1:Math.min(1,+SET.sfxVol));a.connect(v);let u=v;
   if(yan&&c.createStereoPanner){u=c.createStereoPanner();u.pan.value=yan;v.connect(u);}u.connect(AU.m);
   canli++;a.onended=()=>{canli=Math.max(0,canli-1);a.disconnect();v.disconnect();if(u!==v)u.disconnect();if(kuy&&kuy.a===a)kuy=null;};
   a.start(t,k==='y'?0:basla(b));son[k]=t;once[k]=i;S[k]++;
   if(k==='y'||k==='g'){if(kuy){const e=kuy;e.v.gain.cancelScheduledValues(t);e.v.gain.setValueAtTime(e.v.gain.value,t);e.v.gain.linearRampToValueAtTime(e.v.gain.value*.18,t+.09);e.v.gain.linearRampToValueAtTime(.0001,t+.34);try{e.a.stop(t+.36);}catch(_){}}kuy={a,v};}
   return true;}catch(_){S.hata++;return false;}
 }
 /* yankı: aralıklı atışta tam, seride alçak */
 function yanki(g,hz,yan){if(!hazir('y'))return;const t=AU.ctx.currentTime,q=Math.max(0,Math.min(1,(t-sonY-.3)/.8));if(kuy&&son.g!=null&&t-son.g<.8)return;/* gök gürültüsü kendi yankısını taşır */sonY=t;cal('y',g*(.45+.55*q),hz,yan);}
 /* 15_big kusursuz ritimde (aralık .28-.62 sn, yani neredeyse her atışta) genel 'crit' yığınını çalıyordu: kafatası, yumruk, kemik. Cadının oku için o yığın susar, atış biraz parlar */
 let ic=false,ritim=0;
 const yon=e=>{const m=camera.matrixWorld.elements;return Math.max(-.45,Math.min(.45,((e.x-P.x)*m[0]+(e.z-P.z)*m[2])/11));};
 if(acik){
  const o={release:FOLEY281.release,released:FOLEY281.released,contact:FOLEY281.contact,handled:FOLEY281.handled,ready:FOLEY281.ready};
  ON.add('preSkill',i=>{ic=i===0&&P?.cls==='cadi'&&P.load[0]==='c_kivilcim'&&MODE==='play'&&!!sesAcik()&&hazir('a');ritim=0;},0,'kiv875');ON.add('postSkill',()=>{ic=false;},0,'kiv875');
  {const _s=sfx;sfx=function(k){if(ic&&k==='crit'){ritim=1;S.ritim=(S.ritim||0)+1;return;}return _s.apply(this,arguments);};}
  FOLEY281.ready=function(s){return !!(benim(s)&&sesAcik()&&hazir('a'))||o.ready.apply(this,arguments);};
  FOLEY281.release=function(s){if(!benim(s)||!sesAcik()||!hazir('a'))return o.release.apply(this,arguments);if(at.has(s))return true;const b=s.big||s.combo>=2;
   if(cal('a',(b?1.14:1)*(ritim?1.1:1),(b?.86:P.pc===1?1.07:1)*(ritim?1.03:1))){at.add(s);if(b)yanki(1,.84);ritim=0;return true;}return o.release.apply(this,arguments);};
  FOLEY281.released=function(s){return !!s&&(at.has(s)||o.released.apply(this,arguments));};
  FOLEY281.handled=function(s){return !!s&&(deg.has(s)||o.handled.apply(this,arguments));};
  FOLEY281.contact=function(e,s,q,crit){if(!e||e.pvp!=null||!q?.cue262||!(+SET.impact>0)||!benim(s)||!sesAcik()||!hazir('i'))return o.contact.apply(this,arguments);if(deg.has(s))return true;
   const g=Math.min(1,+SET.impact),y=yon(e),b=!!(s.big||s.combo>=2),gok=b&&hazir('g')&&AU.ctx.currentTime-(son.g??-9)>ARA.g;
   if(gok?cal('g',g,1,y*.5):cal('i',g*(crit||b?1.15:1),crit||b?.85:1,y)){deg.add(s);if(!gok)yanki(g*(crit?1.1:.8),crit?.9:1,-y);return true;}return o.contact.apply(this,arguments);};
 }

 /* ---------- görüntü ---------- */
 const gor=()=>acik&&SET.kiv875!==false&&FX13.on&&Z&&(Z.kind==='dungeon'||Z.kind==='map');
 const AN=LOW?16:32,NK=9,NV=AN*NK*2,A=Array.from({length:AN},()=>({on:0,t:0,om:0,ya:0,w:0,g:0,p:null,q:null,ax:0,ay:0,az:0,bx:0,by:0,bz:0,kir:0,o:new Float32Array(NK*3)})),SIRA=Array.from({length:10},()=>({t:-1,x:0,z:0,r:0,g:0,n:0}));
 let M=null,ka=null,ga=null,zaman=-1,isit=0,to=87587;const rs=()=>((to=Math.imul(to,48271)&0x7fffffff)/0x7fffffff),rr=(a,b)=>a+(b-a)*rs();/* oyunun rastgele sırasına dokunmaz */
 function kur(){
  const g=new THREE.BufferGeometry(),uv=new Float32Array(NV*2),ix=[];for(let a=0;a<AN;a++)for(let i=0;i<NK;i++){const v=(a*NK+i)*2;uv[v*2]=-1;uv[v*2+2]=1;uv[v*2+1]=uv[v*2+3]=i/(NK-1);if(i)ix.push(v-2,v-1,v,v-1,v+1,v);}
  ka=new THREE.BufferAttribute(new Float32Array(NV*3),3);ga=new THREE.BufferAttribute(new Float32Array(NV),1);ka.usage=ga.usage=THREE.DynamicDrawUsage;g.setAttribute('position',ka);g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('g',ga);g.setIndex(ix);
  M=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,
   vertexShader:'attribute float g;varying vec2 u;varying float k;void main(){u=uv;k=g;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   /* ön çarpılmış: çekirdek örter (parlak zeminde de okunur), hale ekler; renk mor-mavi kalsın diye hale beyaza doymaz */
   fragmentShader:'varying vec2 u;varying float k;void main(){float x=abs(u.x),e=k*(1.-.45*u.y*u.y),c=(1.-smoothstep(.10,.26,x))*e,h=(1.-x)*(1.-x)*e;if(h<.01)discard;vec3 r=vec3(.34,.15,.95)*h*.85+mix(vec3(.62,.50,1.),vec3(.97,.95,1.),c)*c;gl_FragColor=vec4(r,clamp(c*.92+h*.22,0.,1.));}'}));
  M.name='kivilcim875';M.frustumCulled=false;M.renderOrder=7;M.visible=false;}
 function kir(a){const o=a.o;for(let i=1;i<NK-1;i++){const k=Math.sin(Math.PI*i/(NK-1))*.55+.45;o[i*3]=rr(-1,1)*k;o[i*3+1]=rr(-1,1)*k*.8;o[i*3+2]=rr(-1,1)*k;}}
 /* p: başı oka bağlı, q: sonu oka bağlı; ikisi de yoksa yerinde durur (bağlıysa uç değerleri ok konumuna göre farktır) */
 function ark(p,q,ax,ay,az,bx,by,bz,w,om,g,kr){let a=null,e=99;for(const x of A){if(!x.on){a=x;break;}const k=x.om-x.t;if(k<e){e=k;a=x;}}
  a.on=1;a.t=0;a.ya=0;a.p=p;a.q=q;a.ax=ax;a.ay=ay;a.az=az;a.bx=bx;a.by=by;a.bz=bz;a.w=w;a.om=om;a.g=g;a.kir=kr;kir(a);S.ark++;return a;}
 const zemin=(x,z)=>(typeof gY10==='function'?gY10(x,z)||0:0)+.07;
 const uc=p=>{let u=null;try{u=typeof UC771!=='undefined'&&UC771.al();}catch(_){}return u||p.m.position;};
 function dal(x,y,z,n,r,w,om,g){const y0=zemin(x,z),b=rs()*6.283;for(let i=0;i<n;i++){const a=b+(i+rr(-.3,.3))*6.283/n,d=r*rr(.65,1.1);ark(null,null,x,y,z,x+Math.sin(a)*d,i%3===2?y+rr(.3,.8):y0,z+Math.cos(a)*d,w*rr(.7,1.1),om*rr(.75,1.15),g,.16*r);}}
 /* yankı halkası: hedefin çevresinde yerde koşan kısa damarlar */
 function halka(q){const y=zemin(q.x,q.z),b=rs()*6.283;for(let i=0;i<q.n;i++){const a=b+i*6.283/q.n,c=a+rr(.5,.95);ark(null,null,q.x+Math.sin(a)*q.r,y,q.z+Math.cos(a)*q.r,q.x+Math.sin(c)*q.r,y+rr(0,.12),q.z+Math.cos(c)*q.r,.095,.14,q.g,.15);}S.yanki++;}
 function isabet(e,s){const b=!!(s.big||s.combo>=2),k=kisa(),bo=Math.min(1.6,e.boss?1.45:Math.max(.8,e.d?.sc||1)),y=.95*bo;
  dal(e.x,y,e.z,k?3:b?8:5,(b?1.75:1.3)*bo,b?.18:.135,b?.28:.22,k?.6:1);
  if(b&&!k){const a=rs()*6.283;ark(null,null,e.x+Math.sin(a)*1.3,8.5,e.z+Math.cos(a)*1.3,e.x,y,e.z,.34,.2,1,.5);ark(null,null,e.x+Math.sin(a)*1.3,8.5,e.z+Math.cos(a)*1.3,e.x+rr(-1.2,1.2),zemin(e.x,e.z),e.z+rr(-1.2,1.2),.16,.17,.75,.6);}
  if(!k)for(let i=0;i<(LOW?1:3);i++){const q=SIRA.find(q=>q.t<0);if(!q)break;q.t=TAP[b?'g':'y'][i];q.x=e.x;q.z=e.z;q.r=(b?.95:.6)*bo*(1+.42*i);q.g=(b?.8:.6)*Math.pow(.66,i);q.n=b?4-i:3-(i>1);}}
 function kare(){
  const dt=Math.min(.05,Math.max(0,T-zaman));zaman=T;let n=0;if(MODE!=='play'||!Z||Z.kind==='town'){for(const a of A)a.on=0;for(const q of SIRA)q.t=-1;}
  for(const q of SIRA)if(q.t>=0&&(q.t-=dt)<0)halka(q);
  for(const a of A)if(a.on)n++;if(!n){if(M&&M.visible&&!(isit>0&&isit--))M.visible=false;return;}
  if(!M)kur();if(M.parent!==scene)scene.add(M);M.visible=true;S.zirve=Math.max(S.zirve,n);
  const V=ka.array,G=ga.array,c=camera.position,dur=kisa();let v=0;
  for(const a of A){a.t+=dt;if(a.on&&(a.t>=a.om||(a.p||a.q)&&!PROJ.includes(a.p||a.q)))a.on=0;const f=(a.p||a.q)?.m?.position;if(!a.on||(a.p||a.q)&&!f){for(let i=0;i<NK*2;i++,v++){G[v]=0;V[v*3]=V[v*3+1]=V[v*3+2]=0;}a.on=0;a.p=a.q=null;continue;}
   if(!dur&&(a.ya+=dt)>.042){a.ya=0;kir(a);}
   const P1=a.p?f:null,Q1=a.q?f:null,ax=a.ax+(P1?P1.x:0),ay=a.ay+(P1?P1.y:0),az=a.az+(P1?P1.z:0),bx=a.bx+(Q1?Q1.x:0),by=a.by+(Q1?Q1.y:0),bz=a.bz+(Q1?Q1.z:0),k=a.t/a.om,g=a.g*(1-k*k),kr=a.kir,o=a.o;
   let tx=bx-ax,ty=by-ay,tz=bz-az;const vx=c.x-(ax+bx)*.5,vy=c.y-(ay+by)*.5,vz=c.z-(az+bz)*.5;let sx=ty*vz-tz*vy,sy=tz*vx-tx*vz,sz=tx*vy-ty*vx;const l=Math.hypot(sx,sy,sz)||1;sx/=l;sy/=l;sz/=l;
   for(let i=0;i<NK;i++){const h=i/(NK-1),w=a.w*(1-.6*h)*(1-.35*k),x=ax+tx*h+o[i*3]*kr,y=ay+ty*h+o[i*3+1]*kr,z=az+tz*h+o[i*3+2]*kr;for(let j=-1;j<2;j+=2,v++){V[v*3]=x+sx*w*j;V[v*3+1]=y+sy*w*j;V[v*3+2]=z+sz*w*j;G[v]=g;}}}
  ka.needsUpdate=ga.needsUpdate=true;}
 if(acik){
  {const _s=SPELL282.trail;SPELL282.trail=function(p){const r=_s.apply(this,arguments);try{if(p&&p.m&&p.own==='p'&&p.kind==='bolt'&&benim(p.s)&&gor()){
    const u=uc(p),b=!!p.s.big,k=kisa(),f=p.ang||0,x=u.x,y=u.y,z=u.z;ark(null,p,x,y,z,0,0,0,b?.20:.14,b?.24:.17,1,.17);
    /* okun kendisi: başı kalın, arkaya savrulan canlı şimşek; 773'ün düz kapsülünün yerini alır */
    const sx=-Math.sin(f),sz=-Math.cos(f),L=b?2.5:1.75,om=(p.life||1)+.05;p.k875=1;ark(p,p,-sx*.32,0,-sz*.32,sx*L,0,sz*L,b?.26:.17,om,1,b?.24:.17);
    if(!k)for(let i=0;i<(LOW?1:2);i++){const a=(i?1:-1)*rr(.28,.5);ark(p,p,0,0,0,sx*L*.75-sz*a,rr(-.15,.3),sz*L*.75+sx*a,b?.12:.085,om,.85,.24);}
    if(!k){for(let i=0;i<(LOW?2:b?6:4);i++){const a=f+rr(-1.7,1.7),d=rr(.6,1.1)*(b?1.35:1);ark(null,null,x,y,z,x+Math.sin(a)*d,i%2?zemin(x,z):y+rr(-.1,.65),z+Math.cos(a)*d,b?.12:.09,rr(.1,.17),.9,.17);}
     ark(p,p,0,0,0,sx*.5+rr(-.4,.4),-.9,sz*.5+rr(-.4,.4),.08,.45,.8,.2);}}}catch(e){S.hata++;}return r;};}
  {const _t=SPELL282.track;SPELL282.track=function(p){const r=_t.apply(this,arguments);if(p&&p.k875===1&&p.d773!==undefined){p.k875=2;if(p.d773&&p.d773.m)p.d773.m.visible=false;}return r;};}
  ON.add('hit',(e,s,d,crit,o)=>{if(e&&d>0&&o?.cue262&&benim(s)&&gor())try{isabet(e,s);}catch(_){S.hata++;}},-970,'kiv875');
  {const _r=render;render=function(){try{kare();}catch(e){S.hata++;}return _r.apply(this,arguments);};}
  /* gölgelendirici ilk atışta değil kat girişinde derlensin */
  ON.add('floor',()=>{if(!M&&P?.cls==='cadi'&&gor())try{kur();scene.add(M);M.visible=true;isit=2;}catch(_){}},0,'kiv875');
 }
 return{S,A,hazir,cal,yanki,basla,TAP,get canli(){return canli;},get mesh(){return M;}};
})();
