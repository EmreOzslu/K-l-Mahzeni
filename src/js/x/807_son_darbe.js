/* 807 · Son Darbe: patronu düşüren vuruş kendi sahnesine döner.
 Zaman durur; oda kor kızılına, sen ve patron kapkara siluete dönersiniz, gövdesinden tek bir ışık çizgisi geçer. Renk geri gelirken patron o çizgiden ikiye ayrılır,
 kül halka halka açılır, fenerler geri harlar ve kuyu, ona ait olanı geri almış gibi içini boşaltır. Ekranda yazı ve düğme yok; bir buçuk saniye sonra her şey yerinde.
 Yeni çizim geçişi yok: siluet 800'ün gölgelendirici ekinde. Az parlama ya da azaltılmış hareket seçiliyse yalnız kesik ve kül kalır. Kapatma: ?c807=0 */
const SON807=(()=>{
 const off=/[?&]c807=0\b/.test(location.search)||KG800.off,S={t:-1,n:0,z:null,x:0,y:0,r:1.6,ln:null,p:0};
 const on=()=>!off&&!LOW&&KG800.on(),sakin=()=>!!(SET.nf12||KOR182.reduce.matches);
 if(!off)KG800.ekle('son',`if(d800[10].x>.001){
  float q8=dot(c6,vec3(.2126,.7152,.0722)),r8=distance(w6.xz,d800[10].yz),bo=(1.-smoothstep(d800[10].w*.75,d800[10].w,r8))*smoothstep(.10,.3,hy),fi=clamp(max(max(bh,b678),bo),0.,1.);
  vec2 v8=normalize(w6.xz-d800[10].yz+.001);float is=.62+.38*sin(atan(v8.y,v8.x)*17.+n678(v8*5.)*5.);
  vec3 z8=mix(vec3(1.25,.27,.045),vec3(.16,.012,.012),smoothstep(.4,11.,r8))*(.30+min(q8*5.5,1.3))*mix(1.,is,smoothstep(1.,4.,r8)*.55)*(hy>.6?.42:1.);
  float fr=smoothstep(.45,1.,1.-clamp(dot(N6,normalize(vViewPosition)),0.,1.));
  c6=mix(c6,mix(z8,vec3(.004,.002,.003)+vec3(1.2,.5,.2)*fr*fr*fr*.5,smoothstep(.3,.7,fi)),d800[10].x);}`);
 function ses(){const c=AU.ctx;if(!c||!SET.sound)return;const o=AU.sfx10||AU.m;if(!o)return;const t=c.currentTime;
  try{
   /* çelik: çizgi geçerken uzun çınlayan üç kısmi */
   for(const[f,g,s]of[[1174,.10,2.6],[1762,.07,2.1],[2640,.045,1.5],[3730,.03,1]]){const a=c.createOscillator(),v=c.createGain();a.frequency.setValueAtTime(f*1.012,t);a.frequency.exponentialRampToValueAtTime(f,t+.3);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+s);a.connect(v);v.connect(o);if(AU.rvg)v.connect(AU.rvg);a.start(t);a.stop(t+s+.1);}
   nz(.09,6200,.3,5);
   /* derin düşüş */
   {const a=c.createOscillator(),v=c.createGain();a.type='sine';a.frequency.setValueAtTime(96,t+.34);a.frequency.exponentialRampToValueAtTime(27,t+1.7);v.gain.setValueAtTime(.0001,t+.33);v.gain.exponentialRampToValueAtTime(.62,t+.38);v.gain.exponentialRampToValueAtTime(.0001,t+2.1);a.connect(v);v.connect(o);a.start(t+.33);a.stop(t+2.2);}
   nz(.9,240,.34,.7,60,'lowpass',.34);
   if(typeof BGMG!=='undefined'&&BGMG){BGMG.gain.setTargetAtTime(.02,t,.06);setTimeout(()=>{try{setBgmVol();}catch(e){}},1900);}
  }catch(e){}}
 function basla(e,i){
  S.t=0;S.n++;S.z=Z;S.x=e.x;S.y=e.z;S.r=Math.max(1.25,(e.r||.6)*2.7);S.e=e;S.sk=sakin();S.b=0;
  if(!NET.on&&!S.sk){HS=Math.max(HS,.42);SLOW=Math.max(SLOW||0,1.15);zpulse34(.78,1.25);}
  const dx=i.dx||e.x-P.x,dz=i.dz||e.z-P.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l;
  if(!S.sk){document.body.classList.add('sd807');const eg=.62;S.ln=KESIK806.cizgi(e.x,(gY10(e.x,e.z)||0)+1.1*(e.d?.sc||1),e.z,-uz*Math.sin(eg),Math.cos(eg),ux*Math.sin(eg),ux,uz,1,'flesh');S.ln.scale.set(.1,.2,1);S.ln.renderOrder=61;}
  ses();
  if(navigator.vibrate&&MOBILE)try{navigator.vibrate([40,60,220]);}catch(x){}}
 function bitir(){S.t=-1;KG800.D[40]=0;KG800.dip(1);KG800.isik(1);document.body.classList.remove('sd807');if(S.ln){scene.remove(S.ln);S.ln.material.dispose();S.ln=null;}}
 let son=0;
 XTICK.push(()=>{const now=performance.now()/1000,dr=Math.min(.05,Math.max(0,now-son));son=now;if(S.t<0)return;if(S.z!==Z||P.dead){bitir();return;}
  S.t+=dr;const t=S.t,a=S.sk?0:t<.05?t/.05:t<.72?1:Math.max(0,1-(t-.72)/.5);
  KG800.v4(10,a*a*(3-2*a),S.x,S.y,S.r);KG800.dip(1-.93*a);KG800.isik(1-.9*a);
  if(S.ln){const k=Math.min(1,t/.11),u=Math.max(0,1-(t-.5)/.35);S.ln.scale.x=26*(1-Math.pow(1-k,3));S.ln.scale.y=(t<.11?.34:.12+.05*Math.sin(t*70))*Math.min(1,u);S.ln.material.opacity=Math.min(1,u*1.2);if(u<=0){scene.remove(S.ln);S.ln.material.dispose();S.ln=null;}}
  if(!S.b&&t>.52){S.b=1;/* renk dönerken: kül halkası ve ışık dalgası */
   {KG800.iz(S.x,S.y,12,12,Math.random()*6,2,1,.5);for(let i=0;i<7;i++){const q=i/7*6.283+Math.random()*.6;KG800.iz(S.x+Math.cos(q)*3.4,S.y+Math.sin(q)*3.4,4.6,.5+Math.random()*.5,-q,3,.9,.3);}}
   CEHRE678.dalga(S.x,S.y,0xffa050,.95,17,1.7);shake(.55);
   const n=MOBILE?26:54;for(let i=0;i<n;i++){const q=i/n*6.283,v=5+Math.random()*7;PN.emit(S.x+Math.cos(q)*.6,.12+Math.random()*.3,S.y+Math.sin(q)*.6,Math.cos(q)*v,.4+Math.random()*1.6,Math.sin(q)*v,.9+Math.random()*.8,.16+Math.random()*.26,[.42,.39,.35],1,2.2,1.6,.5);if(i%2)PA.emit(S.x,.6+Math.random(),S.y,Math.cos(q)*v*.6,2+Math.random()*5,Math.sin(q)*v*.6,1+Math.random(),.07,[1,.5,.15],4,1,0);}}
  if(!S.c&&t>1.05){S.c=1;document.body.classList.remove('sd807');}
  if(t>1.5&&S.b===1){S.b=2;try{NEFES804.ver807();}catch(e){}}
  if(t>1.9){S.c=0;bitir();}});
 if(!off){const _k=killFX;killFX=function(e,info){
  let kes=0;try{if(on()&&e&&(e.boss||e.lord||e.guard&&e.k557)&&!e.mid&&!e.ally&&!e.summon&&e.pvp==null&&!guestNet()&&S.t<0&&e.rig&&Math.hypot(e.x-P.x,e.z-P.z)<16){const i=info||{};
    kes=GORE437.lv()>0&&KESIK806.on()&&KESIK806.bol(e,{dx:i.dx,dz:i.dz,fin437:0,patron:1});basla(e,i);}}catch(x){if(!S.err){S.err=String(x&&x.stack||x);console.warn('807',x);}}
  if(kes)return;return _k.apply(this,arguments);};}
 return {S,on,basla,bitir};
})();
/* gece paketinin programları bölge kartının altında derlenir: ilk kesikte ve ilk nefeste takılma olmaz */
{const _s=switchZone;switchZone=function(){const r=_s.apply(this,arguments);try{if(Z&&KG800.mahzen(Z)&&P&&P.rig&&!LOW&&!KG800.off){KESIK806.isit();NEFES804.isit();if(typeof HATIRA811!=='undefined')HATIRA811.isit();if(typeof BOCEK812!=='undefined')BOCEK812.isit();if(typeof ADI815!=='undefined')ADI815.isit();if(typeof YAY814!=='undefined')YAY814.isit();}}catch(e){console.warn('807 ısıtma',e);}return r;};}
