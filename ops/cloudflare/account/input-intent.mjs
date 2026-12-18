export function ashIntent008(q,c,now){
 if(q.i<0)return 'empty';
 if(!c.valid||q.p!==c.p||q.z!==c.z||q.key!==c.key||now-q.t>120)return 'drop';
 if(!c.ready)return 'wait';
 return 'accept';
}

export function patchInputIntent008(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P008 intent anchor '+a.slice(0,125));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("const TQ26={i:-1,t:0};","const TQ26={i:-1,t:0,serial:0,action:0,touch:null,fire:null};");
 once("function skillClear631(){TQ26.i=-1;AIMO.queue=null;}",ashIntent008.toString()+`
function skillLocal008(){return skillScope631()&&!NET.on;}
const intentView008={valid:false,p:null,z:null,key:null,ready:false};
function inputPlay008(){
 if(!skillValid631()||Z.kind!=='dungeon')return false;
 return !LAND87.blocked;
}
function clearIntent008(){TQ26.i=-1;TQ26.touch=TQ26.fire=null;TQ26.local=false;TQ26.p=TQ26.z=TQ26.key=null;}
function skillClear631(){clearIntent008();AIMO.queue=null;}
function queueIntent008(i,touch,fire){
 if(!inputPlay008()||!P.load[i])return;
 if(i===0&&TQ26.i>0)return; // Do not displace a queued discrete skill with a basic attack.
 const key=P.load[i];
 if((P.cds[key]||0)>.12)return; // A cooldown still far from ready is not a buffered cast.
 TQ26.i=i;TQ26.t=performance.now();TQ26.p=P;TQ26.z=Z;TQ26.key=key;
 TQ26.touch=touch||null;TQ26.fire=fire||null;TQ26.local=true;TQ26.action=++TQ26.serial;
}
function consumeIntent008(){
 if(TQ26.i<0)return false;
 const c=intentView008;c.valid=inputPlay008();c.p=P;c.z=Z;c.key=P?.load?.[TQ26.i];
 c.ready=c.valid&&skillReady631(TQ26.key);
 const result=ashIntent008(TQ26,c,performance.now());
 c.p=c.z=c.key=null;
 if(result==='drop'){clearIntent008();return false;}
 if(result==='wait')return TQ26.i>0;
 const i=TQ26.i,fire=TQ26.fire,touch=TQ26.touch;
 clearIntent008(); // Retire the action before invoking game code, including rejected casts.
 const action=TQ26.action;
 if(fire?fire(touch,touch.aim):useSkill(i))TQ26.accepted=action;
 return true;
}
function clearHeldSkills008(){
 if(!skillLocal008())return;
 skillClear631();AIM311.cancel();
 for(let i=0;i<5;i++)INP.hold[i]=false;
 INP.keys.Space=false;INP.mDown=INP.rDown=INP.forceAtk=INP.auto0=false;
}
`);
 once("if(skillScope631()){if(!skillValid631())return;AIMO.queue=null;}\n TQ26.i=i;", "if(skillLocal008()){queueIntent008(i);return;}\n if(skillScope631()){if(!skillValid631())return;AIMO.queue=null;}\n TQ26.i=i;");
 once("XTICK.push(()=>{if(TQ26.i<0)return;if(!P||P.dead||TQ26.p!==P","XTICK.push(()=>{if(TQ26.i<0||skillLocal008())return;if(TQ26.local){clearIntent008();return;}if(!P||P.dead||TQ26.p!==P");
 once("AIMO.queue=null;if(skillScope631())TQ26.i=-1;", "AIMO.queue=null;if(skillScope631()&&!skillLocal008())TQ26.i=-1;");
 once("if(!q.repeating){AIMO.queue={...q,aim,until:performance.now()+(skillScope631()?120:ttl)};runTap();}",
 "if(!q.repeating){if(skillLocal008()){q.aim=aim;queueIntent008(q.i,q,cast);}else{AIMO.queue={...q,aim,until:performance.now()+(skillScope631()?120:ttl)};runTap();}}");
 once("else{if(q.preview)draw(q);repeat(q,performance.now());}","else{if(q.preview)draw(q);if(!(skillLocal008()&&q.i===0&&TQ26.i>0))repeat(q,performance.now());}");
 once("if(staff&&i===0&&ready(q)){","if(staff&&i===0&&ready(q)&&!(skillLocal008()&&TQ26.i>0)){");
 once("for(let i=0;i<5;i++)if(want[i]&&useSkill(i))break;",
 "if(!skillLocal008()||(inputPlay008()&&!consumeIntent008()))for(let i=0;i<5;i++)if(want[i]&&useSkill(i))break;");
 once("if(skillScope631())skillClear631();return p.apply(this,arguments);","if(skillLocal008())clearHeldSkills008();else if(skillScope631())skillClear631();return p.apply(this,arguments);");
 once("if(skillScope631())skillClear631();return z.apply(this,arguments);","if(skillLocal008())clearHeldSkills008();else if(skillScope631())skillClear631();return z.apply(this,arguments);");
 once("q.shown=true;release();FGOV.grace=","q.shown=true;clearHeldSkills008();release();FGOV.grace=");
 once("addEventListener('blur',()=>{TQ26.i=-1;});\ndocument.addEventListener('visibilitychange',()=>{if(document.hidden)TQ26.i=-1;});",
 "for(const event of ['blur','pagehide'])addEventListener(event,()=>{if(skillLocal008())clearHeldSkills008();else TQ26.i=-1;});\ndocument.addEventListener('visibilitychange',()=>{if(document.hidden){if(skillLocal008())clearHeldSkills008();else TQ26.i=-1;}});");
 return s;
}
