/* V7-18 · yeni oyuncu kasabada: tek yönlendirme ("Sıradaki adım" hapı); kalabalık duyurular ilk inişe kadar susar */
{
const RX127=/sezon kural|Mahzene inmek için|9fe07a/;
const _m127=msg;msg=function(h){try{if(document.body.classList.contains('ilk127')&&typeof h==='string'&&RX127.test(h))return;}catch(e){}return _m127.apply(this,arguments);};
let on127=false,txt127='',el127=null,wp127=null;
function yeni127(){return MODE==='play'&&P&&Z===TOWN&&(P.maxFloor||1)<=1;}
let hid127=[];
function lbl127(){const r=el127.getBoundingClientRect();if(r.width<2)return;const nh=[];const ls=document.querySelectorAll('#labels .lbl');
for(let i=0;i<ls.length;i++){const q=ls[i].getBoundingClientRect();const hit=q.width>0&&q.right>r.left-4&&q.left<r.right+4&&q.bottom>r.top-4&&q.top<r.bottom+4;if(hit){nh.push(ls[i]);if(!ls[i].classList.contains('h127'))ls[i].classList.add('h127');}}
for(let i=0;i<hid127.length;i++)if(nh.indexOf(hid127[i])<0)hid127[i].classList.remove('h127');hid127=nh;}
function tick127(){try{
const y=yeni127();
if(y!==on127){on127=y;document.body.classList.toggle('ilk127',y);}
if(!y){if(el127&&el127.classList.contains('on')){el127.classList.remove('on');for(let i=0;i<hid127.length;i++)hid127[i].classList.remove('h127');hid127=[];}return;}
if(!el127){el127=document.createElement('div');el127.id='ilk127';el127.setAttribute('aria-hidden','true');document.body.appendChild(el127);}
if(!wp127||wp127.z!==Z)wp127={z:Z,w:Z.inter&&Z.inter.find(i=>i.kind==='wp')};
const wg127=wp127.w;if(!wg127){el127.classList.remove('on');return;}
const d=Math.round(Math.hypot(P.x-wg127.x,P.z-wg127.z));
const s=d<=4?T16('Geçit Taşı\'na dokun','Touch the Waystone'):T16('Geçit Taşı\'na git · '+d+' m','Go to Waystone · '+d+' m');
if(s!==txt127){txt127=s;el127.innerHTML='<b>'+s+'</b>';}
if(!el127.classList.contains('on'))el127.classList.add('on');
lbl127();
}catch(e){}}
setInterval(tick127,400);
}
