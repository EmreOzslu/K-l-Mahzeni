/* ================= 1.0.7+ · Hata düzeltmeleri: arenada rakibin üstüne yapışık görünen "Rakip" vekil zombisi; görünmez pencere yüzünden takılı kalan oyun duraklatması ================= */
/* PvP vuruş vekili (ENEMY.pvpd) yalnız konum/çarpışma içindir; 07_combat her karede düşman görünürlüğünü mesafeye göre yeniden açtığı için
   gizli modeli rakibin üstünde zombi olarak çiziliyordu. Modeli ve can çubuğunu sahneden tamamen ayır. */
function pvpProxyHide10(){if(!Z||!Z.pvp||!Z.enemies)return;for(const e of Z.enemies){if(e.pvp==null)continue;if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);if(e.lbl)e.lbl=null;}}
XTICK.push(pvpProxyHide10);
{const _rn=render;render=function(){try{pvpProxyHide10();}catch(e){}return _rn.apply(this,arguments);};}
/* "İki Kapı"/ruh kartı oyunu BOON_OPEN ile durdurur; penceresi başka bir şeyle kapanır ya da üstüne başka pencere gelirse bayrak açık kalıp oyun donuyordu */
function boonChoiceVisible10(node){
 if(!node||node.hidden||node.classList.contains('hide')||!node.getClientRects().length)return false;
 const css=getComputedStyle(node);
 return css.display!=='none'&&css.visibility!=='hidden'&&css.visibility!=='collapse';
}
setInterval(()=>{try{
 if(!BOON_OPEN||MODE!=='play'||document.hidden)return;
 const boon=$('#boonO'),door=$('#rcO');
 if(boonChoiceVisible10(boon))return;
 if(boonChoiceVisible10(door)&&Array.from(door.querySelectorAll('[data-door]')).some(boonChoiceVisible10))return;
 for(const d of document.querySelectorAll('[data-dur]'))if(boonChoiceVisible10(d))return;/* oyunu bilerek durduran kart ya da fotoğraf modu */
 BOON_OPEN=false;
}catch(e){}},1000);
/* menü ve kale müziği: web derlemesinde BGM64 dosya yoludur ("@assets/snd/…"); eski loadBgm onu base64 sanıp atob'da sessizce düşüyordu → hiç çalmıyordu */
let BGML10=0;
loadBgm=function(){if(!AU.ctx||BGM||BGML10)return;BGML10=1;sndBytes10(BGM64).then(ab=>new Promise((res,rej)=>{try{const p=AU.ctx.decodeAudioData(ab,res,rej);if(p&&p.catch)p.catch(rej);}catch(e){rej(e);}}))
 .then(buf=>{BGM=buf;window.__bgmOk=1;startBgm();try{dmusSync();}catch(e){}}).catch(e=>{BGML10=0;errPush10&&errPush10('müzik',e);});};
/* menüde ilk herhangi bir dokunuş/tıklama/tuş sesi başlatsın (eskiden yalnız oyun tuvali ve bazı düğmeler başlatıyordu → menü sessiz kalıyordu) */
{const go=()=>{try{auInit();if(AU.ctx&&!BGM)loadBgm();}catch(e){}};for(const t of['pointerdown','keydown','touchend'])addEventListener(t,go,{capture:true,passive:true});}
