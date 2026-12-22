/* V7-39 · Merkez-üst bildirim kuyruğu: .tst5 .ph5 .ach5 #w1title aynı anda en çok 1; bekleyen ≤3, aynı anahtar birleşir, taşarsa en az önemli düşer. Kare başına iş yok (yalnız setTimeout). */
const Q142={A:null,q:[],tm:0};
function q142(key,pri,hold,fn){const now=performance.now();
 if(Q142.A&&Q142.A.key===key&&now<Q142.A.end+300)return;
 if(Q142.q.some(x=>x.key===key))return;
 if(!Q142.A&&!Q142.q.length){r142({key,pri,hold,fn});return;}
 Q142.q.push({key,pri,hold,fn});
 if(Q142.q.length>3){let w=0;for(let i=1;i<Q142.q.length;i++)if(Q142.q[i].pri<Q142.q[w].pri||(Q142.q[i].pri===Q142.q[w].pri&&i>w))w=i;Q142.q.splice(w,1);}
 if(!Q142.tm)Q142.tm=setTimeout(p142,Math.max(0,Q142.A?Q142.A.end-now:0));}
function r142(x){x.end=performance.now()+x.hold;Q142.A=x;try{x.fn();}catch(e){}
 clearTimeout(Q142.tm);Q142.tm=setTimeout(p142,x.hold+120);}
function p142(){Q142.tm=0;Q142.A=null;if(!Q142.q.length)return;let b=0;for(let i=1;i<Q142.q.length;i++)if(Q142.q[i].pri>Q142.q[b].pri)b=i;r142(Q142.q.splice(b,1)[0]);}
function ph142(t){q142('ph:'+t,4,1500,()=>{const el=document.createElement('div');el.className='ph5';el.textContent=t;document.body.appendChild(el);setTimeout(()=>el.remove(),1500);});}
{const _t=inv5Toast;inv5Toast=function(t,sub,col,cls){const a=arguments;q142('t:'+t,cls?2:1,cls?1250:1500,()=>_t.apply(null,a));};}
{const _a=achToast;achToast=function(A){q142('a:'+(A&&A[0]),3,2900,()=>_a.call(null,A));};}
{const _w=w1Title;w1Title=function(n,sub){q142('w:'+n,3,2700,()=>_w.call(null,n,sub));};}
/* bölge/kat başlığı (banner) da aynı yuvada, önem sırasıyla: faz 4 · başlık/başarım 3 · ikinci nefes 2 · güç/kombo 1 */
{const _b=banner;banner=function(t,s,opt){if(opt?.brief638)return _b.call(this,t,s);const a=arguments;q142('b:'+t,3,2600,()=>_b.apply(null,a));};}
