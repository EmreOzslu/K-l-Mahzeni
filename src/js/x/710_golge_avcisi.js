/* 710 · V9-B01 · Gölge Avcısı oynanır. Yay + tuzak: 5 çekirdek beceri (Hızlı Ok, Çoklu Atış, Diken Tuzağı, Geri Takla, Ok Yağmuru) ilk 4 seviyede açılır.
   Sınıf kuralı: en çok 3 tuzak durur; patlayan tuzak yakalar (kısa sersem) ve yakındaki tuzakları zincirler.
   Yol 5. seviyede seçilir (30 yerine; 30'a dek yolun sayı bonusu yarım):
     Gölge Bıçağı: takladan sonra gölgede kalırsın, ilk vuruş kesin kritik; öldürürse takla hemen dolar.
     Tuzak Ustası: takla arkana tuzak bırakır, 5 tuzak durur, zincir iki kat uzağa gider.
   acik710(n): V9-B modüllerinin ortak kapatma anahtarı (?cNNN=0). Kapatma: ?c710=0 */
const acik710=(()=>{const q=new URLSearchParams(location.search),m={};return n=>m[n]!==undefined?m[n]:(m[n]=q.get('c'+n)!=='0');})();
const AVCI710=(()=>{
 const S={stealth:0,first:0,roll:0,chain:0};
 const me=()=>typeof P!=='undefined'&&P&&P.cls==='avci';
 if(acik710(710)){
  {const _cp=classPlayable406;classPlayable406=function(c){return c==='avci'||_cp.apply(this,arguments);};}
  SKILLS.a_tuzak.lvl=2;SKILLS.a_bicak.lvl=5;
  SKILLS.a_tuzak.d=T16('Yere tuzak kurar. Basanı yakalar ve çevresiyle patlar; yakındaki tuzakları da tetikler. En çok 3 tuzak durur.','Sets a trap that snares and bursts, setting off nearby traps. Up to 3 at once.');
  const A=PATHS.avci;
  A.a.d=T16('Takla seni 2 sn gölgeye alır: ilk vuruş kesin kritik. O vuruş öldürürse takla hemen dolar. Kritik çarpanı artar.','Rolling hides you for 2 s: your first hit always crits, and a kill refreshes the roll. More critical damage.');
  A.b.d=T16('Takla arkana tuzak bırakır. 5 tuzak durur, zincir iki kat uzağa gider. Alan ve hız artar.','Rolling drops a trap behind you. Holds 5 traps and chains twice as far. More area and speed.');
  A.a.n=T16('Gölge Bıçağı','Shadow Blade');A.b.n=T16('Tuzak Ustası','Trap Master');
  if(typeof SKILLS.a_hizli.d==='string')CLASSES.avci.sk.sort((x,y)=>SKILLS[x].lvl-SKILLS[y].lvl);
  const traps=()=>Z.allies.filter(a=>a.kind==='trap'&&!a.b710);
  const cap=()=>P.path==='b'?5:3;
  /* tuzak sınırı: yenisi kurulunca en eskisi sökülür */
  {const _aa=addAlly;addAlly=function(o){const r=_aa.apply(this,arguments);if(o&&o.kind==='trap'&&me()&&!o.net){const L=traps();while(L.length>cap()){const x=L.shift();x.t=0;killAlly(x);}}return r;};}
  {const _ka=killAlly;killAlly=function(a){const live=a&&a.kind==='trap'&&a.t>0&&a.arm<=0&&me()&&Z.allies.includes(a);const r=_ka.apply(this,arguments);if(live)burst(a);return r;};}
  function burst(a){
   const R0=(a.s.p.r||2.2)*1.15;
   for(const e of Z.enemies)if(!e.dead&&!e.boss&&dist(e.x,e.z,a.x,a.z)<R0+e.r)e.ail.stunned=Math.max(e.ail.stunned||0,e.rar>=2?.5:1.1);
   ringFx(a.x,a.z,0x9fe07a,.4,R0,.35);
   if(S.chain>5)return;S.chain++;
   const reach=P.path==='b'?7:3.5,zz=Z;let i=0;
   for(const b of traps()){if(b===a||dist(a.x,a.z,b.x,b.z)>reach)continue;
    after(.14*++i,()=>{if(Z!==zz||!Z.allies.includes(b))return;b.arm=0;killAlly(b);sfx('boom');sparks(b.x,.3,b.z,[[.8,.9,.6]],LOW?8:16,6,.4,.08,9);hitArea(b.x,b.z,b.s.p.r*Math.sqrt(b.s.area),b.s,1,{kb:4});});}
   after(.14*(i+1),()=>{S.chain=Math.max(0,S.chain-1);});
  }
  ON.add('roll',()=>{if(!me()||!inDungeon())return;
   if(P.path==='a'){S.stealth=2;S.first=1;smoke(P.x,.4,P.z,LOW?4:9,[.16,.12,.24],.7,1);}
   if(P.path==='b'&&S.roll<=0){S.roll=3;const s=skillInst('a_tuzak');addAlly({kind:'trap',x:P.x,z:P.z,t:12,arm:.35,s,r:.3});}
  },0,'avci710');
  ON.add('preHit',(e,s,C)=>{if(!S.first||!me()||S.stealth<=0||!s||!s.key||s.call)return;S.first=0;S.stealth=0;C.crit=1;C.m*=1.5;S.mark=e;flashFx(e.x,1.1,e.z,0x9a60ff,1.6,.2);},0,'avci710');
  ON.add('kill',e=>{if(S.mark===e){S.mark=null;P.rollCd=0;P.mp=Math.min(ST.maxMp,P.mp+12);}},0,'avci710');
  /* gölgedeyken uzaktaki düşman nişan alamaz: vuruş %60 ıskalar */
  ON.add('hurt',d=>{if(S.stealth>0&&me()&&P.path==='a'&&chance(.6)){dmgNum(P.x,P.z,T16('Gölge','Shadow'),'evade',false,1);return 0;}},50,'avci710');
  XTICK.push(dt=>{if(S.stealth>0)S.stealth-=dt;if(S.roll>0)S.roll-=dt;});
 }
 return{S,me};
})();
/* Erken yol: Avcı ve Kan Rahibi yolunu 5. seviyede seçer; 30. seviyeye dek yolun sayı bonusu yarım. */
const YOL710=(()=>{
 const C=c=>(c==='avci'&&acik710(710))||(c==='rahip'&&acik710(711));
 const early=()=>P&&C(P.cls)&&P.lvl>=5&&P.lvl<30;
 {const _ph=pathHTML;pathHTML=function(){if(!P||!C(P.cls)||P.lvl>=30)return _ph.apply(this,arguments);
   if(P.lvl<5)return _ph.apply(this,arguments).replace('30.','5.').replace(/level 30/i,'level 5');
   const l=P.lvl;P.lvl=30;let h;try{h=_ph.apply(this,arguments);}finally{P.lvl=l;}return h.replace(String(60000),String(2000*l));};}
 XSTAT.push(add=>{if(!early()||!P.path)return;const p=PATHS[P.cls][P.path];if(p)for(const k in p.st)add(k,-p.st[k]/2);});
 let t=0;
 function ask(){const L=PATHS[P.cls];P.yol710=1;
  modal(`<div class="rcw"><h3>${T16('Yolunu seç','Choose your path')}</h3><p class="xnote">${T16('Dövüşün buna göre değişir. Sonra altınla değiştirebilirsin.','This changes how you fight. You can switch later for gold.')}</p><div class="xpw">${['a','b'].map(k=>`<div class="xpc2" style="--pc:#${L[k].c.toString(16).padStart(6,'0')}"><div class="xpo"></div><b>${esc(L[k].n)}</b><small>${esc(L[k].d)}</small><button class="btn pri" data-yol710="${k}">${T16('Bu yolu seç','Take this path')}</button></div>`).join('')}</div></div>`);
  document.querySelectorAll('[data-yol710]').forEach(b=>b.onclick=()=>{P.path=b.dataset.yol710;calcStats();sfx('myth');modalClose();banner(PATHS[P.cls][P.path].n,T16('Yeni bir güç uyandı','A new power wakes'));save();});}
 XTICK.push(dt=>{t-=dt;if(t>0)return;t=1.5;if(MODE!=='play'||!early()||P.path||P.yol710||P.dead)return;
  if(Z.kind!=='town'&&Z.enemies.some(e=>!e.dead&&e.aggro&&dist(e.x,e.z,P.x,P.z)<14))return;if(document.querySelector('.modal')||$('#rcO')&&!$('#rcO').classList.contains('hide')||typeof BT77!=='undefined'&&BT77.on)return;ask();});
 return{ask,early};
})();
