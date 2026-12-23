/* 770 · Dövüş kuralı ve can uyarısı (Emre, 23 Ara 2026)
   Dolma: can ve mana dövüşte kendiliğinden dolmaz; son vuruştan, yenen hasardan ve seni gören son düşmandan 5 sn sonra başlar.
   Özellikler etkilenmez: can emme, eşya/ağaç yenilenme ekleri (regen, manaRegen payı), temel saldırının ürettiği kaynak, iksir, küre, tılsım, yoldaş.
   65_combat2'nin "nefes" iyileşmesi (dövüş bitince %6 can) kalkmaz, aynı 5. saniyeye taşınır.
   Uyarı: canın %60'ının altında kenarlarda sabit kan halkası ve tek kalp atışı; %20 kalınca nabız atan çift halka, sürekli kalp, titreşim.
   Yenen vuruş artık bütün ekranı kızartmaz: parlaklık hasarın payı kadar, yeri vuranın geldiği yön.
   Eşikler DVS770.CFG içinde. Kapatma: SET.dolma770=false (dolma), SET.can770=false (uyarı), adreste ?d770=0 (770–774 hepsi). */
const DVS770=(()=>{
 const acik=!/[?&]d770=0\b/.test(location.search),CFG={bekle:5,uyari:.60,kritik:.20,pay:.03,goz:14};
 const S={t:9,vur:9,tara:0,goren:0,dovus:false,r:null,ist:null,hp:0,nefes:0,br:false,lv:0,atim:0,op:-1,vuran:0,owner:null,zone:null,dead:false};
 const on=k=>acik&&typeof SET!=='undefined'&&SET[k]!==false;
 const sakin=()=>SET.motion180===false||SET.nf12||(typeof KOR182!=='undefined'&&KOR182.reduce.matches);
 /* --- dolma --- */
 // Hesap/karakter değişimi eski dövüş, saklı nefes ve can uyarısını miras bırakmaz.
 function kimlik(){if(S.owner===P)return;S.owner=P;S.zone=Z;S.dead=!!P?.dead;S.r=S.ist=null;S.t=S.vur=9;S.tara=S.goren=S.nefes=0;
  S.dovus=false;S.br=document.body.classList.contains('breath5');S.hp=P?.hp||0;S.lv=S.atim=0;
  const R=document.documentElement;R.classList.remove('dovus770');R.dataset.can='0';if(halka){S.op=0;halka.style.opacity=0;}}
 function uygula(){const q=S.r;if(!q||q.st!==ST)return;const d=S.dovus&&on('dolma770');ST.regen=d?q.hpO:q.hp;ST.mregen=d?q.mpO:q.mp;}
 if(acik){
  {const _g=gatherStats;gatherStats=function(){return S.ist=_g.apply(this,arguments);};}
  {const _c=calcStats;calcStats=function(){kimlik();const r=_c.apply(this,arguments);try{
    if(ST&&P){const g=S.ist||{},az=Z&&Z.mods&&Z.mods.lessRegen?1-Z.mods.lessRegen/100:1,hp=ST.regen||0,mp=ST.mregen||0;
     S.r={st:ST,hp,mp,hpO:hp?Math.max(0,hp-(1+P.lvl*.15)*az):0,mpO:Math.min(mp,Math.max(0,(2.4+(ST.maxMp||0)*.018)*(g.manaRegen||0)/100))};uygula();}}catch(e){}return r;};}
  ON.add('hit',(e,s)=>{if(e&&s&&!s.cosm){kimlik();S.vur=0;}},-900,'dovus770');
 }
 function gorenVar(){if(!Z||!Z.enemies)return 0;const R2=CFG.goz*CFG.goz;for(const e of Z.enemies){if(e.dead||!e.aggro||e.ally||e.gone||!e.rig?.root.visible)continue;const dx=e.x-P.x,dz=e.z-P.z,d=dx*dx+dz*dz;if(d<36||d<R2&&losClear(P.x,P.z,e.x,e.z))return 1;}return 0;}
 function dolma(dt){
  kimlik();
  // Bölge değiştiyse önceki bölgenin 250 ms'lik düşman taraması geçersizdir.
  if(S.zone!==Z){S.zone=Z;S.tara=S.goren=0;}
  if(P.dead){S.dead=true;S.nefes=0;S.br=document.body.classList.contains('breath5');S.hp=P.hp;S.t=S.vur=9;S.tara=S.goren=0;
   if(S.dovus){S.dovus=false;uygula();document.documentElement.classList.remove('dovus770');}return;}
  if(S.dead){S.dead=false;S.tara=S.goren=0;S.hp=P.hp;S.br=document.body.classList.contains('breath5');}
  S.vur+=dt;S.tara-=dt;if(S.tara<=0){S.tara=.25;S.goren=Z.kind==='town'?0:gorenVar();}
  if(S.goren||S.vur<dt*1.5||(P.lastHit||0)<dt*1.5)S.t=0;else S.t+=dt;
  if(Z.kind==='town')S.t=99;
  const d=S.t<CFG.bekle;if(d!==S.dovus){S.dovus=d;uygula();document.documentElement.classList.toggle('dovus770',d);}
  else if(S.r&&S.r.st===ST){const k=d&&on('dolma770');if(ST.regen!==(k?S.r.hpO:S.r.hp)||ST.mregen!==(k?S.r.mpO:S.r.mp))uygula();}
  const b=document.body.classList.contains('breath5');
  if(on('dolma770')){if(b&&!S.br&&S.t<CFG.bekle){const g=Math.min(ST.maxHp*.06,Math.max(0,P.hp-S.hp));P.hp-=g;S.nefes=1;}
   if(S.nefes&&!d){S.nefes=0;P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.06);}}
  S.br=b;S.hp=P.hp;
 }
 /* --- can uyarısı --- */
 let halka,vur;
 function dom(){if(halka)return;const y=(id)=>{const d=document.createElement('div');d.id=id;d.setAttribute('aria-hidden','true');document.body.appendChild(d);return d;};vur=y('vur770');halka=y('can770');halka.innerHTML='<i></i>';}
 function uyari(dt){
  const R=document.documentElement,o=on('can770');R.classList.toggle('d770',o);
  const f=ST.maxHp>0?P.hp/ST.maxHp:1,a=P.dead||Z.kind==='town'||!o;
  let lv=a?0:f<=CFG.kritik?2:f<CFG.uyari?1:0;if(!a&&lv<S.lv){if(S.lv===2&&f<CFG.kritik+CFG.pay)lv=2;else if(lv===0&&f<CFG.uyari+CFG.pay)lv=1;}
  if(lv!==S.lv){const art=lv>S.lv;S.lv=lv;dom();R.dataset.can=lv;R.classList.toggle('az770',!!sakin());
   if(art){S.atim=lv===2?0:9;halka.classList.remove('gir');void halka.offsetWidth;halka.classList.add('gir');if(lv===1){try{sfx('beat');}catch(e){}}try{if(lv===2)hap(40);}catch(e){}}}
  if(!lv){if(S.op!==0&&halka){S.op=0;halka.style.opacity=0;}return;}
  /* 1. kademede can azaldıkça halka koyulaşır: %60'ta .72, %20'de 1 */
  const op=lv===2?1:Math.round((.72+.28*clamp((CFG.uyari-f)/(CFG.uyari-CFG.kritik),0,1))*20)/20;if(op!==S.op){S.op=op;halka.style.opacity=op;}
  if(lv===2){S.atim-=dt;if(S.atim<=0){S.atim=.78;HC.beat=5;try{BEAT=1;sfx('beat');}catch(e){}finally{BEAT=0;}}}
 }
 let BEAT=0;
 if(acik){
  /* 09b_hud %30 altında kendi kalp sesini 0,9 sn'de bir çalıyordu: iki kademe karışmasın, sürekli kalp yalnız kritikte */
  {const _s=sfx;sfx=function(k){if(k==='beat'&&!BEAT&&on('can770')&&S.lv&&HC.beat===.9)return;return _s.apply(this,arguments);};}
  ON.add('hurtSon',(src,d)=>{if(P&&ST&&on('can770')&&MODE==='play'){const k=d/Math.max(1,ST.maxHp);if(k>.015)yon(src,k);}},0,'yon770');
  XTICK.push(dt=>{if(!P||!Z||!ST||MODE!=='play')return;dolma(dt);uyari(dt);});
 }
 const v=new THREE.Vector3();
 function yon(src,k){dom();let a=null;if(src&&src.x!=null&&(src.x!==P.x||src.z!==P.z)){v.set(P.x,1,P.z).project(camera);const x=v.x,y=v.y;v.set(src.x,1,src.z).project(camera);a=Math.atan2((v.x-x)*innerWidth,-(v.y-y)*innerHeight);}
  S.vuran=k;S.es^=1;const ad=(a===null?'':'y ')+(S.es?'g':'f');vur.style.setProperty('--a',a===null?'0rad':(-a).toFixed(3)+'rad');if(a!==null)vur.style.setProperty('--r',Math.min(innerWidth/2/Math.max(.01,Math.abs(Math.sin(a))),innerHeight/2/Math.max(.01,Math.abs(Math.cos(a)))).toFixed(0)+'px');vur.style.setProperty('--g',Math.min(.95,.22+k*2.6).toFixed(2));vur.className=ad;/* iki eş canlandırma sırayla: her vuruşta sayfayı yeniden ölçtürmeden baştan başlar */}
 return{acik,on,CFG,S,sakin,dovuste:()=>S.dovus};
})();
