/* 214 • İki elle taşıma. Prosedürel pozun ardından görünen GLB'nin avuçları
   kullanılır. Oyun/hasar verisine, silah yönüne ve kemik boyuna dokunmaz. */
;(function(){
 const draw=u170, V=Array.from({length:16},()=>new THREE.Vector3()),
       inv=new THREE.Matrix4(), turn=new THREE.Quaternion();
 function pos(v,o){return v.setFromMatrixPosition(o.matrixWorld);}
 // Bazı savuruşlarda aktarılmış kol kuaterniyonları birim değil.
 // Döndürmeden önce gerçek avuç merkezini koruyarak eksenleri düzelt.
 function rigid(g){
  const low=g[3],up=low.parent;
  const local=pos(V[6],g[2]).applyMatrix4(inv.copy(low.matrixWorld).invert());
  up.quaternion.normalize();low.quaternion.normalize();
  up.updateWorldMatrix(false,true);
  g[2].position.copy(local).applyMatrix4(low.matrixWorld).applyMatrix4(inv.copy(g[1].matrixWorld).invert());
  g[2].updateWorldMatrix(false,true);
 }
 function reach(g,shoulder){
  pos(shoulder,g[3].parent);
  const e=pos(V[6],g[3]);
  return shoulder.distanceTo(e)+e.distanceTo(pos(V[7],g[2]))-.012;
 }
 function aim(j,from,to){
  inv.copy(j.parent.matrixWorld).invert();
  j.quaternion.premultiply(turn.setFromUnitVectors(from.transformDirection(inv),to.transformDirection(inv)));
  j.updateWorldMatrix(false,true);
 }
 function solve(r,g,A,goal,side){
  const low=g[3],up=low.parent,E=pos(V[6],low),palm=pos(V[7],g[2]);
  const a=A.distanceTo(E),b=E.distanceTo(palm),axis=V[8].subVectors(goal,A);
  const d=axis.length();
  if(!(d>.01&&a>.08&&b>.08))return;
  axis.multiplyScalar(1/d);
  const len=clamp(d,Math.abs(a-b)+.01,a+b-.01),x=(len*len+a*a-b*b)/(2*len);
  // Göğse göre hafif dışarı ve aşağı: kol düzleşirken dirsek ters dönmesin.
  const pole=V[9].set(side*.50,-.90,-.50).transformDirection(r.chest.matrixWorld);
  pole.addScaledVector(axis,-pole.dot(axis));
  if(pole.lengthSq()<1e-5)return;
  const bend=pole.setLength(Math.sqrt(Math.max(0,a*a-x*x))).addScaledVector(axis,x);
  const local=V[10].copy(palm).applyMatrix4(inv.copy(low.matrixWorld).invert());
  const from=V[11],to=V[12];
  aim(up,from.subVectors(E,A),to.copy(bend));
  pos(E,low);
  aim(low,from.copy(local).applyMatrix4(low.matrixWorld).sub(E),to.copy(axis).multiplyScalar(len).sub(bend));
  // Ekipman bağları: 170'in çizim sonrası geri aldığı aynı geçici gruplar.
  g[1].position.copy(E).applyMatrix4(inv.copy(g[0].matrixWorld).invert());
  g[1].updateWorldMatrix(false,false);
  g[2].position.copy(local).applyMatrix4(low.matrixWorld).applyMatrix4(inv.copy(g[1].matrixWorld).invert());
  g[2].updateWorldMatrix(false,true);
 }
 u170=function(r){
  const result=draw.apply(this,arguments);
  if(!P||P.rig!==r||MODE!=='play'||Z?.kind!=='dungeon'||!P.eq?.weapon||P.dead||P.riding||P.jump||P.roll>0||r.roll10)return result;
  const spear=P.cls==='rahibe'&&r.wm10==='spear',cross=P.cls==='arbalet'&&r.wm10==='xbow';
  const m=r.wm10,knight=P.cls==='sovalye'&&(m==='great'||m==='axe'||m==='hammer');
  const heavy=knight||(P.cls==='rahip'&&m==='scythe');
  if(!spear&&!cross&&!heavy)return result;
  if(heavy&&(r.shield?.visible||r.book2?.visible||r.weaponL10?.visible))return result;
  const K=r.kg170,W=r.weapon,R=K?.grip?.R,L=K?.grip?.L;
  if(!K?.s?.parent||!K.s.visible||!W?.visible||W.parent!==r.handR||!R?.[3]?.parent||!L?.[3]?.parent||!R[4]||!L[4])return result;
  const t=P.act&&P.actDur>0?clamp(P.actT/P.actDur,0,1):0;
  // Atış sonrası kurma ve fırlatma sırasında serbest elin özgün hareketi geri gelir.
  const release=cross&&t>.60&&t<.95?Math.sin((t-.60)/.35*Math.PI):spear&&P.act==='sp_throw'?Math.sin(t*Math.PI):0;
  if(heavy){rigid(R);rigid(L);}
  const right=V[0],left=V[1],radius=reach(R,right),span=reach(L,left);
  if(!(radius>.2&&span>.2))return result;
  // Kısa balta/çekiç sapının arkası avuçtan kısa. Bu modellerde ikinci
  // eli öne al. Yer Kıran ve tırpanların arka sargısı ise -0.21'e uzanır.
  const z=spear?.34:cross?.27:m==='great'?-.12:m==='scythe'||W.kor182?.kit===KIT182.get('n_yar')?-.21:.18;
  const grip=pos(V[2],r.handR),guide=V[3].set(0,cross?-.025:0,z).applyMatrix4(W.matrixWorld);
  // En küçük gerekli taşıma: destek erişemezse iki avucu birlikte yaklaştır.
  const offset=V[4].subVectors(guide,left),move=V[5].copy(offset).clampLength(0,span).sub(offset);
  grip.addScaledVector(move,1-release).sub(right).clampLength(0,radius).add(right);
  guide.add(V[13].subVectors(grip,pos(V[14],r.handR))).lerp(pos(V[15],r.handL),release);
  solve(r,R,right,grip,1);
  solve(r,L,left,guide,-1);
  return result;
 };
})();
