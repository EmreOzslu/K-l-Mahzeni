export function ashSameVoteParty040(roster,peers){
 if(!Array.isArray(roster)||!Array.isArray(peers))return false;
 let n=0;
 for(const p of peers)if(p.open&&!p.gone){n++;if(!roster.includes(p))return false;}
 return n===roster.length;
}
export function ashInstallVote040(){
 const snapshot=()=>NET.peers.filter(p=>p.open&&!p.gone);
 function stop(){
  const R=NET.rc;if(!R)return;
  const why=T16('Parti değişti. Hazır olduğunuzda yeniden sefer başlatın.','The party changed. Start a new expedition when ready.');
  if(NET.host)bcast({k:'rcx',id:R.id,why});
  rcEnd(why);
 }
 function changed(){
  const R=NET.rc;
  if(R&&R.party040&&(!NET.on||R.host040!==NET.host||!ashSameVoteParty040(R.party040,NET.peers))){stop();return true;}
  return false;
 }
 const start=rcStart,receive=rcRecv,check=rcCheck,tick=rcTick,gone=peerGone,open=onPeerOpen,leave=netLeave;
 rcStart=function(){
  const prior=NET.rc,result=start.apply(this,arguments);
  if(NET.rc&&NET.rc!==prior){NET.rc.party040=snapshot();NET.rc.host040=NET.host;}
  return result;
 };
 rcRecv=function(p,m){
  const prior=NET.rc;if(prior&&changed()&&['rcs','rcr','rcg','rcx'].includes(m?.k))return true;
  const result=receive.apply(this,arguments);
  if(m?.k==='rc'&&NET.rc&&NET.rc!==prior){NET.rc.party040=snapshot();NET.rc.host040=NET.host;}
  return result;
 };
 rcCheck=function(){if(!changed())return check.apply(this,arguments);};
 rcTick=function(){if(!changed())return tick.apply(this,arguments);};
 peerGone=function(){const result=gone.apply(this,arguments);changed();return result;};
 onPeerOpen=function(){changed();return open.apply(this,arguments);};
 netLeave=function(){if(NET.rc)stop();return leave.apply(this,arguments);};
}
export function patchPartyReadiness040(s){
 const i=s.lastIndexOf('})();\n</script>');if(i<0||s.includes('function ashInstallVote040'))throw Error('P040 game closure missing or duplicated');
 for(const name of ['rcStart','rcRecv','rcCheck','rcTick','peerGone','onPeerOpen','netLeave'])
  if(!s.includes('function '+name+'('))throw Error('P040 lifecycle missing: '+name);
 return s.slice(0,i)+ashSameVoteParty040.toString()+'\n'+ashInstallVote040.toString()+'\nashInstallVote040();\n'+s.slice(i);
}
