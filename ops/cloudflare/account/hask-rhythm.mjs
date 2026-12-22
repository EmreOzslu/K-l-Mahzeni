export function ashHaskPhase016(mode,tr,kind){
 if(mode==='wind'){
  if(kind==='rift')return tr?'Düz darbe · yana kaç':'Line strike · dodge sideways';
  if(kind==='sweep')return tr?'Süpürme · önünden çekil':'Sweep · clear the front';
  if(kind==='bell')return tr?'Halka · çizgiden ayrıl':'Ring · leave the band';
  if(kind==='ash')return tr?'Kül damgası · bölgeden çık':'Ash mark · leave the circle';
  return tr?'Darbeye hazırlanıyor':'Winding up';
 }
 if(mode==='open')return tr?'Açık verdi':'Open to punish';
 return tr?'Yaklaşıyor':'Closing in';
}
export function patchHaskRhythm016(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P016 Hask anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function voPlay(k,onDur,isCurrent,voiceScale=1){",ashHaskPhase016.toString()+`
function haskVoiceGain016(){
 const v=VOCUR,c=AU.ctx,G=Z?.g557;
 if(!v?.gain016||!c||!VO_CRYPT_NPC.has(v.k))return;
 const duck=!!(G?.e&&haskOwns557(Z,G.e)&&G.hask557?.mode==='wind'&&!G.e.dead);
 if(v.duck016===duck)return;
 v.duck016=duck;const t=c.currentTime;
 try{v.gain016.cancelScheduledValues(t);v.gain016.setTargetAtTime(v.base016*(duck?.48:1),t,duck?.045:.11);}catch(_){}
}
function haskAff016(t){
 if(!haskOwns557(Z,t)||!Z.g557.st||!Z.g557.hask557)return '';
 const H=Z.g557.hask557,mode=H.mode,color=mode==='wind'?'#ffd19b':mode==='open'?'#b8ead6':'#ddceb0';
 return '<b style="color:'+color+'">'+ashHaskPhase016(mode,SET.lang!=='en',H.warn?H.kind:null)+'</b>';
}
function haskAffLine016(t){
 const phase=haskAff016(t),aff=hud09BossAff(t);
 return phase?phase+(aff?' · '+aff:''):aff;
}
function voPlay(k,onDur,isCurrent,voiceScale=1){`);
 once("s.start();VOCUR={src:s,k};onDur&&onDur(buf.duration);","s.start();VOCUR={src:s,k,gain016:g.gain,base016:1.25*voiceScale,duck016:false};haskVoiceGain016();onDur&&onDur(buf.duration);");
 once("''</span>':hud09BossAff(tg));".slice(1), "''</span>':haskAffLine016(tg));".slice(1));
 once("G.hask557=null;G.e.act=null;G.e.onAct=null;G.e.hitAt=null;","G.hask557=null;G.e.act=null;G.e.onAct=null;G.e.hitAt=null;haskVoiceGain016();");
 once("H.mode='open';H.left=interrupted", "H.mode='open';haskVoiceGain016();H.left=interrupted");
 once("function playHask557(z,G,dt){",`{const prior=switchZone;switchZone=function(){const old=Z,r=prior.apply(this,arguments);if(Z!==old)haskVoiceGain016();return r;};}\nfunction playHask557(z,G,dt){`);
 once("if(kind==='bell'){G.bellA=.24;sfx('chain');}","haskVoiceGain016();if(kind==='bell'){G.bellA=.24;sfx('chain');}else sfx('clang');");
 return s;
}
