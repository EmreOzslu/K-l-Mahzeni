/* 985 · Kül ikizi: yerden külden bir kopyan kalkar, son dört saniyede yaptıklarını yanında baştan tekrarlar: aynı adımlar, aynı takla, aynı beceriler.
   Kayıt sürekli akar (saniyede 20 örnek, sabit tampon). İkiz senin sağında başlar, hareketleri o anki bakışına göre döndürülür; vuruşlarını kendi çevresindeki en yakın düşmana çevirir.
   Vuruşu seninkinin %65'i kadardır, kaynak harcamaz, etki ve şans zinciri tetiklemez. Son dört saniyede beceri kullanmadıysan ikiz kalkmaz, bekleme de başlamaz.
   Beden: 811'in kül figürü (kendi sınıfın ve silahın). Çizim: 1 figür. Bekleme 14 sn. Kapatma: ?c985=0 */
const IKIZ985=(()=>{
 const H=HAMLE980,N=80,AR=.05,BX=new Float32Array(N),BZ=new Float32Array(N),BF=new Float32Array(N),BV=new Float32Array(N),S={i:0,n:0,ac:0,sa:0,L:[],f:null,t:-1,E:[],zn:null,say:0};
 /* kayıt: saat S.sa yalnız oyun akarken ilerler */
 ON.add('skill',i=>{if(!P||!H.on()||!Z||Z.kind==='town')return;const k=P.load[i],sk=k&&SKILLS[k];if(!sk||sk.a==='buff'||sk.a==='summon')return;S.L.push({t:S.sa,k,i,act:P.act||sk.anim,dur:P.actDur||.45,c:P.combo|0});if(S.L.length>24)S.L.shift();},-50,'ikiz985');
 const vurdu=()=>S.L.some(o=>S.sa-o.t<4);
 function kalk(){if(S.t>=0||!vurdu()||S.n<10)return false;const n=Math.min(S.n,N),i0=(S.i-n+N*2)%N,dt=n*AR;S.K=[];const x0=BX[i0],z0=BZ[i0],f0=BF[i0];for(let j=0;j<n;j++){const q=(i0+j)%N;S.K.push([BX[q]-x0,BZ[q]-z0,BF[q]-f0,BV[q]]);}
  /* boş başlangıcı atla: ilk hareketten .3 sn önce başlar */const E=S.L.filter(o=>S.sa-o.t<dt).map(o=>Object.assign({},o,{t:dt-(S.sa-o.t)}));if(!E.length)return false;S.E=E;S.son=Math.max(E[E.length-1].t+.7,Math.min(dt,E[E.length-1].t+1.1));S.bas=Math.max(0,E[0].t-.45);
  const j0=Math.min(n-1,Math.floor(S.bas/AR)),b=S.K[j0];S.b0=[b[0],b[1],b[2]];S.df=P.face-f0-b[2];const c=Math.cos(P.face),s=Math.sin(P.face);let X=P.x-c*1.35,Q=P.z+s*1.35;if(blocked(X,Q,.3)){X=P.x+c*1.35;Q=P.z-s*1.35;}if(blocked(X,Q,.3)){X=P.x;Q=P.z;}S.x=S.x0=X;S.z=S.z0=Q;S.y0=P.face;S.a=P.face;
  const w=P.eq&&P.eq.weapon,wk=P.rig.wm10||(w&&(w.m||(baseOf(w.base)||{}).m))||(CLASSES[P.cls].wpn||[])[0];const f=S.f=HATIRA811.figur({g:{cls:P.cls,wpn:wk||0,sc:1}});const u=f.uu=f.m.userData.u811;u.y.value=gY10(X,Q)||0;u.b.value=2;u.k.value=0;u.c.value=0;u.g.value=1.5;f.r.root.position.set(X,u.y.value,Q);f.r.yaw.rotation.y=P.face;scene.add(f.r.root);
  S.t=0;S.e=0;S.act=null;S.zn=Z;S.say=0;S.dag=0;sfx('summon');try{if(typeof NEFES804!=='undefined')NEFES804.hava(1.4,240,1300,.26,1);}catch(e){}ringFx(X,Q,0xff7a2a,1.6,.3,.45);if(typeof KG800!=='undefined')KG800.iz(X,Q,2,2,0,2,.9,.5);H.rozet(T16('Kül ikizin dövüşüyor','Your ash twin fights'),S.son-S.bas+.5,'#c8b8a0');
  H.bir('ikiz','İkizin son dört saniyeni tekrarlıyor. Önce en iyi üç vuruşunu yap, sonra onu kaldır.','Your twin repeats your last four seconds. Land your best strikes first, then raise it.');return true;}
 function dagil(){if(S.dag)return;S.dag=.001;const x=S.x,z=S.z;H.rozet('');sfx('ash');hitArea(x,z,1.8,H.vs(),.6,{kb:4,noLuck:1});ringFx(x,z,0xff7a2a,.3,1.9,.35);}
 function sil(){if(S.f){HATIRA811.geri(S.f);S.f=null;}S.t=-1;S.dag=0;}
 /* ikizin vuruşu: becerinin biçimini kendi yerinden uygular */
 function vur(o){const sk=SKILLS[o.k];if(!sk)return;const s=Object.assign({},skillInst(o.k),{call:1,echo:0,extra:0}),p=sk.p||{},mu=.65*(o.i===0&&o.c>=2?1.8:1),r0=['proj','chain','ground','rain','wall','trap','totem','curse','corpse'].includes(sk.a)?11:4;let t=null,m=r0;for(const e of Z.enemies)if(H.uygun(e)){const d=dist(e.x,e.z,S.x,S.z);if(d<m&&(d<2.5||losClear(S.x,S.z,e.x,e.z))){m=d;t=e;}}
  if(t)S.a=Math.atan2(t.x-S.x,t.z-S.z);const fx=Math.sin(S.a),fz=Math.cos(S.a),kb={fx:S.x,fz:S.z,kb:3.5,noLuck:1},ar=Math.sqrt(s.area||1);S.say++;const x=S.x,z=S.z,a=S.a;
  const alan=(X,Q,r,k)=>{const n=hitArea(X,Q,r,s,k,kb);if(n){hitstop(.02);shake(.08);}};
  if(sk.a==='arc'||sk.a==='cone'){const r=(p.r||2.4)*ar,arc=(p.arc||2)/2+.2;arcFx(x,z,a,r,0xff8a3a);arcFx(x,z,a+.2,r*.8,0x9a8f84,.9);sfx('swing');for(let h=0;h<Math.min(3,p.hits||1);h++)for(const e of Z.enemies.slice()){if(!H.uygun(e))continue;const dx=e.x-x,dz=e.z-z,d=Math.hypot(dx,dz);if(d<r+e.r&&(d<.6||Math.abs(angDiff(Math.atan2(dx,dz),a))<arc))dealHit(e,s,mu,kb);}breakAt(x+fx,z+fz,1.1);}
  else if(sk.a==='line'){const l=(p.len||4)*ar;sfx('slam');for(const e of Z.enemies.slice()){if(!H.uygun(e))continue;const dx=e.x-x,dz=e.z-z,al=dx*fx+dz*fz,pe=Math.abs(dx*fz-dz*fx);if(al>-.5&&al<l+e.r&&pe<(p.w||1.6)/2+e.r)dealHit(e,s,mu,kb);}for(let q=1;q<l;q+=1.3){impactDecal(TEX.crack,x+fx*q,z+fz*q,1.5,0xffffff,.7,7);elBurst(x+fx*q,.2,z+fz*q,sk.el,.4);}}
  else if(sk.a==='proj'){sfx(p.kind==='fireball'?'fire':'swing');const n=s.proj||1;for(let i=0;i<n;i++){const q=a+(i-(n-1)/2)*(p.spread||.17);spawnProj({kind:p.kind,x:x+Math.sin(q)*.6,z:z+Math.cos(q)*.6,y:1.1,ang:q,spd:p.spd||14,life:p.life||1.3,own:'p',s,r:.28,pierce:s.pierce||0,bounce:0,expl:p.expl,mult:mu});}}
  else if(sk.a==='chain'){sfx('zap');if(t){const L=[[x,1.2,z],[t.x,1,t.z]];dealHit(t,s,mu,kb);let c=t,g=new Set([t]);for(let i=0;i<(s.chains||2);i++){let b=null,q=5.5;for(const e of Z.enemies)if(H.uygun(e)&&!g.has(e)){const d=dist(e.x,e.z,c.x,c.z);if(d<q){q=d;b=e;}}if(!b)break;g.add(b);dealHit(b,s,mu,kb);L.push([b.x,1,b.z]);c=b;}boltFx(L,0xffa060);}}
  else if(sk.a==='whirl'){const z9=Z;for(let i=0;i<4;i++)after(i*.2,()=>{if(Z!==z9||S.t<0)return;alan(S.x,S.z,(p.r||2.2)*ar,mu*.8);arcFx(S.x,S.z,S.a+i*1.6,(p.r||2.2)*ar,0xff8a3a);});sfx('swing');}
  else if(['ground','rain','wall','trap','totem','curse','corpse'].includes(sk.a)){const X=t?t.x:x+fx*4,Q=t?t.z:z+fz*4,r=(p.r||2.2)*ar;ringFx(X,Q,ELFX[sk.el]||0xffa050,.3,r,.35);const z9=Z;after(.25,()=>{if(Z!==z9)return;elBurst(X,.3,Q,sk.el,1.2);sfx('slam');shake(.18);alan(X,Q,r,mu);});}
  else{const r=(p.r||p.nova||2.4)*ar;ringFx(x,z,ELFX[sk.el]||0xffa050,.3,r,.35);elBurst(x,.3,z,sk.el,1);sfx('slam');alan(x,z,r,mu);}}
 const M=H.ekle({k:'ikiz',no:985,cd:14,ad:['Kül ikizi','Ash twin'],d:['Külden kopyan son dört saniyede yaptıklarını yanında tekrarlar.','A copy of ash repeats your last four seconds beside you.'],
  ikon:'<path d="M16 5a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11zM8 19h15l3 12-4 1-2 11h-9L9 32l-4-1z"/><path opacity=".5" d="M33 5a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11zM27 19h13l4 12-4 1-2 11h-8l-1-9 3-3z"/>',
  hazir:()=>S.t<0&&vurdu()&&typeof HATIRA811!=='undefined',neden:()=>T16('İkizin tekrarlayacak bir şey yok. Önce vur.','Your twin has nothing to repeat. Strike first.'),kullan(){const r=kalk();if(r)H.bitti(M);return r;},sifirla(){sil();S.n=S.i=0;S.L.length=0;S.sa=0;}});
 H.tik('985',(dt,y)=>{if(!(dt>0))return;S.sa+=dt;S.ac+=dt;while(S.ac>=AR){S.ac-=AR;BX[S.i]=P.x;BZ[S.i]=P.z;BF[S.i]=P.face;BV[S.i]=P.roll>0?9:P.moving||0;S.i=(S.i+1)%N;S.n=Math.min(N,S.n+1);}
  if(S.t<0)return;if(Z!==S.zn||P.dead){sil();return;}const f=S.f,r=f.r,u=f.uu;S.t+=dt;u.t.value+=dt;
  if(S.dag){S.dag+=dt;const k=Math.min(1,S.dag/.85);u.c.value=k*k*(3-2*k);if(!LOW&&chance(.8))PN.emit(S.x+R(-.35,.35),2*(1-k)+.1,S.z+R(-.3,.3),R(-.6,.6),.3,R(-.6,.6),.9,.16,[.34,.32,.30],.4,1,.8,.6);if(k>=1)sil();else animRig(r,dt,{spd:0,act:null,actT:0,actDur:1,hurt:0,T});return;}
  const kal=Math.min(1,S.t/.38);u.k.value=kal;if(kal<1&&!LOW)PN.emit(S.x+R(-.4,.4),R(0,1.8*kal),S.z+R(-.3,.3),0,R(.4,1),0,.6,.14,[.36,.33,.31],-.1,1,.6,.6);
  const tt=S.bas+Math.max(0,S.t-.30),j=Math.min(S.K.length-1,Math.floor(tt/AR)),k=S.K[j],c=Math.cos(S.df),s=Math.sin(S.df),dx=k[0]-S.b0[0],dz=k[1]-S.b0[1];/* dünya düzleminde bakış farkı kadar döndür (x' = x cos + z sin) */
  const X=S.x0+dx*c+dz*s,Q=S.z0-dx*s+dz*c,ox=S.x,oz=S.z,mx=X-S.x,mz=Q-S.z,l=Math.hypot(mx,mz);if(l>.004){const a=Math.min(l,14*dt);moveEnt(S,mx/l*a,mz/l*a,.28);}
  const sp=dt>0?Math.hypot(S.x-ox,S.z-oz)/dt:0;while(S.e<S.E.length&&tt>=S.E[S.e].t){const o=S.E[S.e++];S.act=o.act;S.at=0;S.ad=Math.max(.3,o.dur);const z9=Z;S.v9=o;S.vt=Math.min(.16,S.ad*.35);}
  if(!S.act)S.a=S.y0+k[2]-S.b0[2];if(S.v9&&(S.vt-=dt)<=0){const o=S.v9;S.v9=null;vur(o);}
  r.root.position.set(S.x,gY10(S.x,S.z)||0,S.z);r.yaw.rotation.y+=angDiff(S.a,r.yaw.rotation.y)*Math.min(1,dt*18);if(S.act){S.at+=dt;if(S.at>=S.ad)S.act=null;}animRig(r,dt,{spd:Math.min(6,sp),act:S.act,actT:S.at,actDur:S.ad,hurt:0,T});if(k[3]>=9&&sp>5)r.body.rotation.x=.75;
  if(chance(dt*(LOW?2:14)))(chance(.5)?PA:PN).emit(S.x+R(-.3,.3),R(.2,1.6),S.z+R(-.3,.3),R(-.2,.2),R(.3,.9),R(-.2,.2),.8,.07,chance(.5)?[1,.45,.12]:[.4,.37,.34],-.1,1,.2);if(tt>=S.son)dagil();
 });
 return {S,kalk,vur,M,vurdu};
})();
