/* ===== ARENA39 · Alfa 1.5 · çok oyunculu kararlılık =====
   1) Hayalet "Rakip" düşmanları: arena bölgesi netReady olduğundan oda sahibinin PvP vuruş vekili (ENEMY.pvpd)
      netOnSpawn'da nid alıp 'sp' ile misafire GERÇEK düşman olarak gidiyordu. Vekil rakibin konumunu izlediği için
      misafirin üstüne yapışık bir zombi doğuyor, her raunt/gizlenmede yeniden gönderiliyordu. Vekil artık yalnız yereldir
      (nid yok → ne 'sp' ne de 'es' anlık görüntüsüne girer); eski sürümden gelen 'sp' pvpd mesajı yok sayılır, sızmış kopya temizlenir.
   2) Başkasının vuruşu bizde oynuyordu: netSkill uzak beceriyi P'yi geçici olarak uzak oyuncunun yerine koyup oynatır,
      ama arc/line/circle gibi arketipler asıl işi after() ile gecikmeli yapar; gecikme dolduğunda P geri dönmüş olduğundan
      savrulma yayı, ses, sarsıntı ve hitstop yerel oyuncuda çıkıyordu. Gecikmeli geri çağrılar artık aynı kozmetik bağlamda
      (uzak oyuncunun güncel konumu, NET.cosm) çalışır; uzak vuruş yerelde hitstop yapmaz, sarsıntı çeyreğe iner. */
let COSM39=null;
{const _ns=netSkill;netSkill=function(m){const r=m&&NET.remote[m.i];const pc=COSM39;COSM39=r?{id:m.i,x:r.x,z:r.z,f:m.f}:null;try{return _ns.apply(this,arguments);}finally{COSM39=pc;}};}
{const _af=after;after=function(t,fn){if(NET.cosm&&COSM39&&typeof fn==='function'){const c=COSM39,f0=fn;
  fn=function(){const r=NET.remote[c.id];const sx=P.x,sz=P.z,sf=P.face,wc=NET.cosm,pc=COSM39;P.x=r?r.x:c.x;P.z=r?r.z:c.z;P.face=c.f;NET.cosm=true;COSM39=c;
   try{return f0.apply(this,arguments);}finally{NET.cosm=wc;COSM39=pc;P.x=sx;P.z=sz;P.face=sf;}};}
 return _af.call(this,t,fn);};}
{const _hs=hitstop;hitstop=function(t){if(NET.cosm)return;return _hs.apply(this,arguments);};}
{const _sh=shake;shake=function(a){if(NET.cosm)a*=.25;return _sh.call(this,a);};}
/* vekil yalnız yerel: nid yok */
{const _no=netOnSpawn;netOnSpawn=function(z,e){if(e&&e.t==='pvpd'){e.nid=null;return;}return _no.apply(this,arguments);};}
/* eski sürüm oda sahibinden gelen vekil kopyası */
{const _nr=netRecv;netRecv=function(p,m){if(m&&m.k==='sp'&&m.t==='pvpd')return;return _nr.apply(this,arguments);};}
/* sızmış kopyaları sessizce kaldır (yalnız arenada, ucuz: düşman listesi arenada 0–3) */
XTICK.push(()=>{if(!Z||!Z.pvp||!Z.enemies)return;for(const e of Z.enemies){if(e.dead||e.pvp!=null||e.t!=='pvpd')continue;e.dead=3.9;e.hp=0;if(e.bar)e.bar.visible=false;if(e.rig)e.rig.root.visible=false;}});
/* 60 FPS: mobil HUD yerleşimi yarım saniyede bir getComputedStyle + getBoundingClientRect ile zorunlu stil/yerleşim
   hesaplatıyordu (çağrı başına birkaç ms → periyodik takılma). Ekran boyutu/kip değişmedikçe tam yerleşim 3 sn'de bir;
   hudLayout (panel, yönelim, yeniden boyut) her zaman tam yerleşim ister. */
let LMF39=1;
{const _lm=layoutMobileHud10;let k0='',t0=0;layoutMobileHud10=function(){const now=performance.now();const k=innerWidth+'x'+innerHeight+HMODE+(document.body.classList.contains('mob')?1:0);
  if(!LMF39&&k===k0&&now-t0<3000){PT10.last=now;return;}LMF39=0;k0=k;t0=now;PT10.last=now;return _lm.apply(this,arguments);};}
{const _hl=hudLayout;hudLayout=function(){LMF39=1;return _hl.apply(this,arguments);};}
addEventListener('resize',()=>{LMF39=1;},{passive:true});
