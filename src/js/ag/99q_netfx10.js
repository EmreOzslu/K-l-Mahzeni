/* ================= 1.0.7+ · Online görünürlük: şarj pozu ('ch' alanı) ve nihai beceri efekti ('sa10' paketi) uzak oyunculara gider (yalnız görsel) ================= */
{const _bc=bcast;bcast=function(m,un,except){try{if(m&&m.k==='ps'&&typeof CHG10!=='undefined')m.ch=CHG10.on?Math.round(Math.min(1,CHG10.c)*100)/100:0;}catch(e){}return _bc.apply(this,arguments);};}
{const _ps=netPS;netPS=function(p,m){try{if(m&&m.i!==NET.pid){const r=NET.remote[m.i];if(r)r.ch10=+m.ch||0;}}catch(e){}return _ps.apply(this,arguments);};}
/* uzak oyuncuda şarj: asa önde dik, sol el kanalize, asa ucunda büyüyen ışık */
/* The scene-owned glow has one app-lifetime geometry (identical segments),
   but each mesh owns its material. No rig disposal frees the shared sphere. */
let RCHG10=null;
const RCHOWN10=new Map();
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);try{if(!r||!r.knee10||typeof NET==='undefined'||!NET.on)return;let rm=null;for(const k in NET.remote){if(NET.remote[k].rig===r){rm=NET.remote[k];break;}}if(!rm)return;
  const c=rm.ch10||0;if(c>0){r.armR.rotation.x=-.95;r.armL.rotation.x=-1.05;r.armL.rotation.z=.32;r.elbowR.rotation.x=-.55;r.elbowL.rotation.x=-.95;
   if(r.root?.visible===false){if(r.chO10)r.chO10.visible=false;RCHOWN10.delete(r);return;}
   if(!r.chO10){if(!RCHG10)RCHG10=new THREE.SphereGeometry(1,10,8);r.chO10=new THREE.Mesh(RCHG10,new THREE.MeshBasicMaterial({color:0xff9a40,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(r.chO10);}
   RCHOWN10.set(r,rm);const W=r.weapon;if(W){W.updateMatrixWorld(true);r.chO10.position.set(0,0,1.2).applyMatrix4(W.matrixWorld);}r.chO10.visible=true;r.chO10.scale.setScalar(.06+.22*c);}
  else if(r.chO10){r.chO10.visible=false;RCHOWN10.delete(r);}}catch(e){}};}
/* updateRemotes skips off-zone rigs before animRig; hide their own glow too.
   Ordinary frames without a charge glow do not scan the roster again. */
{const _ur=updateRemotes;updateRemotes=function(){const out=_ur.apply(this,arguments);
 if(RCHOWN10.size)try{const zk=zoneKey();for(const [r,rm] of RCHOWN10)if(!r.chO10?.visible||!NET.on||rm.rig!==r||NET.remote[rm.i]!==rm||rm.zk!==zk||r.root?.visible===false){if(r.chO10)r.chO10.visible=false;RCHOWN10.delete(r);}}catch(e){}return out;};}
{const _dr=disposeRig;disposeRig=function(r){try{if(r){RCHOWN10.delete(r);const g=r.chO10;if(g){r.chO10=null;g.parent?.remove(g);g.material?.dispose();}}}catch(e){}return _dr.apply(this,arguments);};}
/* nihai beceri: kullanınca kısa paket; alan tarafta konumunda sınıf renginde halka, kıvılcım ve adı */
if(typeof saCast==='function'){const _sc=saCast;saCast=function(i){const L=saList(),m=L&&L[i];const r=_sc.apply(this,arguments);try{if(m&&NET.on&&P)bcast({k:'sa10',i:NET.pid,n:m.n,a:m.arch,c:m.c,x:Math.round(P.x*10)/10,z:Math.round(P.z*10)/10,zk:zoneKey()});}catch(e){}return r;};}
{const _nr=netRecv;netRecv=function(p,m){if(m&&m.k==='sa10'){try{if(NET.host)bcast(m,false,p);if(m.zk===zoneKey()&&m.i!==NET.pid){const col=m.c||0xffa040;ringFx(m.x,m.z,col,.4,4.2,.6);ringFx(m.x,m.z,0xffffff,.3,2.4,.35);sparks(m.x,1,m.z,[hexArr(col)],16,5,.45,.14);
   const r=NET.remote[m.i];if(Math.hypot(m.x-P.x,m.z-P.z)<18)msg(`<b style="color:#${col.toString(16).padStart(6,'0')}">${esc((r&&r.name)||'Arkadaşın')} · ${esc(m.n)}</b>`);}}catch(e){}return true;}return _nr.apply(this,arguments);};}
