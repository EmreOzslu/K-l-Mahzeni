/* 434 · Atölyedeki "Akrobatik Dövüş" provaları oyunda (editor/akrobatik361.js, elle işlenmiş özgün vurgular).
   Kül Şövalyesi: takla → "Yuvarlanış · geniş gardla çıkış", hamle sıçrayışı → "Ağır iniş · omuzlar yere oturur".
   Fırtına Cadısı: takla → "Işınlanma çıkışı · alçak kayış", hamle → "Fırtına adımı · havayı söndür".
   Alt gövde ve kök oyunun kendi takla/hamle hareketinden gelir; burada yalnız omurga, köprücük, kol, boyun ve baş
   atölyedeki actStudy ölçekleriyle bükülür. Hasar, yön, dokunulmazlık ve hız değişmez. Yeni ışık yok, kare başına ayırma yok.
   Kapatma: SET.akro434=false · LOW kalitede kapalı. */
const ACRO434={
 // [u, gövde[3], sağ kol[4], sol kol[4], baş[3]] derece; atölyedeki satırların aynısı
 rows:{
  sovalye_roll:[[.16,[17,8,4],[-13,12,1,32],[-23,-7,-17,39],[-11,-4,-2]],[.43,[10,15,-10],[2,-12,11,30],[-12,11,-10,40],[-7,-11,6]],[.77,[-10,-13,8],[14,12,19,7],[-5,-7,-16,18],[9,11,-4]]],
  sovalye_dash:[[.21,[-16,4,4],[-20,11,14,23],[-18,-8,-14,20],[12,-4,-2]],[.52,[24,-7,5],[23,-7,17,33],[21,7,-14,31],[-15,6,-2]],[.78,[12,-3,-3],[9,2,9,20],[6,-6,-9,22],[-6,3,3]]],
  cadi_roll:[[.23,[12,-8,13],[-12,12,13,28],[-23,-7,-26,18],[-5,9,-8]],[.50,[-9,21,-15],[18,-15,24,14],[-17,10,-18,30],[7,-17,10]],[.78,[15,-6,-3],[6,8,4,28],[15,-7,-15,20],[-9,6,3]]],
  cadi_dash:[[.18,[-11,-13,-8],[-26,11,28,17],[-12,-10,-19,25],[10,13,6]],[.49,[9,19,8],[11,-14,19,29],[21,17,-25,12],[-4,-19,-6]],[.75,[5,-10,5],[-12,8,15,16],[-4,-12,-14,23],[-3,11,-3]]]
 },
 gain:{sovalye:.86,cadi:.97},
 // kemik: [grup, eksen ölçekleri] · grup 0 gövde, 1 sağ kol, 2 sol kol, 3 baş · poz.js actStudy
 map:[['spine_01',0,.19,.16,.18],['spine_02',0,.27,.23,.29],['spine_03',0,.54,.61,.53],
  ['clavicle_r',1,.11,.12,.16],['clavicle_l',2,.11,.12,.16],['upperarm_r',1,.85,.9,.89],['upperarm_l',2,.85,.9,.89],
  ['lowerarm_r',1,-1,0,.08],['lowerarm_l',2,-1,0,.08],['neck_01',3,.36,.36,.39],['head',3,.64,.64,.61]],
 v:[new Float64Array(3),new Float64Array(4),new Float64Array(4),new Float64Array(3)],
 q:new THREE.Quaternion(),b:new THREE.Quaternion(),e:new THREE.Euler(0,0,0,'YXZ'),m:new THREE.Matrix4(),
 on(){return SET.akro434!==false&&!LOW&&MODE==='play';},
 // Hangi prova ve hangi evre: takla .34 sn, hamle .24 sn
 pick(p){
  if(p.roll>0)return [p.cls+'_roll',1-p.roll/.34];
  const d=p.dashS;if(d&&!d.back)return [p.cls+'_dash',1-d.t/.24];
  return null;
 },
 sample(row,u,g){
  const v=this.v;for(const a of v)a.fill(0);
  if(!(u>0&&u<1))return false;
  let a=null,b=null;for(const k of row){if(k[0]>=u){b=k;break;}a=k;}
  const ua=a?a[0]:0,ub=b?b[0]:1,t=Math.max(0,Math.min(1,(u-ua)/(ub-ua))),s=t*t*(3-2*t);
  for(let i=0;i<4;i++){const A=a?a[1+i]:null,B=b?b[1+i]:null,n=v[i].length;for(let j=0;j<n;j++){const x=A?A[j]||0:0,y=B?B[j]||0:0;v[i][j]=(x+(y-x)*s)*g;}}
  return true;
 },
 // Kemiklerin bağlama anındaki dünya yönelimi (atölyenin freezeBasis karşılığı), rig başına bir kez
 basis(K){
  if(K.acro434)return K.acro434;
  let sk=null;K.s.traverse(o=>{if(!sk&&o.isSkinnedMesh)sk=o.skeleton;});
  const out=[];
  if(sk)for(const [n,grp,x,y,z]of this.map){const i=sk.bones.findIndex(b=>b.name===n);if(i<0)continue;
   const q=new THREE.Quaternion();this.m.copy(sk.boneInverses[i]).invert().decompose(new THREE.Vector3(),q,new THREE.Vector3());
   out.push({b:sk.bones[i],grp,x,y,z,q,qi:q.clone().invert()});}
  return K.acro434=out;
 },
 draw(K){
  const R=Math.PI/180,v=this.v;
  for(const o of this.basis(K)){
   const a=v[o.grp];let p,yw,rl;
   if(o.x<0){p=a[3];yw=0;rl=a[2]*o.z;}else{p=a[0]*o.x;yw=a[1]*o.y;rl=a[2]*o.z;}
   if(!(p||yw||rl))continue;
   this.q.setFromEuler(this.e.set(p*R,yw*R,rl*R,'YXZ'));
   this.b.copy(o.qi).multiply(this.q).multiply(o.q);
   o.b.quaternion.multiply(this.b);
  }
  K.s.updateMatrixWorld(true);
 }
};
{const before434=applyStance180;applyStance180=function(r,K,p=P){
 const out=before434.apply(this,arguments);
 try{
  if(r&&K?.s&&p===P&&r===P.rig&&ACRO434.on()&&(p.cls==='sovalye'||p.cls==='cadi')){
   const k=ACRO434.pick(p),row=k&&ACRO434.rows[k[0]];
   if(row&&ACRO434.sample(row,k[1],ACRO434.gain[p.cls]))ACRO434.draw(K);
  }
 }catch(e){}
 return out;};}
