/* 724 · V9-B15 · Miras: Tek Can karakteri ölünce geriye tek iz bırakır; aynı cihazdaki sonraki karakter onu taşır. Güç değil, oynayış değiştirir (artısı kadar eksisi var):
     Yara   seni öldüren tür bu karakteri tanır: ilk karşılaşmada bir an donar, sonra sana sert vurur.
     Yemin  can iksiri yarım doldurur, kalan yarısı çevrendekileri donduran bir kırağı olur.
     Ad     öldüğü katta mezarı durur; diz çökersen hayaleti o kat boyunca yanında dövüşür. Mezar bir kez açılır, kale iki adı birlikte söyler.
   Kayıt: aygıt localStorage km_miras724 (alınmamış iz), karakter P.miras724. Kapatma: ?c724=0 */
const MIR724=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(724),K='km_miras724';PERSIST.push('miras724');
 const oku=()=>{try{const m=JSON.parse(localStorage.getItem(K)||'null');return m&&typeof m==='object'&&typeof m.ad==='string'&&['yara','yemin','ad'].includes(m.iz)?m:null;}catch(e){return null;}};
 const yaz=m=>{try{m?localStorage.setItem(K,JSON.stringify(m)):localStorage.removeItem(K);}catch(e){}};
 const TUR=k=>(ENEMY[k]&&ENEMY[k].n)||T('mahzen','the crypt');
 const IZ={yara:{n:T('Yara','The scar'),d:m=>T(`${TUR(m.kt)} seni tanır: ilk karşılaşmada 1,5 sn donar, sonra sana %20 sert vurur.`,`${TUR(m.kt)} know you: they freeze for 1.5 s at first sight, then hit you 20% harder.`)},
  yemin:{n:T('Yemin','The oath'),d:()=>T('Can iksirin yarım doldurur. Kalanı çevrendekileri 1,2 sn donduran kırağı olur.','Life potions heal half. The rest bursts as frost that stuns those near you for 1.2 s.')},
  ad:{n:T('Ad','The name'),d:m=>T(`${m.f}. katta ${m.ad} adına bir mezar. Diz çökersen hayaleti o kat yanında dövüşür.`,`A grave for ${m.ad} on floor ${m.f}. Kneel, and the ghost fights beside you for that floor.`)}};
 let last=null;
 ON.add('hurt',(d,src)=>{if(src&&src.t&&P&&P.hc)last=src.t;const m=P&&P.miras724;if(AK&&m&&m.iz==='yara'&&src&&src.t===m.kt)return d*1.2;return undefined;},5,'miras724');
 /* ölen karakter izini seçer */
 function birak(p,f,kt){const m={ad:String(p.name||'').slice(0,24),cls:p.cls,lvl:p.lvl,f:clamp(f||1,1,50),kt:kt||'zombie',iz:'ad',t:Date.now()};yaz(m);
  modal(`<div class="rcw iki719"><small>${T('Tek Can · miras','One Life · legacy')}</small><h3>${esc(m.ad)} ${T('ne bıraksın?','leaves what behind?')}</h3><p>${T('Bu cihazda açacağın sonraki karakter bu izi taşır.','The next character on this device carries this trace.')}</p><div class="iki719s">${Object.keys(IZ).map(k=>`<button class="iki719o" data-m724="${k}"><b>${IZ[k].n}</b><small>${esc(IZ[k].d(m))}</small></button>`).join('')}</div></div>`,o=>o.querySelectorAll('[data-m724]').forEach(b=>b.onclick=()=>{m.iz=b.dataset.m724;yaz(m);modalClose();msg(`<b style="color:#d8c8a0">${IZ[m.iz].n}</b> · ${T('sonraki karakterini bekliyor','waits for your next character')}`);}));return m;}
 function al(p){const m=oku();if(!m||p.miras724||p.name===m.ad&&p.hcDead)return;yaz(null);p.miras724=m;p.miras724.gor=0;
  const w=()=>{if(P!==p)return;if(DLG.on||document.querySelector('.modal')||MODE!=='play'){after(1.5,w);return;}modal(`<div class="rcw"><small>${T('Miras','Legacy')}</small><h3>${esc(m.ad)} · ${IZ[m.iz].n}</h3><p class="xnote">${esc(IZ[m.iz].d(m))}</p><div class="row" style="justify-content:center;gap:8px"><button class="btn pri" data-a724="1">${T('Taşıyorum','I carry it')}</button><button class="btn" data-a724="0">${T('Bırak gitsin','Let it go')}</button></div></div>`,o=>o.querySelectorAll('[data-a724]').forEach(b=>b.onclick=()=>{if(b.dataset.a724==='0')p.miras724=null;modalClose();save();}));};after(6,w);}
 if(AK){
  let hs=null,hp0=null;XTICK.push(()=>{if(!P)return;if(P!==hp0){hp0=P;hs=P.hcDead;return;}if(P.hc&&P.hcDead&&!hs){hs=P.hcDead;const f=Z&&Z.floor||P.maxFloor||1,p=P,kt=last;after(2.4,()=>{const x=document.querySelector('[data-hcx]');const go=()=>birak(p,f,kt);if(x){const o=x.onclick;x.onclick=function(){o&&o.apply(this,arguments);setTimeout(go,250);};}else go();});}});
  {const _sg=startGame;startGame=function(p,fresh){const r=_sg.apply(this,arguments);if(fresh&&p)try{al(p);}catch(e){console.warn('724',e);}return r;};}
  {const _fl=flask;flask=function(i){const m=P&&P.miras724;if(!m||m.iz!=='yemin'||i!==0)return _fl.apply(this,arguments);const n=P.fl[0],h=P.hp,o0=P.hot,a0=P.hotA;const r=_fl.apply(this,arguments);if(P.fl[0]<n){const g=P.hp-h;if(g>0)P.hp=h+g*.5;if(P.hot>0&&(P.hot!==o0||P.hotA!==a0))P.hotA*=.5;if(inDungeon()){ringFx(P.x,P.z,0xa0d8ff,.4,4,.45);sfx('ice');frostBurst(P.x,.4,P.z,1.6);for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<4+e.r)e.ail.stunned=Math.max(e.ail.stunned||0,e.boss?.3:1.2);}}return r;};}
  let tt=0;XTICK.push(dt=>{const m=P&&P.miras724;if(!m||m.iz!=='yara'||(tt-=dt)>0||!inDungeon())return;tt=.25;for(const e of Z.enemies)if(!e.dead&&e.t===m.kt&&!e.ta724&&e.aggro&&dist(e.x,e.z,P.x,P.z)<7){e.ta724=1;if(!e.boss)e.ail.stunned=Math.max(e.ail.stunned||0,1.5);dmgNum(e.x,e.z,T('Tanıdı','Knows you'),'evade',false,1);}});
  ON.add('floor',()=>{const m=P.miras724,z=Z;if(!m||m.iz!=='ad'||m.gor||!z||z.kind!=='dungeon'||!realFloor(z)||guestNet()||z.floor!==m.f&&!(z.floor>m.f)||z.boss)return;const L=z.rooms.filter(q=>q!==z.rooms[0]&&q!==z.exitRoom&&q.w>4),q=L.length&&randIn(z,L[(z.seed||3)%L.length],1.5);if(!q)return;
   const g=new THREE.Group();g.position.set(q.x,0,q.z);const b=RG.box;g.add(new THREE.Mesh(KIR718.paint([[b,0,.08,.6,.9,.16,1.7,0x3a3028],[b,0,.65,-.35,.8,1.3,.18,0x5c564e],[b,0,.9,-.25,.1,.6,.04,0x9a8a60],[b,0,1,-.25,.4,.1,.04,0x9a8a60],[b,.5,.2,-.1,.1,.35,.1,0xd8cba8]]),KIR718.mt()));z.group.add(g);
   z.inter.push({kind:'mezar724',x:q.x,z:q.z,r:1.7,g,label:m.ad+' · '+T('mezar','grave'),act(){if(this.used)return;this.used=true;m.gor=1;sfx('bell');smoke(q.x,.8,q.z,8,[.3,.4,.5]);const a=addAlly({kind:'minion',mk:'skelW',x:q.x,z:q.z,t:1e6});if(a){try{Z.group.remove(a.rig.root);disposeRig(a.rig);a.rig=buildRig({hero:1,cls:m.cls,rig:'hum',col:0x8fb0c8,skin:0x9fc0d0,eye:0xc0f0ff,cloak:0x6a90a8,wpn:'sword'});a.rig.root.position.set(q.x,0,q.z);Z.group.add(a.rig.root);}catch(e){}a.max=a.hp=ST.maxHp*.8;a.ad724=m.ad;}
    say(m.ad,[T('Buraya kadar gelmiştim. Gerisini birlikte yürüyelim.','This is as far as I got. Let us walk the rest together.')],'#9fd0e8');save();}});},-86,'miras724');
  if(typeof HALK721!=='undefined'){const _g=HALK721.greet;/* kale iki adı birlikte söyler */HALK721.ek=n=>{const m=P&&P.miras724;return m&&m.iz==='ad'&&chance(.25)?`${P.name}… ${T('Yürüyüşün','You walk like')} ${m.ad} ${T('gibi. Onu da böyle uğurlamıştık.','. We saw them off the same way.')}`:null;};}
 }
 return{K,IZ,oku,yaz,birak,al};
})();
