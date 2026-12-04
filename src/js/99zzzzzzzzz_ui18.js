/* ================= Alfa 1.8 · "İki Kapı" ödül seçimi: kata girerken değil, katı temizleyince sorulur;
   seçilen ödül bir SONRAKİ kata uygulanır (o katın %90'ı temizlenince verilir). İlk kat ödülsüz kalır. ================= */
let NEXTDOOR18=null;
function doorAsk18(){if(!inDungeon()||guestNet()||Z.boss||Z.rift||Z.heart)return;const z=Z;setTimeout(()=>{if(Z!==z||P.dead||MODE!=="play")return;const ks=shuffle(Object.keys(DOORS)).slice(0,2);
 modal(`<div class="rcw xdoor"><small>İKİ KAPI</small><h3>Sonraki katın ödülünü seç</h3><span>Bir sonraki katın %90'ını temizleyince alırsın</span><div class="xdr">${ks.map(k=>{const D=DOORS[k];return `<button class="xdd" data-door="${k}" style="--c:${D.c}"><i>${D.ic}</i><b>${D.n}</b><small>${D.d}</small></button>`;}).join('')}</div></div>`,o=>{BOON_OPEN=true;o.querySelectorAll('[data-door]').forEach(b=>b.onclick=()=>{NEXTDOOR18=b.dataset.door;BOON_OPEN=false;modalClose();sfx('door');msg(`<b style="color:${DOORS[NEXTDOOR18].c}">${DOORS[NEXTDOOR18].ic} ${DOORS[NEXTDOOR18].n}</b> sonraki katta seni bekliyor`);});});},900);}
/* girişte sorma: bir önceki katta seçilmiş ödülü bu kata yükle */
{const _do=doorOffer;doorOffer=function(){if(!inDungeon()||guestNet()||Z.boss||Z.rift||Z.heart)return;if(NEXTDOOR18){Z.reward=NEXTDOOR18;NEXTDOOR18=null;}};}
/* kat temizlenince sor (sonraki kata uygulanır) */
{const _ct=clrTick;clrTick=function(){const was=Z&&Z.clrDone;_ct.apply(this,arguments);try{if(Z&&Z.clrDone&&!was)doorAsk18();}catch(e){}};}
/* eve dönünce bekleyen seçim sıfırlanır */
{const _sz=switchZone;switchZone=function(z){if(z===TOWN)NEXTDOOR18=null;return _sz.apply(this,arguments);};}
