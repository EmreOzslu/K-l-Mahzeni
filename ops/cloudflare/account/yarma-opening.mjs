export function ashRecovery001(e){
 return !!(e&&e.act&&e.hitDone&&e.actDur>0&&e.actT<e.actDur&&!e.dead&&!e.gone&&
  !(e.shieldT>0)&&!e.sumNow&&!(e.ail?.frozen>0)&&!(e.ail?.stunned>0));
}
export function ashCrushBonus001(e){
 return e.boss||e.rar===3?.10:e.guard||e.rar>=2?.16:.22;
}
export function ashCleaveReady001(m,e,t){
 return !!(m&&m.count===1&&m.start<=t&&t<m.until&&ashRecovery001(e));
}
export function patchYarmaOpening001(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P001 anchor '+a.slice(0,155));s=s.slice(0,i)+b+s.slice(i+a.length);}
 const code=[ashRecovery001,ashCrushBonus001,ashCleaveReady001].join('\n');
 const first='const DUEL586=(()=>{';
 once(first,code+'\n'+first);
 once('const marks=new WeakMap(),pending=new WeakMap();','const marks=new WeakMap(),pending=new WeakMap(),spent001=new WeakMap();');
 const accepted='if(!deferred44)startCd44();';
 once(' function useSkill(idx){',' const ashAcceptedPress001=new WeakSet();\n function useSkill(idx){');
 once(accepted,accepted+"\n if(key==='s_yarma'||key==='s_ezici')ashAcceptedPress001.add(s);");
 once("const C={m:1,crit:0,nocrit:0,add:0};ON.emit('preHit',e,s,C);","const C={m:1,crit:0,nocrit:0,add:0};ON.emit('preHit',e,s,C,o);");
 once('res=_dh.call(this,e,s,m,o);','res=_dh.call(this,e,s,m,C.ashCrush001?{...o,ashCrush001:C.ashCrush001}:o);');
 once(' tot=Math.max(1,Math.round(tot));e.hp-=tot;', ' if(o.ashCrush001&&s.key==="s_ezici")tot*=1+o.ashCrush001;\n tot=Math.max(1,Math.round(tot));e.hp-=tot;');
 once('function before(e,s,c){','function before(e,s,c,o){');
 once(`  const m=current(e);
  if(m?.last===s)return;
  let kind='';
  if(knight){
   if(m?.count===2&&(s.key==='s_ezici'||s.key==='s_yarma'&&s.combo>=2))kind='cleave';
  }else if(m?.el)kind=reaction(m.el,s.sk.el);`,`  const m=current(e);
  if(m?.last===s)return;
  const direct001=knight&&ashAcceptedPress001.has(s)&&o?.local272===true&&o.cue262===true;
  let kind='';
  if(knight){
   if(direct001&&s.key==='s_ezici'&&ashCleaveReady001(m,e,T))kind='cleave';
  }else if(m?.el)kind=reaction(m.el,s.sk.el);`);
 once(`pending.set(e,{s,kind,interrupt:left>0&&left<=.18&&heavy(s),stamp:e.actStamp});
  if(kind)c.m*=kind==='cleave'?1.32:kind==='flare'?1.28:1.16;`,
 `pending.set(e,{s,kind,direct001,interrupt:left>0&&left<=.18&&heavy(s),stamp:e.actStamp});
  if(kind==='cleave')c.ashCrush001=ashCrushBonus001(e);
  else if(kind)c.m*=kind==='flare'?1.28:1.16;`);
 once("   if(kind==='cleave')e.ail.vuln=Math.max(e.ail.vuln||0,2);\n","");
 once(`   const count=s.key==='s_yarma'&&!kind?Math.min(2,(m?.count||0)+1):0;
   const el=P.cls==='cadi'&&!kind?s.sk.el:null;
   marks.set(e,{p:P,z:Z,last:s,start:T,until:T+(el?3:2.1),count,el});`,`   if(P.cls==='sovalye'){
    if(kind==='cleave'){marks.delete(e);spent001.set(e,{p:P,z:Z,until:T+3.8});}
    else if(q.direct001&&s.key==='s_yarma'&&!m){
     const used=spent001.get(e);
     if(!used||used.p!==P||used.z!==Z||used.until<=T)marks.set(e,{p:P,z:Z,last:s,start:T,until:T+2.1,count:1,el:null});
    }
   }else{
    const el=!kind?s.sk.el:null;
    marks.set(e,{p:P,z:Z,last:s,start:T,until:T+(el?3:2.1),count:0,el});
   }`);
 once(`   for(let i=0;i<m.count;i++){
    const x=i*.14-.07;line(x-.04,-.095,x+.04,.095,0xffcd7b);line(x,-.095,x+.08,.095,0xffaa36);
   }`,
 `   if(ashCleaveReady001(m,e,T)){
    line(-.115,-.075,0,.12,0xffdf91);line(0,.12,.115,-.075,0xffdf91);
    line(-.075,-.10,0,.025,0xffb65c);line(0,.025,.075,-.10,0xffb65c);
   }else{line(-.037,-.09,.037,.09,0xc7af83);}`);
 once('Aynı hedefe iki Yarma isabet ettir. İki çizgi görünürken üçüncü kombo vuruşu veya Ezici Darbe %32 ek hasar verir ve hedefi savunmasız bırakır.',
 'Yarma isabeti bir çizgi bırakır. Hedef saldırısından sonra toparlanırken işaret çentiğe dönüşür. O anda Ezici Darbe normal hedefe %22, elite %16, bossa %10 ek hasar verir; ek sersemletme yapmaz.');
 once('Land two Cleaves on one foe. With both notches lit, finish with the third combo swing or Crushing Blow for 32% extra damage and Vulnerability.',
 'A landed Cleave leaves a slash. It turns into a chevron while the target recovers from an attack. Crushing Blow then deals 22% extra damage to normal foes, 16% to elites and 10% to bosses, without extra stagger.');
 return s;
}
