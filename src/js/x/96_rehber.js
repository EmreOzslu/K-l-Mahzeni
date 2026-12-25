/* Thyra: one live objective at a time. No camera takeover, control lock, or mandatory town errands. */
PERSIST.push('reh96','rehContact96');
OV_SKIP.add('reh96');
Q60[Q60.indexOf('#dlg.on')]='#dlg.on:not(.thin146)';
Q60.push('#reh96');
const REH96={on:false,owner:null,el:null,pin:null,next:0,key:'',words:'',goal:null,voice:null,voiced:new Set(),control:null,tour:-1};
function L96(tr,en){return typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;}
const TOUR96=[
 ['talim','Burada kuklaya vurarak alıştırma yaparsın.','Practise your attacks on the dummies here.',5.6],
 ['carsi','Gardırop ve pazar burada. Şimdilik uğraman gerekmiyor.','The wardrobe and vendors are here. You can come back later.',4.2],
 ['muhur','Rünler ve ileri seviye işler burada. Sonra dönersin.','Runes and advanced upgrades are here. Come back later.',4.85],
 ['demir','Fazla ekipmanı burada sökebilir, kullandığın eşyayı güçlendirebilirsin.','Salvage spare gear and upgrade what you use here.',0],
 ['han','Görev panosu ve eşya sandığın burada.','The quest board and your stash are here.',99],
 ['simya','İksirin biterse buraya gel.','Come here if you run out of potions.',3.45],
];
function rehSilence96(){if(REH96.voice){try{REH96.voice.stop();}catch(_){}REH96.voice=null;}}
function rehClear96(){
 REH96.on=false;REH96.goal=null;REH96.key='';REH96.next=0;rehShow96(false);
}
function rehEnd96(){
 if(!P||P!==REH96.owner)return;
 P.reh96=1;rehClear96();save();
}
function rehShow96(on){
 if(REH96.el)REH96.el.hidden=!on;
 if(!on){
  if(REH96.pin)REH96.pin.hidden=true;
  if(REH96.control)REH96.control.classList.remove('thyraControl96');
  REH96.control=null;
  rehSilence96();
 }
}
function rehBox96(key,label,line,control,action='',actionFn=null){
 if(!REH96.el){
  const e=document.createElement('aside');e.id='reh96';e.hidden=true;
  e.innerHTML='<img width="30" height="36" alt="" draggable="false"><div class="words96"><b>Thyra</b><div class="line96" role="status"></div></div><button type="button" class="tour96" hidden></button><button type="button" data-reh96x></button>';
  const img=e.querySelector('img');img.src='assets/ui/npc-dialog-arc1/thyra.png';img.onerror=()=>{img.hidden=true;};
  const b=e.querySelector('[data-reh96x]');b.textContent=L96('Geç','Skip');b.setAttribute('aria-label',L96('Rehberi geç','Skip tutorial'));b.onclick=rehEnd96;
  document.body.appendChild(e);REH96.el=e;
 }
 const words=label+' '+line;
 if(REH96.key!==key){rehSilence96();REH96.key=key;}
 if(REH96.words!==words){REH96.el.querySelector('.line96').textContent=words;REH96.words=words;}
 const extra=REH96.el.querySelector('.tour96');
 if(extra.textContent!==action)extra.textContent=action;
 extra.hidden=!action;extra.onclick=actionFn;
 const btn=control?document.getElementById(control):null;
 if(btn!==REH96.control){
  if(REH96.control)REH96.control.classList.remove('thyraControl96');
  if(btn)btn.classList.add('thyraControl96');
  REH96.control=btn;
 }
 rehShow96(true);
}
function rehVoice96(clip,stop=99){
 if(!stop||REH96.voiced.has(clip)||!voOk27()||document.hidden)return;
 REH96.voiced.add(clip);
 const owner=P, key=REH96.key;
 // Existing Thyra recordings only; excerpts stop before outdated NPC names.
 const current=()=>P===owner&&REH96.on&&REH96.key===key&&!REH96.el.hidden&&!PANEL&&!document.hidden&&voOk27();
 const play=buf=>{if(!current())return;try{
  const src=AU.ctx.createBufferSource();src.buffer=buf;src.connect(AU.m);REH96.voice=src;
  src.onended=()=>{src.disconnect();if(REH96.voice===src)REH96.voice=null;};src.start(0,0,Math.min(stop,buf.duration));
 }catch(_){}};
 if(IN27.vo[clip])return play(IN27.vo[clip]);
 sndBytes10(TVO41[clip]).then(bytes=>AU.ctx.decodeAudioData(bytes)).then(play).catch(()=>{});
}
function rehMark96(){
 const g=REH96.goal;
 if(!g||!REH96.el||REH96.el.hidden||REH96.el.classList.contains('q60')){if(REH96.pin)REH96.pin.hidden=true;return;}
 const e=REH96.pin||(REH96.pin=document.createElement('div'));
 if(!e.isConnected){e.id='thyraPin96';e.setAttribute('aria-hidden','true');e.innerHTML='<i></i><span></span>';document.body.appendChild(e);}
 const waypoint=g.way;
 const [x,y]=toScreen(waypoint?waypoint.x:g.x,waypoint?.h??g.h,waypoint?waypoint.z:g.z);
 if(!Number.isFinite(x+y)){e.hidden=true;return;}
 const w=innerWidth,h=innerHeight,compact=h<470&&tch131();
 const px=clamp(x,compact?Math.max(72,w*.23):58,compact?w-Math.max(145,w*.25):w-58),py=clamp(y,compact?127:116,h-80),edge=x!==px||y!==py;
 const ang=edge?Math.atan2(y-h*.52,x-w*.5)*180/Math.PI+90:0;
 const mx=Math.round(px),my=Math.round(py),a=Math.round(ang);
 if(e._x96!==mx||e._y96!==my){e._x96=mx;e._y96=my;e.style.transform='translate3d('+mx+'px,'+my+'px,0)';}
 if(e._a96!==a){e._a96=a;e.style.setProperty('--aim96',a+'deg');}
 e.classList.toggle('edge',edge);
 /* hedefin kendi etiketi ekrandaysa adı ikinci kez yazma */
 if(!edge&&!waypoint&&hedefEtiketi1115(g)){e.hidden=true;return;}
 const name=e.lastElementChild;const label=waypoint?L96('Bu yönden','This way'):g.name;if(name.textContent!==label)name.textContent=label;
 e.hidden=false;
}
function rehFirstFloor96(z){return z?.floor===1&&realFloor(z);}
function rehHostile96(e){return e&&!e.hidden&&!e.gone&&!e.ally&&!e.dummy&&!e.dummy10&&e.pvp==null;}
function rehLive96(e){return rehHostile96(e)&&!e.dead&&e.hp>0;}
// Lesson credit comes from resolved damage, not a cast or a smashed prop.
// The hit event also follows lethal hits, so its target may now be dead.
ON.add('hit',(e,s,dmg)=>{
 if(!P||P.rehContact96||P.reh96||P.dead||MODE!=='play'||NET.on||SET.tut25===false||!rehFirstFloor96(Z))return;
 if(!(dmg>0)||!s?.key||s.cosm||s.call||!rehHostile96(e)||!Z.enemies.includes(e))return;
 P.rehContact96=1;REH96.next=0;
},0,'reh96-contact');
// Point the minimap at the same next dungeon objective without leaving permanent beams on enemies.
{const old=navGoal11;navGoal11=function(z){
 if(REH96.on&&P===REH96.owner&&z===Z&&z.kind==='dungeon'&&REH96.goal&&REH96.goal.zn===z)return REH96.goal;
 return old.apply(this,arguments);
};}
function rehGoal96(it,name,h=1.5){
 if(!it){REH96.goal=null;return;}
 const p=REH96.goal;
 const same=p&&p.target===it&&p.zn===Z&&p.name===name;
 const g=same?p:(REH96.goal={target:it,zn:Z,name,h,guide96:1});g.x=it.x;g.z=it.z;
 const now=performance.now();
 if(Math.hypot(P.x-g.x,P.z-g.z)<=3){g.way=null;return;}
 if(now>=(REH96.routeAt||0)){
  REH96.routeAt=now+1100;g.way=null;
  if(!walkLine(P.x,P.z,g.x,g.z)){
   const pts=astar(P.x,P.z,g.x,g.z),w=pts&&pts[0];
   if(w&&Math.hypot(w.x-g.x,w.z-g.z)>1)g.way={x:w.x,z:w.z,h:.35};
  }
 }
}
function rehTick96(){
 if(REH96.owner!==P){rehClear96();REH96.owner=P;REH96.voiced.clear();REH96.tour=-1;}
 if(!P||MODE!=='play'||P.dead||document.hidden||NET.on||SET.tut25===false||P.reh96){rehClear96();return;}
 if((P.maxFloor||1)>1){if(REH96.on)rehEnd96();return;}
 if(P.lvl>2&&!REH96.on&&(P.kills||0)>0)return;
 if(Z!==TOWN&&!rehFirstFloor96(Z)){rehShow96(false);return;}
 if(PRO10.on||PRO10.intro||IN27.on||document.querySelector('#shipIntro176,#cin27,.modal,#gate27,#kmnew,#s1intro,#dly5,#w4intro')||PANEL||(DLG.on&&!dlgPassive146())||BOON_OPEN){
  rehShow96(false);return;
 }
 REH96.on=true;
 const dev=dev131(),touch=dev==='ptr'&&tch131();
 const interact=touch?L96('Sağdaki etkileşim simgesine dokun.','Tap the interact icon on the right.'):dev==='pad'?L96('Yaklaşınca A / × tuşuna bas.','Press A / × when close.'):L96('Yaklaşınca F’ye bas.','Press F when close.');
 if(Z===TOWN){
  const well=Z.wellEntry21;if(!well){rehShow96(false);return;}
  const name=L96('Kül Kuyusu','Ash Well'),near=nearestInter()===well;
  const move=touch?L96('Sol alttaki çubuğu sürükle.','Drag the stick at bottom left.'):dev==='pad'?L96('Sol çubuğu kullan.','Use the left stick.'):L96('WASD ile yürü.','Move with WASD.');
  const stop=TOUR96[REH96.tour];
  if(stop){
   const [id,tr,en,secs]=stop,b=b27(id);
   if(b){
    if(!b.rehDoor96){const [x,z]=door27(id);b.rehDoor96={x,z};}
    const d=b.rehDoor96,close=Math.hypot(P.x-d.x,P.z-d.z)<4;
    const title=L96(b.n,b.en),step='tour:'+id+':'+close+':'+dev;
    rehGoal96(d,title,1.7);
    rehBox96(step,title+'.',close?L96(tr,en):L96('Sarı oku izle, kapıya yaklaş.','Follow the yellow arrow to the doorway.'),null,close?L96('Sonraki','Next'):L96('Kuyuya dön','Back to well'),()=>{
     REH96.tour=close&&REH96.tour+1<TOUR96.length?REH96.tour+1:-1;REH96.next=0;
    });
    if(close)rehVoice96(id,secs);
    return;
   }
  }
  rehGoal96(well,name,1.5);
  rehBox96((near?'well:':'walk:')+dev,name+'.',near?interact:move+' '+L96('Sarı oku takip et.','Follow the yellow arrow.'),near&&touch?'ctx':null,L96('Kale turu','Keep tour'),()=>{REH96.tour=0;REH96.next=0;});
  if(near)rehVoice96('kuyu');
 }else{
  const en=Z.enemies,guard=en.find(e=>e.guard&&rehLive96(e));
  const chest=Z.inter.find(i=>i.kind==='gchest'&&!i.used&&!i.hidden);
  const door=Z.exitIt&&!Z.exitIt.hidden&&!Z.exitIt.used?Z.exitIt:null;
  if(door){
   const name=L96('Açık portal','Open portal');rehGoal96(door,name,2);
   const near=nearestInter()===door;
   const confirm=near&&CONFP?.it===door&&performance.now()-CONFP.t<2800;
   const hint=near?(confirm?L96('Alt kata inmek için bir kez daha bas.','Press once more to descend.'):interact):L96('Yerdeki eşyaları al, sonra sarı portala yaklaş.','Pick up dropped gear, then approach the yellow marker.');
   rehBox96('portal:'+dev+':'+near+':'+confirm,name+'.',hint,near&&touch?'ctx':null);
  }else if(chest){
   const name=L96('Bekçi Sandığı','Guard Chest');rehGoal96(chest,name,1.3);
   const near=nearestInter()===chest;
   rehBox96('chest:'+dev+':'+near,L96('Sandığı aç.','Open the chest.'),near?interact:L96('Sarı oku takip et, sandığa yaklaş.','Follow the yellow arrow and approach the chest.'),near&&touch?'ctx':null);
  }else{
   let first=null,d0=Infinity;
   // Keep existing saves with credited kills; a newly chosen target needn't be the one hit.
   if(!P.rehContact96&&!(P.kills>0))for(const e of en){
    if(!rehLive96(e))continue;const d=(e.x-P.x)**2+(e.z-P.z)**2;if(d<d0){d0=d;first=e;}
   }
   if(first){
    const act=touch?L96('Sağ alttaki ana saldırıya dokun.','Tap the main attack at bottom right.'):dev==='pad'?L96('A / × ile saldır.','Attack with A / ×.'):L96('Boşluk tuşuyla saldır.','Attack with Space.');
    rehGoal96(first,L96('İlk düşman','First enemy'),2.4);
    rehBox96('attack:'+dev,L96('Bir düşmana vur.','Hit an enemy.'),act,touch?'s0':null);
   }else if(guard){
    rehGoal96(guard,L96('Kat Bekçisi','Floor Guard'),2.8);
    rehBox96('guard:'+dev,L96('Kat Bekçisi’ni yen.','Defeat the Floor Guard.'),L96('Sarı oku izle. Bekçinin sandığı çıkışı açar.','Follow the yellow arrow. The guard’s chest opens the exit.'));
   }else{
    rehGoal96(null);rehShow96(false);
   }
  }
 }
}
{const redraw=hud;hud=function(){
 const out=redraw.apply(this,arguments);
 const now=performance.now();
 if(now>=REH96.next){rehTick96();REH96.next=now+180;}
 if(REH96.on)rehMark96();return out;
};}
/* These states stop normal player ticks, so clear the HUD at the transition itself. */
{const old=showTitle;showTitle=function(){rehClear96();return old.apply(this,arguments);};}
{const old=playerDie;playerDie=function(){rehShow96(false);return old.apply(this,arguments);};}
document.addEventListener('visibilitychange',()=>{if(document.hidden)rehShow96(false);});
