export function patchLandscapeBag(s) {
 const end='</head>';
 if(s.split(end).length!==2||s.includes('ashTouchBagGrid')||!s.includes('grid-template-areas:"srch arm bar" "doll bag bag"'))throw Error('Expected native landscape bag layout');
 return s.replace(end,`<style id="ashTouchBagGrid">
@media (pointer:coarse) and (orientation:landscape) and (max-height:540px){
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody{
  --ash-bag-doll:clamp(116px,20%,168px);
  --ash-bag-detail:clamp(172px,34%,300px);
  grid-template-columns:var(--ash-bag-doll) minmax(0,1fr) var(--ash-bag-detail)!important;
  grid-template-areas:"srch arm bar" "doll bag tip";
 }
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody .inv5>.tipw{
  grid-area:tip!important;position:static!important;inset:auto!important;
  width:auto;min-width:0;align-self:stretch;max-height:100%!important;overflow:auto;
  z-index:auto;box-shadow:none;animation:none;box-sizing:border-box;
 }
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody .inv5>.tipw:has(.tip0){
  display:block!important;
 }
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody .inv5 .x593{
  position:static;float:right;
 }
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody .inv5 #tip{
  clear:both;
 }
}
</style>`+end);
}
