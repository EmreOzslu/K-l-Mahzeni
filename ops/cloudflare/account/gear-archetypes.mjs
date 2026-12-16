const tap030={
 sword:['sovalye','s_kalkan','s_ezici','cd',1,.70,1.25,'Nöbetçi','Vanguard'],
 axe:['sovalye','s_ezici',null,'hp',2,.02,.035,'Kül Kasabı','Ash Reaver'],
 mace:['sovalye','s_ezici',null,'hp',2,.02,.035,'Kül Kasabı','Ash Reaver'],
 great:['sovalye','s_hamle','s_kasirga','cd',1,.8,1.35,'Koru Yaran','Ember Cleaver'],
 wand:['cadi','c_buzhalka','c_zincir','cd',2,.8,1.35,'Fırtına Dokuyucu','Stormweaver'],
 staff:['cadi','c_atestopu',null,'mana',1,.045,.075,'Köz Yazmanı','Ember Scribe'],
 orb:['cadi','c_zincir','c_isin','cd',1,.9,1.5,'Kırağı Yörüngesi','Frost Orbit']
};
export function ashGearSet030(cls,gear,family=gear?.weapon?.m){
 const row=Object.hasOwn(tap030,family)?tap030[family]:null;
 if(!row||row[0]!==cls)return null;
 const parts=[gear?.weapon,gear?.armor,gear?.boots],slots=['weapon','armor','boots'];
 const steps=parts.map((p,i)=>p?.kind==='gear'&&p.slot===slots[i]&&(!p.cls||p.cls===cls)&&!p.unid&&Number.isFinite(p.il)?p.il:0);
 const level=Math.min(...steps);
 return {row,level,rank:level>=100?2:level>=10?1:0};
}
export function ashGearTrigger030(state,facts){
 const {row,rank,sameCast,lit,chilled}=facts;
 if(!rank||!sameCast||state.used)return false;
 if(row[1]==='c_atestopu'&&!lit||row[1]==='c_zincir'&&!chilled)return false;
 return facts.contacts>=row[4];
}
export function patchGearArchetypes030(s){
 const a=' const fire=()=>{if(!s.call&&sk.mult>0){ashRecent.set(P,{z:Z,t:T});}';
 if(s.split(a).length!==2)throw Error('P030 native accepted cast anchor');
 s=s.replace(a,' const fire=()=>{ashGearAccept030(s);if(!s.call&&sk.mult>0){ashRecent.set(P,{z:Z,t:T});}');
 const i=s.lastIndexOf('})();\n</script>');
 if(i<0)throw Error('P030 game closure missing');
 const bits=['const tap030='+JSON.stringify(tap030)+';',ashGearSet030.toString(),ashGearTrigger030.toString()].join('\n');
 const code=`
let ashGearAccept030=()=>{};
{
 const state=new WeakMap(),locks=new WeakMap();
 const active=(p,z)=>p&&z?.kind==='dungeon'&&realFloor(z)&&
  !p.dead&&!NET.on&&!NET.cosm&&!NET.tg&&!z.train&&!z.pvp&&MODE==='play';
 const gearKey=p=>[p.eq?.weapon,p.eq?.armor,p.eq?.boots];
 const same=(a,b)=>a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];
 ashGearAccept030=s=>{
  if(s?.call||!active(P,Z)||T<(locks.get(P)??-Infinity))return;
  const q=ashGearSet030(P.cls,P.eq);
  if(!q?.rank||s?.key!==q.row[1])return;
  state.set(s,{p:P,z:Z,q,gear:gearKey(P),t:T+2.6,hits:new WeakSet(),contacts:0,used:false});
 };
 ON.add('hit',(e,s,damage,critical,o)=>{
  if(!(damage>0)||!active(P,Z)||!e||e.dummy||e.dummy10||e.puppet||e.pvp!=null||s?.call||s?.cosm||o?.remote)return;
  const a=state.get(s);if(!a||a.used||a.p!==P||a.z!==Z||T>a.t||T<(locks.get(P)??-Infinity)||!same(a.gear,gearKey(P))||a.hits.has(e))return;
  a.hits.add(e);a.contacts++;
  const q=a.q,v=q.row[q.rank===2?6:5];
  if(!ashGearTrigger030(a,{row:q.row,rank:q.rank,sameCast:true,contacts:a.contacts,
    lit:(e.ail?.ign||0)>0,chilled:(e.ail?.chill||0)>0||(e.ail?.frz||0)>0||(e.ail?.frozen||0)>0}))return;
  const kind=q.row[3],target=q.row[2];
  // Never give a refill for a missed ability; and never steal the target skill's
  // final fraction of a cooldown from its normal expiry/panel.
  if(kind==='cd'){
   if(!(P.cds[target]>.25))return;
   P.cds[target]=Math.max(.25,P.cds[target]-v);
  }else if(kind==='hp'){
   if(P.hp>=ST.maxHp)return;
   P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*v);
  }else{
   if(P.mp>=ST.maxMp||ST.bloodMagic)return;
   P.mp=Math.min(ST.maxMp,P.mp+ST.maxMp*v);
  }
  a.used=true;locks.set(P,T+5);
  if(q.rank===2&&!(SET.nf12||LOW))vRune(P.x,P.z,'magic_02',P.cls==='cadi'?0x81c8e3:0xe5a168,1.8,.42,1);
 },0,'gear-archetype030');
 const tip=tipHTML;
 tipHTML=function(it){
  const native=tip.apply(this,arguments);
  if(!P||it?.kind!=='gear'||it.slot!=='weapon')return native;
  const q=ashGearSet030(P.cls,{...P.eq,weapon:it});if(!q)return native;
  const line=q.row[1]==='s_ezici'?T16('Ezici Darbe iki rakibe değerse az can yeniler.','Crushing Blow restores a little life when it catches two enemies.'):
   q.row[1]==='c_atestopu'?T16('Ateş Topu tutuşturduğunda az mana yeniler.','Fireball restores a little mana when it ignites an enemy.'):
   q.row[1]==='c_zincir'?T16('Soğuk etkisindeki hedefe Zincir Şimşek isabet ederse Işınlanma beklemesi kısalır.','Chain Lightning shortens Blink recovery when it hits a chilled enemy.'):
   q.row[1]==='c_buzhalka'?T16('Buz Halkası iki rakibe değerse Zincir Şimşek beklemesi kısalır.','Frost Ring shortens Chain Lightning recovery when it catches two enemies.'):
   T16('İsabet, '+SKILLS[q.row[2]].n+' beklemesini kısaltır.','A hit reduces '+SKILLS[q.row[2]].n+' recovery.');
  const condition=q.rank===2?T16('◆ Usta · 100','◆ Master · 100'):q.rank===1?T16('Etkin · 10','Active · 10'):T16('Silah, zırh ve çizme eşya seviyesi 10 olmalı.','Equip a level-10 weapon, body armour and boots.');
  return native+'<p class="w626sub" data-gear030="'+q.rank+'"><b>'+T16(q.row[7],q.row[8])+'</b> · '+condition+(q.rank?' · '+line:'')+'</p>';
 };
}
`;
 return s.slice(0,i)+bits+'\n'+code+s.slice(i);
}
