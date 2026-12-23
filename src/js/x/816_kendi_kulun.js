/* 816 · Kendi Külün: öldüğün yerde artık taş mezar değil, kendi külden heykelin bekler: sınıfının bedeni, başı önde, elleri kabzada, içinde hâlâ kor var.
 Önündeki taşta adın yazılıdır. Dokununca tepeden aşağı çözülür, külü sana akar; kaybettiğin altın 14_more'daki kuralla aynen geri gelir (tutar, kayıt ve etkileşim değişmez).
 Çizim: heykel 1, yazı 1, kor lekesi 1. Mezar yoksa hiçbir şey kurulmaz. Kapatma: ?c816=0 */
const KULUN816=(()=>{
 const off=/[?&]c816=0\b/.test(location.search)||KG800.off,S={z:null,f:null,it:null,t:-1,y:null,n:0,p:0};
 const on=()=>!off&&!LOW&&typeof HATIRA811!=='undefined'&&KG800.on();
 function sil(){if(S.f){HATIRA811.geri(S.f);S.f=null;}if(S.y)scene.remove(S.y);if(S.i)scene.remove(S.i);S.t=-1;S.it=null;}
 function kur(it){const f=HATIRA811.figur({g:{cls:P.cls,kul:1}}),r=f.r,u=f.uu=f.m.userData.u811,h=gY10(it.x,it.z)||0;S.f=f;S.it=it;S.h=h;S.n++;
  r.root.position.set(it.x,h,it.z);r.yaw.rotation.y=.35;animRig(r,.016,{spd:0,act:null,actT:0,actDur:1,hurt:0,T:1});
  /* duruş: ayakta, baş önde, iki el önde kabzada; uzaktan heykel gibi okunur */r.root.scale.setScalar(1.36);if(r.legL){r.legL.rotation.x=-.10;r.legR.rotation.x=.12;if(r.kneeL)r.kneeL.rotation.x=r.kneeR.rotation.x=.08;r.chest.rotation.x=.16;r.head.rotation.x=.55;r.armL.rotation.set(-.62,0,.34);r.armR.rotation.set(-.62,0,-.34);if(r.elbowL)r.elbowL.rotation.x=r.elbowR.rotation.x=-.55;if(r.weapon)r.weapon.rotation.set(1.9,0,0);}
  r.root.updateMatrixWorld(true);u.y.value=h;u.b.value=2.4;u.k.value=1;u.c.value=0;u.g.value=1;scene.add(r.root);it.g.visible=false;for(const b of Z.labels||[])if(/^✝/.test(b.t||'')&&Math.hypot(b.x-it.x,b.z-it.z)<1)b.y=2.85;/* yazı yüzü örtmesin */
  const ad=String(P.name||'').slice(0,18),L=ad?[T16(ad+' burada düştü.',ad+' fell here.')]:[T16('Burada düştün.','You fell here.')];
  S.y=HATIRA811.yaziYap(S.y,L,6.4,it.x,it.z+1.5,150);const q=S.y.material.uniforms;q.k.value=1.5;q.c.value=0;q.s.value=.62;S.ky=0;
  /* arkasından vuran kor: karanlık koridorda karaltısı seçilsin */if(!S.i){S.i=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:TEX.dot,color:0xff6a22,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));S.i.rotation.x=-Math.PI/2;S.i.renderOrder=2;S.i.userData.keep12=1;}S.i.position.set(it.x,h+.06,it.z-.5);S.i.scale.set(4.6,4.2,1);scene.add(S.i);
  const _a=it.act;it.act=function(){const r=_a.apply(this,arguments);if(this.used&&S.it===this&&S.t<0)coz();return r;};}
 function coz(){S.t=0;if(S.it&&Z.labels)Z.labels=Z.labels.filter(b=>{if(!(/^✝/.test(b.t||'')&&Math.hypot(b.x-S.it.x,b.z-S.it.z)<1))return true;if(b.el){b.el.remove();b.el=null;}return false;});try{if(typeof NEFES804!=='undefined')NEFES804.hava(2.2,220,1300,.42,1);if(AU.ctx&&SET.sound){tone(98,2.6,'sine',.10,147);tone(147,2.8,'sine',.06,196);}}catch(e){}}
 KG800.kare('816',dt=>{
  if(S.z!==Z){sil();S.z=Z;S.bak=.4;}
  if(!on()||Z.kind!=='dungeon'){if(S.f)sil();return;}
  if(!S.f&&S.t<0){if((S.bak-=dt)>0)return;S.bak=1;const it=(Z.inter||[]).find(i=>i.kind==='grave'&&!i.used&&i.g);if(it)kur(it);return;}
  if(!S.f)return;const u=S.f.uu,q=S.y.material.uniforms,x=S.it.x,z=S.it.z,d=Math.hypot(P.x-x,P.z-z);u.t.value+=dt;q.t.value+=dt;S.p+=dt;
  if(S.i)S.i.material.opacity=S.t<0?.34+.10*Math.sin(S.p*1.9)+.16*Math.max(0,1-d/7):.6*Math.max(0,1-S.t/1.9);
  if(S.t<0){if(d>18)return;if(d<12&&(S.ky=(S.ky||0)-dt)<0){S.ky=1.6;KG800.iz(x,z,2.1,2.1,0,2,.9,.42);}/* yaklaştıkça içindeki kor canlanır */const y=Math.max(0,1-d/6);u.g.value=.55+.45*Math.sin(S.p*(1.6+y*2.4))+y*.9;q.s.value=.45+.35*y+.08*Math.sin(S.p*2.1);if(Math.random()<dt*(1.5+y*7))PA.emit(x+(Math.random()-.5)*.5,S.h+.5+Math.random()*.7,z+(Math.random()-.5)*.4,(Math.random()-.5)*.2,.5+Math.random()*.6,0,1.1,.05,[1,.5,.15],-.15,.6,0);return;}
  S.t+=dt;const k=Math.min(1,S.t/1.9);u.c.value=k*k*(3-2*k);u.g.value=2;q.c.value=Math.max(0,Math.min(1,(S.t-1)/1.3));
  if(k<1){const n=Math.max(1,Math.round(dt*(MOBILE?70:150))),hy=S.h+2.3*(1-u.c.value)+.1;for(let i=0;i<n;i++){const X=x+(Math.random()-.5)*.7,Q=z+(Math.random()-.5)*.5,l=.45+Math.random()*.4,e=i%3===0;(e?PA:PN).emit(X,hy,Q,(P.x-X)/l*.9+(Math.random()-.5)*1.4,(S.h+1-hy)/l*.8+.6+Math.random(),(P.z-Q)/l*.9+(Math.random()-.5)*1.4,l,e?.055:.13+Math.random()*.1,e?[1,.52,.16]:[.36,.33,.31],0,.4,e?0:.6,e?1:.7);}}
  if(S.t>1.7&&!S.son){S.son=1;ringFx(P.x,P.z,0xffa050,.3,2.2,.4);shake(.12);}if(S.t>2.6){S.son=0;sil();}
 });
 return {S,on,coz};
})();
