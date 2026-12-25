/* 627 · FPS kökten: yerinden oynamayan nesnenin matrisi her kare yeniden kurulmaz.
 Ölçüm (gerçek three.js çizici, sahte GL, Node): kasabada karenin ~%15'i, kalabalık savaşta ~%13'ü sahne ağacının
 matris güncellemesi (updateMatrix + updateMatrixWorld). three r147'de her otomatik nesne her kare compose edilir ve
 dünya matrisi yeniden çarpılır; kasaba binaları, duvarlar, sandıklar dahil.
 Burada: konum/dönüş/ölçek bir önceki karedekiyle aynıysa compose ve dünya çarpımı atlanır. Ebeveyni değişen nesne
 eskisi gibi yeniden hesaplanır (three'nin zorlama bayrağı), yeni ebeveyne eklenen nesnenin önbelleği silinir.
 Görüntü ve oynanış aynı; yalnız gereksiz hesap gider. Kapatma: SET.fk627=false (yeniden yükleme gerekmez). */
const DEG627={n:0};/* bu oturumda kaç yerel matris değişti (993 uyku denetimi) */
{const O=THREE.Object3D.prototype,_um=O.updateMatrix,_add=O.add;
 O.updateMatrix=function(){const p=this.position,q=this.quaternion,s=this.scale;let c=this._t627;
  if(c&&c[0]===p.x&&c[1]===p.y&&c[2]===p.z&&c[3]===q._x&&c[4]===q._y&&c[5]===q._z&&c[6]===q._w&&c[7]===s.x&&c[8]===s.y&&c[9]===s.z&&!(typeof SET!=='undefined'&&SET.fk627===false))return;
  DEG627.n++;if(!c)c=this._t627=[0,0,0,0,0,0,0,0,0,0];/* sabit boyutlu sayısal dizi, nesne başına bir kez */
  c[0]=+p.x;c[1]=+p.y;c[2]=+p.z;c[3]=+q._x;c[4]=+q._y;c[5]=+q._z;c[6]=+q._w;c[7]=+s.x;c[8]=+s.y;c[9]=+s.z;
  return _um.call(this);};
 O.add=function(){const r=_add.apply(this,arguments);for(let i=0;i<arguments.length;i++){const o=arguments[i];if(o&&o._t627)o._t627[0]=NaN;}return r;};}
/* Çözünürlük varsayılanı (Emre'nin kararı, 2026-12-16): Android dışında (bilgisayar, iPhone, iPad) elle seçim yoksa Ultra kilidi yerine Dengeli:
 en çok 2× ve kare hızı düşünce kısılır. Ayarlardan Ultra seçen oyuncunun seçimi aynen korunur; Android'in Otomatik yolu değişmez. */
if(typeof mode132==='function'){const _m=mode132;mode132=function(){const m=_m.apply(this,arguments);
  return m==='ultra'&&SET.netlik!=='ultra'&&!autoAndroid132()?'dengeli':m;};
 try{netInit31();fgApply();}catch(e){}}
