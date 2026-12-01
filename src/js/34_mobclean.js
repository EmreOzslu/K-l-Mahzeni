/* ================= TELEFON: SADE EKRAN ================= */
const MOBQ=()=>document.body.classList.contains('mob');
/* ilk açılışta telefona uygun varsayılanlar (kullanıcı değiştirmediyse) */
setTimeout(()=>{if(!MOBQ()||SET.mobInit)return;SET.mobInit=1;SET.hideNormal=true;if(SET.filt==null||SET.filt===0)SET.filt=2;try{saveSet();}catch(e){}},1500);
/* hasar sayıları: telefonda yalnız kritik ve büyük vuruşlar */
{const _dn=dmgNum;dmgNum=function(x,z,v,type,crit,size,dx,dz){if(MOBQ()){if(typeof v==='string'&&!/^\+/.test(v))return;if(!crit&&type!=='heal'&&type!=='player')return;}return _dn(x,z,v,type,crit,size,dx,dz);};}
/* düşman can barı: telefonda sıradan düşmanlarda sadece vurulduktan sonra 1.5 sn, ince */
{const _dh6=dealHit;dealHit=function(e,s,m,o){if(e)e.lhT=performance.now();return _dh6(e,s,m,o);};}
{const _ue=updateEnemies;updateEnemies=function(dt){_ue(dt);if(!MOBQ()||!Z)return;const now=performance.now();for(const e of Z.enemies){if(!e.bar||!e.bar.visible)continue;if(!e.boss&&!e.champ&&(e.rar||0)<2&&now-(e.lhT||0)>1500)e.bar.visible=false;if(!e.mbS){e.mbS=1;e.bar.scale.y=.55;}}};}
/* yer etiketleri: telefonda uzaktaki büyülüleri de gizle (7 birimden yakın olunca göster) */
setInterval(()=>{if(!MOBQ()||!Z||!Z.ground)return;for(const o of Z.ground){if(!o.el||o.kind!=='item'||!o.it||o.it.kind!=='gear')continue;if((o.it.rar||0)===1&&dist(o.x,o.z,P.x,P.z)>7)o.el.style.display='none';}},250);

/* büyük ekran yazıları: telefonda 2.5 sn'de en fazla bir tane */
{const _bm=bigMsg;let lt=0;bigMsg=function(t,c){if(MOBQ()){const n=performance.now();if(n-lt<2500)return;lt=n;}return _bm(t,c);};}
/* telefonda biraz daha parlak ve net görüntü */
setInterval(()=>{if(MOBQ()&&renderer.toneMappingExposure<1.45)renderer.toneMappingExposure=1.45;},2000);
/* doku keskinliği: telefonda en yüksek anizotropi */
setTimeout(()=>{if(!MOBQ())return;const mx=renderer.capabilities.getMaxAnisotropy();for(const k in PBRT)PBRT[k].anisotropy=mx;},3000);
/* ===== telefon: en sade mod ===== */
/* hasar sayıları tamamen kapalı (aldığın hasar ve iyileşme hariç) */
{const _dn2=dmgNum;dmgNum=function(x,z,v,type,crit,size,dx,dz){if(MOBQ()&&type!=='player'&&type!=='heal')return;return _dn2(x,z,v,type,crit,size,dx,dz);};}
/* büyük yazılar sadece önemli anlarda */
{const _bm2=bigMsg;bigMsg=function(t,c){if(MOBQ()&&!/İLAHİ|MİTİK|TANRI|ÖLMEZ|SEVİYE|GÖREV|TEMİZLENDİ|BÖLÜNDÜ|KALKAN|ÖFKE/i.test(String(t)))return;return _bm2(t,c);};}
/* süper sütun + yan tuşlar: yakında düşman yokken neredeyse görünmez */
setInterval(()=>{if(!MOBQ()||!Z||!Z.enemies)return;let n=false;for(const e of Z.enemies)if(!e.dead&&Math.abs(e.x-P.x)<12&&Math.abs(e.z-P.z)<12){n=true;break;}document.body.classList.toggle('calm',!n);
 let g=false;if(Z.ground)for(const o of Z.ground)if(o.el&&Math.abs(o.x-P.x)<6&&Math.abs(o.z-P.z)<6){g=true;break;}document.body.classList.toggle('noloot',!g);},300);
/* yer etiketleri: telefonda sadece nadir+ (sarı ve üstü) */
setInterval(()=>{if(!MOBQ()||!Z||!Z.ground)return;for(const o of Z.ground){if(!o.el||o.kind!=='item'||!o.it||o.it.kind!=='gear')continue;if((o.it.rar||0)<3&&!(o.it.rar===2&&dist(o.x,o.z,P.x,P.z)<5))o.el.style.display='none';}},200);
/* sağ tarafa iksir tuşu */
(function(){const b=document.createElement('button');b.id='mpot';b.innerHTML='<i></i><b></b>';document.body.appendChild(b);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();flask(0);b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');});
 setInterval(()=>{const show=MOBQ()&&MODE==='play'&&P&&!P.dead&&!PANEL;b.style.display=show?'flex':'none';if(show){const n=P.fl?P.fl[0]:0;b.querySelector('b').textContent=n;b.classList.toggle('empty',n<1);b.classList.toggle('low',P.hp<ST.maxHp*.4&&n>0);}},250);})();
