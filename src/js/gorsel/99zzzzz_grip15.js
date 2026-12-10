/* ================= K7 · E3: Silah tutuşu ve duruş 3. tur =================
   Son katman (animRig'in en dış sarmalayıcısı). Yalnız kahraman iskeletinde (knee10), silah eldeyken:
   • Savaşta muhafız duruşu: silahın yönü göğse kilitli (kol nasıl sallanırsa sallansın kılıç ileri-yukarı çapraz durur),
     eller iki kemikli IK (ik10) ile kabzaya gider. Tek elli: sağ el göbek önünde, namlu öne-yukarı, hafif içe.
     İki elli (great/axe/hammer/scythe): iki el kabzada (sol el sağın altında), bıçak çapraz önde sola-yukarı, gövde hafif yan döner.
   • Savaş dışında (kale ya da 5 sn çatışmasız): rahat duruş, namlu aşağı-öne; kol yürüyüş salınımında serbest.
   • Saldırı (act) sırasında katman çekilir, saldırı animasyonu olduğu gibi oynar. Geçişler ~0,4 sn harmanlı.
   Maliyet: kahraman başına birkaç kuaterniyon çarpımı; dünya matrisi güncellemesi yok. */
const GRIP15={on:true,one:{sword:1,mace:1,dagger:1,wand:0},two:{great:1,axe:1,hammer:1,scythe:1,spear:1},
 q:new THREE.Quaternion(),q2:new THREE.Quaternion(),m:new THREE.Matrix4(),vx:new THREE.Vector3(),vy:new THREE.Vector3(),vz:new THREE.Vector3(),up:new THREE.Vector3(0,1,0),
 /* göğüs-yerel hedefler [x,y,z] (omuz y≈.55, kol+önkol .6) ve namlu yönü */
 g1:{R:[.17,.2,.3],d:[-.18,.6,.78],ch:0},g2:{R:[.05,.3,.36],d:[-.12,.62,.75],grip:.16,ch:.18},
 gs:{R:[.08,.3,.26],d:[-.15,.38,.85],grip:-.34,ch:.2},gp:new THREE.Vector3(),/* mızrak: arka el kabzada, ön el sapın .34 ilerisinde */
 rel:{one:[.12,-.82,.5],two:[.16,-.75,.62]},force:null};
function dirQ15(d,out){const G=GRIP15;G.vz.set(d[0],d[1],d[2]).normalize();G.vy.crossVectors(G.up,G.vz);if(G.vy.lengthSq()<1e-4)G.vy.set(1,0,0);G.vy.normalize();G.vx.crossVectors(G.vy,G.vz).normalize();
 G.m.makeBasis(G.vx,G.vy,G.vz);return out.setFromRotationMatrix(G.m);}
/* W'nin ebeveyninden göğse kadar yerel dönüş zinciri */
function chainQ15(r,o,out){out.identity();let n=o;let k=0;while(n&&n!==r.chest&&k++<6){out.premultiply(n.quaternion);n=n.parent;}return n===r.chest;}
function combat15(r,dt){const st=r.g15||(r.g15={w:0,cb:0,last:-1e9,scan:0,act:0,rel:0});const now=performance.now();if(GRIP15.force!=null)return GRIP15.force;
 if(!(typeof inDungeon==='function'&&inDungeon()))return 0;
 const local=typeof P!=='undefined'&&P&&r===P.rig;if(!local)return 1;
 if(P.act)st.last=now;st.scan-=dt;if(st.scan<=0){st.scan=.25;st.near=0;try{for(const e of Z.enemies){if(!e.dead&&(e.aggro||e.boss)&&(e.x-P.x)*(e.x-P.x)+(e.z-P.z)*(e.z-P.z)<100){st.near=1;break;}}}catch(e){}}
 return(st.near||now-st.last<5000)?1:0;}
{const _ar=animRig;animRig=function(r,dt,s){/* önceki karenin kilidi alt katmanlara sızmasın: eldeki silahı temel yönüne döndür */
 if(r&&r.g15&&r.weapon&&r.handR&&r.weapon.parent===r.handR)r.weapon.rotation.set(r.weapon.userData.rx10||0,0,0);
 _ar.apply(this,arguments);
 if(!GRIP15.on||!r||!r.knee10||!r.weapon||!r.wm10||!dt||LOW&&!(typeof P!=='undefined'&&P&&r===P.rig))return;
 try{const G=GRIP15,m=r.wm10,two=!!G.two[m],one=!!G.one[m];if(!two&&!one)return;const W=r.weapon;if(r.weaponL10)r.weaponL10.visible=!two;if(W.parent!==r.handR)return;
  const st=r.g15||(r.g15={w:0,cb:0,last:-1e9,scan:0,act:0,rel:0});
  const cbT=combat15(r,dt),act=s&&s.act&&!r.roll10?1:0;
  const k=1-Math.exp(-dt/.13);/* ~0,4 sn'de %95 */st.cb+=(cbT-st.cb)*k;st.act+=(act-st.act)*(1-Math.exp(-dt/.05));
  const wG=st.cb*(1-st.act),wR=(1-st.cb)*(1-st.act);
  if(wG>.01){const g=two?(m==='spear'?G.gs:G.g2):G.g1;
   const sv=[r.armR.rotation.x,r.armR.rotation.y,r.armR.rotation.z,r.elbowR.rotation.x,r.armL.rotation.x,r.armL.rotation.y,r.armL.rotation.z,r.elbowL.rotation.x];
   const sp=clamp((s.spd||0)/2.4,0,1),bob=Math.sin(r.ph||0)*.025*sp;
   const R=[g.R[0],g.R[1]+bob,g.R[2]];ik10(r,r.armR,r.elbowR,R);
   if(two){const d=g.d,n=Math.hypot(d[0],d[1],d[2]);ik10(r,r.armL,r.elbowL,[R[0]-d[0]/n*g.grip,R[1]-d[1]/n*g.grip,R[2]-d[2]/n*g.grip]);}
   const L=(a,b)=>a+(b-a)*wG;
   r.armR.rotation.set(L(sv[0],r.armR.rotation.x),L(sv[1],r.armR.rotation.y),L(sv[2],r.armR.rotation.z));r.elbowR.rotation.x=L(sv[3],r.elbowR.rotation.x);
   if(two){r.armL.rotation.set(L(sv[4],r.armL.rotation.x),L(sv[5],r.armL.rotation.y),L(sv[6],r.armL.rotation.z));r.elbowL.rotation.x=L(sv[7],r.elbowL.rotation.x);}
   if(g.ch)r.chest.rotation.y+=g.ch*wG;
   /* silah yönü: göğüs uzayında d; el zincirinin tersiyle yerel kuaterniyona çevir */
   dirQ15(g.d,G.q2);if(chainQ15(r,W.parent,G.q)){G.q.invert().multiply(G.q2);W.quaternion.slerp(G.q,wG);}}
  else if(wR>.01){/* rahat: namlu aşağı-öne (göğüs uzayında) */
   dirQ15(two?G.rel.two:G.rel.one,G.q2);if(chainQ15(r,W.parent,G.q)){G.q.invert().multiply(G.q2);W.quaternion.slerp(G.q,wR);}}
  if(two&&st.act>.02){/* saldırıda sol el sapı bırakmaz: sapın üstündeki noktayı göğüs uzayında bul, IK ile götür */
   r.root.updateMatrixWorld(true);const gp=G.gp.set(0,0,m==='spear'?.34:-.16);W.localToWorld(gp);r.chest.worldToLocal(gp);
   const a0=r.armL.rotation.x,a1=r.armL.rotation.y,a2=r.armL.rotation.z,e0=r.elbowL.rotation.x,w=st.act;
   ik10(r,r.armL,r.elbowL,[gp.x,gp.y,gp.z]);const q=(a,b)=>a+(b-a)*w;
   r.armL.rotation.set(q(a0,r.armL.rotation.x),q(a1,r.armL.rotation.y),q(a2,r.armL.rotation.z));r.elbowL.rotation.x=q(e0,r.elbowL.rotation.x);}
 }catch(e){if(!r.err15){r.err15=1;console.warn('grip15',e);}}};}
