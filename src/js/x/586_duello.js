/* 586 · Düello. Yalnız yerel, tek oyunculu mahzen. Kayıt ve düşman şeması değişmez. */
const DUEL586=(()=>{
 const rules={
  cut:['Kesildi','Interrupted',0xffcb73,156],
  cleave:['Zırh yarıldı','Sunder',0xff9445,92],
  steam:['Buhar','Steam',0xe1f5ff,210],
  arc:['İletim','Conduction',0xa6bfff,450],
  flare:['Tutuşma','Flare',0xff6938,117]
 };
 const direct=new Set(['s_yarma','s_ezici','s_kalkan','s_hamle','s_alev','c_kivilcim','c_atestopu','c_buzhalka','c_buzmizrak','c_zincir','c_ejder']);
 const marks=new WeakMap(),pending=new WeakMap();
 let owner,zone,nextLight=0,nextCue=0,lastT=0;
 function active(){
  return MODE==='play'&&P&&!P.dead&&Z?.kind==='dungeon'&&!Z.pvp&&!NET.on&&!NET.cosm&&SET.duel586!==false&&
   (P.cls==='sovalye'||P.cls==='cadi');
 }
 function target(e){
  return e&&!e.dead&&!e.gone&&!e.ally&&!e.rise&&e.pvp==null&&e.ail;
 }
 function heavy(s){return s.key==='s_ezici'||s.key==='s_kalkan'||s.key==='s_hamle'||s.key==='c_buzmizrak'||s.key==='c_atestopu';}
 // Same action clock as basicAI. Scripted attacks and summons have their own telegraphs.
 function remaining(e){
  if(e.boss||e.lord||!e.act||e.hitDone||e.onAct||e.sumNow||e.hitAt>1||e.ail.stunned>0||e.ail.frozen>0||e.shieldT>0)return 0;
  if(e.act!=='claw'&&e.act!=='swing'&&e.act!=='bite'&&
     !((e.act==='shoot'||e.act==='cast')&&(e.d.ai==='ranged'||e.d.ai==='summoner')))return 0;
  return (e.actDur*(e.hitAt||.55)-e.actT)/(e.aff?.includes('hiz')?1.35:1);
 }
 function reaction(from,to){
  if(from===to)return '';
  if(from==='cold'||to==='cold')return from==='fire'||to==='fire'?'steam':'arc';
  return 'flare';
 }
 function current(e){
  const m=marks.get(e);
  return m&&m.p===P&&m.z===Z&&m.start<=T&&T<m.until?m:null;
 }
 function before(e,s,c){
  if(e)pending.delete(e);
  if(!s||!direct.has(s.key)||s.cosm||s.call||s.fin436||!active()||!target(e)||e.shieldT>0)return;
  const knight=P.cls==='sovalye';
  if(knight!==(s.key[0]==='s'))return;
  const m=current(e);
  if(m?.last===s)return;
  let kind='';
  if(knight){
   if(m?.count===2&&(s.key==='s_ezici'||s.key==='s_yarma'&&s.combo>=2))kind='cleave';
  }else if(m?.el)kind=reaction(m.el,s.sk.el);
  const left=remaining(e);
  pending.set(e,{s,kind,interrupt:left>0&&left<=.18&&heavy(s),stamp:e.actStamp});
  if(kind)c.m*=kind==='cleave'?1.32:kind==='flare'?1.28:1.16;
 }
 function impact(e,s,damage,crit,o){
  if(!e||!s||!direct.has(s.key))return;
  const q=pending.get(e);if(!q||q.s!==s)return;
  pending.delete(e);
  if(!(damage>0)||!active()||o?.fin436)return;
  let kind=q.kind;
  const m=current(e);
  if(!e.dead){
   if(q.interrupt&&q.stamp===e.actStamp&&remaining(e)>0){
    e.act=null;e.clashT=0;e.hitAt=null;e.hitDone=1;e.cd=Math.max(e.cd||0,.85);
    e.ail.stunned=Math.max(e.ail.stunned||0,.4);
    cue(e,'cut');
   }
   if(kind==='cleave')e.ail.vuln=Math.max(e.ail.vuln||0,2);
   if(kind==='steam'&&!e.boss&&!e.lord)e.ail.cslow=Math.max(e.ail.cslow||0,1.4);
   if(kind==='arc')e.ail.shock=Math.max(e.ail.shock||0,2.2);
   const count=s.key==='s_yarma'&&!kind?Math.min(2,(m?.count||0)+1):0;
   const el=P.cls==='cadi'&&!kind?s.sk.el:null;
   marks.set(e,{p:P,z:Z,last:s,start:T,until:T+(el?3:2.1),count,el});
  }
  if(kind)cue(e,kind);
  if(!kind&&(heavy(s)||crit||s.combo>=2))light(e,s.kor579?0xff6924:s.sk.el==='cold'?0x91edff:s.sk.el==='light'?0xb0a6ff:s.sk.el==='fire'?0xff7133:0xffc780,1.55);
 }
 function calm(){return KOR182.reduce.matches||SET.shake===false||SET.nf12||!FX13.on||fxLv110()<=0;}
 function light(e,col,intensity){
  if(LOW||calm()||T<nextLight)return;
  nextLight=T+.105;
  addLight(e.x,1.25,e.z,col,intensity,.16);
 }
 function cue(e,kind){
  const row=rules[kind];light(e,row[2],2.65);
  if(T<nextCue)return;
  nextCue=T+.17;
  dmgNum(e.x,e.z,T16(row[0],row[1]),'stun',false,1);
  if(SET.sound&&AU.ctx?.state==='running'){
   tone(row[3],.19,'triangle',.11,row[3]*.53);
   tone(kind==='arc'?820:118,.23,'sine',.105,kind==='arc'?470:51,.036);
  }
  if(calm())return;
  const count=LOW?6:16,c=row[2],col=[(c>>16)/255,(c>>8&255)/255,(c&255)/255];
  for(let i=0;i<count;i++){
   const a=i/count*6.2832,x=Math.sin(a),z=Math.cos(a),v=kind==='steam'?1:kind==='cut'?2:4;
   const up=kind==='steam'?3+i%3:kind==='arc'?i%2?4:-2:kind==='cleave'?x*3:1+i%3;
   PA.emit(e.x+x*.28,1,e.z+z*.28,x*v,up,z*v,.28,.105,col,kind==='steam'?-1:6,2,kind==='steam'?2:-.85);
  }
 }
 // One shared line buffer. In screen-facing space each notch is a landed
 // strike, each coloured diamond an element. The closing arc is a clock.
 const attrs=['position','color'],limit=5,points=new Float32Array(limit*64*3),colors=new Float32Array(points.length);
 let mesh,n=0,cx,cy,cz,rightX,rightZ,upX,upY,upZ;
 function vertex(x,y,col){
  colors[n]=(col>>16)/255;points[n++]=cx+rightX*x+upX*y;
  colors[n]=(col>>8&255)/255;points[n++]=cy+upY*y;
  colors[n]=(col&255)/255;points[n++]=cz+rightZ*x+upZ*y;
 }
 function line(x,y,u,v,col){vertex(x,y,col);vertex(u,v,col);}
 function glyph(e,m,t){
  const mat=camera.matrixWorld.elements;
  rightX=mat[0];rightZ=mat[2];upX=mat[4];upY=mat[5];upZ=mat[6];
  cx=e.x;cz=e.z;cy=(e.rig.root.position.y||0)+2.18*(e.d.sc||1)+.22;
  if(m?.el){
   const col=m.el==='fire'?0xff7824:m.el==='cold'?0x55eaff:0xc79cff;
   const sides=m.el==='fire'?3:m.el==='cold'?6:4;
   for(let i=0;i<sides;i++){
    const a=i*6.2832/sides,b=(i+1)*6.2832/sides;
    line(.125*Math.sin(a),.125*Math.cos(a),.125*Math.sin(b),.125*Math.cos(b),col);
   }
  }else if(m?.count){
   for(let i=0;i<m.count;i++){
    const x=i*.14-.07;line(x-.04,-.095,x+.04,.095,0xffcd7b);line(x,-.095,x+.08,.095,0xffaa36);
   }
  }
  if(t>0){
   const col=t<=.18?0xffce65:0xff5845;
   const steps=calm()?16:Math.ceil(16*Math.min(1,t/.42));
   for(let j=0;j<steps;j++){
    const a=j*Math.PI/8,b=a+Math.PI/8;
    line(Math.sin(a)*.25,Math.cos(a)*.25,Math.sin(b)*.25,Math.cos(b)*.25,col);
   }
   if(t<=.18){line(-.36,.065,-.26,0,col);line(-.36,-.065,-.26,0,col);line(.36,.065,.26,0,col);line(.36,-.065,.26,0,col);}
  }
 }
 const near=[],score=[];
 function draw(){
  if(mesh)mesh.visible=false;
  if(!active())return;
  if(zone!==Z||owner!==P||lastT>T){owner=P;zone=Z;nextLight=nextCue=0;}
  lastT=T;
  if(SET.uyari265===false||SET.nf12)return;
  let len=0;const cap=LOW?2:limit;
  for(const e of Z.enemies){
   if(!target(e)||!e.rig?.root||e.rig.root.visible===false)continue;
   const dx=e.x-P.x,dz=e.z-P.z,d=dx*dx+dz*dz;if(d>100)continue;
   const t=remaining(e),m=current(e);
   if(!(t>0)&&!m?.count&&!m?.el)continue;
   const rank=d+(t>0?t<=.18?-200:-100:0);
   let i=len;while(i>0&&score[i-1]>rank)i--;
   if(i>=cap)continue;
   for(let j=Math.min(len,cap-1);j>i;j--){near[j]=near[j-1];score[j]=score[j-1];}
   near[i]=e;score[i]=rank;if(len<cap)len++;
  }
  n=0;
  for(let i=0;i<len;i++){const e=near[i];glyph(e,current(e),remaining(e));near[i]=null;}
  if(!n)return;
  if(!mesh){
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.BufferAttribute(points,3).setUsage(THREE.DynamicDrawUsage));
   g.setAttribute('color',new THREE.BufferAttribute(colors,3).setUsage(THREE.DynamicDrawUsage));
   mesh=new THREE.LineSegments(g,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}));
   mesh.frustumCulled=false;mesh.renderOrder=6;mesh.name='Düello';scene.add(mesh);
  }
  mesh.visible=true;mesh.geometry.setDrawRange(0,n/3);
  for(const k of attrs){
   const a=mesh.geometry.attributes[k];a.updateRange.offset=0;a.updateRange.count=n;a.needsUpdate=true;
  }
 }
 ON.add('preHit',before,-80,'duel586');ON.add('hit',impact,-80,'duel586');
 XTICK.push(draw);
 return {remaining,current,draw};
})();
// The guide lives in the skills panel, never over the battlefield.
if(typeof skillsHTML==='function'){
 const skills586=skillsHTML;
 skillsHTML=function(){
  const html=skills586.apply(this,arguments);
  if(!P||NET.on||SET.duel586===false||P.cls!=='sovalye'&&P.cls!=='cadi')return html;
  const knight=P.cls==='sovalye';
  const tip=knight?T16(
   'Aynı hedefe iki Yarma isabet ettir. İki çizgi görünürken üçüncü kombo vuruşu veya Ezici Darbe %32 ek hasar verir ve hedefi savunmasız bırakır.',
   'Land two Cleaves on one foe. With both notches lit, finish with the third combo swing or Crushing Blow for 32% extra damage and Vulnerability.'):
   T16('Üç saniye içinde aynı hedefte iki farklı element birleştir. Buz ve ateş yavaşlatır, buz ve yıldırım şok verir, ateş ve yıldırım %28 ek hasar verir.',
   'Combine two elements on one foe within three seconds. Ice and fire slow, ice and lightning shock, fire and lightning deal 28% extra damage.');
  const stop=knight?T16('Ezici Darbe, Kalkan Hücumu veya Çöküş Hamlesi','Crushing Blow, Shield Charge or Collapse'):T16('Ateş Topu veya Buz Mızrağı','Fireball or Ice Spear');
  return html+'<details class="duel586" style="margin:10px 0;padding:9px 12px;border:1px solid #a28a6055;border-radius:6px;line-height:1.45">'+
   '<summary style="color:#f1cc87;cursor:pointer">'+T16('Tek oyunculu · Kombo ve saldırı kesme','Solo · Combos and interrupts')+'</summary><p>'+tip+'</p>'+
   T16('Halka altın rengine döndüğünde sıradan saldırıları kesmek için şu becerilerden biriyle isabet ettir. ','When the ring turns gold, interrupt ordinary attacks by landing one of these skills. ')+
   '<b>'+stop+'</b>.</details>';
 };
}
