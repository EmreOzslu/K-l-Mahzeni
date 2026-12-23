/* 701 · V9-A paketinin yenilikler notu: sürüm rozetindeki listeye "Kül ve Taç" bölümü eklenir (920 ile aynı yol). */
{const _k=kmNews;kmNews=function(){const r=_k.apply(this,arguments);try{const d=document.getElementById('kmnew'),s=d&&!d.querySelector('.yen701')&&d.querySelector('.in .s');if(s){const T=(a,b)=>typeof T16==='function'?T16(a,b):a;
 const L=[['Canlı giriş ekranı','Living title screen','kahramanın, kendi zırhı ve silahıyla Kül Kalesi’nin karşısında bekler','your hero waits before Ash Keep in their own armor and weapon'],
 ['Suret','Avatar','Tanrı Çağrısı dolunca 12 saniyeliğine Kül Devi ya da Fırtına Ecesi ol (Y ya da ekrandaki mühür)','when Divine Call fills, become the Ash Colossus or Storm Queen for 12 seconds (Y or the on-screen seal)'],
 ['Uçurum şehri','City below','çift katlarda mahzenin altında ışıkları yanan gotik bir şehir uzanır','on even floors a lit gothic city stretches beneath the dungeon'],
 ['Derindeki','The Deep One','kulelerin arasından süzülen dev; geçerken zemin inler, pencereler söner, gözü seni izler','a giant sliding between the towers; the floor groans, windows go dark, its eye follows you'],
 ['Pelerin','Capes','gerçek kumaş gibi savrulur; işlemesi ve yanan armaları nadirlikle zenginleşir','moves like real cloth; trim and burning crests grow with rarity'],
 ['Silah ocağı','Weapon forge','bütün silahlar yeniden dövüldü; nadirlik arttıkça biçimleri ve ışıkları değişir','every weapon reforged; shape and glow change with rarity'],
 ['Işık','Light','ıslak taşta uzanan fener yansımaları, kabaran taş dokusu, sıcak gece','lantern reflections on wet stone, raised stonework, warm nights'],
 ['Akıcılık','Smoothness','ağır işler kare aralarına dağıtılır; kalabalık dövüşte takılma azaldı','heavy work is spread between frames; fewer hitches in crowded fights']];
 s.insertAdjacentHTML('beforebegin',`<div class="s yen701">${T('Kül ve Taç','Ash and Crown')}</div><ul class="yen701">${L.map(l=>`<li><b>${T(l[0],l[1])}</b>: ${T(l[2],l[3])}.</li>`).join('')}</ul>`);}}catch(e){}return r;};}
