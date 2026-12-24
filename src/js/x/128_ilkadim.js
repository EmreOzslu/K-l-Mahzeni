/* V7-18 · yeni oyuncu kasabada: tek yönlendirme ("Sıradaki adım" hapı); kalabalık duyurular ilk inişe kadar susar */
{
const RX128=/sezon kural|Mahzene inmek için|9fe07a/;
const _m128=msg;msg=function(h){try{if(document.body.classList.contains('ilk128')&&typeof h==='string'&&RX128.test(h))return;}catch(e){}return _m128.apply(this,arguments);};
let on128=false,txt128='',el128=null,wp128=null;
function yeni128(){return MODE==='play'&&P&&Z===TOWN&&(P.maxFloor||1)<=1;}
let hid128=[];
function clear128(){for(const l of hid128)l.classList.remove('h128');hid128=[];}
function lbl128(){const r=el128.getBoundingClientRect();if(r.width<2){clear128();return;}const nh=[];const ls=document.querySelectorAll('#labels .lbl');
for(let i=0;i<ls.length;i++){const q=ls[i].getBoundingClientRect();const hit=q.width>0&&q.right>r.left-4&&q.left<r.right+4&&q.bottom>r.top-4&&q.top<r.bottom+4;if(hit)nh.push(ls[i]);}
for(const l of nh)if(!l.classList.contains('h128'))l.classList.add('h128');
for(let i=0;i<hid128.length;i++)if(nh.indexOf(hid128[i])<0)hid128[i].classList.remove('h128');hid128=nh;}
function tick128(){try{
const y=yeni128();
if(y!==on128){on128=y;document.body.classList.toggle('ilk128',y);}
if(!y){if(el128&&el128.classList.contains('on'))el128.classList.remove('on');clear128();return;}
if(!el128){el128=document.createElement('div');el128.id='ilk128';el128.setAttribute('aria-hidden','true');document.body.appendChild(el128);}
if(!wp128||wp128.z!==Z||!wp128.w||!Z.inter?.includes(wp128.w))wp128={z:Z,w:Z.inter&&Z.inter.find(i=>i.kind==='wp')};
const wg128=wp128.w;if(!wg128){el128.classList.remove('on');clear128();return;}
const d=Math.round(Math.hypot(P.x-wg128.x,P.z-wg128.z));
const s=wellNear21(P.x,P.z)?T16('Kül Kuyusu ile etkileş','Interact with the Ash Well'):T16('Kül Kuyusu’na yaklaş · '+d+' m','Approach the Ash Well · '+d+' m');
if(s!==txt128){txt128=s;el128.innerHTML='<b>'+s+'</b>';}
if(!el128.classList.contains('on'))el128.classList.add('on');
lbl128();
}catch(e){}}
let timer128=null,away128=false;
function sync128(){if(away128||document.hidden){if(timer128!==null){clearInterval(timer128);timer128=null;}}else if(timer128===null)timer128=setInterval(tick128,400);}
document.addEventListener('visibilitychange',sync128);addEventListener('pagehide',()=>{away128=true;sync128();});addEventListener('pageshow',()=>{away128=false;sync128();});sync128();
}
