/* 162 · dünya etiketleri: ekran kenarında kesilmesin, birbirinin üstüne binmesin (testçi gece #10).
   Sarmalayıcı transform'a dokunmaz; yalnız margin ile kaydırır. Genişlik metin değişince ölçülür, iş 3 karede bir yapılır. */
{const _ul162=updateLabels;let fr162=0,HZ162=null;const LB162=document.getElementById('labels');
 updateLabels=function(){const r=_ul162.apply(this,arguments);try{
  if(!Z||!Z.labels||MODE!=='play'||(++fr162%3))return r;if(LB162&&LB162.style.transform)return r;
  const W=innerWidth,H=innerHeight,A=[];if(!(fr162%60)||!HZ162){HZ162=[];for(const id of ['mmw','plate','s0','s1','s2','s3','s4','sT','sR','tut25','gl14','ctx']){const e=document.getElementById(id);if(e&&e.offsetWidth){const r=e.getBoundingClientRect();HZ162.push([r.left-4,r.top-4,r.right+4,r.bottom+4]);}}HZ162.push([0,0,W,30]);}
  for(const L of Z.labels){const el=L.el;if(!el||!L._sh)continue;const k=(el._far?1:0)+'|'+L.t;
   if(el._k162!==k||!el._w162){el.style.marginLeft='';el.style.marginTop='';el._w162=el.offsetWidth;el._h162=el.offsetHeight;el._k162=k;el._mx162=0;el._my162=0;el._fx162=0;el._fy162=0;}
   if(!el._w162)continue;const s=toScreen(L.x,L.y,L.z);if(!s[2])continue;A.push({el,x:s[0],y:s[1],w:el._w162,h:el._h162,d:(L.x-P.x)**2+(L.z-P.z)**2-(/^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(L.t||'')?1e4:0)});}
  A.sort((a,b)=>a.d-b.d);const P162=[];
  for(const a of A){const hw=a.w/2;let x=a.x<-hw||a.x>W+hw?a.x:Math.max(hw+6,Math.min(W-hw-6,a.x)),y=a.y;
   for(let it=0;it<4;it++){let hit=null;for(const b of P162)if(Math.abs(x-b.x)<(a.w+b.w)/2-4&&y>b.y-b.h+2&&y-a.h<b.y-2){hit=b;break;}if(!hit)break;y=a.y<=hit.y?hit.y-hit.h-2:hit.y+a.h+2;}
   if(y-a.h<70||y>H-70)y=a.y;P162.push({x,y,w:a.w,h:a.h});
   const tx=x-a.x,ty=y-a.y,ox=a.el._fx162||0,oy=a.el._fy162||0,nx=Math.abs(tx-ox)>40?tx:ox+(tx-ox)*.35,ny=Math.abs(ty-oy)>40?ty:oy+(ty-oy)*.35;a.el._fx162=nx;a.el._fy162=ny;const mx=Math.round(nx),my=Math.round(ny);if(mx!==a.el._mx162){a.el._mx162=mx;a.el.style.marginLeft=mx?mx+'px':'';}if(my!==a.el._my162){a.el._my162=my;a.el.style.marginTop=my?my+'px':'';}
   const l=a.x+nx-hw,t=a.y+ny-a.h,rr=l+a.w,bb=a.y+ny;let hid=false;for(const z of HZ162)if(l<z[2]&&rr>z[0]&&t<z[3]&&bb>z[1]){hid=true;break;}if(hid!==!!a.el._hz162){a.el._hz162=hid;a.el.style.visibility=hid?'hidden':'';}}
 }catch(e){}return r;};}
