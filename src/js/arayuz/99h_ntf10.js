/* ================= 1.0.7+ · Üç katmanlı bildirim + Parti toplanma işareti (Rally Ping)
   Kritik: üst şerit + ayırt edici ses + kısa titreşim (mitik düşüş, arkadaş düştü, patron uyandı) · Orta: 4 sn kompakt şerit + ekran kenarı yön oku (toplanma işareti)
   Düşük: sıradan ganimet bugünkü sessiz günlük şeridinde kalır ================= */
const NTF10={crit:null,ct:0,q:[],last:{},mid:null,pings:[],arrow:null};
function ntfCrit10(txt,col,key){const now=performance.now();if(key&&now-(NTF10.last[key]||0)<4000)return;if(key)NTF10.last[key]=now;
 if(!NTF10.crit){const d=document.createElement('div');d.id='ntc10';document.body.appendChild(d);NTF10.crit=d;}const d=NTF10.crit;d.innerHTML=`<b>${txt}</b>`;d.style.setProperty('--c',col||'#ffd060');
 d.classList.remove('on');void d.offsetWidth;d.classList.add('on');NTF10.ct=3.2;
 try{if(AU.ctx&&SET.sound){tone(660,.12,'triangle',.08);tone(990,.18,'triangle',.07,null,.1);}}catch(e){}try{rumble(.35,.25,90);}catch(e){}}
function ntfMid10(txt,col){if(!NTF10.mid){const d=document.createElement('div');d.id='ntm10';document.body.appendChild(d);NTF10.mid=d;}const e=document.createElement('div');e.className='nm';e.style.setProperty('--c',col||'#7fe0ff');e.innerHTML=txt;NTF10.mid.appendChild(e);
 while(NTF10.mid.children.length>3)NTF10.mid.firstChild.remove();setTimeout(()=>{e.classList.add('out');setTimeout(()=>e.remove(),400);},4000);}
setInterval(()=>{if(NTF10.crit&&NTF10.ct>0){NTF10.ct-=.25;if(NTF10.ct<=0)NTF10.crit.classList.remove('on');}},250);
/* kritik olaylar */
{const _di=dropItem;dropItem=function(it){const r=_di.apply(this,arguments);try{if(it&&(it.rar>=5||it.ilahi))ntfCrit10('◆ MİTİK DÜŞTÜ · '+esc(it.name||it.base||''),'#3dffd0','myth'+(it.id||''));}catch(e){}return r;};}
{let was=false;setInterval(()=>{try{if(typeof bossFightOn!=='function')return;const on=bossFightOn();if(on&&!was)ntfCrit10('☠ PATRON UYANDI','#ff5a3a','boss');was=on;}catch(e){}},400);}
setInterval(()=>{try{if(!NET.on)return;for(const k in NET.remote){const r=NET.remote[k];const d=!!r.dead;if(d&&!r.dd10)ntfCrit10('✚ '+esc(r.name||'Arkadaşın')+' düştü — yanına git','#ff6a6a','dead'+k);r.dd10=d;}}catch(e){}},400);
/* ---- toplanma işareti ---- */
function rallyPing10(x,z){if(!P||!Z)return;if(x==null){if(INP&&INP.mAim&&INP.mw){x=INP.mw.x;z=INP.mw.z;}else{x=P.x+Math.sin(P.face||0)*4;z=P.z+Math.cos(P.face||0)*4;}}
 const m={k:'rp10',x:Math.round(x*10)/10,z:Math.round(z*10)/10,i:NET.pid||0,n:P.name,zk:zoneKey()};rallyShow10(m,true);if(NET.on){try{bcast(m);}catch(e){}}}
function rallyShow10(m,mine){if(!Z||m.zk!==zoneKey())return;const col=0x7fe0ff;try{ringFx(m.x,m.z,col,.3,1.6,1.2,.08,.9);ringFx(m.x,m.z,0xffffff,.2,.9,.8,.1,.7);sparks(m.x,1,m.z,[[.5,.9,1]],10,2.5,.6,.08);}catch(e){}
 NTF10.pings.push({x:m.x,z:m.z,t:6,n:m.n});if(NTF10.pings.length>4)NTF10.pings.shift();ntfMid10(`⬥ <b>${esc(mine?'Toplanma işareti':(m.n||'Arkadaşın'))}</b>${mine?'':' · buraya topla'}`,'#7fe0ff');try{if(AU.ctx&&SET.sound)tone(880,.1,'sine',.06);}catch(e){}}
{const _nr=netRecv;netRecv=function(p,m){if(m&&m.k==='rp10'){rallyShow10(m,false);if(NET.host)try{bcast(m,false,p);}catch(e){}return true;}return _nr.apply(this,arguments);};}
/* yer işareti sütunu + ekran dışındaysa kenar oku */
const RPV10=new THREE.Vector3();
XTICK.push(dt=>{const hideArrow=()=>{if(NTF10.arrow&&NTF10.ashow){NTF10.ashow=0;NTF10.arrow.style.display='none';}};
 if(!NTF10.pings.length||PANEL||MODE!=='play'){hideArrow();return;}let best=null;for(let i=NTF10.pings.length-1;i>=0;i--){const p=NTF10.pings[i];p.t-=dt;if(p.t<=0){NTF10.pings.splice(i,1);continue;}if(!best)best=p;
  if((p.pt=(p.pt||0)-dt)<=0){p.pt=.5;try{ringFx(p.x,p.z,0x7fe0ff,.4,1.2,.5,.06,.6);}catch(e){}}}
 if(!NTF10.arrow){const a=document.createElement('div');a.id='rpa10';a.textContent='➤';document.body.appendChild(a);NTF10.arrow=a;NTF10.ashow=0;}const a=NTF10.arrow;if(!best){hideArrow();return;}
 RPV10.set(best.x,1,best.z).project(camera);const sx=(RPV10.x+1)/2*innerWidth,sy=(1-RPV10.y)/2*innerHeight,m=28;const off=RPV10.z>1||sx<m||sy<m||sx>innerWidth-m||sy>innerHeight-m;
 if(!off){hideArrow();return;}const cx=innerWidth/2,cy=innerHeight/2;let dx=sx-cx,dy=sy-cy;if(RPV10.z>1){dx=-dx;dy=-dy;}const k=Math.min((cx-m)/Math.max(1,Math.abs(dx)),(cy-m)/Math.max(1,Math.abs(dy)));
 if(!NTF10.ashow){NTF10.ashow=1;a.style.display='block';}a.style.left=(cx+dx*k)+'px';a.style.top=(cy+dy*k)+'px';a.style.transform=`translate(-50%,-50%) rotate(${Math.atan2(dy,dx)}rad)`;});
/* girişler: klavye V · kumanda D-pad sol (eski süper çarkı) · dokunmatik: partideyken harita altındaki küçük düğme */
addEventListener('keydown',e=>{if(e.repeat||MODE!=='play'||PANEL||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))return;if(e.code==='KeyV')rallyPing10();});
saRing=function(){if(MODE==='play'&&!PANEL&&Z&&Z.kind!=='town')rallyPing10();};
setInterval(()=>{try{let b=$('#rpb10');const show=NET.on&&MODE==='play'&&document.body.classList.contains('mob')&&Z&&Z.kind!=='town';if(!b){if(!show)return;b=document.createElement('button');b.id='rpb10';b.className='dia';b.setAttribute('aria-label','Toplanma işareti');b.textContent='⬥';b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();rallyPing10();});document.body.appendChild(b);}b.style.display=show?'':'none';}catch(e){}},1000);
