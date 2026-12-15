/* 614 · Masaüstü çalışma alanı: sabit başlık, görünür sekmeler, tek ana kaydırma. */
(()=>{
 const style=document.createElement('style');
 style.textContent=`
 @media (min-width:820px) and (min-height:480px){
 html body.hud-pc #panel.panel#panel:not(.hide){
  box-sizing:border-box;inset:clamp(7px,2vh,16px) clamp(12px,4vw,55px)!important;
  width:auto!important;height:auto!important;max-width:1280px!important;max-height:none!important;
  margin-inline:auto!important;zoom:1!important;display:flex!important;flex-direction:column;
  overflow:hidden!important;padding:0!important;--desk-gap614:clamp(10px,1.45vw,20px);
 }
 html body.hud-pc #panel.panel#panel>.ph{
  flex:0 0 auto;min-width:0;padding:7px var(--desk-gap614)!important;
  display:grid!important;grid-template-columns:auto minmax(0,1fr) auto auto auto!important;
  column-gap:8px;row-gap:6px!important;align-items:center;
 }
 html body.hud-pc #panel.panel#panel>.ph>#pBack26{grid-row:1!important;grid-column:1!important}
 html body.hud-pc #panel.panel#panel>.ph>#pTitle{grid-row:1!important;grid-column:2!important;max-width:none!important;min-width:0}
 html body.hud-pc #panel.panel#panel>.ph>#pGold{grid-row:1!important;grid-column:3!important}
 html body.hud-pc #panel.panel#panel>.ph>#pHome149{grid-row:1!important;grid-column:4!important}
 html body.hud-pc #panel.panel#panel>.ph>#pHome149.ashMenuHome.on{width:auto!important;min-width:94px!important}
 html body.hud-pc #panel.panel#panel>.ph>#pClose{grid-row:1!important;grid-column:5!important}
 html body.hud-pc #panel.panel#panel>.ph>#pTabs{
  grid-row:2!important;grid-column:1/-1!important;justify-self:stretch!important;
  overflow:visible!important;flex-wrap:wrap!important;gap:4px!important;
 }
 html body.hud-pc #panel.panel#panel>.ph>#pTabs:empty{display:none!important}
 html body.hud-pc #panel.panel#panel>#pBody{
  flex:1 1 auto!important;min-height:0!important;max-height:none!important;
  overflow:auto!important;overflow-x:hidden!important;padding:10px var(--desk-gap614) 16px!important;
  scrollbar-gutter:stable;overscroll-behavior:contain;
 }
 html body.hud-pc #panel.panel#panel[data-k02="inv"] #pBody{
  --c1:clamp(155px,19%,235px);--c3:clamp(240px,26%,322px);
  grid-template-columns:var(--c1) minmax(0,1fr) var(--c3)!important;
  grid-template-rows:auto auto!important;align-content:start!important;align-items:start!important;
 }
 html body.hud-pc #panel.panel#panel[data-k02="inv"] #pBody .inv5>:is(.dollw,.bagw,.tipw){
  max-height:none!important;overflow:visible!important;min-width:0!important;
 }
 html body.hud-pc #panel.panel#panel[data-k02="inv"] #pBody .bag5{
  grid-template-columns:repeat(auto-fill,minmax(42px,1fr))!important;
 }
 html body.hud-pc #panel.panel#panel[data-k02="inv"] .bt5{overflow:visible!important;flex-wrap:wrap!important}
 html body.hud-pc #panel.panel#panel[data-k02="inv"] .bt5>.tab{flex:0 1 auto!important;min-height:32px!important}
 html body.hud-pc #panel.panel#panel[data-k02="inv"] #pBody .arm15{overflow:visible!important;flex-wrap:wrap!important}
 html body.hud-pc #panel.panel#panel[data-k02="inv"] .inv5 .tipw{position:sticky!important;top:0!important}
 html body.hud-pc #panel.panel#panel[data-k02="inv"] .inv5 .doll5{
  max-width:min(100%,clamp(157px,30vh,230px))!important;
 }
 html body.hud-pc #panel.panel#panel #pBody>.cards{grid-template-columns:repeat(auto-fit,minmax(185px,1fr));align-items:start}
 html body.hud-pc #panel.panel#panel #pBody .card{min-width:0;overflow-wrap:anywhere}
 html body.hud-pc #panel.panel#panel #pBody .btn:focus-visible,
 html body.hud-pc #panel.panel#panel .ph button:focus-visible{
  outline:2px solid #edc98d;outline-offset:2px;
 }
 }
 `;
 document.head.append(style);
})();
