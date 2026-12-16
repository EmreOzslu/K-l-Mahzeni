// Cosmetic packets only; no ability, payout or player state is authored here.
export function ashAcceptRemoteSkill041(last,m,zone){
 if(m.ax041==null)return true; // old client; its traffic is unchanged
 if(m.az041!==zone||!Number.isSafeInteger(m.ax041)||m.ax041<=0||m.ax041<=(last.get(m.i)||0))return false;
 last.set(m.i,m.ax041);return true;
}
export function patchRemoteSkillIdentity041(s){
 const old="function netUseSkill(key,t){if(!NET.on)return;bcast({k:'sk',i:NET.pid,";
 const next="let ashSentSkill041=0;\nfunction netUseSkill(key,t){if(!NET.on)return;bcast({k:'sk',ax041:++ashSentSkill041,az041:zoneKey(),i:NET.pid,";
 const start="function netSkill(m){if(m.i===NET.pid)return;const r=NET.remote[m.i];if(!r||r.zk!==zoneKey()||!SKILLS[m.key])return;const sk=SKILLS[m.key];";
 const receiver=ashAcceptRemoteSkill041.toString()+"\nconst ashRemoteSkills041=new WeakMap();\n"+start+
  "if(m.ax041!=null){let last=ashRemoteSkills041.get(r);if(!last){last=new Map();ashRemoteSkills041.set(r,last);}if(!ashAcceptRemoteSkill041(last,m,r.zk))return;}";
 if(s.split(old).length!==2||s.split(start).length!==2)throw Error("P041 movement hooks changed");
 return s.replace(old,next).replace(start,receiver);
}
