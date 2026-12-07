/* ================= Alfa 1.1 · 60 FPS korumaları: mobilde etiket güncellemesi 30 Hz; patron kül yağmurunda en fazla 14 uyarı halkası; co-op dalgaları eşzamanlı düşman tavanını aşmaz ================= */
/* etiketler: izdüşüm her zaman bu karenin kamerasıyla (matris render'da güncellenirdi → etiketler kameranın bir kare gerisinde kayıyordu).
 Mobilde etiketler yine iki karede bir dizilir; aradaki karede bütün katman kameranın kaydığı kadar TEK transform yazımıyla kaydırılır (kayma/titreme yok, DOM yükü aynı). */
{let fr=0,ax=0,az=0,sx0=0,sy0=0,lt='';const V=new THREE.Vector3(),lb=document.getElementById('labels');const _ul=updateLabels;updateLabels=function(){try{camera.updateMatrixWorld();}catch(e){}
 if(document.body.classList.contains('mob')&&MODE==='play'&&(++fr&1)){if(lb){V.set(ax,1,az).project(camera);const t=`translate(${((V.x+1)/2*innerWidth-sx0)|0}px,${((1-V.y)/2*innerHeight-sy0)|0}px)`;if(t!==lt){lb.style.transform=t;lt=t;}}return;}
 if(lb&&lt){lb.style.transform='';lt='';}if(typeof P!=='undefined'&&P){ax=P.x;az=P.z;V.set(ax,1,az).project(camera);sx0=(V.x+1)/2*innerWidth;sy0=(1-V.y)/2*innerHeight;}return _ul.apply(this,arguments);};}
{const _ar=ashRain11;ashRain11=function(b,n){const live=Z&&Z.tele?Z.tele.length:0;if(live>=14)return;return _ar.call(this,b,Math.min(n,14-live));};}
{const _cm=coopMob10;coopMob10=function(z,x,y,list){let live=0;for(const e of z.enemies)if(!e.dead)live++;const cap=typeof cap10==='function'?cap10():120;if(live>=cap)return null;return _cm.apply(this,arguments);};}
