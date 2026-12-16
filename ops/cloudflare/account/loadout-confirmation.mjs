export function ashLockedProfileSlot033(before,after){
 return before!==after&&!!(before?.lock||after?.lock);
}
export function patchLoadoutConfirmation033(s){
 const once=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P033 loadout confirmation anchor '+a.slice(0,90));s=s.slice(0,i)+b+s.slice(i+a.length);};
 once("function ashPlan47(p, a){",ashLockedProfileSlot033.toString()+"\nfunction ashPlan47(p, a){");
 once(" const inv=[...ids.values()].filter(it=>!target.has(it));",
      " if(EQS.some((k,i)=>ashLockedProfileSlot033(originalEq[i],eq[k])))return stop('locked');\n const inv=[...ids.values()].filter(it=>!target.has(it));");
 once(" full:['Çantada yer aç','Make room in your bag'],invalid:",
      " full:['Çantada yer aç','Make room in your bag'],locked:['Kilitli eşya bu profille yer değiştirir.','This profile would move a locked item.'],invalid:");
 once(" let wrote=false;\n try{\n  // Work on complete drafts;",
      " const cloud033=protected145(),oldWork033=cloud033?cloud145.latest:null;let wrote=false;\n try{\n  if(cloud033&&(cloud145.owner!==p||cloud145.active!==slot))throw Error('account binding changed');\n  // Work on complete drafts;");
 once("  SV5.d=0;\n  window.__saveNow();\n  const saved=JSON.parse(localStorage.getItem(key)||'null');",
      "  SV5.d=0;\n  if(cloud033)advanceCloud145();\n  window.__saveNow();\n  const saved=JSON.parse((cloud033?cloud145.latest:localStorage.getItem(key))||'null');");
 once("  finally{autoLoad=native;restore();ST=oldST;}\n }\n if(!wrote)return false;",
      "  finally{autoLoad=native;restore();ST=oldST;}\n  if(cloud033&&stable()&&cloud145.owner===p&&cloud145.active===slot&&cloud145.latest!==oldWork033){\n   cloud145.latest=oldWork033;try{window.__saveNow();}catch(_){}\n  }\n }\n if(!wrote)return false;");
 once("if(q?.i===i&&ashSame47(q,plan)&&ashCommit47(plan))msg(T16('Profil uygulandı','Profile applied'));",
      "if(q?.i===i&&ashSame47(q,plan)&&ashCommit47(plan))msg(protected145()?T16('Profil uygulandı · Bulut eşitlemesi bekleniyor','Profile applied · Waiting for cloud sync'):T16('Profil uygulandı','Profile applied'));");
 return s;
}
