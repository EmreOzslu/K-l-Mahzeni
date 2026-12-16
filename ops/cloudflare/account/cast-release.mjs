// Only the two Witch staff shots in a local dungeon. No save, network, or input changes.
export function patchCastRelease44(html) {
 function replaceOnce(before,after) {
  if(html.split(before).length!==2)throw new Error('Witch cast release patch: source mismatch');
  html=html.replace(before,()=>after);
 }
 replaceOnce("function useSkill(idx){const key=P.load[idx];",`function cancelStaff44(){
  const pending=P?.pend;
  if(!pending?.staff44)return;
  P.pend=null;
  if(P.actStamp===pending.stamp){P.busy=Math.min(0,P.busy);P.act=null;P.actSk=null;P.actContact07=0;}
 }
 function useSkill(idx){const key=P.load[idx];`);
 replaceOnce("const s=skillInst(key);if(!payCost(s.cost)){if(P.noMana<=0){msg((ST.bloodMagic?'Can':CLASSES[P.cls].res)+' yetmiyor');sfx('ui_ashResource');P.noMana=1.5;}return false;}",`const s=skillInst(key);
 const deferred44=P.cls==='cadi'&&(key==='c_kivilcim'||key==='c_atestopu')&&sk.a==='proj'&&Z.kind==='dungeon'&&!NET.on&&!P.riding;
 const short44=()=>{if(P.noMana<=0){msg((ST.bloodMagic?'Can':CLASSES[P.cls].res)+' yetmiyor');sfx('ui_ashResource');P.noMana=1.5;}};
 if(deferred44?(s.cost>0&&(ST.bloodMagic?P.hp<=s.cost*1.2+1:P.mp<s.cost)):!payCost(s.cost)){short44();return false;}`);
 replaceOnce("if(sk.cd){P.cds[key]=sk.cd*(s.cdM||1)*(1-ST.cdr/100)*(P.buff.kanal?.5:1);P.cdMax[key]=P.cds[key];}",`const startCd44=()=>{if(sk.cd){P.cds[key]=sk.cd*(s.cdM||1)*(1-ST.cdr/100)*(P.buff.kanal?.5:1);P.cdMax[key]=P.cds[key];}};
 if(!deferred44)startCd44();`);
 replaceOnce("P.busy*=mBusy()*uBusy();uCast(s);","P.busy*=mBusy()*uBusy();if(!deferred44)uCast(s);");
 replaceOnce("if(dl>0)P.pend={t:dl,fn:fire};else fire();",`if(deferred44){
  const player44=P, zone44=Z, stamp44=P.actStamp;
  P.pend={t:dl,staff44:true,stamp:stamp44,fn:()=>{
   if(P!==player44||Z!==zone44||P.actStamp!==stamp44||P.dead||P.roll>0||P.ail.frozen>0||P.ail.stunned>0)return;
   if(!payCost(s.cost)){short44();return;}
   startCd44();uCast(s);fire();comboCheck(sk,s,t);
   if(sk.gen&&!ST.bloodMagic)P.mp=Math.min(ST.maxMp,P.mp+sk.gen);
  }};
  return true;
 }
 if(dl>0)P.pend={t:dl,fn:fire};else fire();`);
 replaceOnce("if(P.dead)return;\n const A=P.ail;", "if(P.dead||P.roll>0||P.ail.frozen>0||P.ail.stunned>0)cancelStaff44();\n if(P.dead)return;\n const A=P.ail;");
 replaceOnce("function switchZone(z,pos){if(Z)sfx('door');","function switchZone(z,pos){cancelStaff44();if(Z)sfx('door');");
 return html;
}
