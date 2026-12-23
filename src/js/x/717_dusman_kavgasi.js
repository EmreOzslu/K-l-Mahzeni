/* 717 · V9-B08 · Birbirine düşman iki grup. 11–50 arası her üç katta en az bir oda.
     Seni görmezler, birbirlerine diş gösterirler. Taş atarsan kavga başlar; bir tarafa vurursan o taraf sana döner, öbürü dövüşmeyi sürdürür.
     Aralarına girersen ikisi de sana döner. Sağ kalanlar yaralı kalır. Hedef seçimi tek küçük sarmada (pickTarget, hitTarget). Kapatma: ?c717=0 */
const KVG717=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(717);
 const melee=t=>{const d=ENEMY[t];return d&&!d.soy716&&['melee','flank','slammer','leaper','charger'].includes(d.ai);};
 /* 11'den başlayan her üçlüde bir kat; elle kurulu 5'li katlara denk gelmez */
 const isF=(ff,act)=>{if(ff<11||ff>50||ff%5===0)return false;const g=Math.floor((ff-11)/3),b=11+g*3,L=[b,b+1,b+2].filter(f=>f<=50&&f%5);return L[(g*5+act*3)%L.length]===ff;};
 function setup(z){const L=z.rooms.filter(r=>r!==z.rooms[0]&&r!==z.exitRoom&&r.w>=8&&r.h>=7).sort((a,b)=>b.w*b.h-a.w*a.h),r=L[Math.min(L.length-1,((z.seed||1)>>>2)%3)]||z.rooms[z.rooms.length>>1];if(!r||r===z.rooms[0])return;
  const cx=r.x+r.w/2,cz=r.y+r.h/2;
  for(const e of z.enemies)if(!e.dead&&!e.boss&&!e.k716&&!e.lord&&dist(e.x,e.z,cx,cz)<Math.max(r.w,r.h)/2+2){z.group.remove(e.rig.root);e.dead=9;e.gone717=1;}
  z.enemies=z.enemies.filter(e=>!e.gone717);
  const M=ACTS[z.act].mobs.filter(melee),h=(z.seed||1)>>>5,A=M[h%M.length],B=M[(h+1+(h>>3)%(M.length-1))%M.length];if(!A||!B||A===B)return;
  const K={z,x:cx,q:cz,st:0,t:0,S:[[],[]],n:[ENEMY[A].n,ENEMY[B].n]},hor=r.w>=r.h,n=4+Math.min(2,Math.floor((z.ff||0)/20));
  [[A,-1],[B,1]].forEach(([t,s],si)=>{for(let i=0;i<n;i++){const o=(i-(n-1)/2)*1.1,x=cx+(hor?s*2.6:o),q=cz+(hor?o:s*2.6),p=freeSpot(z,x,q),e=spawnEnemy(z,t,p.x,p.z,i===0?1:0,{hpMul:1.15});if(!e)continue;e.kv717=K;e.sd717=si;e.tm.al=1e9;e.tm.w=1e9;e.tm.wa=null;e.face=Math.atan2(cx-p.x,cz-p.z);K.S[si].push(e);}});
  z.kv717=K;
  const st=freeSpot(z,cx+(hor?0:1)*4.6,cz+(hor?1:0)*4.6);z.inter.push({kind:'tas717',x:st.x,z:st.z,r:2.2,label:T('Taş at · kavgayı başlat','Throw a stone · start the fight'),g:null,get hidden(){return K.st!==0;},act(){if(K.st)return;sfx('arrow');const v=K.S[0].find(e=>!e.dead);if(v)sparks(v.x,1.4,v.z,[[.8,.7,.5]],6,2,.3,.08);fight(K);msg(`<b style="color:#e8d0a0">${K.n[0]} ${T('döndü ve karşısındakini suçladı.','turned and blamed the other side.')}</b>`);}});}
 function fight(K){if(K.st)return;K.st=1;sfx('roar');for(const s of K.S)for(const e of s)if(!e.dead)e.aggro=true;}
 function unite(K){K.st=3;for(const s of K.S)for(const e of s)if(!e.dead){e.kv717=null;e.aggro=true;e.tm.al=0;e.tm.w=0;}}
 /* hedef: karşı taraf; oyuncuya kızgınsa oyuncu */
 {const _p=pickTarget;pickTarget=function(e,d){const K=e.kv717;if(!K||K.st!==1||e.an717)return _p(e,d);let b=e.tg717;if(!b||b.dead||(e.tt717=(e.tt717||0)-1)<0){b=null;let m=1e9;for(const o of K.S[1-e.sd717])if(!o.dead){const q=dist(o.x,o.z,e.x,e.z);if(q<m){m=q;b=o;}}e.tg717=b;e.tt717=40;}return b?[b,dist(b.x,b.z,e.x,e.z)]:_p(e,d);};}
 {const _h=hitTarget;hitTarget=function(e,t,dmg,el){if(!t||!t.kv717||t===P)return _h(e,t,dmg,el);wound(e,t,dmg);};}
 function wound(e,t,dmg){if(t.dead)return;t.hp-=dmg*1.6;t.flash=.08;t.hurt=1;sparks(t.x,1,t.z,[[.7,.2,.15]],LOW?2:4,2,.3,.08);if(dist(t.x,t.z,P.x,P.z)<14&&chance(.5))sfx('hit');if(t.hp<=0){t.xpm=(t.xpm||1)*.35;killEnemy(t);}}
 ON.add('hit',e=>{const K=e&&e.kv717;if(!K)return;if(K.st===0)fight(K);for(const o of K.S[e.sd717])o.an717=1;},0,'kavga717');
 XTICK.push(dt=>{const z=Z,K=z&&z.kv717;if(!AK||!K||K.st>=2||!(dt>0))return;const d=dist(P.x,P.z,K.x,K.q);
  if(K.st===0){if(!K.said&&d<12&&losClear(P.x,P.z,K.x,K.q)){K.said=1;msg(`<b style="color:#e8d0a0">${K.n[0]} · ${K.n[1]}</b> ${T('birbirine diş gösteriyor. Seni fark etmediler.','are baring teeth at each other. They have not noticed you.')}`);sfx('growl');}
   if((K.t-=dt)<=0){K.t=.25;for(const s of K.S)for(const e of s){if(e.dead)continue;if(e.aggro){fight(K);return;}if(dist(e.x,e.z,P.x,P.z)<2.6){unite(K);msg(`<b style="color:#ff9070">${T('Aralarına girdin. İkisi de sana döndü.','You stepped between them. Both turned on you.')}</b>`);return;}}
    if(chance(.12)){const s=K.S[RI(0,1)],e=s[RI(0,s.length-1)];if(e&&!e.dead&&!e.act)enemyAct(e,e.rig.kind==='beast'?'bite':'claw',.6);}for(const s of K.S)for(const e of s)if(e.act&&!e.aggro){e.actT+=.25;if(e.actT>=e.actDur)e.act=null;}}
   return;}
  /* özel saldırılar (slam) da karşı tarafa işler */
  if((K.t-=dt)<=0){K.t=.5;const a=K.S[0].filter(e=>!e.dead),b=K.S[1].filter(e=>!e.dead);
   for(const s of [a,b])for(const e of s)if(e.d.ai==='slammer'&&e.act==='slam'&&e.tg717&&!e.tg717.dead&&dist(e.x,e.z,e.tg717.x,e.tg717.z)<2.6)wound(e,e.tg717,e.dmg*.5);
   if(!a.length||!b.length){K.st=2;const w=a.length?a:b,won=a.length?0:1;for(const e of w){e.kv717=null;const hot=e.an717||dist(e.x,e.z,P.x,P.z)<9;e.aggro=!!hot;e.tm.al=.3;e.tm.w=0;}
    if(w.length&&d<18)msg(`<b style="color:#e8d0a0">${K.n[won]}</b> ${T('ayakta kaldı, ama yaralı.','still stand, but wounded.')}`);}}});
 ON.add('floor',()=>{const z=Z;if(!AK||!z||z.kind!=='dungeon'||!realFloor(z)||z.boss||z.train||z.pvp||z.hand557||z.prolog10||(z.el713&&!z.ds767)||guestNet())return;if(isF(z.ff||z.floor,z.act))try{setup(z);}catch(e){console.warn('717',e);}},-50,'kavga717');
 return{isF,fight,unite,setup};
})();
