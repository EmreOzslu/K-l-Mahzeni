/* Telefon HUD'u: son etkin hareket ve dövüş penceresi, bir tek sınıf.
   Tehlike efektleri, oyuncu canı ve kontrollerin tıklama alanı etkilenmez. */
const HUD487={hold:0,active:false};
function hudOdak487(dt){
 const b=document.body;
 const phone=b.classList.contains('hud-mob');
 const enabled=phone&&MODE==='play'&&P&&!P.dead&&!PANEL&&SET.cbt67!==false;
 if(!enabled)HUD487.hold=0;
 else if(P.moving>.15||P.busy>0||P.roll>0||P.dashS||P.leap||P.whirl||b.classList.contains('cbt67'))HUD487.hold=.28;
 else HUD487.hold=Math.max(0,HUD487.hold-dt);
 const on=HUD487.hold>0;
 if(on!==HUD487.active){HUD487.active=on;b.classList.toggle('focus487',on);}
}
XTICK.push(hudOdak487);
