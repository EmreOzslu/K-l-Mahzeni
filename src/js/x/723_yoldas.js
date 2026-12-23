/* 723 · V9-B14 · Yoldaş artık kaybedilebilir. Canı bitince yere düşer: 20 sn içinde yanında 2,5 sn durursan kalkar. Kalkmazsa ya da onu bırakıp gidersen o katta kalır;
   aynı kata ya da daha derine inince bulup geri alabilirsin. Çantan dolunca eşyayı o taşır (8 yer): kaybolursa yük de kaybolur, bulunca geri gelir.
   Her yoldaşın kendi hamlesi var: canın %35'in altına inince 45 sn'de bir kullanır. Takılmaz: köşede kalınca senin ayak izini izler.
   Kayıt: P.yol723={c:[yük],kayip:{k,f}}. Kapatma: ?c723=0 */
const YOL723=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(723);PERSIST.push('yol723');const CAP=8;
 const R0=()=>{const r=P.yol723||(P.yol723={});r.c=r.c||[];return r;},nm=k=>(MERCS[k]||{}).n||k;
 const A=()=>Z&&Z.allies&&Z.allies.find(a=>a.merc);
 let D=null;/* yerde yatan */
 const IZ=new Float32Array(80);let iN=0,iT=0;
 const HAM={dora:[T('Kalkan duvarı','Shield wall'),a=>{for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<6&&!e.boss){const d=dist(e.x,e.z,a.x,a.z)||1;e.ail.stunned=Math.max(e.ail.stunned||0,1.2);moveEnt(e,(a.x-e.x)/d*1.6,(a.z-e.z)/d*1.6,e.r);}ringFx(a.x,a.z,0xffb060,.4,5,.5);P.ifr=Math.max(P.ifr||0,.8);}],
  lem:[T('Son dua','Last prayer'),a=>{P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.3);P.ail={chill:0,frozen:0,ign:0,ignD:0,shock:0};ringFx(P.x,P.z,0x7ae07a,.3,3,.6);sfx('drink');}],
  fen:[T('Örtü atışı','Covering fire'),a=>{const s=uS();let i=0;for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<9&&i<6){const q=e;after(.09*i++,()=>{if(q.dead)return;boltFx&&sparks(q.x,1,q.z,[[.9,.8,.5]],5,3,.3,.06);dealHit(q,Object.assign({},s,{call:1}),.8,{fx:a.x,fz:a.z,kb:5});});}sfx('arrow');}],
  kuzgun:[T('Yer değiştirme','Trade places'),a=>{const x=P.x,z=P.z;P.x=a.x;P.z=a.z;a.x=x;a.z=z;smoke(P.x,.5,P.z,6,[.1,.1,.16]);smoke(x,.5,z,6,[.1,.1,.16]);P.ifr=Math.max(P.ifr||0,.6);sfx('evade');}],
  tamar:[T('Uyku sisi','Sleeping mist'),a=>{for(const e of Z.enemies)if(!e.dead&&!e.boss&&dist(e.x,e.z,P.x,P.z)<5)e.ail.stunned=Math.max(e.ail.stunned||0,2);smoke(P.x,.4,P.z,10,[.2,.4,.15]);sfx('slime');}],
  oz:[T('Kemik perde','Bone screen'),a=>{for(let i=0;i<3;i++){const p=freeSpot(Z,P.x+Math.sin(i*2.1)*1.6,P.z+Math.cos(i*2.1)*1.6);addAlly({kind:'minion',mk:'skelW',x:p.x,z:p.z,t:10});}sfx('summon');}]};
 let cd=0;
 function down(a){const i=Z.allies.indexOf(a);if(i>=0)Z.allies.splice(i,1);D={a,z:Z,t:20,up:0};a.act=null;if(a.rig){a.rig.root.rotation.x=-1.35;a.rig.root.position.y=.18;}sfx('hurt');msg(`<b style="color:#ff9a7a">${nm(a.merc)}</b> ${T('yere düştü · yanında dur, kaldır','is down · stand close to lift them')}`);}
 function lose(why){const a=D.a,k=a.merc;const z=D.z;if(a.rig&&a.rig.root.parent)a.rig.root.parent.remove(a.rig.root);D=null;const r=R0();if(P.merc===k){P.merc=null;r.kayip={k,f:z.floor||1};}msg(`<b style="color:#ff7a5a">${nm(k)}</b> ${z.floor}. ${T('katta kaldı','floor: left behind')}${r.c.length?` · ${r.c.length} ${T('eşyan onda','of your items with them')}`:''}`);save();}
 if(AK){
  {const _ka=killAlly;killAlly=function(a){if(a&&a.merc&&a.hp<=0&&!a.son723&&inDungeon()&&!guestNet()&&realFloor(Z)&&!D){down(a);return;}return _ka.apply(this,arguments);};}
  XTICK.push(dt=>{if(MODE!=='play'||!P)return;
   if(D){if(Z!==D.z){lose();return;}const a=D.a;D.t-=dt;const n=!P.dead&&dist(P.x,P.z,a.x,a.z)<1.9;if(n){D.up+=dt;if((D.pt=(D.pt||0)-dt)<=0){D.pt=.5;ringFx(a.x,a.z,0x9fe07a,.3,1.6,.4);}}else D.up=Math.max(0,D.up-dt*.5);
    if(D.up>=2.5){a.hp=a.max*.5;a.t=1e9;a.cd=1;a.gone40=0;/* 40_dyz düşeni listeden siler */if(a.rig){a.rig.root.rotation.x=0;a.rig.root.position.y=0;}Z.allies.push(a);D=null;sfx('buff');say(nm(a.merc),[T('Kalktım. Borç yazdım.','I am up. I owe you one.')],'#9fe07a');}
    else if(D.t<=0||P.dead)lose();return;}
   const a=inDungeon()&&A();if(!a)return;
   if((iT-=dt)<=0){iT=.25;const j=(iN%40)*2,q=((iN+39)%40)*2;if(iN===0||dist(IZ[q],IZ[q+1],P.x,P.z)>.8){IZ[j]=P.x;IZ[j+1]=P.z;iN++;}
    const d=dist(a.x,a.z,P.x,P.z),e=nearestEnemy(a.x,a.z,10);const mv=dist(a.x,a.z,a.px723||0,a.pz723||0);a.px723=a.x;a.pz723=a.z;const want=e?dist(e.x,e.z,a.x,a.z)>(a.mk==='skelM'?6.2:2):d>3;a.tk723=want&&!a.act&&mv<.12?(a.tk723||0)+.25:Math.max(0,(a.tk723||0)-.12);
    if(a.tk723>1){/* ayak izinde görünen en yeni noktaya yürü; yoksa en yakınına geç */
     let best=-1;for(let k=0;k<Math.min(40,iN);k++){const m=((iN-1-k)%40)*2;if(dist(IZ[m],IZ[m+1],a.x,a.z)<9&&losClear(a.x,a.z,IZ[m],IZ[m+1])){best=m;break;}}
     if(best>=0&&a.tk723<=2.5){a.gx=IZ[best];a.gz=IZ[best+1];a.gt=1.2;}else if(a.tk723>2.5){a.gt=0;const p=freeSpot(Z,P.x-1.2,P.z-1);a.x=p.x;a.z=p.z;a.tk723=0;}}}
   if(a.gt>0){a.gt-=dt;const d=dist(a.gx,a.gz,a.x,a.z);if(d>.3)moveEnt(a,(a.gx-a.x)/d*4.4*dt,(a.gz-a.z)/d*4.4*dt,a.r||.3);else a.gt=0;}
   if(cd>0)cd-=dt;else if(!P.dead&&P.hp<ST.maxHp*.35&&HAM[a.merc]){cd=45;const h=HAM[a.merc];try{h[1](a);}catch(e){console.warn('723',e);}banner(h[0],nm(a.merc));}});
  /* yük */
  {const _pk=pickup;pickup=function(o){if(o&&o.kind==='item'&&o.it&&o.it.kind!=='charm'&&invCnt()>=INV_MAX&&A()&&R0().c.length<CAP){const i=Z.ground.indexOf(o);if(i<0)return false;const r=R0();removeGround(i);r.c.push(o.it);sfx('pick');msg(`${esc(o.it.name||o.it.base||'')} · ${nm(P.merc)} ${T('taşıyor','carries it')} (${r.c.length}/${CAP})`);return true;}return _pk.apply(this,arguments);};}
  let tt=0;XTICK.push(dt=>{if((tt-=dt)>0)return;tt=1.5;if(!P||Z!==TOWN||!P.merc)return;const r=R0();if(r.c.length&&invCnt()<INV_MAX){let n=0;while(r.c.length&&invCnt()<INV_MAX){P.inv.push(r.c.shift());n++;}msg(`${nm(P.merc)} ${n} ${T('eşya bıraktı','items handed over')}`);save();}});
  ON.add('floor',()=>{const z=Z;cd=8;iN=0;if(!z||z.kind!=='dungeon'||!realFloor(z)||guestNet()||z.boss)return;const y=R0().kayip;if(!y||(z.floor||0)<y.f||!MERCS[y.k])return;const rm=z.rooms.filter(q=>q!==z.rooms[0]&&q!==z.exitRoom&&q.w>4),q=rm.length&&randIn(z,rm[(z.seed||7)%rm.length],1.5);if(!q)return;
   const m=MERCS[y.k],g=new THREE.Group();g.position.set(q.x,0,q.z);try{const rg=buildRig({hero:1,cls:'merc',rig:'hum',col:m.col,skin:0xc89a78,eye:0x222222,cloak:m.col});rg.root.position.y=-.35;g.add(rg.root);}catch(e){}z.group.add(g);for(let i=0;i<2;i++){const p=freeSpot(z,q.x+(i?2:-2),q.z+1);spawnEnemy(z,pick(ACTS[z.act].mobs),p.x,p.z,2,{});}
   after(3,()=>{if(Z===z)msg(`<b style="color:#e8c8a0">${nm(y.k)}</b> ${T('bu katta bir yerde.','is somewhere on this floor.')}`);});
   z.inter.push({kind:'yol723',x:q.x,z:q.z,r:1.7,g,label:nm(y.k)+' · '+T('kayıp yoldaş','lost companion'),act(){if(this.used)return;this.used=true;z.group.remove(g);R0().kayip=null;P.merc=y.k;mercSpawn();sfx('buff');say(nm(y.k),[R0().c.length?T('Geldin. Yükün de burada, birini bile satmadım.','You came. Your load is here too, I sold none of it.'):T('Geldin. Ben gelmezdim.','You came. I would not have.')],'#9fe07a');save();}});},-88,'yol723');
  {const _h=XP.tav.html;XP.tav.html=function(){const r=R0();return _h.apply(this,arguments)+(r.kayip?`<p class="xnote" style="color:#ff9a7a">${nm(r.kayip.k)}: ${r.kayip.f}. ${T('katta kayıp. O kata ya da daha derine inip bul.','floor, lost. Go that deep to find them.')}</p>`:'')+(r.c.length?`<p class="xnote">${T('Yoldaşın taşıdığı','Carried by your companion')}: ${r.c.length}/${CAP}</p>`:'')+`<p class="xnote">${T('Hamleler','Signature moves')}: ${Object.keys(MERCS).filter(k=>HAM[k]).map(k=>`${nm(k)}: ${HAM[k][0]}`).join(' · ')}</p>`;};}
 }
 return{rec:R0,down,HAM,get D(){return D;},set cd(v){cd=v;},CAP};
})();
