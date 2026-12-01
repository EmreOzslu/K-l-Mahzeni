/* ================= 1.0.7+ · Android TV profili (UA "KulMahzeniTV"): telefon düzeni ve dokunmatik HUD kapalı, %4 ekran kenarı güvenli alanı, düşük parçacık bütçesi ================= */
if(TV10){document.documentElement.classList.add('tv10');document.body.classList.add('tv10');
 /* 960×540 CSS'li TV'ler kısa kenar ≤560 olduğu için telefon sanılıyordu */
 /* 33_android aralıklı çağrısı eski fonksiyon referansını tuttuğu için sınıfı doğrudan izle */
 {const fix=()=>{const c=document.body.classList;if(c.contains('mob')||c.contains('mobs'))c.remove('mob','mobs');};new MutationObserver(fix).observe(document.body,{attributes:true,attributeFilter:['class']});fix();}
 setInterval(()=>{if(typeof PBUD!=='undefined')PBUD=Math.min(PBUD,.65);},600);}
