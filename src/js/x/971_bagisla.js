/* 971 · Bağışla ya da Bitir: bölge patronu, kat lordu ve bölüm muhafızı son darbede düşmez, diz çöker. Dövüş susar, söz senin.
   Vur    ikinci darbede biter, ganimeti senin.
   Bağışla ganimetinden vazgeçersin; bir daha ölümün eşiğine geldiğinde gökten iner, sürüyü ezer, canını toplar ve bir süre yanında dövüşür. Bir kez.
 Aynı anda tek borç tutulur: borçlun varken yeni patron diz çökmez. İlerleme (bölge, lord yeteneği, çıkış) iki yolda da aynıdır.
 Kayıt: P.bag971={t,n,c}. Ortak oyunda kapalı. Yeni ışık yok. Kapatma: ?c971=0 */
const BAG971=(()=>{
 const off=/[?&]c971=0\b/.test(location.search),S={d:null,v:null,a:null,hz:null,y:null,yut:0,yz:null,ar:0,gec:0,izin:0,n:0,err:0},T=(a,b)=>T16(a,b);
 const on=()=>!off&&!NET.on;if(!PERSIST.includes('bag971'))PERSIST.push('bag971');
 const SOZ={king:['Tacım ağır. Al, ya da beni bırak.','The crown is heavy. Take it, or let me go.'],nun:['Su çekiliyor. Bir nefes daha isterim.','The water draws back. I ask for one more breath.'],kok:['Köküm hâlâ derinde. Sana borçlanır.','My root still runs deep. It will owe you.'],smith:['Örs soğudu. Çekicim senin için de iner.','The anvil is cold. My hammer can fall for you too.'],bishop:['Duam bitti. İçine senin adını koyayım mı?','My prayer is over. Shall I put your name in it?']};
 const uygun=e=>on()&&Z&&Z.kind==='dungeon'&&typeof realFloor==='function'&&realFloor(Z)&&!Z.sir714&&!Z.sirt972&&!Z.train&&!Z.prolog10&&e.boss&&BOSS[e.t]&&!e.summon&&!e.mapBoss&&!e.wboss&&!e.practice10&&!e.dummy10&&!P.bag971&&!P.dead&&!S.d&&!S.v;
 const tr=c=>'#'+(c||0x7ff0dc).toString(16).padStart(6,'0');
 /* can alanı yalnız patronda izlenir: sıfıra inen ilk yazış diz çöktürür */
 function kur(e){e.kur971=1;let h=e.hp;Object.defineProperty(e,'hp',{configurable:true,enumerable:true,get:()=>h,set(v){if(e.dead){h=v;return;}if(e.diz971){if(S.d?S.d.bit:v>h)h=v;return;}/* diz çökmüşken iyileşmez: iyileşirse ikinci vuruş bitirmiyordu */if(v<=0&&uygun(e)){h=1;basla(e);return;}h=v;}});}
 const ses=k=>{try{if(!AU.ctx||!SET.sound)return;if(k===0){tone(52,1.8,'sine',.5,30);nz(.5,260,.45,.8,60,'lowpass');tone(196,3.4,'sine',.05,194,.35);tone(233,3.4,'sine',.035,231,.5);}else if(k===1){tone(261.6,2.6,'sine',.07,262);tone(329.6,2.8,'sine',.05,330,.12);tone(392,3,'sine',.045,392,.26);}else{tone(44,1.4,'sine',.7,22);nz(.8,300,.7,.7,50,'lowpass');nz(.2,1900,.3,1.2,400);}}catch(e){}};
 /* patron çoğu kez bir alan vuruşunun, yani uyarı döngüsünün içinden diz çöker: listeyi orada kısaltmak döngüyü o karede kırıyordu. Uyarı hemen susar, listeden kare dışında çıkar */
 function temizle(z){const L=z.tele.filter(o=>o.own==='e');for(const o of L){o.delay=1e9;o.g.visible=false;z.group.remove(o.g);}if(L.length)after(0,()=>{z.tele=z.tele.filter(o=>!L.includes(o));});for(const p of PROJ)if(p.own==='e')p.life=0;}
 function basla(e){const z=Z;e.diz971=1;S.n++;S.d={e,z,t:0,vur:0,bit:0};e.act=null;e.onAct=null;e.kb[0]=e.kb[1]=0;e.inv11=0;e.ail.ign=0;e.shieldT=0;e.ltot=null;if(e.bm)e.bm.pil=null;if(e.bm&&e.bm.sh)e.bm.sh.visible=false;BOSS11.ph=Math.max(BOSS11.ph,3);try{PRD715.stop();}catch(x){}
  temizle(z);ses(0);shake(.7);hitstop(.16);rumble(.9,.6,380);if(!SB830.sakin())slowmo(.7);bigMsg(T('DİZ ÇÖKTÜ','IT KNEELS'),'#ffdfae');smoke(e.x,.2,e.z,MOBILE?8:16,[.3,.27,.24],1.3,1.4);if(typeof IZ835!=='undefined')IZ835.damga(e.x,e.z,2.4,1,.5,.4,0,-1.2);
  const s=SOZ[e.t];after(.8,()=>{if(S.d&&S.d.e===e)msg(`<b style="color:${tr(e.lord&&e.lord.c||0xffb870)}">${esc(e.name)}</b>: “${T(s[0],s[1])}”`);});
  after(1.5,()=>{if(S.d&&S.d.e===e)msg(`<b style="color:#ff9a6a">${T('Vur','Strike')}</b>: ${T('biter, ganimeti alırsın.','it ends, the loot is yours.')} <b style="color:#7ff0dc">${T('Bağışla','Spare')}</b>: ${T('ganimet yok, bir kez canını kurtarır.','no loot, it saves your life once.')}`);});
  const it={kind:'bag971',x:e.x,z:e.z,r:2.5+(e.r||.6),label:T('Bağışla','Spare'),g:null,act(){if(this.used||!S.d||S.d.t<1)return;this.used=true;bagisla();}};S.d.it=it;z.inter.push(it);
  if(typeof HATIRA811!=='undefined'){try{S.y=HATIRA811.yaziYap(S.y,[T('Bağışla','Spare'),T('ya da bitir','or finish')],MOBILE?5.6:6.2,e.x,e.z+2.35+(e.r||.6),150);const u=S.y.material.uniforms;u.k.value=0;u.c.value=0;u.s.value=.9;const a=ADI815.S.m;if(a){S.ad=a;a.visible=false;}}catch(x){S.y=null;}}}
 function kapat(){const d=S.d;if(!d)return;S.d=null;if(d.it){const i=d.z.inter.indexOf(d.it);if(i>=0)d.z.inter.splice(i,1);}if(!S.y)adAc();}
 function adAc(){if(S.ad){S.ad.visible=true;S.ad=null;}}
 /* duruş: tek diz yerde, baş önde; animRig'in bu karede sıfırladığı duruşun üstüne eklenir. Ekran dışındaki patronda animRig atlanır:
    düğüm geçen kare bıraktığımız yerdeyse duruş zaten eklidir (eskiden her karede yeniden eklenip gövdeyi onlarca metre uzatıyordu) */
 function diz(r,k,sc){const n=!r.gm&&(r.legL&&!r.float?r.hips:r.body);if(n&&n.d971===n.position.y)return;diz1(r,k,sc);if(n)n.d971=n.position.y;}
 function diz1(r,k,sc){if(r.gm){r.root.position.y=-.30*sc*k;r.root.rotation.x=.16*k;return;}if(r.legL&&!r.float){r.hips.position.y-=.34*k;r.legL.rotation.x=lerp(r.legL.rotation.x,-1.45,k);r.legR.rotation.x=lerp(r.legR.rotation.x,.12,k);if(r.kneeL){r.kneeL.rotation.x=lerp(r.kneeL.rotation.x,1.45,k);r.kneeR.rotation.x=lerp(r.kneeR.rotation.x,1.6,k);}}else if(r.body)r.body.position.y-=.30*k;
  if(r.chest)r.chest.rotation.x+=.42*k;if(r.head)r.head.rotation.x+=.55*k;if(r.armL){r.armL.rotation.x=lerp(r.armL.rotation.x,-.55,k);r.armR.rotation.x=lerp(r.armR.rotation.x,-.9,k);}}
 /* ---- bağış: öldürme akışı aynen çalışır (çıkış, bölge, lord yeteneği), yalnız ganimeti ve kan sahnesi yutulur ---- */
 function bagisla(){const d=S.d,e=d.e,z=d.z,r=e.rig;kapat();P.bag971={t:e.t,n:e.name,c:e.lord&&e.lord.c||0x7ff0dc};e.bag971=1;S.yut=5;S.yz=z;S.gec=e;e.hp=0;
  try{killEnemy(e,null,{dx:0,dz:-1,over:0,force:.01,el:'phys'});}finally{S.gec=0;}
  /* bedeni devral: oyunun ölüm canlandırması boş bir gövdede biter */
  const g=new THREE.Group(),b=new THREE.Group();g.add(b);z.group.add(g);e.rig=Object.assign({},r,{root:g,body:b,mats:[],gm:null});e.gone=1;r.root.visible=true;S.v={r,z,x:e.x,y:e.z,t:0,f:e.face,sc:e.d.sc||1.6,o:0};
  ses(1);S.izin=1;w1Title(e.name+' '+T('bağışlandı','is spared'),T('Borcunu bir kez ödeyecek','It will repay you once'));S.izin=0;save();}
 function tikV(dt){const v=S.v,r=v.r;if(v.z!==Z){v.z.group.remove(r.root);S.v=null;return;}v.t+=dt;const t=v.t,k=t<.5?1:Math.max(0,1-(t-.5)/.8),yon=Math.atan2(P.x-v.x,P.z-v.y);v.f+=angDiff(yon,v.f)*Math.min(1,dt*5);if(r.yaw)r.yaw.rotation.y=v.f;r.root.position.set(v.x,0,v.y);animRig(r,dt,{spd:0,act:null,actT:0,actDur:1,hurt:0,T:T9()});diz(r,k,v.sc);
  if(t>1.4&&t<2.9){const q=Math.sin((t-1.4)/1.5*Math.PI);if(r.chest)r.chest.rotation.x+=.55*q;if(r.head)r.head.rotation.x+=.35*q;}
  if(t>2.5&&!v.o){v.o=1;ringFx(v.x,v.y,0x54ffe0,.4,3.2,.9);ringFx(P.x,P.z,0x54ffe0,1.8,.3,.6);for(let i=0;i<(MOBILE?16:30);i++){const l=.5+Math.random()*.5;PA.emit(v.x+(Math.random()-.5)*.8,1+Math.random()*v.sc,v.y+(Math.random()-.5)*.6,(P.x-v.x)/l+(Math.random()-.5)*1.6,.6+Math.random()*1.4,(P.z-v.y)/l+(Math.random()-.5)*1.6,l,.09,[.33,1,.88],1.2,0,0);}}
  if(t>2.8){batir(r,v.x,v.y,(t-2.8)/1.7,v.sc,dt);if(t>4.5){v.z.group.remove(r.root);S.v=null;}}}
 const T9=()=>performance.now()/1000;
 /* taşa çekilme: beden külle birlikte kuyunun ağzına iner */
 function batir(r,x,z,k,sc,dt){k=Math.max(0,Math.min(1,k));r.root.position.y=-k*k*2.7*sc;if(Math.random()<dt*38){const a=Math.random()*6.283;PN.emit(x+Math.cos(a)*.8,.1,z+Math.sin(a)*.8,Math.cos(a)*.8,.5+Math.random()*1.4,Math.sin(a)*.8,1+Math.random()*.6,.26,[.20,.19,.18],-.1,1,1.4,.6);PA.emit(x+Math.cos(a)*.6,.1,z+Math.sin(a)*.6,0,1+Math.random()*2,0,.8,.06,[.33,1,.88],-.2,.6,0);}}
 /* ---- borç: ölümün eşiğinde bir kez ---- */
 const yakin=(x,z,r)=>{let b=null,k=r;for(const e of Z.enemies){if(e.dead||e.ally||e.hidden||e.gone)continue;const d=Math.hypot(e.x-x,e.z-z)-(e.r||.4);if(d<k){k=d;b=e;}}return b;};
 const olur=()=>on()&&P.bag971&&BOSS[P.bag971.t]&&!S.a&&!S.d&&!S.v&&Z&&Z.kind==='dungeon'&&!Z.pvp&&!Z.train;
 /* beden, oyunun kendi patron doğuşundan alınır (portre yontusu dahil), düşman listesine hiç girmez */
 function hazirla(){const B=P.bag971;if(S.hz&&S.hz.t===B.t&&S.hz.z===Z)return S.hz.r;const z=Z,n=z.nidC,e=spawnEnemy(z,B.t,P.x,P.z,0,{boss:true});z.nidC=n;const i=z.enemies.indexOf(e);if(i>=0)z.enemies.splice(i,1);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);try{BESTIARY635.apply(e,B.t);}catch(x){}z.group.remove(e.rig.root);S.hz={t:B.t,z,r:e.rig};return e.rig;}
 function yardim(){const B=P.bag971,r=hazirla(),e=yakin(P.x,P.z,12);P.bag971=null;S.hz=null;const d=BOSS[B.t],sc=d.sc||1.6,a=e?Math.atan2(e.x-P.x,e.z-P.z):P.face,q=freeSpot(Z,P.x+Math.sin(a)*1.9,P.z+Math.cos(a)*1.9);
  P.hp=Math.max(P.hp,ST.maxHp*.55);P.ifr=Math.max(P.ifr||0,2.4);P.ail={chill:0,frozen:0,ign:0,ignD:0,shock:0};if(!SB830.sakin())slowmo(1);S.a={r,z:Z,x:q.x,y:q.z,h:12,t:0,f:a,act:null,at:0,cd:0,bos:0,n:B.n,sc,son:-1};r.root.position.set(q.x,12,q.z);Z.group.add(r.root);
  banner(B.n,T('Borcunu ödemeye geldi','Here to repay the debt'));tele({shape:'circle',x:q.x,z:q.z,r:6.4,delay:.5,own:'p',s:skillInst(P.load[0]),mult:0,col:0x54ffe0});try{tone(900,.5,'sawtooth',.04,90);}catch(x){}save();}
 function vurA(A,r,m,kb){const s=Object.assign({},skillInst(P.load[0]),{call:1});for(const e of Z.enemies.slice()){if(e.dead||e.ally||e.hidden)continue;if(Math.hypot(e.x-A.x-(r>5?0:Math.sin(A.f)*1.4),e.z-A.y-(r>5?0:Math.cos(A.f)*1.4))>r+(e.r||.4))continue;try{dealHit(e,s,(e.boss||e.lord?.45:1)*m,{fx:A.x,fz:A.y,kb,noLuck:1});}catch(x){}if(!e.dead&&r>5)e.ail.stunned=Math.max(e.ail.stunned||0,e.boss?1.2:2.4);}breakAt(A.x,A.y,r);}
 function tikA(dt){const A=S.a,r=A.r;if(A.z!==Z||P.dead){A.z.group.remove(r.root);S.a=null;return;}A.t+=dt;let sp=0;
  if(A.h>0){A.h=Math.max(0,12-Math.pow(A.t/.5,2)*12);r.root.position.y=A.h;if(A.h<=0){ses(2);shake(1);hitstop(.14);rumble(1,1,420);ringFx(A.x,A.y,0x54ffe0,.6,7,.6);flashFx(A.x,1,A.y,0x9ffff0,3.4,.3);decal(TEX.crack,A.x,A.y,6,0xffffff,.9,24);for(let i=0;i<(MOBILE?14:30);i++){const a=i*.42,s=4+Math.random()*5;PN.emit(A.x+Math.cos(a),.15,A.y+Math.sin(a),Math.cos(a)*s,.4+Math.random(),Math.sin(a)*s,.9+Math.random()*.4,.3,[.34,.31,.28],.4,2.2,1.6,.5);}vurA(A,6.4,9,9);A.act='slam';A.at=.45;}}
  else if(A.son<0){const e=yakin(A.x,A.y,15);if(A.act){A.at+=dt;if(!A.hd&&A.at>.5){A.hd=1;shake(.25);try{sfx('slam');}catch(x){}ringFx(A.x+Math.sin(A.f)*1.4,A.y+Math.cos(A.f)*1.4,0x54ffe0,.4,2.8,.3);vurA(A,2.8,3,5);}if(A.at>.95){A.act=null;A.cd=.3;}}
   else if(e){A.bos=0;const dx=e.x-A.x,dz=e.z-A.y,d=Math.hypot(dx,dz)||1;A.f+=angDiff(Math.atan2(dx,dz),A.f)*Math.min(1,dt*9);A.cd-=dt;if(d<1.9+(e.r||.4)){if(A.cd<=0){A.act='slam';A.at=0;A.hd=0;}}else{sp=4.8;const o={x:A.x,z:A.y};moveEnt(o,dx/d*sp*dt,dz/d*sp*dt,.4);A.x=o.x;A.y=o.z;}}
   else{A.bos+=dt;const dx=P.x-A.x,dz=P.z-A.y,d=Math.hypot(dx,dz)||1;A.f+=angDiff(Math.atan2(dx,dz),A.f)*Math.min(1,dt*6);if(d>3){sp=3.6;const o={x:A.x,z:A.y};moveEnt(o,dx/d*sp*dt,dz/d*sp*dt,.4);A.x=o.x;A.y=o.z;}}
   if(A.t>16||A.bos>3.5){A.son=0;msg(`<b style="color:#7ff0dc">${esc(A.n)}</b>: “${T('Ödeştik.','We are even.')}”`);ringFx(A.x,A.y,0x54ffe0,.4,3,.8);}}
  r.root.position.x=A.x;r.root.position.z=A.y;if(r.yaw)r.yaw.rotation.y=A.f;animRig(r,dt,{spd:sp,act:A.act,actT:A.at,actDur:.95,hurt:0,T:T9()});
  if(A.son>=0){A.son+=dt;diz(r,Math.min(1,A.son/.5),A.sc);if(A.son>1.1)batir(r,A.x,A.y,(A.son-1.1)/1.5,A.sc,dt);if(A.son>2.6){A.z.group.remove(r.root);S.a=null;}}
  else if(A.h<=0&&(A.ha=(A.ha||0)-dt)<0){A.ha=.7;ringFx(A.x,A.y,0x54ffe0,1.0,1.25,.75,.06,.75);}
  if(A.son<0&&A.h<=0&&Math.random()<dt*14)PA.emit(A.x+(Math.random()-.5),.3+Math.random()*A.sc,A.y+(Math.random()-.5),0,.8+Math.random(),0,.7,.06,[.33,1,.88],-.3,.6,0);}
 if(!off){
  {const _k=killFX;killFX=function(e){if(S.gec&&S.gec===e)return;return _k.apply(this,arguments);};}
  /* bağışlanan patronun ganimeti: gecikmeli düşüşler dahil beş saniye yutulur */
  const yutar=()=>S.yut>0&&S.yz===Z&&!S.izin;
  {const _i=dropItem;dropItem=function(){if(yutar())return;return _i.apply(this,arguments);};}
  {const _g=dropGold;dropGold=function(){if(yutar())return;return _g.apply(this,arguments);};}
  {const _c=dropCur;dropCur=function(){if(yutar())return;return _c.apply(this,arguments);};}
  {const _m=dropMat;dropMat=function(){if(yutar())return;return _m.apply(this,arguments);};}
  {const _b=banner;banner=function(){if(yutar())return;return _b.apply(this,arguments);};}
  {const _w=w1Title;w1Title=function(){if(yutar())return;return _w.apply(this,arguments);};}
  ON.add('preHit',(e,s)=>{const d=S.d;if(!d||d.e!==e||d.t<1.5||!s||s.call||s.cosm||T9()-(d.sv||-9)<.4)return;d.sv=T9();d.vur++;if(d.vur>=2)d.bit=1;else{msg(`<b style="color:#ff9a6a">${T('Bir daha vurursan biter.','One more blow ends it.')}</b>`);shake(.2);}},40,'bag971');
  ON.add('kill',e=>{if(S.d&&S.d.e===e)kapat();},50,'bag971');
  ON.add('die',()=>{if(olur()){yardim();return true;}},-5,'bag971');
  ON.add('enemies',()=>{const d=S.d;if(d&&d.z===Z&&!d.e.dead){const k=Math.min(1,d.t/.55);diz(d.e.rig,k*k*(3-2*k),d.e.d.sc||1.6);}},-20,'bag971');
  XTICK.push(dt=>{if(S.err||!P||!Z||MODE!=='play')return;try{
   if(S.yut>0){S.yut-=dt;if(S.yz!==Z)S.yut=0;}
   if((S.ar-=dt)<0){S.ar=.3;if(Z.kind==='dungeon'&&on())for(const e of Z.enemies)if(e.boss&&!e.dead&&!e.kur971&&!e.summon)kur(e);if(P.bag971&&!S.hz&&P.hp<ST.maxHp*.6&&!S.v&&olur())hazirla();}
   if(S.v)tikV(dt);if(S.a)tikA(dt);
   else if(!P.dead&&P.hp>0&&P.hp<ST.maxHp*.24&&olur()&&yakin(P.x,P.z,8))yardim();
   if(S.y){const u=S.y.material.uniforms;u.t.value+=dt;if(S.d){u.k.value=Math.min(1.6,Math.max(0,S.d.t-.7)*1.6);u.s.value=.62+.22*Math.sin(S.d.t*3);}else{u.c.value+=dt/1.1;if(u.c.value>1.1){scene.remove(S.y);S.y=null;adAc();}}}
   const d=S.d;if(!d)return;const e=d.e;if(d.z!==Z||P.dead){e.diz971=0;kapat();return;}d.t+=dt;e.ail.stunned=.3;e.ail.ign=0;e.act=null;e.face+=angDiff(Math.atan2(P.x-e.x,P.z-e.z),e.face)*Math.min(1,dt*2);
   e.lm=e.lm2=9;e.lrf=0;if(e.lar)e.lar.r=99;if(e.bm){e.bm.mk=e.bm.rg=9;e.bm.p=1;}BOSS11.rain=9;PTR752.S.at=9;P.ifr=Math.max(P.ifr||0,.25);for(const o of Z.enemies)if(o!==e&&!o.dead&&!o.ally)o.ail.stunned=Math.max(o.ail.stunned||0,.4);
   if(Math.random()<dt*9)PA.emit(e.x+(Math.random()-.5)*1.4,.2+Math.random()*1.4,e.z+(Math.random()-.5),0,.6+Math.random(),0,1,.055,[1,.6,.25],-.2,.6,0);
   if(d.t>18&&!d.bit){d.bit=1;killEnemy(e,null,{dx:e.x-P.x||.1,dz:e.z-P.z||.1,over:.1,el:'phys'});}
  }catch(x){S.err=1;console.warn('971',x);}});}
 return{S,on,basla,bagisla,yardim,uygun};
})();
