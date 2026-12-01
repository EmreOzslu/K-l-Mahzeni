/* ================= DALGA 3: dikeylik (okçu balkonları, çatlak zemin) · sırlar · build kimliği/sinerji · oyun sonu (mühürler, sezon kuralı, rekorlar) ================= */
PERSIST.push('rec');
/* --- 3) Dikeylik --- */
function w3Ledge(z,r){let s=edgeSpot(z,r);if(!s){const q=randIn(z,r,1.2);if(!q)return;s={x:q.x,z:q.z,nx:0,nz:1};}const M=propMats();const lx=s.x-s.nx*.1,ly=s.z-s.nz*.1;const g=new THREE.Group();g.position.set(lx,0,ly);g.rotation.y=Math.atan2(s.nx,s.nz);
 mesh(RG.box,M.stoneD,g,0,.7,-.1,2.2,1.4,1.3);mesh(RG.box,M.stone||M.stoneD,g,0,1.45,-.1,2.4,.12,1.5);for(const k of[-1,0,1])mesh(RG.cyl,M.metal,g,k*1,1.75,.55,.04,.5,.04);mesh(RG.box,M.metal,g,0,1.98,.55,2.2,.04,.04);z.group.add(g);
 const t=(ACTS[z.act].mobs.find(m=>ENEMY[m]&&ENEMY[m].ai==='ranged'))||pick(ACTS[z.act].mobs);const e=spawnEnemy(z,t,lx,ly,1,{});if(e){e.ledge=1.45;e.spd=0;e.name='Balkon Nişancısı';e.max*=1.3;e.hp=e.max;}}
function w3Crack(z){const r=pick(z.rooms.filter(q=>q!==z.rooms[0]&&q!==z.exitRoom));if(!r)return;const p=randIn(z,r,1.5);if(!p)return;const rn=new THREE.Mesh(FXG.plane,propMats().rune.clone());rn.material.color.setHex(0x8a6a4a);rn.material.opacity=.5;rn.rotation.x=-Math.PI/2;rn.position.set(p.x,.03,p.z);rn.scale.setScalar(1.8);z.group.add(rn);decal(TEX.scorch,p.x,p.z,2.2,0x000000,.8,9999);
 inter(z,p.x,p.z,'w3crack','Çatlak Zemin · atla: bir kat aşağı',0x8a6a4a,function(){if(Z.mid&&!Z.mid.dead){msg('Önce Bölüm Muhafızını yen');return;}if(Z.exitIt&&Z.exitIt.hidden){Z.exitIt.hidden=false;}shake(.6);smoke(P.x,.3,P.z,20,[.3,.25,.2],1.4,1);sfx('break');msg('Zemin çöktü — aşağı düşüyorsun');after(.5,()=>{try{descend();}catch(e){}});},g=>{});}
/* --- 5) Sırlar --- */
function w3Secrets(z){z.w3s={n:0,f:0};const rs=shuffle(z.rooms.filter(q=>q!==z.rooms[0])).slice(0,(z.ff||1)>=10?3:2);
 for(const r of rs){let s=edgeSpot(z,r);if(!s){const q=randIn(z,r,1);if(!q)continue;s={x:q.x,z:q.z,nx:0,nz:1};}const x=s.x-s.nx*.15,y=s.z-s.nz*.15;z.w3s.n++;const g0=new THREE.Group();
  const it=inter(z,x,y,'w3secret','',0x3fe0cc,function(){if(this.used)return;this.used=true;this.hidden=true;Z.w3s.f++;smoke(this.x,1,this.z,18,[.35,.3,.26],1.2,1);shake(.3);sfx('break');sfx('unlock');
   bigMsg('SIR BULUNDU · '+Z.w3s.f+'/'+Z.w3s.n,'#3fe0cc');const x2=this.x+s.nx*.9,y2=this.z+s.nz*.9;const k=RI(0,2);if(k===0)dropItem(makeGear(Z.alvl+2,chance(.35)?4:3),x2,y2);else if(k===1){addChest(Z,x2,y2,false);}else{w1Lore();dropGold(Math.round(R(50,110)*(1+Z.alvl*.5)),x2,y2);}
   if(this.g)this.g.visible=false;X3();P.rec=P.rec||{};P.rec.sec=(P.rec.sec||0)+1;save();},g=>{const m=mesh(RG.box,mkMat(0x3fe0cc,{e:0x3fe0cc,ei:.9,nomap:1}),g,0,.9,0,.9,1.2,.08);m.material.transparent=true;m.material.opacity=.0;g.userData.w3m=m;});
  it.g.rotation.y=Math.atan2(s.nx,s.nz);it.w3=1;}}
XTICK.push(dt=>{if(!Z||!Z.inter||!P)return;for(const it of Z.inter){if(!it.w3||it.used)continue;const d=dist(it.x,it.z,P.x,P.z);const m=it.g&&it.g.userData.w3m;if(m)m.material.opacity=d<5?(.12+Math.sin(T*4)*.08)*(1-d/5)+.05:.02;it.label=d<3.2?'Çatlak Duvar · kır':'';}});
{const _ef3=enterFloor;enterFloor=function(f,s){const b=Z;_ef3(f,s);if(Z===b||!Z||guestNet()||!realFloor(Z))return;try{for(const r of Z.rooms)if(r!==Z.rooms[0]&&(r.w||0)>=7&&(r.h||0)>=7&&chance(.45))w3Ledge(Z,r);if(!Z.boss&&!Z.mid&&(Z.ff||0)>=4&&chance(.35))w3Crack(Z);w3Secrets(Z);w3Seal(Z);}catch(e){console.warn('w3',e);}};}
XTICK.push(()=>{if(!Z||!Z.enemies)return;for(const e of Z.enemies)if(e.ledge&&!e.dead&&e.rig){e.rig.root.position.y=e.ledge;}});
/* xhud: sırlar */
{const _xh=xhud;xhud=function(dt){_xh(dt);const el=$('#xhud');if(!el||!Z||!Z.w3s||!Z.w3s.n)return;const t='✦ Sır '+Z.w3s.f+'/'+Z.w3s.n+(Z.w3seal?' · '+Z.w3seal.n:'');let ex=el.querySelector('.xsec');if(!ex){el.insertAdjacentHTML('beforeend',`<span class="xc x2 xsec" style="color:#3fe0cc"></span>`);ex=el.querySelector('.xsec');}if(ex.textContent!==t)ex.textContent=t;};}
/* --- 9) Build kimliği: etiket sinerjileri --- */
const W3SYN=[
 {k:'area',min:3,n:'Yıkım Ustası',d:'+%25 alan, +%15 hasar',st:{areaP:25,allMore:15}},
 {k:'projectile',min:3,n:'Ok Yağmuru',d:'+%20 hasar, +%10 saldırı hızı',st:{allMore:20,aspd:10}},
 {k:'melee',min:2,n:'Çelik Fırtına',d:'+%20 hasar, +%2 can çalma',st:{allMore:20,leech:2}},
 {k:'spell',min:3,n:'Büyü Dokumacısı',d:'+%15 bekleme azalma, +%15 hasar',st:{cdr:15,allMore:15}},
 {k:'minion',min:2,n:'Ordu Komutanı',d:'+%25 hasar, +%10 can',st:{allMore:25,lifeP:10}},
 {k:'curse',min:1,with:'dot',n:'Çürüme Ayini',d:'Lanet + süreli hasar: +%30 hasar',st:{allMore:30}},
 {k:'chain',min:2,n:'Zincir Hükümdarı',d:'+%25 hasar, +%10 kritik şansı',st:{allMore:25,crit:10}},
 {k:'warcry',min:1,with:'melee',n:'Savaş Borazanı',d:'+%15 zırh ve direnç, +%10 hasar',st:{allRes:15,allMore:10}}];
function w3Active(){if(!P||!P.load)return[];const tags={};for(const k of P.load){const s=k&&SKILLS[k];if(!s||!s.tags)continue;for(const t of s.tags)tags[t]=(tags[t]||0)+1;}return W3SYN.filter(x=>(tags[x.k]||0)>=x.min&&(!x.with||tags[x.with]));}
let W3SIG='';XSTAT.push(add=>{const L=w3Active();for(const x of L)for(const k in x.st)add(k,x.st[k]);const sig=L.map(x=>x.n).join(',');if(sig!==W3SIG){const nw=L.filter(x=>!W3SIG.includes(x.n));W3SIG=sig;if(nw.length&&MODE==='play')after(.3,()=>{banner('Build Kimliği: '+nw.map(x=>x.n).join(' + '),nw.map(x=>x.d).join(' · '));sfx('smart');});}});
/* beceri panelinde göster */
{const _sh=skillsHTML;skillsHTML=function(){const L=w3Active();const all=W3SYN.map(x=>`<div style="padding:3px 0;opacity:${L.includes(x)?1:.42}"><b style="color:${L.includes(x)?'#ffc050':'#a19380'}">${L.includes(x)?'◆':'◇'} ${x.n}</b> <span style="font-size:.85em">— ${x.min}× ${x.k}${x.with?' + '+x.with:''}: ${x.d}</span></div>`).join('');return _sh()+`<div class="w3syn" style="margin-top:10px;padding:8px 10px;border:1px solid #5a4528;border-radius:8px;background:#140c08"><div style="font-family:Cinzel,serif;color:#ffc050;margin-bottom:4px">BUILD KİMLİĞİ · etiket sinerjileri</div>${all}</div>`;};}
/* --- 11) Oyun sonu: mühürler (risk/ödül), haftalık sezon kuralı, rekorlar --- */
const SEALS=[
 {n:'Hız Mührü',d:'Düşmanlar %30 hızlı · ganimet +%50',f(e){e.spd=(e.spd||1)*1.3;},drop:1.5},
 {n:'Kan Mührü',d:'Düşmanlar %40 dayanıklı · tecrübe +%60',f(e){e.max*=1.4;e.hp=e.max;},xp:1.6},
 {n:'Kalabalık Mührü',d:'Her sürüye +1 düşman · altın +%80',f(e,z){if(!e.summon&&!e.boss&&chance(.35)){const fp=freeSpot(z,e.x+R(-1,1),e.z+R(-1,1));const c=spawnEnemy(z,e.t,fp.x,fp.z,1,{});if(c)c.summon=1;}},gold:1.8},
 {n:'Cam Top Mührü',d:'İkimiz de %50 fazla hasar alırız · nadirlik +%60',f(e){e.dmg*=1.5;},rare:1.6,glass:1}];
function w3Seal(z){if((z.ff||0)<8||z.boss||z.mid||!chance(.4))return;const p=randIn(z,z.rooms[0],1.5);if(!p)return;
 inter(z,p.x,p.z,'w3seal','Mühür Taşı · risk al, ödül kazan',0xb070ff,function(){if(Z.w3seal){msg('Bu katta zaten mühür var: '+Z.w3seal.n);return;}const ch=shuffle(SEALS.slice()).slice(0,3);
  modal(`<div class="rcbox" style="max-width:520px"><h3 style="font-family:Cinzel,serif;color:#d0a0ff">Mühür Taşı</h3><p style="color:#a19380">Bu katı bir mühürle zorlaştır. Ödül de büyür.</p>${ch.map((s,i)=>`<button data-sl="${i}" style="display:block;width:100%;margin:6px 0;padding:10px;text-align:left;background:#1a0f22;border:1px solid #6a4a8a;border-radius:8px;color:#eadfc8"><b style="color:#d0a0ff">${s.n}</b><br><span style="font-size:.9em">${s.d}</span></button>`).join('')}<button data-sl="x" style="margin-top:6px;padding:8px 14px;background:#222;border:1px solid #555;border-radius:8px;color:#ccc">Vazgeç</button></div>`,
   o=>o.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{modalClose();if(b.dataset.sl==='x')return;const s=ch[+b.dataset.sl];Z.w3seal=s;for(const e of Z.enemies)if(!e.dead&&!e.boss)try{s.f(e,Z);}catch(_){}banner(s.n,s.d);sfx('phase');ringFx(P.x,P.z,0xb070ff,.3,8,.8);}));});}
{const _dl=dropLoot;dropLoot=function(x,z,rar,b){_dl.apply(this,arguments);const s=Z&&Z.w3seal;if(s&&(s.drop||s.rare)&&chance(((s.drop||s.rare)-1)*.5))_dl.apply(this,arguments);};}
{const _dg3=dropGold;dropGold=function(n,x,z){const s=Z&&Z.w3seal;return _dg3(s&&s.gold?Math.round(n*s.gold):n,x,z);};}
{const _eh3=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){const s=Z&&Z.w3seal;return _eh3(src,s&&s.glass?dmg*1.5:dmg,el,kind);};}
XSTAT.push(add=>{const s=Z&&Z.w3seal;if(s&&s.glass)add('allMore',50);if(s&&s.xp)add('xp',(s.xp-1)*100);});
/* haftalık sezon kuralı */
const SEASON=[
 {n:'Kızıl Hafta',d:'Elitler %30 dayanıklı ama 2 kat ganimet düşürür'},
 {n:'Altın Yağmuru Haftası',d:'Her öldürmede %3 şansla altın yağmuru'},
 {n:'Kül Fırtınası Haftası',d:'Her 25 öldürmede yakına kül yıldırımı iner, düşmanları vurur'},
 {n:'Cam Kemik Haftası',d:'Herkes %25 daha fazla hasar verir ve alır'}];
const SEAS=SEASON[Math.floor((Date.now()/864e5+3)/7)%SEASON.length];let W3SK=0;
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);if(e&&SEAS===SEASON[0]&&rar>=2&&!(o&&o.boss)){e.max*=1.3;e.hp=e.max;e.w3dbl=1;}return e;};}
{const _ks=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_ks(e,s,i);if(!e||w||!inDungeon())return;try{
 if(e.w3dbl&&!e.summon)dropLoot(e.x,e.z,e.rar);
 if(SEAS===SEASON[1]&&chance(.03)){for(let k=0;k<5;k++)dropGold(Math.round(R(4,10)*(1+Z.alvl*.3)),e.x+R(-1.5,1.5),e.z+R(-1.5,1.5));sfx('coins');}
 if(SEAS===SEASON[2]&&++W3SK%25===0){const s2=uS();const L=Z.enemies.filter(o=>!o.dead&&dist(o.x,o.z,P.x,P.z)<9);for(const o of L.slice(0,6)){boltFx([new THREE.Vector3(o.x,8,o.z),new THREE.Vector3(o.x,0,o.z)],0x9fe8ff,2);if(s2)dealHit(o,Object.assign({},s2,{call:1}),2,{kb:3});}sfx('zap');shake(.3);}
 /* rekorlar */
 X3();P.rec=P.rec||{};P.rec.kills=(P.rec.kills||0)+1;if(e.boss){P.rec.boss=(P.rec.boss||0)+1;}}catch(_){} };}
{const _eh4=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){return _eh4(src,SEAS===SEASON[3]?dmg*1.25:dmg,el,kind);};}
XSTAT.push(add=>{if(SEAS===SEASON[3])add('allMore',25);});
{const _efr=enterFloor;enterFloor=function(f,s){_efr(f,s);try{if(Z&&Z.kind==='dungeon'&&Z.floor){X3();P.rec=P.rec||{};const k='t'+(P.tier||0);P.rec[k]=Math.max(P.rec[k]||0,Z.floor);}}catch(e){}};}
/* sezonu bir kez duyur */
{let told=0;XTICK.push(()=>{if(told||MODE!=='play'||!P)return;told=1;after(4,()=>msg(`<b style="color:#ffc050">Bu haftanın sezon kuralı · ${SEAS.n}</b>: ${SEAS.d}`));});}
SYSL.push(['🏆','Oyun Sonu',`Mühür Taşları (8. kattan sonra): katı bir mühürle zorlaştır, ganimeti büyüt. Haftalık sezon kuralı: <b>${SEAS.n}</b> — ${SEAS.d}. Sırlar: çatlak duvarlar parlar, kır. Balkon nişancıları yukarıdan atar. Çatlak zeminden bir kat aşağı atlanabilir. Beceri panelinde Build Kimliği sinerjileri.`,null]);
