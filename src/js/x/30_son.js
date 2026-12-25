/* ================= SON30 · açık kalan küçük işler =================
   (1) Oyuncu plakası: derinlik itibarı rengi (RK18 --rk18) portre çerçevesinde hafif parıltı (Tunç ve üstü). Statik CSS, kare başına iş yok.
   (2) Kale minimapı: renk kodu olmayan sıradan evler de kendi çatı renginin açık tonuyla %60 opak (dükkân binaları kale21'de).
   (3) Dünya patronu partide paylaşılır: misafir kendi kopyasını doğurmaz; oda sahibinin doğurduğu patronu (ağdan gelen) izler,
       düşünce pencere başına ödülünü o da alır. Eskiden misafirde iki patron oluyordu (biri yalnız onda). ================= */
const SON30={g:-1,t:0};
/* (1) */
(function(){const st=document.createElement('style');st.textContent=`body.rkg30 #pfr{filter:drop-shadow(0 0 5px var(--rk18)) drop-shadow(0 0 2px var(--rk18))}`;document.head.appendChild(st);})();
XTICK.push(dt=>{SON30.t-=dt;if(SON30.t>0)return;SON30.t=1;try{const g=typeof all18==='function'&&all18()>=100?1:0;if(g!==SON30.g){SON30.g=g;document.body.classList.toggle('rkg30',!!g);}}catch(e){}});
/* (2) */
function houseFill30(i){const c=new THREE.Color(typeof HROOF21!=='undefined'?HROOF21[i%HROOF21.length]:0x5a4c36);c.lerp(new THREE.Color(0xffffff),.38);return `rgba(${c.r*255|0},${c.g*255|0},${c.b*255|0},.6)`;}
{const _dm=drawMap;drawMap=function(){const r=_dm.apply(this,arguments);try{if(Z!==TOWN||!Z||!Z.houses||!Z.houses.length||typeof mmc==='undefined'||typeof cam==='undefined')return r;
  const s=Math.min(200/30,4.2)*(cam.zoom>1.1?.8:1),ox=100-P.x*s,oy=100-P.z*s;let i=0;
  for(const h of Z.houses){if(h.mm30==null)h.mm30=houseFill30(i);i++;const X=ox+h.x*s,Y=oy+h.y*s,Wd=h.w*s,Hd=h.h*s;if(X>200||Y>200||X+Wd<0||Y+Hd<0)continue;mmc.fillStyle=h.mm30;mmc.fillRect(X,Y,Wd,Hd);}}catch(e){}return r;};}
/* (3) */
{const _wb=wbTick25;wbTick25=function(){try{if(NET&&NET.on&&!NET.host&&Z&&Z.world){if(!WB25.e){if(!wbWin25())return;const id=wbId25();
   const e=Z.enemies.find(x=>x.boss&&!x.dead&&x.nid!=null&&typeof BOSS!=='undefined'&&BOSS[x.t]);if(!e)return;e.wb25=id;e.z25=Z;WB25.e=e;WB25.id=id;if(P.wb25!==id)banner('Dünya patronu uyandı','Kazan Devi · partiyle birlikte');}
  /* buradan sonrası (ödül) aslı gibi */}}catch(e){}return _wb.apply(this,arguments);};}
