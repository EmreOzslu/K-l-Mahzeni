/* 932 · Canlı siper: zayıf bir düşmanı ensesinden yakalar, önünde tutarsın. Önden gelen ok ve vuruş ona saplanır; sonra sürünün üstüne fırlatırsın.
   Yakalanan: sıradan düşman ya da canı yarının altına inmiş mavi düşman; patron, bekçi, dev, hayalet yakalanmaz. 6 sn tutulur, sonra silkinip kaçar.
   Tutarken %20 yavaşsın. Yeniden basmak, saldırmak ya da takla atmak fırlatır. Çarptığı yerde herkes savrulur ve sersemler, atılan kendi canının çoğunu yitirir.
   Bekleme 7 sn. Kapatma: ?c932=0 */
const SIPER932=(()=>{
 const H=HAMLE930,S={d:0,e:null,t:0,b:0,engel:0,sal:0,ac:0},SURE=6;/* d: 0 boş · 1 tutuyor · 2 havada */
 let SR=null;
 const zayif=e=>H.uygun(e)&&!e.boss&&!e.lord&&!e.guard&&!e.mapBoss&&!(e.shieldT>0)&&(e.rar===0||e.rar===1&&e.hp<e.max*.5)&&(e.d.sc||1)<=1.25&&e.rig&&!['golem','wraith'].includes(e.d.rig)&&!e.rig.float;
 function bul(){let b=null,m=9;const fx=Math.sin(P.face),fz=Math.cos(P.face);for(const e of Z.enemies){if(!zayif(e))continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d>2.7+e.r)continue;const k=d-(dx*fx+dz*fz)/(d||1)*.9;if(k<m){m=k;b=e;}}return b;}
 function yakala(){const e=bul();if(!e)return false;S.e=e;S.d=1;S.t=0;S.b=0;S.engel=0;S.zn=Z;S.ac=INP.hold[0]||INP.mDown||INP.auto0?0:1;S.x0=e.x;S.z0=e.z;e.act=null;e.onAct=null;e.dc930=null;e.ch622=null;e.tut932=1;P.face=Math.atan2(e.x-P.x,e.z-P.z);P.busy=Math.max(P.busy,.25);sfx('growl');sfx('flesh');shake(.14);ringFx(e.x,e.z,0xd8b890,.2,1.2,.25);H.rozet(T16('Siperin çırpınıyor','Your shield is struggling'),SURE,'#d08a5a');
  H.bir('siper','Önden gelen her şey ona saplanır. Yine bas ya da saldır: sürünün üstüne fırlat.','Everything from the front hits it. Press again or attack to hurl it into the pack.');return true;}
 const yer=()=>[P.x+Math.sin(P.face)*.82,P.z+Math.cos(P.face)*.82];
 /* siper bir darbeyi yer; ölürse elinde kalmaz */
 function ye(d){const e=S.e;if(!e||e.dead)return;e.hp-=d;e.flash=.1;S.sal=.22;S.engel++;blood(e.x,1.1,e.z,LOW?3:7);sparks(e.x,1.2,e.z,[[.8,.6,.4]],LOW?2:5,3,.3,.07);sfx('flesh');shake(.08);if(e.hp<=0){e.hp=1;const n=S.engel;birak();killEnemy(e,null,{dx:Math.sin(P.face),dz:Math.cos(P.face),over:.6,el:'phys',big:1});msg(T16(`Siperin parçalandı. ${n} darbe yedi.`,`Your shield fell apart after ${n} hits.`));}}
 function birak(){const e=S.e;S.e=null;S.d=0;if(e){e.tut932=0;e.rig.root.position.y=0;e.rig.body.rotation.x=0;}H.rozet('');H.bitti(M);}
 function firlat(){const e=S.e;if(S.d!==1||!e||e.dead){if(S.d)birak();return false;}const t=(()=>{let b=null,m=99;const fx=Math.sin(P.face),fz=Math.cos(P.face);for(const u of Z.enemies){if(u===e||!H.uygun(u))continue;const dx=u.x-P.x,dz=u.z-P.z,d=Math.hypot(dx,dz);if(d>11||d<1||(dx*fx+dz*fz)/d<.72||!losClear(P.x,P.z,u.x,u.z))continue;let k=0;for(const o of Z.enemies)if(o!==e&&H.uygun(o)&&dist(o.x,o.z,u.x,u.z)<2.4)k++;const q=d-k*1.8;if(q<m){m=q;b=u;}}return b;})();
  if(t)P.face=Math.atan2(t.x-P.x,t.z-P.z);const L=t?dist(t.x,t.z,P.x,P.z):8;S.d=2;S.t=0;S.a=P.face;S.sp=17;S.vy=Math.min(6.2,1.6+L*.42);S.y=.55;S.yol=0;S.vur=new Set([e]);P.busy=Math.max(P.busy,.3);sfx('leap');sfx('swing');shake(.2);rumble(.6,.4,120);H.rozet('');if(!SR)SR=new H.Serit(18,'serit932');SR.renk(0xc86a4a);SR.gen=.34;SR.om=.26;return true;}
 /* yere ya da sürüye çarpış */
 function carp(duvar){const e=S.e,x=e.x,z=e.z,s=H.vs();S.e=null;S.d=0;e.tut932=0;e.rig.root.position.y=0;e.rig.body.rotation.x=0;e.rig.yaw.rotation.z=0;H.bitti(M);sfx('slam');sfx('gib');shake(.5);hitstop(.07);rumble(.8,.9,200);ringFx(x,z,0xd8b890,.3,3,.4);impactDecal(TEX.crack,x,z,3.2,0xffffff,.85,9);smoke(x,.2,z,LOW?4:10,[.26,.22,.19],.8,1);if(typeof KG800!=='undefined')KG800.iz(x,z,2.8,2.8,0,3,1,0);
  let n=0;for(const u of Z.enemies.slice()){if(u===e||!H.uygun(u)||dist(u.x,u.z,x,z)>2.7+u.r)continue;n++;dealHit(u,s,2.1,{fx:x-Math.sin(S.a)*.6,fz:z-Math.cos(S.a)*.6,kb:8,noLuck:n>2});if(!u.dead)u.ail.stunned=Math.max(u.ail.stunned||0,u.boss||u.lord?.4:1.5);}breakAt(x,z,1.3);
  const v=e.max*(duvar?.75:.6);if(!e.dead){e.hp-=v;dmgNum(x,z,Math.round(v),'phys',true);e.ail.stunned=Math.max(e.ail.stunned||0,1.6);if(e.hp<=0)killEnemy(e,s,{dx:Math.sin(S.a),dz:Math.cos(S.a),over:.8,el:'phys',big:1});}
  if(n>=3){slowmo(.32);inv5Toast(T16('LOBUT','BOWLED OVER'),T16(`${n} düşman yıkıldı`,`${n} enemies down`),'#e0b080','tst5k');}}
 /* ok ve vuruş */
 ON.add('hurt',(d,src,el,kind)=>{if(S.d!==1||!S.e)return;const sx=src?src.x:null;if(src===S.e)return 0;const on=sx==null?kind==='proj':Math.abs(angDiff(Math.atan2(sx-P.x,src.z-P.z),P.face))<1.25;if(!on)return;ye(d*(kind==='aoe'?.5:1));return kind==='aoe'?d*.4:0;},30,'siper932');
 ON.add('roll',()=>{if(S.d===1)firlat();},0,'siper932');
 {const _us=useSkill;useSkill=function(i){if(S.d&&P&&!P.dead){if(S.d===1&&S.ac&&S.t>.3)firlat();return false;}return _us.apply(this,arguments);};}
 const M=H.ekle({k:'siper',no:932,cd:7,ad:['Canlı siper','Living shield'],ad2:['Üstlerine fırlat','Hurl it'],d:['Zayıf bir düşmanı yakala, önünde tut, sonra sürüye fırlat.','Grab a weak enemy, hold it in front of you, then hurl it into the pack.'],
  ikon:'<path d="M24 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM13 19h22l5 9-4 3-4-6v8l4 12h-5l-7-11-7 11h-5l4-12v-8l-4 6-4-3z"/>',ikon2:'<path d="M31 5a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM14 17l13-1 8 7 9-1v5H33l-5-4-4 8 7 5-2 9h-5l1-7-9-6-7 9-4-3 8-12 4-7-5 1-4 6-4-3z"/>',
  hazir:()=>!!bul(),neden:()=>T16('Tutacak kadar yakında zayıf bir düşman yok','No weak enemy within reach'),aktif:()=>S.d===1,kullan(){return S.d===1?firlat():S.d?false:yakala();},
  sifirla(){const e=S.e;if(e){e.tut932=0;if(e.rig)e.rig.root.position.y=0;}S.e=null;S.d=0;if(SR)SR.sil();}});
 H.tik('932',(dt,y)=>{if(SR)SR.tik(dt);const e=S.e;if(!S.d)return;if(!e||e.dead||Z!==S.zn||P.dead||NET.on){if(e&&!e.dead){e.tut932=0;e.rig.root.position.y=0;}S.e=null;S.d=0;H.rozet('');H.bitti(M);return;}
  S.t+=dt;S.sal=Math.max(0,S.sal-dt);if(!(INP.hold[0]||INP.mDown||INP.auto0))S.ac=1;
  if(S.d===1){H.S.hiz*=.8;const k=Math.min(1,S.t*7);H.kol('L',[-.10,.02,1],[.10,.10,1],k);H.bel(-.18*k,0);
   /* gelen mermi gövdeye saplanır */for(let i=PROJ.length-1;i>=0;i--){const p=PROJ[i];if(p.own==='p')continue;const dx=p.x-P.x,dz=p.z-P.z,d=Math.hypot(dx,dz);if(d>1.75||d>.5&&(dx*Math.sin(P.face)+dz*Math.cos(P.face))/d<.25)continue;killProj(i);ye(p.dmg||1);if(S.d!==1)return;}
   if(S.t>=SURE){const a=P.face;birak();e.ail.stunned=.5;e.kb[0]+=Math.sin(a)*7;e.kb[1]+=Math.cos(a)*7;msg(T16('Elinden kurtuldu.','It broke free.'));}return;}
  });
 /* konum: düşman güncellemesinden sonra yazılır, itme ve yapay zekâ onu elinden alamaz */
 ON.add('enemies',dt=>{const e=S.e;if(!S.d||!e||e.dead)return;const r=e.rig;e.act=null;e.kb[0]=e.kb[1]=0;e.ail.stunned=Math.max(e.ail.stunned||0,.12);e.ail.stunB=0;e.aggro=true;
  if(S.d===1){const[x,z]=yer(),k=Math.min(1,S.t*8),q=S.sal>0?Math.sin(S.sal*70)*.07:0;e.x=S.x0+(x-S.x0)*k+q*Math.cos(P.face);e.z=S.z0+(z-S.z0)*k-q*Math.sin(P.face);e.face=P.face+Math.sin(S.t*7)*.14;const Y=(gY10(e.x,e.z)||0)+.20*k;r.root.position.set(e.x,Y,e.z);r.yaw.rotation.y=e.face;
   if(!(r.gm&&gmEnemy(e,dt,3)))animRig(r,dt,{spd:4.2,act:null,actT:0,actDur:1,hurt:S.sal>0?.8:.15,T});if(r.armL){const s=Math.sin(S.t*17);r.armL.rotation.x=-2.3+s*.5;r.armR.rotation.x=-2.3-s*.5;r.armL.rotation.z=.5;r.armR.rotation.z=-.5;if(r.head)r.head.rotation.x=-.35;}return;}
  /* uçuş */const st=S.sp*dt,ux=Math.sin(S.a),uz=Math.cos(S.a),n=Math.max(1,Math.ceil(st/.25));let duvar=0,degdi=0;S.vy-=17*dt;S.y+=S.vy*dt;for(let i=0;i<n&&!degdi;i++){const X=e.x+ux*st/n,K=e.z+uz*st/n;if(blocked(X,K,.25)){duvar=1;break;}e.x=X;e.z=K;S.yol+=st/n;for(const u of Z.enemies)if(u!==e&&H.uygun(u)&&S.y<1.5&&dist(u.x,u.z,X,K)<.75+u.r){degdi=1;break;}}
  const g=gY10(e.x,e.z)||0;r.root.position.set(e.x,g+Math.max(0,S.y),e.z);r.yaw.rotation.y=S.a;r.body.rotation.x=Math.min(1.5,S.t*9)+S.t*5;SR.ekle(e.x,g+S.y+.8,e.z);if(chance(.5))blood(e.x,S.y+.6,e.z,2);if(duvar||degdi||S.y<=0||S.yol>13)carp(duvar);},-60,'siper932');
 return {S,yakala,firlat,M,bul,zayif};
})();
