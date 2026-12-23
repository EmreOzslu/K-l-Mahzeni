/* 815 · Adı Yere Yazılır: patron ve kat bekçisi dövüşe girince salonun ışıkları çekilir, adı taşın üstüne harf harf damgalanır.
 Harfler kızgın demir gibi yanar, soğur ve dövüş boyunca yerde kara bir yara olarak kalır; bedeni düşünce son kez korlanıp dağılır.
 Dövüşü durdurmaz, düğme açmaz. Karartma 804'ün lamba kısmasıyla, en çok 1,9 saniye. Çizim: 1. Yeni ışık yok. Kapatma: ?c815=0 */
const ADI815=(()=>{
 const off=/[?&]c815=0\b/.test(location.search)||KG800.off,S={z:null,b:null,t:-1,m:null,n:0,vur:0,son:-1,ad:''};
 const on=()=>!off&&!LOW&&KG800.on()&&typeof HATIRA811!=='undefined';
 const temiz=()=>{if(S.m)scene.remove(S.m);S.t=S.son=-1;S.b=null;};
 const damga=k=>{try{if(!AU.ctx||!SET.sound)return;tone(58-k*2,.42,'sine',.40,30);nz(.05,2600,.14,3,700);nz(.22,420,.20,1.2,120,'lowpass');}catch(e){}};
 const ad=b=>String(b.champ||b.name||b.d&&b.d.n||'').replace(/<[^>]*>/g,'').replace(/^.*?·\s*/,'').trim();
 function basla(b){const A=Z.arena&&!b.guard?Z.arena:b,a=ad(b);if(!a)return;S.b=b;S.t=0;S.son=-1;S.n++;S.vur=0;S.ad=a;
  const L=a.length>17&&a.includes(' ')?(()=>{const w=a.split(' '),n=Math.ceil(w.length/2);return[w.slice(0,n).join(' '),w.slice(n).join(' ')];})():[a];
  /* yazı patronla oyuncunun arasına değil, ayağının altına düşer; duvara taşarsa daralır */
  const x=A.x,z=A.z+2.7;let w=MOBILE?9.4:10.5;const acik=(X,Y)=>{const g=Z.grid[(Y|0)*Z.W+(X|0)];return g===0;};while(w>5&&!(acik(x-w*.44,z)&&acik(x+w*.44,z)))w-=.7;
  S.m=HATIRA811.yaziYap(S.m,L,w,x,z,L.length>1?132:172);S.m.name='adi815';const u=S.m.material.uniforms;u.k.value=u.c.value=0;S.x=x;S.w=w;S.zz=z;
  if(typeof NEFES804!=='undefined'){NEFES804.hava(1.5,900,140,.30,0);NEFES804.bogaz(2.2,44,.20);}}
 KG800.kare('815',dt=>{
  if(S.z!==Z){temiz();S.z=Z;}
  if(!on()||!KG800.mahzen(Z)){if(S.t>=0)temiz();return;}
  let b=typeof BOSS11!=='undefined'?BOSS11.b:null;if(!b&&S.t<0&&(S.ta=(S.ta||0)-dt)<0){S.ta=.25;b=Z.enemies.find(e=>e.guard&&e.aggro&&!e.dead&&!e.hidden&&!e.adi815&&Math.hypot(e.x-P.x,e.z-P.z)<10)||null;}
  if(b&&b!==S.b&&!b.dead&&!b.adi815){b.adi815=1;basla(b);}
  if(S.t<0||!S.m)return;S.t+=dt;const t=S.t,u=S.m.material.uniforms;u.t.value=t;
  /* karartma: 804 sırada değilse lambalar çekilir, damga sürerken yarım, sonra geri gelir */
  const kr=t<.35?t/.35:t<1.35?1:Math.max(0,1-(t-1.35)/.55);if(!NEFES804.S.ev&&!(SON807.S.t>=0))NEFES804.dis815(kr*.82);
  const k=Math.min(1.55,Math.max(0,(t-.25)/1.05*1.5));u.k.value=k;u.s.value=t<1.6?1:Math.max(.0,1-(t-1.6)/1.9)/* tehlike halkası çıkmadan soğur */;
  const n=Math.min(6,Math.floor((t-.28)/.17));if(t>.28&&n>S.vur&&S.vur<6){S.vur=n;damga(n);shake(.10+.03*n);const X=S.x-S.w*.44+S.w*.88*(n-.5)/6;for(let i=0;i<(MOBILE?4:9);i++)PA.emit(X+(Math.random()-.5)*S.w*.14,.08,S.zz+(Math.random()-.5)*1.1,(Math.random()-.5)*1.6,1.4+Math.random()*3,(Math.random()-.5)*1.6,.6+Math.random()*.5,.055,[1,.55,.16],5,1,0);}
  if(S.son<0&&S.b&&S.b.dead)S.son=0;
  if(S.son>=0){S.son+=dt;const q=S.son;u.s.value=q<.7?Math.min(1.25,q*4):1;u.c.value=Math.max(0,Math.min(1,(q-1.4)/1.8));if(q>3.4)temiz();}
 });
 return {S,on,basla,isit(){if(on()&&!S.m){S.m=HATIRA811.yaziYap(null,['.'],1,P.x,P.z,20);S.m.position.y=-30;}}};
})();
