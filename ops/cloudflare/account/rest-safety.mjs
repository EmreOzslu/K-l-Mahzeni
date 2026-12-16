export function ashInsideRest019(r,x,z){
 return !!r&&Number.isFinite(x)&&Number.isFinite(z)&&x>=r.x&&x<r.x+r.w&&z>=r.y&&z<r.y+r.h;
}
export function patchRestSafety019(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P019 rest anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function evadeChance(){",ashInsideRest019.toString()+`
function ashRestSafe019(src){
 // With a remote target, the host sends the hit. Only the receiving player's
 // own room and current position can suppress their local damage.
 if(!P||P.dead||MODE!=='play'||!Z||Z.kind!=='dungeon'||Z.pvp||NET.tg&&!src?.net)return false;
 const x=P.x,z=P.z,S=Z.safe268;
 if(ashInsideRest019(S?.r,x,z))return cellAt(Z,Math.floor(x),Math.floor(z))===0;
 const d=DIN457,corner=d.station;
 return !!(d.on()&&(d.st===1||d.st===2)&&corner?.corner&&
  Z.rooms?.includes(corner.r)&&ashInsideRest019(corner.r,x,z)&&
  (x-corner.x)**2+(z-corner.y)**2<10.24&&!d.near()&&cellAt(Z,Math.floor(x),Math.floor(z))===0);
}
function evadeChance(){`);
 once("});return;}if(P.dead||P.ifr>0)return;\n if(P.buff.koruma)","});return;}if(P.dead||P.ifr>0||ashRestSafe019(src))return;\n if(P.buff.koruma)");
 once("enemyHitPlayer=function(src,dmg,el,kind){if(ON.has('hurt')", "enemyHitPlayer=function(src,dmg,el,kind){if(ashRestSafe019(src))return; if(ON.has('hurt')");
 once("const A=P.ail;if(A.ign>0){A.ign-=dt;P.hp-=A.ignD*dt;", "const A=P.ail;if(A.ign>0&&ashRestSafe019(null)){A.ign=0;A.ignD=0;}if(A.ign>0){A.ign-=dt;P.hp-=A.ignD*dt;");
 once("this.camps(Z).find(s=>inRoom268(s.r,P.x,P.z,s.corner?0:.3)","this.camps(Z).find(s=>ashInsideRest019(s.r,P.x,P.z)");
 once(`const covered=inR&&(!s.corner||this.station===s&&(this.st===1||this.st===2)&&!this.near());
  if(covered&&!P.dead){
   if(this.hpCamp!==s||this.hpOwner!==P){this.hp=null;this.hpCamp=s;this.hpOwner=P;}
   P.ifr`,`const covered=ashRestSafe019(null);
  if(covered&&!P.dead){
   P.ifr`);
 once("   P.ifr=Math.max(P.ifr||0,.25);\n   if(P.ail){P.ail.ign=0;P.ail.ignD=0;}","   if(P.ail){P.ail.ign=0;P.ail.ignD=0;}");
 once("   if(this.hp!=null&&P.hp<this.hp)P.hp=this.hp;this.hp=P.hp;\n  }else {this.hp=null;this.hpCamp=null;this.hpOwner=null;}", "  }");
 once("    P.x=this.ax;P.z=this.az;P.face=this.face;\n    const mv=", "    const mv=");
 once("else if(this.near()){this.rise(true);msg(T16('Bir düşman yaklaşıyor','An enemy approaches'));}","else if(this.near()){this.rise(true);msg(T16('Bir düşman yaklaşıyor','An enemy approaches'));}\n    else{P.x=this.ax;P.z=this.az;P.face=this.face;}");
 return s;
}
