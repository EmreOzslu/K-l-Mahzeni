"""Use game_ganimet415.py --tempo. Live local game with a test-only clock probe.
No gameplay entry points are added to the production page."""
def check(ev):
 def test(code):
  print(ev("(()=>{"+code+"})()"),flush=True)
 test("""window.ok418=(condition,msg)=>{if(!condition)throw Error(msg)};
  window.drain418=()=>{for(let i=0;i<8;i++)updateTimers(1000)};
  window.gear418=()=>Z.ground.filter(g=>g.it?.kind==='gear').map(g=>g.it);
  window.count418=r=>gear418().filter(g=>g.rar===r).length;
  window.move418=s=>{P.moving=2;for(let i=0;i<s;i++)tick418(1);P.moving=0;};
  window.drop418=r=>dropItem(makeGear(P.lvl,r),P.x,P.z);
  BOON_OPEN=false;PANEL=null;P.dead=false;
  const old=makeGear(3,3);P.inv.push(old);P.ak44={s:300000,c:{}};delete P.tempo418;
  save();const saved=loadSave();ok418(saved.inv.some(it=>it.id===old.id),'old inventory');
  ok418(!CAD418.ready(3)&&!CAD418.ready(4),'legacy save backpay');
  tick418(.1);move418(7199);
  for(let i=0;i<18000;i++)tick418(1);
  ok418(P.tempo418[3]===7199,'AFK');
  P.dead=true;move418(30);P.dead=false;PANEL='x';move418(30);PANEL=null;
  Object.defineProperty(document,'hidden',{value:true,configurable:true});move418(30);delete document.hidden;
  tick418(60000);ok418(!CAD418.ready(3),'hidden, death, panel, clock jump');
  save();const d=loadSave();ok418(d.tempo418[4]===7199,'save interrupted clock');P.tempo418=d.tempo418;
  for(const r of [3,4,3,4])drop418(r);drain418();ok418(!count418(3)&&!count418(4),'early natural gear');
  return ['legacy / AFK / hidden / reload',P.tempo418];""")
 test("""move418(1);ok418(CAD418.ready(3)&&!CAD418.ready(4),'2h gate');
  const starts=[count418(3),count418(4)];
  for(let i=0;i<12;i++){drop418(3);drop418(4);}drain418();
  ok418(count418(3)-starts[0]===1&&count418(4)===starts[1],'no burst');
  ok418(loadSave().tempo418[3]===0&&loadSave().tempo418[4]===7200,'persist spent');
  for(let i=0;i<4;i++){move418(7200);drop418(3);drop418(4);drain418();}
  ok418(count418(3)===5&&count418(4)===1,'10h cadence');
  move418(80000);for(let i=0;i<8;i++){drop418(3);drop418(4);}drain418();
  ok418(count418(3)===6&&count418(4)===2,'no stacked allowance');
  return ['10h: 5 + 1, extra 80ks: 1 + 1',count418(3),count418(4),P.tempo418];""")
 test("""const original=rollRarity;
  function chest(){const it={x:P.x,z:P.z,g:chestMesh(false)};Z.inter.push(it);return it;}
  const from=[count418(3),count418(4)];const initialKeys=P.keys;
  for(const r of [3,4]){
   rollRarity=()=>r;
   openGuardChest(chest());drain418();openVault(chest());drain418();openChest(chest());drain418();
  }
  ok418(P.keys===initialKeys&&count418(3)===from[0]&&count418(4)===from[1],'guard/vault bypass');
  move418(36000);rollRarity=()=>3;openGuardChest(chest());drain418();
  rollRarity=()=>4;openGuardChest(chest());drain418();rollRarity=original;
  ok418(count418(3)===from[0]+1&&count418(4)===from[1]+1,'guard earned');
  const before=[count418(3),count418(4)];wheelPrize(4);wheelPrize(5);drain418();
  ok418(count418(3)===before[0]+1&&count418(4)===before[1]+1,'contracted wheel');
  return ['chest, vault, guard, purchased',P.keys,P.tempo418];""")
 test("""let b=[count418(3),count418(4)];
  for(let n=0;n<3;n++)for(const type of [0,1,2,3]){
   const enemy=spawnEnemy(Z,type===3?ACTS[Z.act].boss:ACTS[Z.act].mobs[0],P.x+2,P.z-1,type,type===3?{boss:true}:{});
   ok418(enemy,'spawn');killEnemy(enemy,null,{dx:1,dz:0,over:0,el:'phys',crit:false,force:1,big:false});drain418();
  }
  ok418(count418(3)===b[0]&&count418(4)===b[1],'regular foes plus repeat bosses');
  const x=P.x,z=P.z;P.acts=0;Z.boss=true;Z.arena={x,z,r:12};Z.floor=50;
  const named=BUNI.find(b=>b.boss===Z.act);ok418(named,'BUNI');
  const N=()=>gear418().filter(it=>it.bound&&it.uid===named.id).length;
  const n0=N();
  for(let i=0;i<2;i++){bossDefeated({x,z,boss:true,name:'Taro'});drain418();}
  ok418(N()===n0+1,'first BUNI only');
  move418(36000);bossDefeated({x,z,boss:true,name:'Taro'});drain418();
  ok418(count418(4)===b[1]+2,'repeat BUNI shares same pool');
  return ['mobs, bosses, first BUNI, repeat',N()-n0,count418(4)-b[1]];""")
 test("""const n=P.inv.length;P.tempo418={3:0,4:0};P.dv8={n:5,kese:300};goTown();
  ok418(P.inv.slice(n).some(it=>it.rar===3)&&P.dv8.kese===0&&!CAD418.ready(3),'guaranteed five-floor bag');
  const imported=JSON.parse(JSON.stringify(makeGear(3,4)));
  const a=count418(4);dropItem(imported,P.x,P.z);drain418();
  ok418(count418(4)===a+1&&!CAD418.ready(4),'unrelated imported gift');
  const r3=count418(3);STRACK[4].f();drain418();ok418(count418(3)===r3,'season chest');
  move418(7200);STRACK[4].f();drain418();ok418(count418(3)===r3+1,'earned season chest');
  return ['fixed five floors / imported gift / season',P.tempo418];""")
