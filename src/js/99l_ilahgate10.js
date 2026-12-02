/* ================= 1.0.7+ · İlah kapısı: Sv 100'den İlah'a geçmek için En zor kademede (IV · İşkence) 5. bölgenin 50. kat patronunu (250. kat) yenmek gerekir ================= */
PERSIST.push('ilahKey10');
function ilahOpen10(){return!!(P&&(P.ilahKey10||(P.ilah||0)>0||P.mythic));}
{const _ix=ilahXp;ilahXp=function(n){if(!ilahOpen10()){const now=performance.now();if(now-(P.igT10||0)>60000){P.igT10=now;try{msg('<span style="color:#ffd070">İlah yolu kapalı · En zor kademede (IV · İşkence) Kemik Katedrali\'nin 50. kat patronunu yen</span>');}catch(e){}}return;}return _ix.apply(this,arguments);};}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&e.dead&&e.boss&&!e.mid&&Z&&Z.floor===MAXFLOOR&&P.tier>=TIERS.length-1&&!P.ilahKey10){P.ilahKey10=1;
  after(2.5,()=>{banner('İLAH YOLU AÇILDI','Sv 100\'den sonra kazandığın tecrübe seni İlah\'a taşır');try{sfx('myth');}catch(x){}});save();}}catch(x){}return r;};}
