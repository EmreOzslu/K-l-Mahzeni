/* 426 · Omuz kuşağı: GLB kahramanda köprücük kemikleri kolu izler (kürek-kol ritmi).
   Kol yukarı kalkınca omuz başı yükselir, öne uzanınca (iki elle kılıç, asa ileri) omuz öne gelir.
   Köprücük dönüşü üst kola geri verilir: kolun dünya yönü aynı kalır, yalnız omuz eklemi birkaç cm kayar.
   Pas Şövalyesi hariç: onun duruş/yürüyüş/koşu/yetenek mocap'ları (375-422) köprücüğü zaten taşıyor.
   Tutuş (170) bundan sonra el kemiğini okur; silah ele oturur. Kare başına tahsis yok. Kapatma: SET.omuz426=false */
const OMUZ426={L:.34,F:.2,up:new THREE.Vector3(),side:new THREE.Vector3(),fwd:new THREE.Vector3(),d:new THREE.Vector3(),c:new THREE.Vector3(),
 a:new THREE.Vector3(),b:new THREE.Vector3(),ax:new THREE.Vector3(),z:new THREE.Vector3(),sc:new THREE.Vector3(),
 R:new THREE.Quaternion(),q1:new THREE.Quaternion(),q2:new THREE.Quaternion(),Wc:new THREE.Quaternion(),Pc:new THREE.Quaternion(),t:new THREE.Quaternion()};
function on426(){return !(typeof SET!=='undefined'&&SET.omuz426===false)&&!LOW;}
function sm426(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
function bones426(K){if(K.g426!==undefined)return K.g426;const by={};for(const e of K.bones)by[e.n]=e.b;
 const ok=['spine_03','neck_01','clavicle_l','upperarm_l','lowerarm_l','clavicle_r','upperarm_r','lowerarm_r'].every(n=>by[n]);
 return K.g426=ok?{ch:by.spine_03,nk:by.neck_01,S:[[by.clavicle_l,by.upperarm_l,by.lowerarm_l],[by.clavicle_r,by.upperarm_r,by.lowerarm_r]]}:null;}
function apply426(r,K){const G=bones426(K);if(!G)return;const O=OMUZ426,up=O.up,side=O.side,fwd=O.fwd,d=O.d,c=O.c,ax=O.ax;
 up.setFromMatrixPosition(G.nk.matrixWorld).sub(O.a.setFromMatrixPosition(G.ch.matrixWorld));if(up.lengthSq()<1e-8)return;up.normalize();
 side.setFromMatrixPosition(G.S[0][1].matrixWorld).sub(O.a.setFromMatrixPosition(G.S[1][1].matrixWorld));
 fwd.crossVectors(up,side);if(fwd.lengthSq()<1e-8)return;fwd.normalize();
 O.z.setFromMatrixColumn(K.s.matrixWorld,2);if(fwd.dot(O.z)<0)fwd.negate();
 for(let i=0;i<2;i++){const[cl,ua,la]=G.S[i];
  O.a.setFromMatrixPosition(ua.matrixWorld);d.setFromMatrixPosition(la.matrixWorld).sub(O.a);if(d.lengthSq()<1e-8)continue;d.normalize();
  c.copy(O.a).sub(O.b.setFromMatrixPosition(cl.matrixWorld));if(c.lengthSq()<1e-8)continue;c.normalize();
  const e=d.dot(up),f=d.dot(fwd);
  const lift=O.L*sm426((e+.3)/1.15),pro=O.F*sm426((f-.05)/.85)*(1-.45*sm426((e+.3)/1.15));
  if(lift<.004&&pro<.004)continue;
  O.R.identity();
  ax.crossVectors(c,up);if(ax.lengthSq()>1e-6)O.R.setFromAxisAngle(ax.normalize(),lift);
  ax.crossVectors(c,fwd);if(ax.lengthSq()>1e-6){O.q1.setFromAxisAngle(ax.normalize(),pro);O.R.premultiply(O.q1);}
  /* köprücük: yerel' = Pc⁻¹·R·Pc·yerel ; üst kol: yerel' = Wc⁻¹·R⁻¹·Wc·yerel (dünya yönü korunur) */
  cl.matrixWorld.decompose(O.b,O.Wc,O.sc);cl.parent.matrixWorld.decompose(O.b,O.Pc,O.sc);
  O.t.copy(O.Pc).invert().multiply(O.R).multiply(O.Pc);cl.quaternion.premultiply(O.t).normalize();
  O.q2.copy(O.R).invert();O.t.copy(O.Wc).invert().multiply(O.q2).multiply(O.Wc);ua.quaternion.premultiply(O.t).normalize();
  cl.updateMatrixWorld(true);}}
{const _st=typeof applyStance180==='function'?applyStance180:null;
 applyStance180=function(r,K){const out=_st?_st.apply(this,arguments):undefined;try{if(on426()&&K&&K.bones&&MODE!=='create'&&!(P?.rig===r&&P.cls==='sovalye'))apply426(r,K);}catch(e){if(!OMUZ426.err){OMUZ426.err=1;console.warn('omuz426',e);}}return out;};}
