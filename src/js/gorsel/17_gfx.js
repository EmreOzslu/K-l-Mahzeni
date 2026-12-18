/* ================= GRAFİK 5 + MEKANİK 5 ================= */
/* ---------- G1: karakterlere prosedürel dokular ---------- */
const CHTEX={};
function chTex(kind){if(CHTEX[kind])return CHTEX[kind];const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');const rnd=mulberry(kind.length*977+31);
 const base=(v)=>{g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(0,0,S,S);};const noise=(a,sz)=>{for(let i=0;i<S*S/(sz*sz)*1.2;i++){const v=Math.floor(rnd()*a*2-a);g.fillStyle=v>0?`rgba(255,255,255,${v/255})`:`rgba(0,0,0,${-v/255})`;g.fillRect(rnd()*S,rnd()*S,sz,sz);}};
 if(kind==='cloth'){base(205);for(let y=0;y<S;y+=3){g.fillStyle=`rgba(0,0,0,${.08+rnd()*.06})`;g.fillRect(0,y,S,1);}for(let x=0;x<S;x+=3){g.fillStyle=`rgba(255,255,255,${.04+rnd()*.05})`;g.fillRect(x,0,1,S);}noise(26,2);for(let i=0;i<6;i++){g.strokeStyle='rgba(0,0,0,.18)';g.setLineDash([3,3]);g.beginPath();const y=rnd()*S;g.moveTo(0,y);g.lineTo(S,y+rnd()*6-3);g.stroke();}g.setLineDash([]);}
 else if(kind==='leather'){base(190);noise(34,3);for(let i=0;i<140;i++){g.strokeStyle=`rgba(0,0,0,${.06+rnd()*.12})`;g.lineWidth=1;g.beginPath();const x=rnd()*S,y=rnd()*S;g.moveTo(x,y);g.quadraticCurveTo(x+rnd()*10-5,y+rnd()*10-5,x+rnd()*14-7,y+rnd()*14-7);g.stroke();}g.strokeStyle='rgba(40,25,15,.45)';g.setLineDash([4,3]);g.strokeRect(6,6,S-12,S-12);g.setLineDash([]);}
 else if(kind==='metal'){const gr=g.createLinearGradient(0,0,S,S);gr.addColorStop(0,'#e8e8e8');gr.addColorStop(.5,'#b8b8b8');gr.addColorStop(1,'#dadada');g.fillStyle=gr;g.fillRect(0,0,S,S);for(let y=0;y<S;y++){g.fillStyle=`rgba(${rnd()<.5?0:255},${0},${0},0)`;g.fillStyle=`rgba(255,255,255,${rnd()*.08})`;g.fillRect(0,y,S,1);}
  for(let i=0;i<40;i++){g.strokeStyle=`rgba(0,0,0,${.15+rnd()*.25})`;g.lineWidth=rnd()*1.2+.3;g.beginPath();const x=rnd()*S,y=rnd()*S;g.moveTo(x,y);g.lineTo(x+rnd()*24-12,y+rnd()*8-4);g.stroke();}
  for(const[x,y]of[[10,10],[S-10,10],[10,S-10],[S-10,S-10],[S/2,10],[S/2,S-10]]){g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.arc(x+1,y+1,4,0,7);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(x,y,3.2,0,7);g.fill();}g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.strokeRect(3,3,S-6,S-6);}
 else if(kind==='chain'){base(170);for(let y=0;y<S;y+=8)for(let x=(y/8%2)*4;x<S;x+=8){g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=1.6;g.beginPath();g.ellipse(x,y,3.6,3,0,0,7);g.stroke();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=.8;g.beginPath();g.arc(x-.6,y-.6,2.4,3.4,5.2);g.stroke();}}
 else if(kind==='skin'){base(222);noise(10,2);for(let i=0;i<30;i++){g.fillStyle=`rgba(160,60,50,${rnd()*.05})`;g.beginPath();g.arc(rnd()*S,rnd()*S,rnd()*14+4,0,7);g.fill();}}
 else if(kind==='bone'){base(215);noise(30,2);for(let i=0;i<24;i++){g.strokeStyle=`rgba(60,40,20,${.15+rnd()*.2})`;g.lineWidth=rnd()*1.4+.4;g.beginPath();const x=rnd()*S,y=rnd()*S;g.moveTo(x,y);for(let k=0;k<4;k++)g.lineTo(x+rnd()*30-15,y+rnd()*30-15);g.stroke();}}
 else if(kind==='fur'){base(180);for(let i=0;i<900;i++){g.strokeStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()<.5?0:255},0)`;g.strokeStyle=rnd()<.5?`rgba(0,0,0,${rnd()*.25})`:`rgba(255,255,255,${rnd()*.2})`;g.lineWidth=1;const x=rnd()*S,y=rnd()*S;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd()*3-1.5,y+rnd()*7+2);g.stroke();}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.5,1.5);if(renderer.capabilities)t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return CHTEX[kind]=t;}
function texKind(hex,o){if(o.skin!=null&&hex===o.skin)return o.rig==='skel'?'bone':'skin';if(hex===0x241a14)return'leather';if(o.cloak!=null&&hex===o.cloak)return'cloth';if(o.helm!=null&&hex===o.helm)return'metal';if(o.pads!=null&&hex===o.pads)return'metal';if(o.gloves!=null&&hex===o.gloves)return'leather';if(o.boots!=null&&(hex===o.boots))return'leather';if(o.beltC!=null&&hex===o.beltC)return'leather';
 if(hex===o.col){if(o.rig==='skel')return'bone';if(o.rig==='beast')return'fur';if(o.rig==='golem')return'metal';if(o.rig==='hum')return o.pads!=null?'chain':'cloth';return'leather';}return null;}
{const _br=buildRig;buildRig=function(o){const r=_br(o);if(LOW)return r;try{const seen=new Map();r.root.traverse(m=>{const mt=m.material;if(!mt||Array.isArray(mt)||!mt.color||mt.isMeshBasicMaterial||mt.transparent)return;if(seen.has(mt)){m.material=seen.get(mt);return;}const k=texKind(mt.color.getHex(),o);if(!k){seen.set(mt,mt);return;}const nm=mt.clone();nm.map=chTex(k);if(nm.isMeshStandardMaterial){nm.roughness=k==='metal'?.35:k==='chain'?.5:k==='leather'?.7:.9;nm.metalness=k==='metal'||k==='chain'?.75:0;nm.bumpMap=chTex(k);nm.bumpScale=.015;}nm.needsUpdate=true;seen.set(mt,nm);m.material=nm;});}catch(e){}return r;};}
/* ---------- G2: dış hat (inverted hull) — oyuncu, parti, elit, patron ---------- */
const OLM={};function olMat(c){return OLM[c]||(OLM[c]=new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide}));}
function outline(rig,col,th){if(!rig||rig.ol===col)return;rig.ol=col;const add=[];rig.root.traverse(m=>{if(m.isMesh&&!m.userData.ol&&m.geometry&&m.material&&!m.material.transparent&&!m.material.isMeshBasicMaterial&&m.parent)add.push(m);});
 for(const m of add){const h=new THREE.Mesh(m.geometry,olMat(col));h.userData.ol=1;h.scale.setScalar(1+(th||.07)/Math.max(.1,Math.cbrt(Math.abs(m.scale.x*m.scale.y*m.scale.z))||1)*.0+(th||.07));h.renderOrder=-1;m.add(h);}}
XTICK.push(dt=>{if(LOW)return;if(P.rig)outline(P.rig,0x0a0604,.07);for(const k in NET.remote){const r=NET.remote[k];if(r.rig)outline(r.rig,0x0a2a3a,.07);}if(!Z||!Z.enemies)return;for(const e of Z.enemies){if(e.dead||!e.rig||e.olDone)continue;if(e.boss){outline(e.rig,0x5a0808,.08);e.olDone=1;}else if(e.champ){outline(e.rig,0x6a1000,.08);e.olDone=1;}else if(e.rar>=2){outline(e.rig,0x4a3a00,.06);e.olDone=1;}}});
/* ---------- G3: oyuncu feneri (Diablo tarzı sıcak ışık halesi) ---------- */
const LANT=new THREE.PointLight(0xffb070,0,9,1.6);scene.add(LANT);
XTICK.push(dt=>{if(!P.rig){LANT.intensity=0;return;}const dk=inDungeon()?(Z.act===1?1.6:1.05):.55;
 // Titremeyen fener, kare hızından bağımsız geçiş. Tepeye çıkınca gövdenin içine girmez.
 LANT.intensity=lerp(LANT.intensity,dk,1-Math.exp(-6.3*dt));
 const terrain=typeof gY10==='function'&&Z?gY10(P.x,P.z):0;
 LANT.position.set(P.x,2.4+terrain,P.z);LANT.distance=Z&&Z.act===1&&inDungeon()?11:9;});
/* ---------- G4: bölge renk derecelendirmesi + film greni ---------- */
const GRADE=[ 'contrast(1.1) saturate(1.08) sepia(.08)','contrast(1.14) saturate(.9) hue-rotate(-6deg)','contrast(1.06) saturate(1.15)','contrast(1.12) saturate(1.2) sepia(.12)','contrast(1.1) saturate(.95) hue-rotate(8deg)'];
let GRD='';XTICK.push(dt=>{const f=SET.q==='low'?'':Z===TOWN?'contrast(1.06) saturate(1.05) sepia(.06)':inDungeon()?GRADE[Z.act]||'':'';if(f!==GRD){GRD=f;renderer.domElement.style.filter=f;}});
(function(){const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');const id=g.createImageData(160,160);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=22;}g.putImageData(id,0,0);const el=document.createElement('div');el.id='grain';el.style.backgroundImage=`url(${c.toDataURL()})`;document.body.appendChild(el);})();
/* ---------- G5: metal yansımaları (ortam haritası) ---------- */
(function(){if(!HIGH)return;try{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#3a4a66');gr.addColorStop(.45,'#c8a070');gr.addColorStop(.55,'#4a3020');gr.addColorStop(1,'#0a0604');g.fillStyle=gr;g.fillRect(0,0,256,128);for(let i=0;i<14;i++){g.fillStyle=`rgba(255,200,140,${Math.random()*.6})`;g.fillRect(Math.random()*256,40+Math.random()*30,6,4);}
 const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromEquirectangular(t).texture;pm.dispose();}catch(e){}})();
/* Savaş dışı rastgele el parlaması yok. Gerçek temas imzaları ayrı kanalda. */

/* ---------- M1: STİL RÜTBESİ (D → SSS) ---------- */
const RANKS=[['D','#9a8a7a',0],['C','#c8b090',.1],['B','#7fd8ff',.2],['A','#ffd060',.35],['S','#ff8a3a',.5],['SS','#ff4a6a',.75],['SSS','#e070ff',1]];
const STY={p:0,r:0,t:0};
function styAdd(v){STY.p=Math.min(700,STY.p+v);STY.t=3.5;const nr=Math.min(6,Math.floor(STY.p/100));if(nr>STY.r){STY.r=nr;const el=$('#stylR');if(el){el.classList.remove('up');void el.offsetWidth;el.classList.add('up');}if(nr>=4)sfx('crit');}}
{const _se=enemyHitPlayer;enemyHitPlayer=function(src,d,el,k){const h0=P.hp;const r=_se(src,d,el,k);if(P.hp<h0&&inDungeon()){STY.p=Math.max(0,STY.p-80);STY.r=Math.min(STY.r,Math.floor(STY.p/100));}return r;};}
{let el=null,b=null,u=null,sm=null,lh=null,lw=-1,lr=-1;XTICK.push(dt=>{if(!inDungeon()){STY.p=0;STY.r=0;}STY.t-=dt;if(STY.t<=0)STY.p=Math.max(0,STY.p-dt*45);STY.r=Math.min(STY.r,Math.floor(STY.p/100));
 if(!el){el=$('#styl');if(!el){el=document.createElement('div');el.id='styl';el.innerHTML='<b id="stylR"></b><i><u></u></i><small></small>';$('#hud').appendChild(el);}b=el.querySelector('b');u=el.querySelector('u');sm=el.querySelector('small');}
 const hid=STY.p<15;if(hid!==lh){lh=hid;el.classList.toggle('hide',hid);}if(hid)return;
 const R2=RANKS[STY.r];if(lr!==STY.r){lr=STY.r;b.textContent=R2[0];b.style.color=R2[1];b.style.textShadow=`0 0 18px ${R2[1]}`;u.style.background=R2[1];sm.textContent=R2[2]?'+%'+Math.round(R2[2]*100)+' ganimet & tecrübe':'';}
 const w=Math.round(STY.p%100);if(w!==lw){lw=w;u.style.width=w+'%';}});}
{const _gx2=gainXp;gainXp=function(n){return _gx2(n*(1+RANKS[STY.r][2]));};}
{const _rr3=rollRarity;rollRarity=function(b){return _rr3((b||0)+RANKS[STY.r][2]*.6);};}
/* ---------- M2: KUSURSUZ KAÇIŞ ---------- */
let PDC=0;
{const _ep=enemyHitPlayer;enemyHitPlayer=function(src,d,el,k){if(P.roll>0&&P.ifr>0&&inDungeon()&&PDC<=0&&!P.dead&&(.34-P.roll)<=(SET.pdWin||.25)){PDC=1.2;P.pdBuff=2.5;hitstop(.06);flashFx(P.x,1,P.z,0xbfefff,2.2,.2);ringFx(P.x,P.z,0xbfefff,.3,2.6,.4);bigMsg('KUSURSUZ KAÇIŞ','#bfefff');sfx('padnav');sfx('swing');styAdd(35);return;}return _ep(src,d,el,k);};}
XTICK.push(dt=>{if(PDC>0)PDC-=dt;if(P.pdBuff>0){P.pdBuff-=dt;if(chance(dt*20))PA.emit(P.x+R(-.3,.3),R(.2,1.6),P.z+R(-.3,.3),0,.6,0,.4,.1,[[.75,.95,1]],0,1,0);}});
{const _pdh=dealHit;dealHit=function(e,s,m,o){if(P.pdBuff>0&&s&&!s.cosm){m=(m||1)*2;o=Object.assign({},o||{},{cr:1});P.pdBuff=0;}return _pdh(e,s,m,o);};}
/* ---------- M3: DUVARA ÇARPMA ---------- */
XTICK.push(dt=>{if(!inDungeon()||guestNet())return;for(const e of Z.enemies){if(e.dead||!e.kb||e.boss)continue;const sp=Math.hypot(e.kb[0],e.kb[1]);if(sp<5.5||e.wsT>0){if(e.wsT>0)e.wsT-=dt;continue;}const nx=e.x+e.kb[0]/sp*(e.r+.35),nz=e.z+e.kb[1]/sp*(e.r+.35);
  if(blocked(nx,nz,.05)){e.wsT=1;e.kb[0]=e.kb[1]=0;const s=uS();if(s)dealHit(e,Object.assign({},s,{call:1}),.8+sp*.06,{});e.ail.stunned=Math.max(e.ail.stunned||0,1.4);smoke(nx,.8,nz,6,[.4,.35,.3],.6,.8);shake(.25);sfx('slam');camPunch(e.kb[0],e.kb[1],.1);}
  else{for(const o of Z.enemies){if(o===e||o.dead||o.wsT>0)continue;if(Math.hypot(o.x-nx,o.z-nz)<o.r+.2){o.wsT=.8;e.wsT=.8;const s=uS();if(s){dealHit(o,Object.assign({},s,{call:1}),.6,{kb:3});dealHit(e,Object.assign({},s,{call:1}),.4,{});}sparks(o.x,1,o.z,[[1,.9,.6]],8,3,.3,.08);sfx('punchH');break;}}}}});
/* ---------- M4: ZAYIF NOKTA ---------- */
XTICK.push(dt=>{if(!inDungeon()||guestNet())return;for(const e of Z.enemies){if(e.dead||!(e.boss||e.rar>=2||e.champ)||!e.aggro||!e.rig)continue;e.wpT=(e.wpT==null?R(3,6):e.wpT)-dt;
  if(e.wpT<=0&&!e.wp){e.wp=3;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:VT&&VT.flare_01||null,color:0xffe060,transparent:true,depthTest:false,blending:THREE.AdditiveBlending}));sp.scale.setScalar(.9);sp.position.y=(e.d.sc||1)*2.4+(e.boss?.8:0);e.rig.root.add(sp);e.wpS=sp;sfx('ui_tab');}
  if(e.wp>0){e.wp-=dt;if(e.wpS){e.wpS.scale.setScalar(.8+Math.sin(T*14)*.2);e.wpS.material.opacity=Math.min(1,e.wp);}if(e.wp<=0){e.wp=0;e.wpT=R(5,9);if(e.wpS){e.rig.root.remove(e.wpS);e.wpS.material.dispose();e.wpS=null;}}}}});
{const _dwp=dealHit;dealHit=function(e,s,m,o){if(e&&e.wp>0&&s&&!s.cosm&&!s.call){m=(m||1)*3;e.wp=0;e.wpT=R(6,10);if(e.wpS){e.rig.root.remove(e.wpS);e.wpS=null;}e.stag=(e.stag||0)+35;bigMsg('ZAYIF NOKTA!','#ffe060');hitstop(.12);sfx('crit');sparks(e.x,1.8,e.z,[[1,.9,.3]],18,5,.5,.1);styAdd(30);}return _dwp(e,s,m,o);};}
/* ---------- M5: SERSEMLETME ÇUBUĞU (D4) ---------- */
function stagBar(e){const mk=c=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({color:c,transparent:true,depthTest:false}));m.center.set(0,.5);return m;};const bg=mk(0x1a1410),fg=mk(0xffb030);bg.scale.set(1.6,.09,1);fg.scale.set(0,.07,1);const y=(e.d.sc||1)*2.15+(e.boss?.7:0);bg.position.set(-.8,y,0);fg.position.set(-.8,y,0);fg.renderOrder=2;e.rig.root.add(bg,fg);e.sgB=bg;e.sgF=fg;}
{const _dst=dealHit;dealHit=function(e,s,m,o){const r=_dst(e,s,m,o);try{if(e&&!e.dead&&r>0&&(e.boss||e.rar>=2)&&!guestNet()&&e.rig&&!(e.stun>0)){if(!e.sgB)stagBar(e);e.stag=(e.stag||0)+Math.min(14,r/e.max*(e.boss?350:160)+(s&&s.stun?1.5:.8));
  if(e.stag>=100){e.stag=0;e.stun=3;e.ail.stunned=Math.max(e.ail.stunned||0,3);bigMsg('SERSEMLEDİ','#ffb030');sfx('slam');shake(.35);ringFx(e.x,e.z,0xffb030,.4,2.5,.5);for(let i=0;i<6;i++)vSprite(e.x+Math.cos(i)*.5,(e.d.sc||1)*2.2,e.z+Math.sin(i)*.5,'star_06',0xffe060,.5,3,4);styAdd(40);}}}catch(x){}return r;};}
{const _dsm=dealHit;dealHit=function(e,s,m,o){if(e&&e.stun>0)m=(m||1)*1.5;return _dsm(e,s,m,o);};}
XTICK.push(dt=>{if(!inDungeon())return;for(const e of Z.enemies){if(!e.sgF)continue;if(e.dead){e.sgB.visible=e.sgF.visible=false;continue;}if(e.stun>0){e.stun-=dt;e.sgF.scale.x=1.6*(e.stun/3);e.sgF.material.color.setHex(0xffe060);}else{e.stag=Math.max(0,(e.stag||0)-dt*4);e.sgF.scale.x=1.6*e.stag/100;e.sgF.material.color.setHex(0xffb030);}}});
{const _sy2=SYSL;_sy2.push(['S','Stil Rütbesi','Hasar almadan öldür: D→SSS, ganimet ve tecrübe artar.',null],['⟫','Kusursuz Kaçış','Darbe gelirken takla at: yavaş çekim + sonraki vuruş 2 kat.',null],['▣','Duvara Çarpma','Güçlü itişle düşmanı duvara ya da başka düşmana çarp.',null],['◉','Zayıf Nokta','Elit/patron başında parlayan noktaya vur: 3 kat hasar.',null],['▬','Sersemletme','Elit/patron çubuğu dolunca 3 sn sersemler, %50 fazla hasar alır.',null]);}
