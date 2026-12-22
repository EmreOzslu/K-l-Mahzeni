/* 421 · Ship opening, cut 6 / Knight only. ACCAD Open Motion Project
   The Ohio State University, Male1_A4_LookAround.bvh, source frames 78–145.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
   Same Knight GLB retarget as Talim 419; local neck/head deltas adapted to
   Thyra's line. No root position, scene clock, camera, or game state access. */
const STAGEMOTION421={
 gaze:{rig:'sovalye',cue:['deck','hero',6],start:1.22,span:67/30,
       fps:30,frames:68,rows:[["neck_01","AAAAAAAA/39FAAoAzf//f04ACQDX//9/igAXAC4A/3+OABUAAgD/f14ACwAdAP9/jwAUADcA/39tAA4AKAD/f1gADgBvAP9/ewAVAIgA/n9eABYAygD+f40AHQAAAf5/wAAlAGEB/X9KATEAJAH8f4sBNwCuAfp/iQJWAFAC838NA2MARAPrf+4DbwCrBNp/rwSAAHgFy3+FBYwA+AW9fw4GjgA8B6Z/wQWCALEHon+mBpUA6wiDf7EGjABbCXp/cwaFAJIJeX8gBncA7Ql2f6AFYwBfCnN/pwVcAO0KZ3/VBVcAtQtTf7wFSgBAC19/NwVBAEoMTH+RBD0AXw03fxAEMgAJDil/vQMsALUOGH/BAx8Aiw4df7oDGwDDDhZ/6QMiADsPB3/TAyYAFw8Mf98DLgCOD/1+qQMrAEgPB3+3Ay0ATQ8Gf6oDLwBvDwJ/YwMpAOQOFX8uAycA6g4WfxADJQCHDiJ/TAMkAMwNNX88AysAiw08f6wDLgCyDFB/rANFABENRn99A0MA8gxLf30DRACsC2p/7gNOABQLdH9iBFwAfgp9f8ICQgDICoN/igJFAG0KjH+XAkgADAqTf1sCTgABCpV/FAJGAEYJpH/zAUIAfQizfzICQgAICLp/AgJDAEcHxn/1AUcA8AbLfwwCSQCKBtB/rAFAAM0F2n+RAUIA5QTkf9ABSQDbBOR/ggFFAKwE539ZAUAA6QPufw==",0.23],["head","AAAAAAAA/3/g/w4AIwD/f/X/DQAfAP9/2P8DAOT//3/n//n/CwD/fwgA5v/l//9/1v+z/+b//3/u/2//BgD/f9r/K//t//5/rP+P/iwA/X8aAID9OQD5f5D/p/sxAOx/Cv8R+fD/zn/w/q30UgB9fxH/V+8CAOd+5/146iz/J34e/ULlw/4ifXf7KOHl/Bp83vo43KP8vXrV+bPX9/xLeb74ytQM/DN4+vhC0gf8RXde98TQq/uSdqP3wc4j+7918PeNzTH7QnW893LMPPvEdMD37Mq7+g90NffuyUr6inNI9lHIePq0coP2h8bp+txx7/XWxQ36anGp9YTFVfkwcXb16cQR+ddwMPV2xA35k3D/9PfDX/lQcLP1r8QQ+b1wbfXqxPn41XDe9RrF6Pj3cLL1ecW3+CFxDPaIxeH4NHEF9vjF9vhucfv1Rsbr+JRx1PY2xkL5pHHF9ofGYvnNcRL3pMbG+ehxU/fzxrH6IHLj92PHNftocsv3hsgm/P5yMvgvyjb8z3Op+CPN7/sodaX5Pc81/SR2NPqX0lP9gHdG+hXWFP7JeNb7YdpN/T56QvxC3o/9Y3uj/LPhLv5NfBP9reUt/jZ9nP6Q6az+AH4g/6/si/+Hfq7/8e/a//x+TwC18pIATX/8AHP22QCif+IANPleAc5/2wF2++EB438NAoX9SQLvf44Buv+/Afl/2QFIAV4B+H/EAR0C2gH0fw==",0.44]]},
 smooth(t){const x=Math.min(1,Math.max(0,t));return x*x*(3-2*x);},
 bind(slot,actor){
  const refs=slot.rows.map(row=>actor.getObjectByName(row[0]));
  if(refs.some(o=>!o?.isBone))return null;
  if(!slot.keys)slot.keys=slot.rows.map(([,raw])=>{
   const s=atob(raw);
   return Float32Array.from({length:s.length/2},(_,i)=>((s.charCodeAt(2*i)|(s.charCodeAt(2*i+1)<<8))<<16>>16)/32767);
  });
  if(slot.keys.some(k=>k.length!==slot.frames*4))return null;
  return {refs,slot,a:new THREE.Quaternion(),b:new THREE.Quaternion(),q:new THREE.Quaternion()};
 },
 apply(x,clock){
  const {slot,refs,a,b,q}=x,t=clock-slot.start;
  if(!(t>0&&t<slot.span))return;
  const env=this.smooth(t/.32)*this.smooth((slot.span-t)/.42);
  const f=t*slot.fps,ii=Math.floor(f),j=Math.min(slot.frames-1,ii+1);
  for(let i=0;i<refs.length;i++){
   const vals=slot.keys[i],o=refs[i];
   a.fromArray(vals,ii*4).normalize();b.fromArray(vals,j*4).normalize();
   o.quaternion.multiply(q.identity().slerp(a.slerp(b,f-ii),env*slot.rows[i][2])).normalize();
  }
 }
};
{const makeNative421=makeShipActors177;makeShipActors177=function(options={}){
 const actors=makeNative421.apply(this,arguments),s=STAGEMOTION421.gaze;
 if(options.heroClass!==s.rig||options.reducedMotion||!actors?.hero||typeof actors.update!=='function')return actors;
 const base=actors.update;
 let bound=null;
 actors.update=function(frame={}){
  // Reuse absolute authored pose as a fresh baseline each rendered frame.
  // That preserves the mouth, eyes, legs and staging and prevents accumulation.
  const result=base.apply(this,arguments);
  if(SET.cin421===false||frame.beat!==s.cue[0]||frame.shot!==s.cue[1]||frame.index!==s.cue[2]||
     !(frame.elapsed>s.start&&frame.elapsed<s.start+s.span))return result;
  bound=bound||STAGEMOTION421.bind(s,actors.hero);
  if(bound)STAGEMOTION421.apply(bound,frame.elapsed);
  return result;
 };
 return actors;
};}
