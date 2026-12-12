/* ================= YÜCE USTALIKLAR: 40-100 her 10 seviye + İlah 1-9 her seviye, üstel büyüyen ================= */
const MAS2=[
 {lv:40,k:'m40',n:'Kor Zinciri',d:'Öldürdüğün her düşmandan 2 düşmana kor zinciri sıçrar.'},
 {lv:50,k:'m50',n:'Göktaşı Darbesi',d:'Her 8. temel saldırın gökten bir göktaşı indirir.'},
 {lv:60,k:'m60',n:'Hayalet Ordu',d:'Takla attığında 2 hayalet kopyan belirip ileri atılır ve vurur.'},
 {lv:70,k:'m70',n:'Zaman Kırığı',d:'Kritik vuruşlar çevrendeki zamanı 1 sn dondurur.'},
 {lv:80,k:'m80',n:'Kızıl Bıçak Fırtınası',d:'Her 30 öldürmede 5 sn etrafında dönen kızıl bıçaklar biçer.'},
 {lv:90,k:'m90',n:'Kıyamet Adımı',d:'Takla yolun boyunca zincirleme patlamalar bırakır.'},
 {lv:100,k:'m100',n:'Yüce Form',d:'Her 40 öldürmede 8 sn devleşirsin: kanatlar, +%80 hasar, her vuruşta şok dalgası.'},
 {il:1,k:'i1',n:'Işık Mızrakları',d:'Kritik vuruşlar gökten 3 ışık mızrağı indirir.'},
 {il:2,k:'i2',n:'Kutsal Zemin',d:'Ayağının altında sürekli yanan kutsal bir daire düşmanları yakar.'},
 {il:3,k:'i3',n:'Gök Gürültüsü',d:'Her 4 sn ekrandaki 4 düşmana dev yıldırım düşer.'},
 {il:4,k:'i4',n:'Melek Kanatları',d:'Kalıcı ışık kanatları; takla, nova patlatan bir ışınlanmaya dönüşür.'},
 {il:5,k:'i5',n:'Yıldız Yağmuru',d:'Her 20 öldürmede gökten yıldızlar yağar.'},
 {il:6,k:'i6',n:'Zaman Efendisi',d:'Her 40 sn zaman 3 sn durur: sadece sen hareket edersin.'},
 {il:7,k:'i7',n:'Kara Delik',d:'Her 20 sn düşmanları içine çeken ve patlayan bir tekillik açılır.'},
 {il:8,k:'i8',n:'Tanrının Eli',d:'Her 15 öldürmede dev bir el gökten iner ve yeri ezer.'},
 {il:9,k:'i9',n:'KIYAMET',d:'Her 50 öldürmede kıyamet: ekranın her yerine göktaşları, ışık sütunları ve son nova.'}];
MAS2.forEach((m,i)=>{m.t=i+1;MASTERY.push(Object.assign({},m,{lv:m.lv||100,n:(m.il?'İlah '+m.il+' · ':'')+m.n}));});
function hasA(k){const m=MAS2.find(x=>x.k===k);if(!m)return false;return m.il?(P.ilah||0)>=m.il:P.lvl>=m.lv;}
function pw(k){const m=MAS2.find(x=>x.k===k);return Math.pow(1.28,m?m.t:1);}
const MC={k:0,b:0,cr:0};
function Sx(){const s=uS();return s?Object.assign({},s,{call:1}):null;}
function boom2(x,z,r,mult,col,big){const s=Sx();flashFx(x,1,z,col,r*.7,.25);ringFx(x,z,col,.3,r,.45);vSprite(x,1.2,z,'flare_01',col,r*.8,.35);for(let i=0;i<qn(Math.min(60,10+r*5));i++)PA.emit(x+R(-.5,.5),.4,z+R(-.5,.5),R(-r,r),R(2,4+r),R(-r,r),R(.5,1),R(.1,.2+r*.01),hexArr(col),-2,1,0);if(s)hitArea(x,z,r,s,mult,{kb:3+r});if(big){shake(Math.min(1,.15+r*.05));sfx('boom');}}
/* --- görkemli açılış --- */
function masUnveil(m){const el=$('#mythfx');const p=Math.pow(1.28,m.t);hitstop(Math.min(.6,.1+m.t*.03));shake(Math.min(1.2,.3+m.t*.05));sfx(m.t>=8?'mythdrop':'myth');
 const col=m.il?0xffe080:0xff7a30;for(let i=0;i<Math.min(14,3+m.t);i++)after(i*.09,()=>{ringFx(P.x,P.z,col,.4,2+i*1.4*Math.min(2.5,p*.5),.7);vSprite(P.x,1+i*.4,P.z,'flare_01',col,2+i*.5,.6);});
 if(el){el.innerHTML=`<b style="color:#fff;font-size:clamp(34px,${5+m.t*.35}vw,${60+m.t*5}px);text-shadow:0 0 20px #${col.toString(16)},0 0 60px #${col.toString(16)}">${esc(m.n)}</b><span>${m.il?'İLAH '+m.il+' USTALIĞI':'SEVİYE '+m.lv+' USTALIĞI'}</span>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}
 after(2.2,()=>banner('Yüce Ustalık: '+m.n,m.d));}
{const _ml=masteryLevelUp;masteryLevelUp=function(){_ml();const m=MAS2.find(x=>!x.il&&x.lv===P.lvl);if(m)after(.8,()=>masUnveil(m));};}
{const _iu=ilahUp;ilahUp=function(){_iu();const m=MAS2.find(x=>x.il===P.ilah);if(m)after(1.2,()=>masUnveil(m));};}
/* --- 40: kor zinciri --- */
{const _k=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_k(e,s,i);if(!e||w||!inDungeon()||guestNet())return;MC.k++;
 if(hasA('m40')){const S=Sx();if(S){let a=[e.x,1,e.z];const L=Z.enemies.filter(o=>!o.dead&&o!==e&&Math.hypot(o.x-e.x,o.z-e.z)<7).slice(0,2+Math.floor(pw('m40')/2));for(const o of L){boltFx([a,[o.x,1,o.z]],0xff7a20,2);dealHit(o,S,.5*pw('m40'),{});fireBurst(o.x,.6,o.z,.7);}}}
 if(hasA('m80')&&MC.k%30===0)bladeStorm();if(hasA('m100')&&MC.k%40===0)ascForm();if(hasA('i5')&&MC.k%20===0)starRain();if(hasA('i8')&&MC.k%15===0)godHand(e.x,e.z);if(hasA('i9')&&MC.k%50===0)apocalypse();};}
/* --- 50: göktaşı --- */
{const _u=useSkill;useSkill=function(idx){const r=_u(idx);if(r!==false&&idx===0&&hasA('m50')&&inDungeon()){MC.b++;if(MC.b%8===0){const t=aimTarget(12);const x=t?t.x:P.x+Math.sin(P.face)*5,z=t?t.z:P.z+Math.cos(P.face)*5;flashFx(x,10,z,0xff6a20,2,.3);after(.35,()=>{boom2(x,z,3*Math.sqrt(pw('m50')),3*pw('m50')*.5,0xff6a20,true);impactDecal(TEX.scorch,x,z,5,0xffffff,.8,10);});}}return r;};}
/* --- 60 & 90 & i4: takla --- */
{const _r=doRoll;doRoll=function(){const x0=P.x,z0=P.z;const was=P.roll>0;_r();if(was||!(P.roll>0)||!inDungeon())return;
 if(hasA('m60'))for(let i=-1;i<=1;i+=2){const fx=P.x+Math.cos(P.face)*i*1.2,fz=P.z-Math.sin(P.face)*i*1.2;after(.15,()=>{const tx=fx+Math.sin(P.face)*4,tz=fz+Math.cos(P.face)*4;for(let k=0;k<8;k++)after(k*.02,()=>PA.emit(lerp(fx,tx,k/8),1,lerp(fz,tz,k/8),0,.3,0,.5,.3,[[.7,.8,1]],0,1,0));after(.2,()=>boom2(tx,tz,2*Math.sqrt(pw('m60')),1.2*pw('m60')*.5,0xa0c0ff,false));});}
 if(hasA('m90')){for(let k=1;k<=5;k++)after(.08*k,()=>{const t=k/5;boom2(lerp(x0,P.x,t),lerp(z0,P.z,t),1.6*Math.sqrt(pw('m90')),.8*pw('m90')*.4,0xff4a20,k===5);});}
 if(hasA('i4')){after(.05,()=>{const dx=Math.sin(P.face),dz=Math.cos(P.face);moveEnt(P,dx*3,dz*3,.35);boom2(P.x,P.z,3.5*Math.sqrt(pw('i4')),1.5*pw('i4')*.4,0xfff0c0,true);});}};}
/* --- 70 & i1: kritikler --- */
{const _d=dealHit;dealHit=function(e,s,m,o){if(hasA('m100')&&P.ascT>0&&s&&!s.call)m=(m||1)*1.8;const r=_d(e,s,m,o);if(!e||!o||!o.cr||!s||s.call||!inDungeon()||guestNet())return r;const now=performance.now();if(now-MC.cr<400)return r;MC.cr=now;
 if(hasA('m70')){const rr=3*Math.sqrt(pw('m70'));for(const q of Z.enemies)if(!q.dead&&Math.hypot(q.x-e.x,q.z-e.z)<rr)q.ail.frozen=Math.max(q.ail.frozen||0,1);ringFx(e.x,e.z,0xbfefff,.3,rr,.5);sfx('ice');}
 if(hasA('i1')){for(let k=0;k<3;k++){const x=e.x+R(-2.5,2.5),z=e.z+R(-2.5,2.5);after(.1*k,()=>{boltFx([[x,12,z],[x,0,z]],0xfff6c0,4);boom2(x,z,1.8*Math.sqrt(pw('i1')),1.6*pw('i1')*.3,0xfff6c0,false);});}}
 if(hasA('m100')&&P.ascT>0)boom2(e.x,e.z,2.2,1,0xffb060,false);return r;};}
/* --- 80: bıçak fırtınası --- */
function bladeStorm(){P.bladeT=5;bigMsg('KIZIL BIÇAK FIRTINASI','#ff3a3a');sfx('swing');}
/* --- 100: yüce form --- */
let WING=null;
function ascForm(){P.ascT=8;bigMsg('YÜCE FORM','#ffd060');shake(.7);hitstop(.3);sfx('roar');sfx('myth');ringFx(P.x,P.z,0xffd060,.4,8,.8);}
function wings(on,big){if(on&&!WING&&P.rig){WING=new THREE.Group();for(const sd of[-1,1]){for(let k=0;k<5;k++){const f=new THREE.Mesh(FXG.plane,new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.55-k*.08,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));f.scale.set(.5,1.6-k*.2,1);f.position.set(sd*(.4+k*.32),1.5+k*.12,-.25);f.rotation.z=sd*(.9+k*.15);WING.add(f);}}P.rig.yaw.add(WING);}if(WING){WING.visible=on;WING.scale.setScalar(big?1.8:1);}if(!on&&WING&&!hasA('i4')){WING.parent&&WING.parent.remove(WING);WING=null;}}
XTICK.push(dt=>{if(WING&&WING.parent!==(P.rig&&P.rig.yaw))WING=null;
 const wingOn=hasA('i4')||P.ascT>0;wings(wingOn,P.ascT>0);if(WING)WING.children.forEach((f,i)=>{f.rotation.x=Math.sin(T*4+i)*.15;});
 if(P.ascT>0){P.ascT-=dt;if(P.rig)P.rig.root.scale.setScalar(1.35);if(chance(dt*30))PA.emit(P.x+R(-.6,.6),R(.3,2.5),P.z+R(-.6,.6),0,R(1,2.5),0,.6,.18,[[1,.85,.4],[1,.6,.2]],-.3,1,0);if(P.ascT<=0&&P.rig)P.rig.root.scale.setScalar(1);}
 if(P.bladeT>0&&inDungeon()){P.bladeT-=dt;const n=6;for(let i=0;i<n;i++){const a=T*7+i/n*6.283,r=2.6;if(chance(dt*30))PA.emit(P.x+Math.cos(a)*r,1,P.z+Math.sin(a)*r,0,0,0,.25,.25,[[1,.15,.1],[1,.4,.3]],0,1,0);}P.bladeH=(P.bladeH||0)-dt;if(P.bladeH<=0){P.bladeH=.25;const S=Sx();if(S)hitArea(P.x,P.z,3.2,S,.45*pw('m80')*.5,{kb:1});}}
 if(!inDungeon()||P.dead||guestNet())return;
 if(hasA('i2')){P.hgT=(P.hgT||0)-dt;if(P.hgT<=0){P.hgT=.6;const r=2.4*Math.sqrt(pw('i2'));const S=Sx();if(S)hitArea(P.x,P.z,r,S,.25*pw('i2')*.3,{kb:0});ringFx(P.x,P.z,0xfff0a0,r*.95,r,.6,.05,.5);}}
 if(hasA('i3')){P.thT=(P.thT||4)-dt;if(P.thT<=0){P.thT=4;const L=Z.enemies.filter(o=>!o.dead&&Math.hypot(o.x-P.x,o.z-P.z)<16).sort(()=>Math.random()-.5).slice(0,4);for(const o of L){boltFx([[o.x+R(-1,1),14,o.z+R(-1,1)],[o.x,0,o.z]],0xbfe8ff,5);boom2(o.x,o.z,2.4*Math.sqrt(pw('i3')),2*pw('i3')*.3,0xbfe8ff,false);}if(L.length){sfx('zap');flashFx(P.x,14,P.z,0xbfe8ff,18,.12);}}}
 if(hasA('i6')){P.tsT=(P.tsT==null?40:P.tsT)-dt;if(P.tsT<=0){P.tsT=40;bigMsg('ZAMAN DURDU','#bfefff');sfx('phase');for(const o of Z.enemies)if(!o.dead)o.ail.frozen=Math.max(o.ail.frozen||0,3);document.body.classList.add('tstop');setTimeout(()=>document.body.classList.remove('tstop'),3000);}}
 if(hasA('i7')){P.bhT=(P.bhT==null?20:P.bhT)-dt;if(P.bhT<=0){P.bhT=20;const t=aimTarget(12);const x=t?t.x:P.x+Math.sin(P.face)*6,z=t?t.z:P.z+Math.cos(P.face)*6;blackHole(x,z);}}});
function blackHole(x,z){bigMsg('TEKİLLİK','#c070ff');sfx('phase');const p=pw('i7');let t=0;const iv=setInterval(()=>{t+=.05;if(!inDungeon()){clearInterval(iv);return;}for(const o of Z.enemies){if(o.dead||o.boss)continue;const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);if(d<9&&d>.4)moveEnt(o,dx/d*.25,dz/d*.25,o.r||.4);}for(let i=0;i<6;i++){const a=R(0,6.28),r=R(2,6);PA.emit(x+Math.cos(a)*r,1,z+Math.sin(a)*r,-Math.cos(a)*r*2,0,-Math.sin(a)*r*2,.4,.15,[[.6,.3,1],[.1,0,.2]],0,1,0);}
 if(t>=2){clearInterval(iv);boom2(x,z,6*Math.sqrt(p),4*p*.3,0xc070ff,true);hitstop(.2);}},50);vRune(x,z,'magic_02',0x7a30ff,8,2.2,4);}
function starRain(){bigMsg('YILDIZ YAĞMURU','#ffe8a0');const p=pw('i5');for(let i=0;i<Math.min(24,8+Math.floor(p*2));i++)after(i*.08,()=>{const x=P.x+R(-9,9),z=P.z+R(-7,7);flashFx(x,8,z,0xffe8a0,1,.2);after(.25,()=>boom2(x,z,1.8,1.2*p*.3,0xffe8a0,i%4===0));});}
function godHand(x,z){const p=pw('i8');bigMsg('TANRININ ELİ','#ffd060');const g=new THREE.Group();g.position.set(x,14,z);const M2=new THREE.MeshBasicMaterial({color:0xffe8b0,transparent:true,opacity:.85});mesh(RG.box,M2,g,0,0,0,2.4,.8,3);for(let k=0;k<4;k++)mesh(RG.box,M2,g,-.9+k*.6,0,1.9,.4,.5,1.4);mesh(RG.box,M2,g,1.5,0,.2,.5,.5,1.2);Z.group.add(g);
 let t=0;const iv=setInterval(()=>{t+=.04;g.position.y=Math.max(.3,14-t*t*40);if(g.position.y<=.3){clearInterval(iv);boom2(x,z,6*Math.sqrt(p),5*p*.3,0xffd060,true);impactDecal(TEX.crack,x,z,8,0xffffff,.9,14);hitstop(.25);setTimeout(()=>Z&&Z.group.remove(g),600);}},40);}
function apocalypse(){bigMsg('KIYAMET','#ff2a1a');sfx('mythdrop');shake(1.3);hitstop(.5);document.body.classList.add('apoc');setTimeout(()=>document.body.classList.remove('apoc'),3500);const p=pw('i9');
 for(let i=0;i<36;i++)after(i*.07,()=>{const x=P.x+R(-14,14),z=P.z+R(-10,10);flashFx(x,12,z,0xff3a1a,2,.25);after(.3,()=>{boom2(x,z,2.6,2*p*.2,i%3?0xff4a1a:0xffffff,i%5===0);});});
 after(2.8,()=>{boom2(P.x,P.z,14,8*p*.2,0xffffff,true);vSprite(P.x,3,P.z,'light_03',0xff3a1a,16,1.2);hitstop(.4);});}
/* Kodeks'te listele */
SYSL.push(['✺','Yüce Ustalıklar','40-100 arası her 10 seviyede ve her İlah seviyesinde yeni, giderek devleşen güçler.',null]);
