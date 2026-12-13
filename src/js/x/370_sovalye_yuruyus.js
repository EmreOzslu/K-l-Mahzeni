/* 370 · Kül Şövalyesi: 100STYLE Neutral_FW, kasabada doğal yürüyüş kol ritmi.
   Ian Mason, Sebastian Starke, Taku Komura. CC BY 4.0
   https://www.ianxmason.com/100style/
   Shoulder-space, stride aligned, averaged and quantized, twist bounded near extension.
   No authored playback speed, foot/hips, equipment or gameplay changes. */
const WALK370={
 data:/*SOURCE370*/[30,36,29,-1,176,171,4,161,28,27,30,0,180,162,9,136,20,19,28,7,178,161,9,140,2,14,28,15,173,159,-1,157,-21,14,31,20,166,151,2,164,-43,18,43,25,159,145,11,178,-59,21,68,29,155,141,-5,182,-73,24,99,32,154,138,-31,152,-93,29,125,39,153,141,-35,116,-115,36,146,46,152,148,-13,97,-132,43,163,51,149,148,26,104,-142,49,178,55,142,143,68,135,-146,57,187,61,139,144,108,145,-144,64,190,67,140,145,137,116,-137,68,181,71,139,143,143,102,-126,71,157,71,135,140,126,106,-115,74,121,69,133,137,85,92,-106,76,81,64,128,134,26,84,-98,82,52,54,123,120,-15,78,-81,86,41,40,123,95,-18,55,-57,89,35,29,124,77,8,37,-34,93,31,23,127,75,40,29,-16,91,36,23,134,87,48,25,-2,85,47,26,144,108,26,24,6,79,53,29,154,131,1,22,12,74,53,29,165,149,-5,9,19,67,50,25,173,162,-8,6,25,60,44,15,174,167,-19,46,30,54,39,2,172,161,-22,101,35,50,36,-5,171,160,-10,136,36,47,31,-4,170,169,3,160,32,43,27,-1,172,176,4,175]/*END370*/,
 offset:.05,
 apply(r,K,p,stamp){
  if(p.cls!=='sovalye'||!WALKMOCAP348.gate(r,K,p)||K!==r.kg170||!K.s.visible||
     SET.bat||r.gm||r.ev215?.left||CHG10.on||p.busy>0||r.tool||r.holdStaff||
     r.book2?.visible||r.weapon?.visible&&r.weapon.parent!==r.chest||
     r.weaponL10?.visible&&r.weaponL10.parent!==r.chest||SET.klip===false||
     klip125.r!==r||!klip125.ok||klip125.ad||klip125.G<.01){
   if(K.walk370)K.walk370.stamp=-1;
   return;
  }
  const sp=p.moving||0;
  const envelope=ease180((sp-.55)/.73)*(1-ease180((sp-2.48)/.90));
  if(!K.walk370){
   if(envelope<.01)return;
   const arm=['upperarm_r','lowerarm_r','upperarm_l','lowerarm_l'].map(n=>K.bones.find(e=>e.n===n));
   if(!arm.every(e=>e?.C&&e.Ci&&e.b&&e.g))return;
   K.walk370={arm,stamp:-1,w:0};
  }
  const s=K.walk370,a=TOWNARMS363;
  if(stamp!==s.stamp){
   if(s.stamp<0)s.w=0;
   const d=s.stamp<0?1/60:Math.max(0,Math.min(.05,(stamp-s.stamp)*.001));
   s.stamp=stamp;const k=d/.36;s.w+=clamp(envelope-s.w,-k,k);
  }
  if(s.w<.018)return;
  const w=ease180(s.w)*(LOW?.74:.92)*klip125.G,u=klip125.u-this.offset;
  const l=s.arm[0].b,h=s.arm[2].b;
  l.updateWorldMatrix(true,false);h.updateWorldMatrix(true,false);
  a.right.setFromMatrixPosition(h.matrixWorld).sub(a.pos.setFromMatrixPosition(l.matrixWorld));
  a.base.setFromAxisAngle(a.up,Math.atan2(-a.right.z,a.right.x));
  for(let i=0;i<(r.shield?.visible?1:2);i++){
   const n=i*3;
   a.target(s.arm[i*2],s.arm[i*2+1],a.sample(this.data,u,n),(i?1:-1)*a.sample(this.data,u,n+1),
    a.sample(this.data,u,n+2),a.sample(this.data,u,6+i),w);
  }
 }
};
{const old370=applyBody180;applyBody180=function(r,K,p=P,stamp=last){
 const out=old370.apply(this,arguments);
 if((out||LOW)&&r&&K?.bones&&p?.cls==='sovalye')WALK370.apply(r,K,p,stamp);
 else if(K?.walk370)K.walk370.stamp=-1;
 return out;
};}
