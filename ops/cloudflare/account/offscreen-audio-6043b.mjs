export function patchOffscreenAudio6043(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('60/43 audio hook changed: '+a.slice(0,100));s=s.replace(a,()=>b);};
 edit('best={x:x*k,y:y*k,angle:Math.atan2(y,x)};',
      'best={x:x*k,y:y*k,angle:Math.atan2(y,x),tele43:o,x43:e.x,z43:e.z};');
 edit('if(danger43)ASHDANGER43.paint(edgeEl(n++),danger43);',
      'if(danger43){ASHDANGER43.paint(edgeEl(n++),danger43);LIVE583.offscreen43(danger43);}');
 edit('trade:.30,ambient:1.85,voice:3.5};','trade:.30,ambient:1.85,voice:3.5,alarm43:.75};');
 edit('trade:.39,ambient:.43,voice:.57};','trade:.39,ambient:.43,voice:.57,alarm43:.78};');
 edit('m={c,bus,silent,active:new Set()',
      'm={c,bus,silent,alarmUntil43:0,active:new Set()');
 edit("const low=[...m.active].find(v=>v.type==='ambient'||v.type==='steps');",
      "const low=[...m.active].find(v=>v.type==='ambient'||v.type==='steps'||type==='alarm43'&&v.type==='loot');");
 edit('const len=Math.min(q.duration,speech?1.32:ambient?4.4:Infinity,b.pcm.duration-q.start);',
      "const len=Math.min(q.duration,type==='alarm43'?.42:speech?1.32:ambient?4.4:Infinity,b.pcm.duration-q.start);");
 edit('const amp=Math.max(0,Math.min(.85,gain*atten*volumes[type]))*(VOL10.ok?1:Math.min(1,+SET.sfxVol));',
      "const amp=Math.max(0,Math.min(.85,gain*atten*volumes[type]))*(VOL10.ok?1:Math.min(1,+SET.sfxVol))*((type==='loot'||ambient)&&t<m.alarmUntil43?.46:1);");
 edit('m.last[type]=t;m.take[id]=i;', "m.last[type]=t;if(type==='alarm43')m.alarmUntil43=t+.32;m.take[id]=i;");
 edit(" return {inspect};\n})();\n\n/* 584", `
 const seen43=new WeakSet();
 function offscreen43(d){
  if(!d?.tele43||seen43.has(d.tele43))return false;
  seen43.add(d.tele43); // no delayed replay when a bank or audio was unavailable
  if(!live(true)||document.hidden||PANEL||spoken())return false;
  return positional('dg_ambush','alarm43',{x:d.x43,z:d.z43},36,.92);
 }
 return {inspect,offscreen43};
 })();

 /* 584`);
 return s;
}
