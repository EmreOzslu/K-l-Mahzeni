/* ================= SKILL ARCHETYPES / ALLIES / GORE / MOUNTS ================= */
const ELFX={phys:0xffd0a0,fire:0xff8030,cold:0x8fe0ff,light:0xc0b0ff};
/* Kıyamet Çanı geometrisi paylaşılır: updateFx yalnız malzemeyi atar, her vuruşta yeni geometri GPU'da kalıyordu. */
const BELLGEO07b={};
function elBurst(x,y,z,el,r){if(el==='fire')fireBurst(x,y,z,r);else if(el==='cold')frostBurst(x,y,z,r);else if(el==='light'){sparks(x,y,z,C_LIT,18*r,6*r,.4,.12,2);addLight(x,y+.5,z,0xa090ff,2,.12);}
 else{sparks(x,y,z,[[.8,.7,.6]],10*r,4*r,.4,.08,9);smoke(x,.1,z,4*r,[.12,.1,.08],.7*r,1);}}
/* Exact radial hit test: reject only a proven outside axis before hypot.
   Keep the old strict distance comparison (including the exact boundary). */
function inRadius07b(ax,az,bx,bz,r){const dx=ax-bx,dz=az-bz;if(Math.abs(dx)>r||Math.abs(dz)>r)return false;return Math.hypot(dx,dz)<r;}
function hitArea(x,z,r,s,mult,o){let n=0;for(const e of Z.enemies.slice())if(!e.dead&&inRadius07b(e.x,e.z,x,z,r+e.r))dealHit(e,s,mult,Object.assign({fx:x,fz:z,kb:2.5,noLuck:n++>3},o||{}));breakAt(x,z,r);return n;}
function arcFx(x,z,face,r,col,y){const g=new THREE.Group(),m=new THREE.Mesh(FXG.arc,fadeMat(col,.9));m.rotation.x=-Math.PI/2;g.add(m);g.position.set(x,y||.75,z);g.rotation.y=face-Math.PI/2+.6;g.scale.setScalar(r);
 addFx(g,.26,(o,k)=>{o.children[0].material.opacity=.9*(1-k*k);o.rotation.y=face-Math.PI/2+.6-easeOut(Math.min(1,k*2.5))*1.2;o.scale.setScalar(r*(.9+k*.2));});}
const ARCH={
 arc(s){const p=s.p,big=s.combo===2,r=p.r*Math.sqrt(s.area)*(big?1.2:1),hits=p.hits||1;for(let h=0;h<hits;h++)after(firstSkillImpact07(s)+h*.13,()=>{const[fx,fz]=fwd();let n=0;if(h||!cue262.phase(s))sfx(big&&s.sk!==SKILLS[P.load[0]]?'slam':'swing');if(big){elBurst(P.x+fx*1.5,.3,P.z+fz*1.5,s.sk.el,1);}
   for(const e of Z.enemies.slice()){if(e.dead)continue;const dx=e.x-P.x,dz=e.z-P.z,lim=r+e.r;if(Math.abs(dx)>lim||Math.abs(dz)>lim)continue;const d=Math.hypot(dx,dz);if(d<lim&&Math.acos(clamp((dx*fx+dz*fz)/(d||1),-1,1))<p.arc/2+.2)dealHit(e,s,1,{fx:P.x,fz:P.z,kb:big?7:3.5,noLuck:n++>2,local272:true,cue262:h===0});}
   WHIFF324.finish(s,h,n,P.x+fx*1.2,P.z+fz*1.2);
   breakAt(P.x+fx*1.2,P.z+fz*1.2,1.2);const fc=P.face+((s.combo===1||h%2)?.35:-.15);if(TRACE271.will(s))TRACE271.sweep(s,r,h);
   else{arcFx(P.x,P.z,fc,r,ELFX[s.sk.el]);arcFx(P.x,P.z,fc,r*.82,0xffffff,.8);if(big)arcFx(P.x,P.z,fc+.4,r*1.1,ELFX[s.sk.el],.6);}
   for(let i=0;i<qn(8);i++){const a=P.face+R(-p.arc/2,p.arc/2);PA.emit(P.x+Math.sin(a)*r*.85,.8,P.z+Math.cos(a)*r*.85,Math.sin(a)*2,R(0,1),Math.cos(a)*2,.25,.1,hexArr(ELFX[s.sk.el]),2,2,0);}});},
 line(s){const[fx,fz]=fwd(),len=s.p.len*Math.sqrt(s.area),w=s.p.w*Math.sqrt(s.area);
  after(firstSkillImpact07(s),()=>{if(!cue262.phase(s))sfx(s.sk===SKILLS[P.load[0]]?'swing':'slam');let n=0;
   for(const e of Z.enemies.slice()){if(e.dead)continue;const dx=e.x-P.x,dz=e.z-P.z,al=dx*fx+dz*fz,pe=Math.abs(dx*fz-dz*fx);if(al>-.5&&al<len+e.r&&pe<w/2+e.r)dealHit(e,s,1,{fx:P.x,fz:P.z,kb:5,noLuck:n++>3,local272:true,cue262:true});}
   let yarik=false;
   if(s.key==='s_ezici'){
    const contact=Math.min(len,1.7),cx=P.x+fx*contact,cz=P.z+fz*contact;
    TEMAS272.land(s,cx,cz);yarik=YARIK460.draw(s,cx,cz,fx,fz,len-contact);
   }
   for(let k=.8;k<len;k+=1.1){const x=P.x+fx*k,z=P.z+fz*k,d=impactDecal(TEX.crack,x,z,R(1.4,2),0xffffff,.8,10);if(yarik&&d?.m)d.m.visible=false;elBurst(x,.2,z,s.sk.el,.5);breakAt(x,z,1);}});},
 circle(s){after(firstSkillImpact07(s),()=>circleAt(P.x,P.z,s,s.p.r*Math.sqrt(s.area),1,true));},
 proj(s){const p=s.p,n=s.proj,sp=p.spread||.17;const k=p.kind;const sounds=k.startsWith('arrow')?'arrow':k==='fireball'?'fire':k==='bolt'?'zap':k==='ice'?'ice':'swing';
  const fire=()=>{if(!(cue262.tracked(s)?cue262.phase(s):FOLEY281.release(s,k)))sfx(sounds);for(let i=0;i<n;i++){const a=P.face+(i-(n-1)/2)*sp;spawnProj({kind:k,x:P.x+Math.sin(a)*.6,z:P.z+Math.cos(a)*.6,y:1.1,ang:a,spd:p.spd||14,life:p.life||1.3,own:'p',s,r:k==='arrowbig'?.4:.28,pierce:s.pierce,bounce:s.bounce,expl:p.expl});}};
  if(s.sk.anim==='shoot')after(firstSkillImpact07(s),fire);else fire();if(k==='fireball')addLight(P.x,1.5,P.z,0xff8030,2,.15);},
 chain(s,t){sfx('zap');if(!t||!t.e){const[x,z]=tpos(null,6);boltFx([[P.x,1.2,P.z],[x,.3,z]],ELFX[s.sk.el],null,false,ZINCIR459.air(s,x,z));return;}chainFrom(P.x,P.z,1.2,s,new Set(),false,t.e);},
 ground(s,t){const p=s.p;const[x,z]=p.self?[P.x,P.z]:tpos(t,6),r=p.r*Math.sqrt(s.area);
  if(p.meteor){const m=new THREE.Mesh(FXG.sph,new THREE.MeshBasicMaterial({color:0xffb060}));m.scale.setScalar(.5);
   addFx(m,p.delay,(o,k)=>{o.position.set(lerp(x-4,x,k),lerp(14,0,k*k),lerp(z-2,z,k));PA.emit(o.position.x,o.position.y,o.position.z,R(-.5,.5),R(0,1),R(-.5,.5),.5,.7,pick(C_FIRE),0,2,1);});}
  if(p.bell){const b=new THREE.Group();mesh(BELLGEO07b.g||(BELLGEO07b.g=new THREE.CylinderGeometry(.5,1.3,1.8,16,1,true)),mkMat(0x8a7a5a,{m:.8,r:.35,ds:1}),b,0,.9,0);b.position.set(x,12,z);
   addFx(b,p.delay+1.2,(o,k)=>{const tt=k*(p.delay+1.2);o.position.y=tt<p.delay?lerp(12,0,easeIn(tt/p.delay)):0;o.scale.setScalar(tt<p.delay?1:1+(tt-p.delay)*.1);o.traverse(m=>{if(m.material)m.material.opacity=1;});});}
  const col=p.cloud?0x9fe07a:p.blood?0xc02020:p.bell?0x8fe0ff:s.sk.el==='fire'?0xff8a30:0xffd090;
  const powder=BARUT330.is(s);
  const target=tele({shape:'circle',x,z,r,delay:p.delay,own:'p',s,mult:1,col,cue262:true,onRes:()=>{
   if(p.meteor){fireBurst(x,.5,z,2.2);shake(.6);hitstop(.06);sfx('boom');impactDecal(TEX.scorch,x,z,r*2.4,0xffffff,.9,25);addLight(x,1.5,z,0xff7020,5,.5);ringFx(x,z,0xffa040,.5,r*1.3,.4);}
   else if(p.bell){sfx('bell');shake(.7);frostBurst(x,.5,z,2.5);ringFx(x,z,0x9fdcff,.5,r*1.6,.6);for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,x,z,r*1.3))e.ail.frz+=1.2;}
   else if(p.cloud){sfx('fire');for(let i=0;i<qn(26);i++)PN.emit(x+R(-r,r)*.7,.3,z+R(-r,r)*.7,R(-.3,.3),R(.1,.5),R(-.3,.3),R(2,3.5),R(1,1.6),[.25,.35,.15],0,.3,1);}
   else if(p.blood){sfx('gib');decal(pick(TEX.blood),x,z,r*2.2,0xffffff,.9,5);blood(x,.3,z,20);}
   else{if(s.key==='z_cakma')TEMAS272.land(s,x,z);if(!cue262.phase(s))sfx('slam');shake(.45);const d=impactDecal(TEX.crack,x,z,r*1.6,0xffffff,powder?.24:.85,powder?3:14);elBurst(x,.3,z,s.sk.el,1.4);const legacy=ringFx(x,z,col,.4,powder?r:r*1.2,powder?.28:.35);if(DEPREM461.show(s,x,z,r,false)){if(d?.m)d.m.visible=false;if(legacy)legacy.visible=false;}}
   if(p.haz)hazard({x,z,r:r*.8,t:p.cloud?4:p.blood?4:3,s,mult:p.cloud||p.blood?1:.35,own:'p',kind:p.cloud?'cloud':p.blood?'blood':'fire'});
   if(p.after)tele({shape:'ring',x,z,r:r*1.8,r2:r*.9,delay:.7,own:'p',s,mult:.8,col,onRes:()=>{shake(.3);if(!cue262.phase(s,'wave'))sfx('slam');const legacy=ringFx(x,z,col,r,r*1.9,.3);if(DEPREM461.show(s,x,z,r,true)&&legacy)legacy.visible=false;}});}});
  if(powder)BARUT330.flight(target);},
 wall(s,t){const p=s.p;const n=Math.round(p.n*Math.sqrt(s.area));const el=s.sk.el,kind=el==='fire'?'fire':'spike';const T2=(p.t||3)*s.dur;
  let pts=[];if(p.ring){const[x,z]=tpos(t,5);for(let i=0;i<n;i++){const a=i/n*6.283;pts.push([x+Math.sin(a)*p.ring,z+Math.cos(a)*p.ring]);}}
  else if(p.line){const[fx,fz]=fwd();for(let i=1;i<=n;i++)pts.push([P.x+fx*i*.9,P.z+fz*i*.9]);}
  else{const[x,z]=tpos(t,5);const a=Math.atan2(x-P.x,z-P.z),px=Math.cos(a),pz=-Math.sin(a);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.9;pts.push([x+px*o,z+pz*o]);}}
  sfx(kind==='fire'?'fire':'slam');pts.forEach(([hx,hz],i)=>{if(projWall(hx,hz))return;after(i*.03,()=>{const h=hazard({x:hx,z:hz,r:.65,t:T2,s,mult:1,own:'p',kind});
   if(kind==='spike'){const sp=new THREE.Mesh(RG.cone,mkMat(0xd8ccb0));sp.position.set(hx,0,hz);sp.scale.set(.18,.01,.18);Z.group.add(sp);h.mesh=sp;h.grow=1;}else{SPELL282.wall(hx,hz,T2);sparks(hx,.22,hz,C_FIRE,3,2,.28,.07,5);}});});},
 leap(s,t){const[x0,z0]=[P.x,P.z];let[x1,z1]=tpos(t,5);const d=dist(x0,z0,x1,z1);if(d>s.p.range){x1=x0+(x1-x0)/d*s.p.range;z1=z0+(z1-z0)/d*s.p.range;}
  if(blocked(x1,z1,.3)){x1=x0;z1=z0;}P.leap={x0,z0,x1,z1,t:0,dur:.48,s};P.ifr=.5;sfx('leap');},
 dash(s,t){const p=s.p;let[fx,fz]=fwd();
  if(p.blink){let[x,z]=tpos(t,p.dist);const d=dist(P.x,P.z,x,z);if(d>p.dist){x=P.x+(x-P.x)/d*p.dist;z=P.z+(z-P.z)/d*p.dist;}if(blocked(x,z,.3))return;
   const x0=P.x,z0=P.z;
   sparks(x0,1,z0,C_ICE,20,4,.5,.12,0);P.x=x;P.z=z;sfx('tele');circleAt(x,z,s,p.nova,1);
   ADIM332.draw(s,x0,z0,x,z);return;}
  if(p.back){fx=-fx;fz=-fz;}P.dashS={dx:fx,dz:fz,t:.24,spd:p.dist/.24,s,w:p.w||1.4,hit:new Set(),back:p.back,volley:p.volley||0,vt:0};P.ifr=.3;sfx(p.back?'roll':'leap');},
 whirl(s){P.whirl={t:s.p.dur*s.dur,tick:0,s,r:s.p.r*Math.sqrt(s.area)};},
 rain(s,t){const p=s.p;const[x,z]=tpos(t,6),r=p.r*Math.sqrt(s.area);const n=Math.round(p.n);ringFx(x,z,ELFX[s.sk.el],.3,r,.5,.05,.5);
  for(let i=0;i<n;i++)after(i*(p.dur*s.dur)/n+R(0,.05),()=>{const a=R(0,6.28),rr=Math.sqrt(Math.random())*r,hx=x+Math.sin(a)*rr,hz=z+Math.cos(a)*rr;dropStrike(hx,hz,s,p.sr,p.vis);});},
 orbit(s){P.orbits.push({s,n:s.p.n+(s.proj-1),t:s.p.dur*s.dur,r:s.p.r,kind:s.p.kind,ang:0,cd:new Map(),meshes:null});sfx('summon');},
 totem(s,t){const[x,z]=tpos(t,3);if(blocked(x,z,.3))return;addAlly({kind:'totem',tk:s.p.kind,x,z,t:s.p.dur*s.dur,rate:s.p.rate,s,r:.4});sfx('slam');},
 trap(s,t){const[x,z]=tpos(t,4);addAlly({kind:'trap',x,z,t:12,arm:.5,s,r:.3});sfx('arrow');},
 cone(s){const p=s.p,r=p.r*Math.sqrt(s.area);const[fx,fz]=fwd();const el=s.sk.el;if(!cue262.phase(s))sfx(el==='fire'?'fire':el==='cold'?'ice':'swing');
  if(el==='fire')SPELL282.breath(P.x,P.z,P.face,r,p.arc);
  for(let i=0;i<qn(el==='fire'?11:40);i++){const a=P.face+R(-p.arc/2,p.arc/2),sp=R(6,12)*r/4.5;PA.emit(P.x+fx*.5,1,P.z+fz*.5,Math.sin(a)*sp,R(-.3,.5),Math.cos(a)*sp,R(.3,.45),R(.25,.5),el==='fire'?pick(C_FIRE):el==='cold'?pick(C_ICE):[.9,.8,.7],0,2,1.5);}
  after(firstSkillImpact07(s),()=>{let n=0;for(const e of Z.enemies.slice()){if(e.dead)continue;const dx=e.x-P.x,dz=e.z-P.z,lim=r+e.r;if(Math.abs(dx)>lim||Math.abs(dz)>lim)continue;const d=Math.hypot(dx,dz);if(d<lim&&Math.abs(angDiff(Math.atan2(dx,dz),P.face))<p.arc/2+.15)dealHit(e,s,1,{fx:P.x,fz:P.z,kb:3,noLuck:n++>3,cue262:true});}});},
 curse(s,t){const[x,z]=tpos(t,5),r=s.p.r*Math.sqrt(s.area);decal(TEX.rune,x,z,r*2,s.sk.key==='r_curume'?0x60ff80:0xff4060,.6,2.5,true);ringFx(x,z,0xc040ff,.3,r,.5);sfx('buff');
  for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,x,z,r+e.r)){e.ail.curse=s.p.dur*s.dur;if(s.p.slow)e.ail.cslow=s.p.dur*s.dur;aggro(e);}},
 corpse(s,t){const[x,z]=tpos(t,5);const list=Z.corpses.filter(c=>inRadius07b(c.x,c.z,x,z,8)).sort((a,b)=>dist(a.x,a.z,x,z)-dist(b.x,b.z,x,z)).slice(0,s.p.n+(s.proj-1));
  if(!list.length){msg('Yakında ceset yok');return;}list.forEach((c,i)=>after(i*.08,()=>{Z.corpses.splice(Z.corpses.indexOf(c),1);if(c.rig&&c.rig.root.parent){c.rig.root.visible=false;}
   const r=s.p.r*Math.sqrt(s.area);sfx('gib');shake(.25);blood(c.x,.5,c.z,24);decal(pick(TEX.blood),c.x,c.z,r*1.6,0xffffff,.9,20);flashFx(c.x,.6,c.z,0xff3020,r,.25);
   for(let k=0;k<5;k++)spawnDebris(c.x,.5,c.z,R(-6,6),R(4,9),R(-6,6),'gore',c.col);
   let n=0;for(const e of Z.enemies.slice())if(!e.dead&&inRadius07b(e.x,e.z,c.x,c.z,r+e.r)){const sc=Object.assign({},s,{pk:{phys:s.pk.phys+c.max*.12,fire:s.pk.fire,cold:s.pk.cold,light:s.pk.light}});dealHit(e,sc,1,{fx:c.x,fz:c.z,kb:5,noLuck:n++>2});}}));},
 buff(s){const k=s.p.key;sfx(k==='nara'?'roar':'buff');
  if(k==='nara'){buff('nara',s.p.dur*s.dur,T16('Köz Öfkesi','Ember Rage'),'#ff7935');if(P.cls==='sovalye'&&s.p.isik)buff('mesale',s.p.isik,T16('Meşale','Torchlight'),'#ffb050');ringFx(P.x,P.z,0xff5020,.4,s.p.r,.5);shake(.3);for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,P.x,P.z,s.p.r)){e.ail.stunB+=.7;aggro(e);}}
  else if(k==='demir'){buff('demir',6*s.dur,'Demir Deri','#c0c0c8');P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.15);ringFx(P.x,P.z,0xc0c0d0,.3,2,.5);}
  else if(k==='buzk'){P.shield=ST.maxHp*.3;P.shieldT=8*s.dur;P.shieldC=0x8fe0ff;frostBurst(P.x,1,P.z,1.5);for(const e of Z.enemies)if(!e.dead&&inRadius07b(e.x,e.z,P.x,P.z,s.p.r))e.ail.frz+=1;}
  else if(k==='barut'){sfx('reload');buff('barut',7*s.dur,'Barut Ateşi','#ffb040');fireBurst(P.x,1,P.z,1.2);ringFx(P.x,P.z,0xffa030,.3,s.p.r,.45);shake(.2);}
  else if(k==='kemikz'){P.shield=ST.maxHp*.25;P.shieldT=8*s.dur;P.shieldC=0xe8dcc0;sparks(P.x,1,P.z,[[.9,.85,.75]],20,3,.5,.1);}
  calcStats();},
 summon(s){const p=s.p,max=p.max+ST.minionMax+s.minMax;sfx('summon');
  for(let i=0;i<p.n;i++){const mine=Z.allies.filter(a=>a.kind==='minion'&&a.mk===p.kind);if(mine.length>=max){killAlly(mine[0]);}
   const a=R(0,6.28),x=P.x+Math.sin(a)*1.5,z=P.z+Math.cos(a)*1.5;if(blocked(x,z,.3))continue;ringFx(x,z,0xa03050,.2,1.4,.5);smoke(x,.2,z,6,[.2,.05,.08]);addAlly({kind:'minion',mk:p.kind,x,z,t:1e9,s});}}
};
function circleAt(x,z,s,r,mult,voiced){const el=s.sk.el,col=ELFX[el];if(!voiced||!cue262.phase(s))sfx(el==='cold'?'ice':el==='light'?'zap':el==='fire'?'boom':'slam');
 if(el==='cold'){
  const ice=ICE328.pick(s,voiced);
  if(ice)ICE328.draw(ice,x,z,r);
  else{SPELL282.frost(x,.045,z,r);ringFx(x,z,0xa6d2de,.42,r,.36,.105,.33);}
 }
 else if(el==='fire'){fireBurst(x,.18,z,clamp(r*.63,.55,2.45));ringFx(x,z,0xd66b29,.35,r,.24,.06,.22);}
 else if(el==='light'){
  for(let i=0;i<6;i++){const a=i*Math.PI/3+R(-.18,.18),b=a+R(-.25,.25),sr=r*R(.76,1);
   boltFx([[x,.89,z],[x+Math.sin(b)*sr*.50,.38,z+Math.cos(b)*sr*.50],[x+Math.sin(a)*sr,.1,z+Math.cos(a)*sr]],0xc0b0ff);}
  addLight(x,1.3,z,0xa090ff,1.8,.13);
 }else{
  const blood=WAVE327.matches(s);
  if(blood)WAVE327.draw(x,z,r);else ringFx(x,z,col,.4,r,.35);
  // Keep the native random draws and timing; change only the visible layer.
  sparks(x,.27,z,blood?[[.67,.18,.32]]:[[.64,.49,.36]],20,r*2.2,.32,.10,6);
  decal(TEX.rune,x,z,r*2,blood?0x9c264b:col,blood?.055:.24,blood?.34:1.5,true);
 }
 hitArea(x,z,r,s,mult,{kb:2,cue262:voiced});}
function novaAt(x,z,s,mult){circleAt(x,z,s,3.4*Math.sqrt(s.area),mult);}
function dropStrike(x,z,s,sr,vis){const col=vis==='fire'?0xff8030:vis==='ice'?0xa0e8ff:vis==='bolt'?0xd0c0ff:0xd8c8a8;
 if(vis==='bolt'){boltFx([[x+R(-1,1),10,z+R(-1,1)],[x,0,z]],0xd0c0ff);sparks(x,.2,z,C_LIT,8,4,.3,.1);sfx('zap');addLight(x,2,z,0xa090ff,2.5,.12);hitArea(x,z,sr,s,1,{kb:1});return;}
 const m=new THREE.Mesh(vis==='arrow'?RG.box:FXG.sph,new THREE.MeshBasicMaterial({color:col}));if(vis==='arrow')m.scale.set(.04,.7,.04);else m.scale.setScalar(.18);
 addFx(m,.28,(o,k)=>{o.position.set(x+(1-k)*.8,lerp(9,.2,k),z+(1-k)*.4);if(vis==='fire')PA.emit(o.position.x,o.position.y,o.position.z,0,.5,0,.3,.3,pick(C_FIRE),0,0,0);});
 after(.28,()=>{if(vis==='fire'){fireBurst(x,.2,z,.6);impactDecal(TEX.scorch,x,z,sr*1.4,0xffffff,.6,8);}else if(vis==='ice')frostBurst(x,.2,z,.5);else{sparks(x,.1,z,[[.7,.6,.5]],5,2,.3,.06,9);if(chance(.3))sfx('arrow');}hitArea(x,z,sr,s,1,{kb:1});});}

/* ---------- allies: minions, totems, traps ---------- */
function addAlly(o){o.cd=0;o.hp=o.max=o.kind==='minion'?(o.mk==='golem'?ST.maxHp*1.4:ST.maxHp*.35)*(1+ST.minionLife/100):1e9;
 if(o.kind==='minion'){const d=o.mk==='golem'?{rig:'golem',col:0x7a1018,eye:0xff3030,sc:1.25}:{rig:'skel',col:0xd8ccb0,eye:o.mk==='skelM'?0x7cf2e6:0xff5030,wpn:o.mk==='skelM'?'staff':'sword',wcol:o.mk==='skelM'?0x7cf2e6:null};
  o.rig=buildRig(d);if(o.mk==='skelM')o.rig.holdStaff=1;o.rig.root.position.set(o.x,0,o.z);Z.group.add(o.rig.root);o.r=o.mk==='golem'?.5:.3;o.face=0;o.act=null;}
 else if(o.kind==='totem'){const g=new THREE.Group();const M=propMats();mesh(new THREE.CylinderGeometry(.22,.3,1.6,6),o.tk==='chain'?mkMat(0x2a3a6a,{e:0x3050ff,ei:.4}):M.woodD,g,0,.8,0);
  mesh(RG.oct,new THREE.MeshBasicMaterial({color:o.tk==='chain'?0x9fb0ff:o.tk==='arrow'?0xc8a878:0xff7030}),g,0,1.75,0,.18);if(o.tk==='arrow'){mesh(RG.box,M.wood,g,0,1.4,.2,.9,.08,.08);}
  g.position.set(o.x,0,o.z);g.scale.setScalar(.01);Z.group.add(g);o.g=g;}
 else if(o.kind==='trap'){const g=new THREE.Group();const M=propMats();mesh(RG.cyl,M.metal,g,0,.04,0,.35,.08,.35);for(let i=0;i<6;i++){const a=i/6*6.28;const c=mesh(RG.cone,M.metal,g,Math.cos(a)*.22,.15,Math.sin(a)*.22,.05,.2,.05);}
  mesh(RG.sph,new THREE.MeshBasicMaterial({color:0xff3020}),g,0,.12,0,.05);g.position.set(o.x,0,o.z);Z.group.add(g);o.g=g;}
 Z.allies.push(o);return o;}
function killAlly(a){const i=Z.allies.indexOf(a);if(i<0)return;Z.allies.splice(i,1);if(a.rig){smoke(a.x,.5,a.z,6,[.3,.28,.25]);for(let k=0;k<4;k++)spawnDebris(a.x,.6,a.z,R(-3,3),R(2,5),R(-3,3),'bone');Z.group.remove(a.rig.root);disposeRig(a.rig);}if(a.g)Z.group.remove(a.g);}
function nearestEnemy(x,z,r){let b=null,bd=r;for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,x,z);if(d<bd){bd=d;b=e;}}return b;}
function updateAllies(dt){for(let i=Z.allies.length-1;i>=0;i--){const a=Z.allies[i];a.t-=dt;a.cd-=dt;if(a.t<=0||a.hp<=0){killAlly(a);continue;}if(a.tik){a.tik(dt);continue;}
  if(a.kind==='totem'){a.g.scale.setScalar(Math.min(1,a.g.scale.x+dt*4));a.g.children[1].rotation.y+=dt*3;if(a.cd>0)continue;const e=nearestEnemy(a.x,a.z,a.tk==='slam'?2.8:9);if(!e)continue;a.cd=a.rate;
   if(a.tk==='slam'){circleAt(a.x,a.z,a.s,a.s.p.r||2.6,1);a.g.position.y=.3;after(.1,()=>{if(a.g)a.g.position.y=0;});}
   else if(a.tk==='chain'){chainFrom(a.x,a.z,1.8,a.s,new Set(),true,e);}
   else{const an=Math.atan2(e.x-a.x,e.z-a.z);sfx('arrow');for(let k=-1;k<=1;k++)spawnProj({kind:'arrow',x:a.x,z:a.z,y:1.4,ang:an+k*.12,spd:22,life:.7,own:'p',s:a.s,r:.25,pierce:0,bounce:0});a.g.rotation.y=an;}continue;}
  if(a.kind==='trap'){a.arm-=dt;a.g.children[a.g.children.length-1].material.color.setHex(a.arm>0?0x602010:Math.sin(T*10)>0?0xff3020:0x801010);if(a.arm>0)continue;
   const e=nearestEnemy(a.x,a.z,1.3);if(e){killAlly(a);sfx('boom');shake(.3);sparks(a.x,.3,a.z,[[.8,.8,.8]],24,7,.4,.08,9);blood(a.x,.4,a.z,8);hitArea(a.x,a.z,a.s.p.r*Math.sqrt(a.s.area),a.s,1,{kb:5});impactDecal(TEX.crack,a.x,a.z,2.5,0xffffff,.8,10);}continue;}
  // minion
  const ms=minionInst(a.mk);const e=nearestEnemy(a.x,a.z,10);let spd=0;const range=a.mk==='skelM'?6:a.mk==='golem'?1.6:1.2;
  if(a.act){a.actT+=dt;if(!a.hd&&a.actT>a.actDur*.5){a.hd=1;if(a.mk==='skelM'&&a.tgt&&!a.tgt.dead){const an=Math.atan2(a.tgt.x-a.x,a.tgt.z-a.z);spawnProj({kind:'ice',x:a.x,z:a.z,y:1.2,ang:an,spd:14,life:1,own:'p',s:ms,r:.25,pierce:0,bounce:0});}
    else if(a.mk==='golem'){hitArea(a.x+Math.sin(a.face)*.8,a.z+Math.cos(a.face)*.8,1.8,ms,1,{kb:4});shake(.12);smoke(a.x,.2,a.z,4);}else if(a.tgt&&!a.tgt.dead&&dist(a.tgt.x,a.tgt.z,a.x,a.z)<range+.6)dealHit(a.tgt,ms,1,{fx:a.x,fz:a.z,kb:2,noLuck:1});}
   if(a.actT>=a.actDur)a.act=null;}
  else if(e){const d=dist(e.x,e.z,a.x,a.z);a.face=Math.atan2(e.x-a.x,e.z-a.z);if(d>range){const sp=(a.mk==='golem'?3:3.8)*dt;moveEnt(a,(e.x-a.x)/d*sp,(e.z-a.z)/d*sp,a.r);spd=3.5;}
   else if(a.cd<=0){a.act=a.mk==='skelM'?'cast':a.mk==='golem'?'slam':'swing';a.actT=0;a.actDur=a.mk==='golem'?.8:.5;a.hd=0;a.tgt=e;a.cd=a.mk==='golem'?1.2:.9;}}
  else{const d=dist(P.x,P.z,a.x,a.z);if(d>2.6){const sp=Math.min(d-2,5.5)*dt*1.8;a.face=Math.atan2(P.x-a.x,P.z-a.z);moveEnt(a,(P.x-a.x)/d*sp,(P.z-a.z)/d*sp,a.r);spd=4;}if(d>18){a.x=P.x+R(-1,1);a.z=P.z+R(-1,1);}}
  a.rig.root.position.set(a.x,0,a.z);a.rig.yaw.rotation.y+=angDiff(a.face,a.rig.yaw.rotation.y)*Math.min(1,dt*10);animRig(a.rig,dt,{spd,act:a.act,actT:a.actT,actDur:a.actDur,hurt:0,T});}}

/* ---------- orbits ---------- */
function updateOrbits(dt){for(let i=P.orbits.length-1;i>=0;i--){const o=P.orbits[i];o.t-=dt;
  if(!o.meshes){o.meshes=[];for(let k=0;k<o.n;k++){const m=ORBIT333.mesh(o)||prjMesh(o.kind==='blade'?'blade':o.kind==='bone'?'bone':'bolt');scene.add(m);o.meshes.push(m);}}
  if(o.t<=0){o.meshes.forEach(m=>{scene.remove(m);m.traverse(x=>x.material&&x.material.dispose());});P.orbits.splice(i,1);continue;}
  o.ang+=dt*(o.kind==='bolt'?3.2:4.5);o.meshes.forEach((m,k)=>{const a=o.ang+k/o.n*6.283;const x=P.x+Math.sin(a)*o.r,z=P.z+Math.cos(a)*o.r;m.position.set(x,1,z);m.rotation.y=a+Math.PI/2;ORBIT333.tick(m,o,k);
   if(chance(.3*QF))PA.emit(x,1,z,0,0,0,.25,.12,hexArr(ELFX[o.s.sk.el]),0,0,0);
   for(const e of Z.enemies){if(e.dead)continue;if(inRadius07b(e.x,e.z,x,z,e.r+.35)){const c=o.cd.get(e)||0;if(T-c>.35){o.cd.set(e,T);dealHit(e,o.s,1,{fx:P.x,fz:P.z,kb:1.5,noLuck:chance(.7)});}}}});}}

/* ---------- gore / debris ---------- */
const DEB=[];const debMat={};
function dMat(kind,col){const k=kind+(col||0);if(!debMat[k])debMat[k]=kind==='ice'?new THREE.MeshStandardMaterial({color:0xa8e8ff,emissive:0x2a6a8a,roughness:.1,metalness:.3,transparent:true,opacity:.85}):kind==='bone'?mkMat(0xd8ccb0):kind==='ash'?mkMat(0x1a1410,{e:0x401000}):mkMat(col||0x6a1010);return debMat[k];}
function spawnDebris(x,y,z,vx,vy,vz,kind,col,obj){if(DEB.length>120){const o=DEB.shift();scene.remove(o.m);}
 const m=obj||new THREE.Mesh(kind==='ice'?RG.oct:RG.box,dMat(kind,col));if(!obj){const s=kind==='ice'?R(.08,.18):R(.07,.16);m.scale.set(s,s*R(.6,1.4),s);}m.position.set(x,y,z);scene.add(m);
 DEB.push({m,vx,vy,vz,rx:R(-12,12),rz:R(-12,12),t:0,life:R(3,4.5),kind,s0:m.scale.clone()});}
function updateDebris(dt){for(let i=DEB.length-1;i>=0;i--){const d=DEB[i];d.t+=dt;const m=d.m;if(d.vy!==0||m.position.y>.05){d.vy-=20*dt;m.position.x+=d.vx*dt;m.position.y+=d.vy*dt;m.position.z+=d.vz*dt;m.rotation.x+=d.rx*dt;m.rotation.z+=d.rz*dt;
   if(d.kind==='gore'&&chance(.35*QF))PN.emit(m.position.x,m.position.y,m.position.z,0,0,0,.4,.06,C_BLOOD,6,0,0);
   if(m.position.y<.06){m.position.y=.06;if(Math.abs(d.vy)>2.5){d.vy=-d.vy*.32;d.vx*=.55;d.vz*=.55;d.rx*=.5;d.rz*=.5;if(d.kind==='gore'&&chance(.3))decal(pick(TEX.blood),m.position.x,m.position.z,R(.3,.6),0xffffff,.8,15);}else{d.vy=0;d.vx=d.vz=0;}}
   if(Z&&projWall(m.position.x,m.position.z)){d.vx*=-.4;d.vz*=-.4;}}
  if(d.t>d.life){const k=(d.t-d.life)/.6;m.scale.copy(d.s0).multiplyScalar(Math.max(0,1-k));if(k>=1){scene.remove(m);DEB.splice(i,1);}}}}
function clearDebris(){for(const d of DEB)scene.remove(d.m);DEB.length=0;}
function killFX(e,info){const dx=info.dx||0,dz=info.dz||0,l=Math.hypot(dx,dz)||1,nx=dx/l,nz=dz/l,F=info.force||1;
 const col=e.d.col;const r=e.rig;
 if(e.ail.frozen>0||info.el==='cold'&&!e.boss){sfx('shatter');r.root.visible=false;e.gone=1;
  for(let i=0;i<qn(14);i++)spawnDebris(e.x,R(.3,1.4)*(e.d.sc||1),e.z,nx*R(2,6)+R(-3,3),R(2,7),nz*R(2,6)+R(-3,3),'ice');frostBurst(e.x,1,e.z,1);return;}
 if(info.el==='fire'&&!e.boss){sfx('ash');e.ash=1;r.mats.forEach(m=>{m.color&&m.color.setHex(0x1a1410);m.emissive&&m.emissive.setHex(0x602000);});
  for(let i=0;i<qn(20);i++)PA.emit(e.x+R(-.3,.3),R(.2,1.6)*(e.d.sc||1),e.z+R(-.3,.3),R(-.5,.5),R(1,3),R(-.5,.5),R(.6,1.4),R(.05,.12),pick(C_FIRE),-.5,.5,0);
  e.dvx=nx*1.7;e.dvz=nz*1.7;return;}
 if(info.el==='light'&&!e.boss){
  e.shock277=true;e.dvx=nx*3;e.dvz=nz*3;
  if(FX13.on&&!SET.nf12&&!KOR182.reduce.matches){
   for(let i=0;i<qn(12);i++){
    const a=i*2.4;
    PA.emit(e.x,.35+i*.08,e.z,Math.sin(a)*3.6,R(.3,2.5),Math.cos(a)*3.6,.22,.09,pick(C_LIT),5,3,-2);
   }
  }
  return;
 }
 if(info.over>.35||info.crit&&chance(.55)||info.big){sfx('gib');rumble(.5,.8,110);blood(e.x,1,e.z,26,Math.atan2(nx,nz));
  if(r.head&&r.kind!=='beast'&&chance(.7)){const wp=new THREE.Vector3();r.head.getWorldPosition(wp);
   // Keep the old debris slot, particle sequence and RNG, but do not show a
   // second (random) severed part when there is a confirmed directional cut.
   const legacy=info.part393?DARBE393.decoy():r.head;
   if(!info.part393)r.head.parent.remove(r.head);
   legacy.position.set(0,0,0);legacy.scale.multiplyScalar(e.d.sc||1);
   spawnDebris(wp.x,wp.y,wp.z,nx*R(3,7)*F+R(-1,1),R(5,9),nz*R(3,7)*F+R(-1,1),'gore',col,legacy);}
  for(let i=0;i<qn(5);i++)spawnDebris(e.x,R(.5,1.2),e.z,nx*R(2,6)*F+R(-3,3),R(3,8),nz*R(2,6)*F+R(-3,3),'gore',i%2?col:0x6a0a0a);
  decal(pick(TEX.blood),e.x+nx*.8,e.z+nz*.8,R(1.4,2.4),0xffffff,.9,30);}
 else if(info.el==='light'){sparks(e.x,1,e.z,C_LIT,16,5,.4,.1,3);r.mats.forEach(m=>m.color&&m.color.multiplyScalar(.35));}
 if(info.part393)DARBE393.cut(e,info.part393); e.dvx=nx*(4+F*4)*(e.boss?0:1);e.dvz=nz*(4+F*4)*(e.boss?0:1);}

/* ---------- kill streak ---------- */
const STREAKS=[[10,'Katliam'],[25,'Kıyım'],[50,'Kan Gölü'],[100,'Mezbaha'],[200,'Kıyamet']];
function addStreak(){P.streak++;P.streakT=3.2;const m=STREAKS.find(s=>s[0]===P.streak);if(m){sfx('streak');const xp=Math.round(xpNeed(P.lvl)*.015*m[0]/10);gainXp(xp);
  const el=$('#streakB');el.innerHTML=`<b>${m[1]}!</b><span>+${xp} tecrübe</span>`;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');shake(.2);}
 if(P.streak>(P.bestStreak||0))P.bestStreak=P.streak;}
function xpWisp(x,z){const m=new THREE.Mesh(FXG.sph,new THREE.MeshBasicMaterial({color:0xffe090}));m.scale.setScalar(.07);const x0=x,z0=z,t0=R(0,.15);
 addFx(m,.7,(o,k)=>{const kk=clamp((k-t0)/(1-t0),0,1),e=easeIn(kk);o.position.set(lerp(x0,P.x,e),1+Math.sin(kk*3.14)*1.2+.2,lerp(z0,P.z,e));});}

/* ---------- mounts ---------- */
function buildMount(k){const M=MOUNTS[k];const r=buildRig({rig:'beast',col:M.col,eye:M.eye,sc:1.55,long:1,mane:k==='aygir'?0xff3060:k==='kurt'?0x7cf2e6:0x2a1a10});return r;}
function toggleMount(){if(!P.mount){msg('Binek yok · Kül Kalesi ahırından al');return;}if(P.riding){dismount();return;}
 if(P.lastHit<2.5){msg('Savaşta binilmez');return;}if(P.dead||P.mountCast>0)return;P.mountCast=.6;sfx('summon');ringFx(P.x,P.z,0xffa040,.3,1.6,.6);}
function doMount(){if(!P.mRig||P.mRig.key!==P.mount){if(P.mRig){scene.remove(P.mRig.root);disposeRig(P.mRig);}P.mRig=buildMount(P.mount);P.mRig.key=P.mount;}
 scene.add(P.mRig.root);P.riding=true;sfx('whinny');smoke(P.x,.2,P.z,10,[.15,.12,.1],.9,1);calcStats();}
function dismount(attack){if(!P.riding)return;P.riding=false;if(P.mRig)scene.remove(P.mRig.root);P.rig.root.position.y=0;if(P.rig.legL){P.rig.legL.rotation.z=0;P.rig.legR.rotation.z=0;}
 smoke(P.x,.2,P.z,8,[.15,.12,.1],.9,1);if(attack){P.dismountBonus=1;after(.05,()=>{P.dismountBonus=0;});}calcStats();}

function koFx(e){try{const d=document.createElement('div');d.className='ko';d.textContent=pick(['YOK EDİLDİ!','PARÇALANDI!','K.O.!']);document.body.appendChild(d);setTimeout(()=>d.remove(),1100);ringFx(e.x,e.z,0xffd060,.4,4,.5);rumble(.8,.6,220);}catch(x){}}
