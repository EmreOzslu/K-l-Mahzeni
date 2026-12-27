#!/usr/bin/env python3
"""Deneyim testçisi (insan gözüyle oyun denetimi). Hata avcısı değil: "oynarken rahat mı, ferah mı, düzgün mü?" sorusunu ÖLÇER.
Gerçek bir oyuncunun yolunu yürür (yeni karakter → kasaba → NPC'ye yaklaş → konuş → zindan → savaş → az can → paneller)
ve her adımda insanın fark edeceği şeyleri sayıya döker; testci ajanı (.claude/agents/testci.md) bu sayılarla ekran
görüntülerini birlikte yorumlar.

Ölçülen (kategori · ne):
  hud      yazı-yazı / tuş-tuş / yazı-tuş çakışması (iç içe öğeler dahil, 3 ölçümün 3'ünde de), ekran dışı öğe, kesik metin,
           HUD'un ekranı kaplama oranı (tüm ekran + orta görüş alanı), portre ile can/mana/XP göstergelerinin ilişkisi
  dokunma  44 px altı dokunma hedefi (mobil), sık tuşların başparmak bölgesi dışında kalması, etkileşim tuşunun boyu/yeri
  npc      duruş (omurga/boyun eğimi, kök eğimi), yan yürüme (bakış ≠ yürüyüş yönü), dönüş titremesi / ani dönüş,
           iç içe NPC, duvar içinde NPC; işaretli NPC'lerin yakın çekim görüntüsü
  sehir    NPC yoğunluğu ısı haritası (8x8 bölge), kalabalık sıcak bölgeler, ana yolu tıkayan NPC, üst üste binen etkileşim
           alanları (F'ye basınca yanlış kişi açılır), ekranda üst üste binen isim etiketleri, NPC SAYISINI AZALTMADAN yer önerisi
  akis     ilk oynanabilir ana kadar süre/tık, takılma (tuş basılı ama yer değişmiyor), kare süresi takılmaları (göreli)
Çıktı: qa_out/deneyim/rapor.md · bulgular.json · npc.json · yogunluk.png/.svg · *.png    Taban: tools/deneyim_taban.json (--taban yazar)

Kullanım: python3 tools/deneyim.py [--hizli] [--tum] [-g görünüm] [--taban] [--npc-sure 8]
  varsayılan 3 görünüm: android-yatay, dikey-mobil, masaustu  · --hizli: yalnız android-yatay · --tum: + ipad-yatay, iphone-yatay
Çıkış kodu: kritik bulgu (sayfa hatası, tıklanamayan etkileşim tuşu, oyuna girilemedi) varsa 1. Yazılım çizicidir: kare süresi göreli.
"""
import asyncio, functools, glob, http.server, json, math, os, socketserver, sys, threading, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, 'qa_out', 'deneyim')
TABAN = os.path.join(ROOT, 'tools', 'deneyim_taban.json')
A = sys.argv[1:]
UA = 'Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
UAI = 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
UAP = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
VIEWS = [('android-yatay', 851, 393, True, UA), ('dikey-mobil', 393, 851, True, UA), ('masaustu', 1366, 768, False, None),
         ('ipad-yatay', 1180, 820, True, UAI), ('iphone-yatay', 844, 390, True, UAP)]
ONLY = A[A.index('-g') + 1] if '-g' in A else ''
NPCSURE = float(A[A.index('--npc-sure') + 1]) if '--npc-sure' in A else 8.0
if ONLY: VIEWS = [v for v in VIEWS if v[0] == ONLY]
elif '--hizli' in A: VIEWS = VIEWS[:1]
elif '--tum' not in A: VIEWS = VIEWS[:3]
CID = {'K': 'kritik', 'Y': 'yüksek', 'O': 'orta', 'D': 'düşük'}

CLEAN = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
# Sinematik / tur / tanıtım: oyuncu "Atla"ya basar gibi geçilir; oyun kasabada, oynanabilir olunca true.
READY = r"""(()=>{try{if(typeof IN27!=='undefined'&&IN27.on&&typeof skip27==='function')skip27()}catch(e){}
for(const b of document.querySelectorAll('button,.btn,div[role=button]')){const t=(b.textContent||'').trim();if(t.length<24&&/^(skip|end tour|atla|geç|turu bitir|tamam)/i.test(t)&&b.offsetParent){try{b.click()}catch(e){}}}
return typeof MODE!=='undefined'&&MODE==='play'&&!!P&&!!Z&&P.x>=0&&P.z>=0&&P.x<Z.W&&P.z<Z.H&&!(typeof IN27!=='undefined'&&IN27.on)})()"""

# ---------- HUD ölçümü: tek seferde kutular, çakışma, kaplama, kesik metin, küçük hedef ----------
HUD = r"""()=>{
const W=innerWidth,H=innerHeight,coarse=matchMedia('(pointer:coarse)').matches||document.body.classList.contains('mob');
const hid=e=>{for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const q=getComputedStyle(p);if(q.display==='none'||q.visibility==='hidden'||+q.opacity<0.08)return true}return false};
const nm=e=>{let s=e.id?'#'+e.id:e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/)[0]:'');const p=e.closest('[id]');if(!e.id&&p)s=p.id+'>'+s;return s};
const SKIP=new Set(['labels','cine','wrap','k21fade','touch','grain','vig','lowhp','critfx','lvlfx','mythfx','cmbfx','hL','hR','hC','alfa','errBox']);
const inSkip=e=>{for(let p=e;p&&p!==document.body;p=p.parentElement)if(p.id&&SKIP.has(p.id))return true;return false};
const CS='button,.btn,[data-act],[data-set],[onclick],[role=button],.hs,a[href]';
const isClk=e=>e.matches(CS)||(getComputedStyle(e).cursor==='pointer'&&!(e.parentElement&&getComputedStyle(e.parentElement).cursor==='pointer'));
const croot=e=>{let r=null;for(let p=e;p&&p!==document.body;p=p.parentElement)if(isClk(p))r=p;return r};
const panelOpen=(()=>{const p=document.getElementById('panel');return !!(p&&!hid(p)&&p.getBoundingClientRect().width>50)})();
const els=[...document.querySelectorAll('body *')].filter(e=>!['CANVAS','SCRIPT','STYLE','BR','svg','path','g','circle','rect','line','polygon','use','defs','text'].includes(e.tagName)&&!inSkip(e));
const out=[];
for(const e of els){const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.right<0||r.bottom<0||r.left>W||r.top>H)continue;
 if(!panelOpen&&e.closest('#panel'))continue;if(panelOpen&&!e.closest('#panel'))continue;if(hid(e))continue;
 const q=getComputedStyle(e);let own='';for(const n of e.childNodes)if(n.nodeType===3)own+=n.nodeValue;own=own.trim();
 const click=isClk(e);
 const bg=q.backgroundColor.match(/[\d.]+/g)||[0,0,0,0];const big=r.width*r.height>W*H*.12;const opaque=!(+q.opacity<.5)&&((bg.length<4||+bg[3]>.35)&&q.backgroundColor!=='rgba(0, 0, 0, 0)'||(q.backgroundImage!=='none'&&!big)||(['IMG','svg'].includes(e.tagName)&&!big)||(!!own&&!big));
 let tr=null;if(own){tr=[];for(const n of e.childNodes)if(n.nodeType===3&&n.nodeValue.trim()){const g=document.createRange();g.selectNodeContents(n);for(const q2 of g.getClientRects())if(q2.width>1)tr.push(q2)}}
 out.push({e,tr,n:nm(e),l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height,txt:own.slice(0,30),click,opaque,
  fs:own?parseFloat(q.fontSize):0,cut:!!own&&(q.overflow==='hidden'||q.textOverflow==='ellipsis'||q.overflowX==='hidden')&&(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+3),
  fixed:q.position==='fixed'});}
/* çakışma: yalnız anlamlı türler (yazı-yazı, tuş-tuş, yazı-tuş), ata-torun değil, aynı tuşun içi değil */
const ov=[];
for(let i=0;i<out.length;i++){const a=out[i];if(!a.txt&&!a.click)continue;
 for(let j=i+1;j<out.length;j++){const c=out[j];if(!c.txt&&!c.click)continue;if(a.e.contains(c.e)||c.e.contains(a.e))continue;
  const ca=croot(a.e),cc=croot(c.e);if(ca&&ca===cc)continue;if(ca&&(ca.contains(c.e)||c.e.contains(ca)))continue;if(cc&&(cc.contains(a.e)||a.e.contains(cc)))continue;
  const ak=a.txt||a.e===ca,ck=c.txt||c.e===cc;if(!ak||!ck)continue;
  const RA=a.tr&&a.tr.length?a.tr:[a],RC=c.tr&&c.tr.length?c.tr:[c];let ix=0,iy=0,ar=0;
  for(const p1 of RA)for(const p2 of RC){const x=Math.min(p1.right??p1.r,p2.right??p2.r)-Math.max(p1.left??p1.l,p2.left??p2.l),y=Math.min(p1.bottom??p1.b,p2.bottom??p2.b)-Math.max(p1.top??p1.t,p2.top??p2.t);if(x>=3&&y>=3&&x*y>ar){ar=x*y;ix=x;iy=y}}
  if(!ar)continue;const sz=o=>(o.tr&&o.tr.length?o.tr.reduce((t,q3)=>t+q3.width*q3.height,0):o.w*o.h);const fr=ar/Math.max(1,Math.min(sz(a),sz(c)));if(fr<.12)continue;
  const kind=(a.txt&&c.txt)?'yazı-yazı':(a.click&&c.click)?'tuş-tuş':'yazı-tuş';ov.push({a:a.n,c:c.n,kind,ix:Math.round(ix),iy:Math.round(iy),fr:Math.round(fr*100)});}}
/* kaplama: opak HUD kutularının 64x36 ızgarada kapladığı oran; orta görüş = ortadaki %50x%50 */
const GX=64,GY=36;let hit=0,ch=0,cn=0;const boxes=out.filter(o=>o.opaque&&o.w*o.h<W*H*.5&&!(panelOpen&&o.e.closest('#panel')));
for(let y=0;y<GY;y++)for(let x=0;x<GX;x++){const px=(x+.5)*W/GX,py=(y+.5)*H/GY;const on=boxes.some(o=>px>=o.l&&px<=o.r&&py>=o.t&&py<=o.b);if(on)hit++;
 if(x>=GX/4&&x<GX*3/4&&y>=GY/4&&y<GY*3/4){cn++;if(on)ch++;}}
const small=coarse?out.filter(o=>o.click&&(o.w<44||o.h<44)&&o.w*o.h>60).map(o=>({n:o.n,w:Math.round(o.w),h:Math.round(o.h),txt:o.txt})):[];
const off=out.filter(o=>o.fixed&&(o.l<-2||o.t<-2||o.r>W+2||o.b>H+2)&&o.w*o.h>200).map(o=>o.n);
const cut=out.filter(o=>o.cut).map(o=>({n:o.n,txt:o.txt}));
const tiny=out.filter(o=>o.txt&&o.fs>0&&o.fs<10).map(o=>({n:o.n,fs:o.fs,txt:o.txt}));
const LB=[...document.querySelectorAll('#labels > *')].filter(e=>!hid(e)).map(e=>{const r=e.getBoundingClientRect();return {t:(e.textContent||'').trim().slice(0,20),l:r.left,t2:r.top,r:r.right,b:r.bottom}}).filter(o=>o.r-o.l>4);
const hb=out.filter(o=>o.opaque&&o.fixed&&o.w*o.h>400&&o.w*o.h<W*H*.3&&!o.e.closest('#panel'));const labHud=[];
for(const L of LB)for(const o of hb){const ix=Math.min(L.r,o.r)-Math.max(L.l,o.l),iy=Math.min(L.b,o.b)-Math.max(L.t2,o.t);if(ix>6&&iy>4){labHud.push(L.t+' × '+o.n);break}}
const R=id=>{const e=document.getElementById(id);if(!e||hid(e))return null;const r=e.getBoundingClientRect();return r.width<2?null:{l:Math.round(r.left),t:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)}};
return {W,H,coarse,panelOpen,labHud,ov,small,off,cut,tiny,cov:Math.round(hit/(GX*GY)*100),covC:Math.round(ch/cn*100),n:out.length,
 g:{pfr:R('pfr'),plate:R('plate'),oH:R('oH'),oM:R('oM'),pXp:R('pXp'),xpb:R('xpb'),mpL:R('mpL'),ctx:R('ctx'),mmw:R('mmw'),joy:R('joy'),s0:R('s0'),s1:R('s1'),s2:R('s2'),s3:R('s3'),s4:R('s4'),sR:R('sR')},
 ctxTxt:(document.getElementById('ctx')||{}).textContent||''}}"""

# ---------- NPC örnekleme: süre boyunca 100 ms'de bir her NPC rig'inin konumu, bakışı, duruşu ----------
NPCS = r"""(ms)=>new Promise(res=>{const V=THREE.Vector3,up=new V(0,1,0);const rigs=Z.anim.filter(a=>a.t==='npc'&&a.r&&a.r.root).map(a=>a.r);
const near=(x,z)=>{let b=null,bd=2.2;for(const i of Z.inter){if(!i.label||!/npc|selvi|gam|smith|alch|occ|stab/.test(i.kind+(i.npc||'')))continue;const d=Math.hypot(i.x-x,i.z-z);if(d<bd){bd=d;b=i.label}}return b};
const ang=(a,b)=>{const v=b.clone().sub(a);const l=v.length();return l<1e-4?0:Math.acos(Math.max(-1,Math.min(1,v.y/l)))*57.3};
const S=rigs.map((r,i)=>{const p=r.root.getWorldPosition(new V());return {i,ad:near(p.x,p.z)||('NPC#'+i),kind:r.kind||'',s:[]}});
const Qt=THREE.Quaternion,upOf=o=>new V(0,1,0).applyQuaternion(o.getWorldQuaternion(new Qt())),deg=(a,b)=>Math.round(Math.acos(Math.max(-1,Math.min(1,a.dot(b))))*57.3);
/* sütunlar: t, x, z, bakış(yaw grubunun +z'si), kök eğimi, gövde eğimi (ayak→kafa), kafa eğimi (gövdeye göre), göğüs eğimi (gövdeye göre), görünür */
const t0=performance.now();const iv=setInterval(()=>{rigs.forEach((r,i)=>{const Y=r.yaw&&r.yaw.isObject3D?r.yaw:r.root;const p=r.root.getWorldPosition(new V()),f=Y.getWorldDirection(new V());
 const yu=upOf(Y);const hd=r.head&&r.head.isObject3D?r.head:null,ch=r.chest&&r.chest.isObject3D?r.chest:null;
 S[i].s.push([+(performance.now()-t0).toFixed(0),+p.x.toFixed(3),+p.z.toFixed(3),+Math.atan2(f.x,f.z).toFixed(3),deg(upOf(r.root),new V(0,1,0)),hd?ang(p,hd.getWorldPosition(new V())):0,hd?deg(upOf(hd),yu):0,ch?deg(upOf(ch),yu):0,r.root.visible!==false?1:0])})},100);
setTimeout(()=>{clearInterval(iv);const g=[];for(let y=0;y<Z.H;y++){let row='';for(let x=0;x<Z.W;x++)row+=Z.grid[y*Z.W+x]===1?'1':'0';g.push(row)}
 res({W:Z.W,H:Z.H,grid:g,start:Z.start,npc:S,inter:Z.inter.filter(i=>!i.hidden).map(i=>({k:i.kind,ad:i.label||i.kind,x:+i.x.toFixed(2),z:+i.z.toFixed(2),r:i.r||1.5}))})},ms)})"""

# isim etiketleri ekranda üst üste mi? (#labels içindeki görünür etiketler)
LABELS = r"""()=>{const L=[...document.querySelectorAll('#labels > *')].filter(e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>.15}).map(e=>{const r=e.getBoundingClientRect();return {t:(e.textContent||'').trim().slice(0,22),l:r.left,t2:r.top,r:r.right,b:r.bottom}}).filter(o=>o.r-o.l>4&&o.r>0&&o.l<innerWidth&&o.b>0&&o.t2<innerHeight);
let n=0;const pr=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],c=L[j];const ix=Math.min(a.r,c.r)-Math.max(a.l,c.l),iy=Math.min(a.b,c.b)-Math.max(a.t2,c.t2);if(ix>4&&iy>4){n++;if(pr.length<6)pr.push(a.t+' × '+c.t)}}return {vis:L.length,ov:n,pr}}"""

FRAMES = r"""()=>{if(window.__fr)return 1;window.__fr=[];let l=performance.now();const f=t=>{window.__fr.push(t-l);l=t;if(window.__fr.length<20000)requestAnimationFrame(f)};requestAnimationFrame(f);return 1}"""


def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    s = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
    threading.Thread(target=s.serve_forever, daemon=True).start(); return s, s.server_address[1]


class Bul:
    """Bulgu toplayıcı: anahtar (k) kararlıdır; taban karşılaştırması bununla yapılır."""
    def __init__(s): s.L = []; s.seen = set()
    def ekle(s, k, kat, cid, ekran, baslik, kanit, oneri, img=None):
        if k in s.seen: return
        s.seen.add(k); s.L.append(dict(k=k, kat=kat, cid=cid, ekran=ekran, baslik=baslik, kanit=kanit, oneri=oneri, img=img))


def hud_yorum(B, v, sahne, h3, img):
    """3 ölçümden kalıcı olanları bulguya çevir."""
    W, H = h3[-1]['W'], h3[-1]['H']; last = h3[-1]
    keys = [set(f"{o['a']}|{o['c']}|{o['kind']}" for o in h['ov']) for h in h3]
    kal = keys[0] & keys[1] & keys[2]
    for o in last['ov']:
        kk = f"{o['a']}|{o['c']}|{o['kind']}"
        if kk not in kal: continue
        cid = 'Y' if o['kind'] != 'yazı-tuş' or o['fr'] > 40 else 'O'
        B.ekle(f"hud:ust:{v}:{sahne}:{o['a']}:{o['c']}", 'hud', cid, v, f"{o['a']} ile {o['c']} üst üste ({o['kind']})",
               f"{sahne}: kesişim {o['ix']}x{o['iy']} px, küçük öğenin %{o['fr']}'i örtülü; 3 ölçümün 3'ünde",
               'Biri ötekinin yerine taşınmalı ya da ikisi tek bir düzen kutusunda (flex) hizalanmalı; mutlak konumlu iki öğe aynı köşeyi paylaşmasın.', img)
    for n in last['off']:
        B.ekle(f"hud:dis:{v}:{sahne}:{n}", 'hud', 'Y', v, f"{n} ekranın dışına taşıyor", f"{sahne}: {W}x{H}", 'Güvenli alan (env(safe-area-inset-*)) ve min()/clamp() ile konumla.', img)
    for c in last['cut'][:6]:
        B.ekle(f"hud:kesik:{v}:{sahne}:{c['n']}", 'hud', 'O', v, f"Kesik metin: {c['n']}", f"{sahne}: \"{c['txt']}\" kutuya sığmıyor", 'Kutuyu büyüt, metni kısalt ya da iki satıra izin ver; kesik metin okunmaz.', img)
    for t in last['tiny'][:6]:
        B.ekle(f"hud:kucuk-yazi:{v}:{t['n']}", 'okunur', 'O' if t['fs'] < 9 else 'D', v, f"Küçük yazı {t['fs']} px: {t['n']}", f"{sahne}: \"{t['txt']}\"",
               'Yazı tipi korunur (KMCinzel); boy en az 10–11 px olmalı (x/109_okunur.js bump109 ile uyumlu).', img)
    lh = [x for x in last['labHud'] if all(x in h['labHud'] for h in h3)]
    if len(lh) >= 1 and not last['panelOpen']:
        B.ekle(f"hud:etiket-alti:{v}:{sahne}", 'hud', 'O', v, f"{len(lh)} dünya etiketi HUD'un altına giriyor", f"{sahne}: {', '.join(lh[:4])}",
               'HUD kutularının bulunduğu bölgelere düşen isim etiketlerini gizle ya da soldur (etiket çiziminde HUD dikdörtgenleriyle kesişim denetimi).', img)
    cov, covC = last['cov'], last['covC']
    if not last['panelOpen'] and not sahne.startswith('panel') and sahne != 'npc-paneli':
        lim, limC = (22, 6) if last['coarse'] else (16, 4)
        if cov > lim or covC > limC:
            B.ekle(f"hud:kaplama:{v}:{sahne}", 'ferahlik', 'Y' if covC > limC * 2 or cov > lim + 12 else 'O', v, f"HUD ekranın %{cov}'ini kaplıyor (orta görüş %{covC})",
                   f"{sahne}: hedef ≤%{lim}, orta görüş ≤%{limC}", 'Seyrek kullanılan tuşları menüye topla, göstergeleri inceltip köşelere it; orta alan oyun dünyasına kalsın.', img)
    g = last['g']
    if last['coarse'] and not last['panelOpen']:
        for s in last['small'][:10]:
            B.ekle(f"dok:kucuk:{v}:{s['n']}", 'dokunma', 'O', v, f"Dokunma hedefi küçük: {s['n']} {s['w']}x{s['h']} px",
                   f"{sahne}: önerilen en az 44x44 px ({s['txt'] or 'simge'})", 'Görünen simge küçük kalabilir; dokunma alanını padding ya da ::after ile 44 px\'e büyüt.', img)
        # başparmak bölgesi: yatayda sık tuşlar alt yarıda ve kenarlara yakın olmalı
        if W > H:
            for k in ('s0', 's1', 's2', 's3', 's4', 'sR'):
                b = g.get(k)
                if b and (b['t'] + b['h'] / 2) < H * .45:
                    B.ekle(f"dok:basparmak:{v}:{k}", 'dokunma', 'O', v, f"#{k} başparmak bölgesinin dışında", f"{sahne}: merkez y={b['t'] + b['h'] // 2}/{H}",
                           'Savaş tuşları yatay ekranda sağ alt çeyrekte, yay şeklinde dizilmeli.', img)
    c = g.get('ctx')
    if c and not last['panelOpen']:
        alan = c['w'] * c['h'] / (W * H) * 100; cx = c['l'] + c['w'] / 2; cy = c['t'] + c['h'] / 2
        merkez = abs(cx - W / 2) < W * .2 and abs(cy - H / 2) < H * .25
        if alan > 1.2 or merkez or c['w'] > W * .3:
            B.ekle(f"dok:ctx:{v}", 'dokunma', 'Y' if merkez else 'O', v, f"Etkileşim tuşu iri/ortada: {c['w']}x{c['h']} px (ekranın %{alan:.1f}'i)",
                   f"{sahne}: merkez ({int(cx)},{int(cy)}) / {W}x{H}; yazı \"{last['ctxTxt'][:30]}\"",
                   'Küçük, sade bir hap: simge + kısa fiil ("Konuş"), en çok ~%0,6 alan; saldırı tuşlarının hemen üstünde ya da NPC\'nin başında dünya-uzayı ipucu olarak.', img)
    # portre + can/mana/XP ilişkisi
    pf = g.get('pfr')
    if pf:
        bars = [(k, g[k]) for k in ('oH', 'oM', 'pXp', 'mpL') if g.get(k)]
        uzak = [(k, b) for k, b in bars if b['l'] > pf['l'] + pf['w'] + 24 or b['t'] > pf['t'] + pf['h'] + 24]
        if uzak:
            ac = ', '.join(f"{k} {b['w']}x{b['h']}@({b['l']},{b['t']})" for k, b in uzak)
            B.ekle(f"hud:portre:{v}", 'hud', 'O', v, 'Can/mana göstergeleri portreden kopuk',
                   f"{sahne}: portre {pf['w']}x{pf['h']}@({pf['l']},{pf['t']}); uzak göstergeler: {ac}",
                   'Göz tek bakışta durumu görmeli: portrenin hemen sağına (gap ≤ 6 px) ince (6–8 px), kısa (portrenin ~2,5 katı) yatay can ve mana barı; XP en altta 2 px.', img)


def npc_yorum(B, v, d, img_of):
    """NPC örneklerinden duruş/dönüş/yan yürüme/iç içe/duvar bulguları."""
    W, H, G = d['W'], d['H'], d['grid']
    wall = lambda x, z: 0 <= int(z) < H and 0 <= int(x) < W and G[int(z)][int(x)] == '1'
    # ileri ekseni (+z mi -z mi) hareket edenlerden çoğunlukla belirlenir
    oy = [0, 0]
    for n in d['npc']:
        s = n['s']
        for a, b in zip(s, s[1:]):
            dx, dz = b[1] - a[1], b[2] - a[2]; sp = math.hypot(dx, dz) / max(.05, (b[0] - a[0]) / 1000)
            if sp < .4: continue
            mv = math.atan2(dx, dz)
            for i, sg in enumerate((0, math.pi)):
                oy[i] += abs((b[3] + sg - mv + math.pi) % (2 * math.pi) - math.pi) < .7
    flip = math.pi if oy[1] > oy[0] else 0
    sorunlu = []
    for n in d['npc']:
        s = n['s']; ad = n['ad']
        if len(s) < 5: continue
        insan = n.get('kind', 'hum') in ('', 'hum')
        yan = 0; hareket = 0; tit = 0; ani = 0; prev = None
        for a, b in zip(s, s[1:]):
            dt = max(.05, (b[0] - a[0]) / 1000); dx, dz = b[1] - a[1], b[2] - a[2]; sp = math.hypot(dx, dz) / dt
            dy = (b[3] - a[3] + math.pi) % (2 * math.pi) - math.pi
            if abs(dy) > 1.2 and sp < 6: ani += 1
            if prev is not None and abs(dy) > .12 and abs(prev) > .12 and (dy > 0) != (prev > 0): tit += 1
            prev = dy
            if sp > .4:
                hareket += 1; mv = math.atan2(dx, dz)
                if abs((b[3] + flip - mv + math.pi) % (2 * math.pi) - math.pi) > math.radians(50): yan += 1
        med = lambda c: sorted(x[c] for x in s)[len(s) // 2]
        kok = max(x[4] for x in s); govde = med(5); kafa = med(6); kafa_max = max(x[6] for x in s); gogus = med(7)
        x0, z0 = s[-1][1], s[-1][2]; isaret = []
        if kok > 8: isaret.append(('Y', 'kok', f"kök {kok}° eğik (gövde yere dik değil)"))
        if not insan: isaret = [i for i in isaret if i[1] == 'kok']
        if govde > 18 and insan: isaret.append(('O', 'govde', f"gövde (ayak→kafa) ortalama {govde}° yatık"))
        if gogus > 30 and insan: isaret.append(('O', 'omurga', f"göğüs gövdeye göre {gogus}° eğik"))
        if insan and (kafa > 30 or kafa_max > 55): isaret.append(('Y', 'boyun', f"kafa gövdeye göre {kafa}° (en çok {kafa_max}°): kafa yamuk görünür"))
        if hareket >= 4 and yan / hareket > .35: isaret.append(('Y', 'yan', f"yürürken %{int(yan / hareket * 100)} oranla yan/geri bakıyor (kayar gibi)"))
        if tit >= 4: isaret.append(('O', 'titreme', f"{tit} kez sağa-sola titreyen dönüş"))
        if ani >= 2: isaret.append(('O', 'ani', f"{ani} kez 100 ms içinde >70° ani dönüş"))
        if wall(x0, z0): isaret.append(('Y', 'duvar', f"duvar hücresinin içinde ({x0:.1f},{z0:.1f})"))
        for cid, tur, ac in isaret:
            B.ekle(f"npc:{tur}:{ad}", 'npc', cid, 'dünya', f"{ad}: {ac.split(':')[0]}", f"{ac}; konum ({x0:.1f},{z0:.1f}), {len(s)} örnek",
                   {'kok': 'Kökte yalnız y ekseninde dönüş olmalı; eğimi alt kemiğe ver.', 'govde': 'Kalça/gövde karışımında birikme var mı bak; iş pozu değilse dik dur.', 'omurga': 'İş pozu bilerek eğikse sorun yok; değilse omurga karışımını sıfırla.',
                    'boyun': 'Kafa bakış (look-at) dönüşünü sınırla (±35°) ve her kare tabandan başlat (birikme).', 'yan': 'Yürüyüş yönüne yumuşak dönüş (slerp, ~8 rad/sn) ve dönüş bitmeden ilerlemeyi yavaşlat.',
                    'titreme': 'Hedef yön ölü bölgesi (±10°) ve dönüşte sönümleme ekle.', 'ani': 'Dönüş hızını sınırla; ani 180° yerine yay çizerek dön.',
                    'duvar': 'Doğma/rota noktasını grid\'de yürünebilir hücreye çek.'}[tur], img_of(ad))
            sorunlu.append(ad)
    # iç içe NPC'ler (son örnek)
    P = [(n['ad'], n['s'][-1][1], n['s'][-1][2]) for n in d['npc'] if n['s']]
    for i in range(len(P)):
        for j in range(i + 1, len(P)):
            if math.hypot(P[i][1] - P[j][1], P[i][2] - P[j][2]) < .55:
                B.ekle(f"npc:icice:{P[i][0]}:{P[j][0]}", 'npc', 'Y', 'dünya', f"{P[i][0]} ile {P[j][0]} iç içe", f"aralarında {math.hypot(P[i][1] - P[j][1], P[i][2] - P[j][2]):.2f} birim",
                       'NPC\'ler arasında en az 1,2 birim; rota noktaları çakışmasın.', img_of(P[i][0]))
    return sorted(set(sorunlu))


def sehir_yorum(B, d, lab):
    """Yoğunluk, ana yol, etkileşim çakışması, yer önerisi. NPC sayısı korunur."""
    W, H, G = d['W'], d['H'], d['grid']
    wall = lambda x, z: not (0 <= z < H and 0 <= x < W) or G[z][x] == '1'
    npcs = [(n['ad'], n['s'][-1][1], n['s'][-1][2]) for n in d['npc'] if n['s']]
    C = 8; nx, nz = (W + C - 1) // C, (H + C - 1) // C
    cnt = [[0] * nx for _ in range(nz)]; acik = [[0] * nx for _ in range(nz)]
    for z in range(H):
        for x in range(W):
            if not wall(x, z): acik[z // C][x // C] += 1
    for _, x, z in npcs:
        if 0 <= int(x) < W and 0 <= int(z) < H: cnt[int(z) // C][int(x) // C] += 1
    yog = [(cnt[j][i] / max(1, acik[j][i]) * 64, cnt[j][i], i, j) for j in range(nz) for i in range(nx) if acik[j][i] >= 12]
    dolu = sorted(y for y in yog if y[1])
    med = dolu[len(dolu) // 2][0] if dolu else 0
    sicak = [y for y in yog if y[1] >= 4 and y[0] > max(2.0, med * 1.8)]
    bos = sorted([y for y in yog if y[1] == 0 and y[0] == 0 and acik[y[3]][y[2]] >= 30], key=lambda y: -acik[y[3]][y[2]])
    # ana yollar: başlangıçtan her etkileşime BFS en kısa yolu; çok kullanılan hücreler
    sx, sz = int(d['start']['x']), int(d['start']['z'])
    from collections import deque
    par = {(sx, sz): None}; q = deque([(sx, sz)])
    while q:
        x, z = q.popleft()
        for ax, az in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n = (x + ax, z + az)
            if n not in par and not wall(*n): par[n] = (x, z); q.append(n)
    yol = {}
    for it in d['inter']:
        t = (int(it['x']), int(it['z']))
        best = min(((abs(a - t[0]) + abs(b - t[1]), (a, b)) for a, b in ((t[0] + i, t[1] + j) for i in range(-2, 3) for j in range(-2, 3)) if (a, b) in par), default=None)
        n = best[1] if best else None
        while n:
            yol[n] = yol.get(n, 0) + 1; n = par[n]
    ana = {c for c, k in yol.items() if k >= 4}
    for ad, x, z in npcs:
        if (int(x), int(z)) in ana:
            B.ekle(f"sehir:yol:{ad}", 'sehir', 'O', 'dünya', f"{ad} ana yolun ortasında duruyor", f"({x:.1f},{z:.1f}) hücresinden {yol[(int(x), int(z))]} rota geçiyor",
                   'Yolun kenarına (duvara/tezgâha yaslı) 1–2 birim kaydır; oyuncu NPC\'nin içinden geçmesin.')
    # etkileşim alanı çakışması: aynı noktada F'ye basınca hangisi açılacak belirsiz
    I = d['inter']
    for i in range(len(I)):
        for j in range(i + 1, len(I)):
            a, b = I[i], I[j]; dd = math.hypot(a['x'] - b['x'], a['z'] - b['z'])
            if dd < min(a['r'], b['r']) * .9:
                B.ekle(f"sehir:inter:{a['ad']}:{b['ad']}", 'sehir', 'Y' if dd < 1 else 'O', 'dünya', f"Etkileşim alanları çakışıyor: {a['ad']} / {b['ad']}",
                       f"merkezler {dd:.1f} birim arayla, yarıçaplar {a['r']}/{b['r']}", 'Birini taşı ya da yarıçapı küçült; F tuşu ve etkileşim düğmesi yanlış kişiyi açabilir.')
    # yer önerisi: sıcak bölgedeki NPC'leri (sayı korunarak) yakındaki boş ve yol dışı yürünebilir noktalara
    oneriler = []; dolu_n = [(x, z) for _, x, z in npcs]
    for y in sorted(sicak, reverse=True):
        i, j = y[2], y[3]; fazla = y[1] - max(2, round(med * acik[j][i] / 64))
        icindeki = [(ad, x, z) for ad, x, z in npcs if int(x) // C == i and int(z) // C == j]
        for ad, x, z in icindeki[:max(0, fazla)]:
            best = None
            for r in range(3, 15):
                for k in range(24):
                    a = k / 24 * 2 * math.pi; cx, cz = x + math.cos(a) * r, z + math.sin(a) * r; gx, gz = int(cx), int(cz)
                    if wall(gx, gz) or (gx, gz) in ana or (gx // C, gz // C) == (i, j): continue
                    if any(wall(gx + p, gz + q) for p in (-1, 0, 1) for q in (-1, 0, 1)): continue
                    md = min((math.hypot(cx - a2, cz - b2) for a2, b2 in dolu_n), default=99)
                    if md < 3: continue
                    sc = md - r * .35
                    if not best or sc > best[0]: best = (sc, cx, cz)
                if best: break
            if best:
                oneriler.append((ad, x, z, best[1], best[2])); dolu_n.append((best[1], best[2]))
    if sicak:
        ac = '; '.join(f"bölge ({y[2] * C}-{y[2] * C + C},{y[3] * C}-{y[3] * C + C}) {y[1]} NPC" for y in sorted(sicak, reverse=True)[:5])
        B.ekle('sehir:yogun', 'sehir', 'Y', 'dünya', f"{len(sicak)} kalabalık sıcak bölge (medyanın ~2 katı)", ac + f"; boş kalan geniş bölge sayısı {len(bos)}",
               'NPC sayısı aynı kalsın; aşağıdaki yer önerileri her NPC\'yi kendi mahallesinde (≤ 14 birim) en ferah, yol dışı noktaya taşır.', 'yogunluk.png')
    if lab and lab.get('ov', 0) >= 2:
        B.ekle('sehir:etiket', 'sehir', 'O', 'dünya', f"Ekranda {lab['ov']} isim etiketi çifti üst üste", f"{lab['vis']} görünür etiket; ör. {', '.join(lab['pr'][:3])}",
               'Uzaktaki etiketleri yalnız isimle ve soluk göster, yakın 3–4 tanesini tam göster; çakışanları dikeyde kaydır.')
    return dict(yog=yog, sicak=sicak, ana=ana, oneri=oneriler, npcs=npcs, C=C, nx=nx, nz=nz, med=med)


def svg(d, s):
    W, H, G, C = d['W'], d['H'], d['grid'], s['C']; k = 8; o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W * k}" height="{H * k + 40}" font-family="sans-serif" font-size="10">',
                                                       f'<rect width="100%" height="100%" fill="#171412"/>']
    for z in range(H):
        for x in range(W):
            if G[z][x] == '1': o.append(f'<rect x="{x * k}" y="{z * k}" width="{k}" height="{k}" fill="#3D3731"/>')
    for v, n, i, j in s['yog']:
        if n: o.append(f'<rect x="{i * C * k}" y="{j * C * k}" width="{C * k}" height="{C * k}" fill="#c0392b" fill-opacity="{min(.55, v / 10):.2f}"/>')
    for x, z in s['ana']: o.append(f'<rect x="{x * k + 2}" y="{z * k + 2}" width="{k - 4}" height="{k - 4}" fill="#6B9494" fill-opacity=".5"/>')
    for it in d['inter']: o.append(f'<circle cx="{it["x"] * k}" cy="{it["z"] * k}" r="{it["r"] * k}" fill="none" stroke="#B89B6A" stroke-opacity=".35"/>')
    for ad, x, z in s['npcs']: o.append(f'<circle cx="{x * k}" cy="{z * k}" r="4" fill="#D4BA8A"><title>{ad}</title></circle>')
    for ad, x, z, nx_, nz_ in s['oneri']:
        o.append(f'<line x1="{x * k}" y1="{z * k}" x2="{nx_ * k}" y2="{nz_ * k}" stroke="#7fd37f" stroke-width="2"/><circle cx="{nx_ * k}" cy="{nz_ * k}" r="4" fill="#7fd37f"/>')
    o.append(f'<text x="6" y="{H * k + 16}" fill="#D4BA8A">Kırmızı: NPC yoğunluğu (8x8) · turkuaz: ana yollar · pirinç halka: etkileşim alanı · nokta: NPC · yeşil ok: önerilen yeni yer</text>')
    o.append('</svg>'); return '\n'.join(o)


async def gorunum(p, port, nm, w, h, mob, ua, B, ilk):
    b = await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0],
                                args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=mob, has_touch=mob, user_agent=ua)
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.on('console', lambda m: errs.append('konsol: ' + m.text[:160]) if m.type == 'error' and not any(k in m.text for k in ('WebSocket', 'net::', 'Failed to load', 'mqtt', 'firebase', 'ERR_')) else None)
    await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
    ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
    shot = lambda ad: pg.screenshot(path=os.path.join(OUT, f'{nm}-{ad}.png'), timeout=90000)
    async def hazir():
        for _ in range(12):
            await ev(CLEAN)
            if await ev(READY): return True
            await pg.wait_for_timeout(800)
        return False
    t0 = time.time(); tik = 0
    await pg.goto(f'http://127.0.0.1:{port}/index.html', wait_until='domcontentloaded', timeout=90000); await pg.wait_for_timeout(5000)
    await ev(CLEAN); await pg.evaluate("()=>document.querySelector('#bNew').click()"); tik += 1; await pg.wait_for_timeout(1200)
    await pg.wait_for_selector('#cName', state='visible', timeout=120000); await shot('0-yaratma')
    await pg.fill('#cName', 'Testci'); await pg.evaluate("()=>document.querySelector('#cGo').click()"); tik += 1
    ok = False; atla = 0
    for i in range(45):
        await pg.wait_for_timeout(1000); await ev(CLEAN)
        if await ev(READY): ok = True; break
        atla += 1
    sure = time.time() - t0
    if not ok:
        B.ekle(f'akis:giris:{nm}', 'akis', 'K', nm, 'Oyuna girilemedi', f'{sure:.0f} sn sonra hâlâ oynanabilir değil', 'Sinematik/tanıtım akışını incele.'); await shot('x-giris'); await b.close(); return errs
    await pg.wait_for_timeout(2500); await ev(CLEAN); await pg.evaluate(FRAMES)
    # 1 · kasabada ilk bakış
    h3 = []
    for r in range(3):
        if r: await pg.wait_for_timeout(1200)
        h3.append(await pg.evaluate(HUD))
    await shot('1-kasaba'); hud_yorum(B, nm, 'kasaba', h3, f'{nm}-1-kasaba.png')
    if ilk:
        # 2 · NPC'ler ve şehir: oyuncu meydanda dururken dünya canlı akar
        d = await ev(f'({NPCS})({int(NPCSURE * 1000)})')
        lab = await pg.evaluate(LABELS)
        resim = {}
        onsor = npc_yorum(B, nm, d, lambda ad: None)
        # işaretli NPC'lerin yakın çekimi: oyuncu yanına ışınlanır, kamera onu izler
        for ad in onsor[:6]:
            n = next((x for x in d['npc'] if x['ad'] == ad), None)
            if not n: continue
            x, z = n['s'][-1][1], n['s'][-1][2]
            await ev(f"(()=>{{P.x={x + 2.2};P.z={z + 2.2};return 1}})()"); await pg.wait_for_timeout(1400)
            fn = 'npc-' + ''.join(ch if ch.isalnum() else '_' for ch in ad)[:28] + '.png'
            await pg.screenshot(path=os.path.join(OUT, fn)); resim[ad] = fn
        for f in B.L:
            if f['kat'] == 'npc' and not f['img']:
                ad = f['baslik'].split(':')[0]; f['img'] = resim.get(ad) or resim.get(ad.split(' ile ')[0])
        s = sehir_yorum(B, d, lab)
        sv = svg(d, s); open(os.path.join(OUT, 'yogunluk.svg'), 'w').write(sv)
        try:  # ajan SVG'yi göremez: aynı haritanın PNG'si
            p2 = await ctx.new_page(); await p2.set_viewport_size({'width': d['W'] * 8, 'height': d['H'] * 8 + 40})
            await p2.set_content(f'<body style="margin:0;background:#171412">{sv}</body>'); await p2.screenshot(path=os.path.join(OUT, 'yogunluk.png')); await p2.close()
        except Exception as ex: errs.append('svg ' + str(ex)[:60])
        json.dump({'npc': d['npc'], 'inter': d['inter'], 'oneri': s['oneri']}, open(os.path.join(OUT, 'npc.json'), 'w'), ensure_ascii=False)
        globals()['ONERI'] = s['oneri']
        await ev(f"(()=>{{P.x={d['start']['x']};P.z={d['start']['z']};return 1}})()"); await pg.wait_for_timeout(800)
    # 3 · takılma: dört yöne 1,2 sn yürü, yer değişmiyorsa takıldı
    if not mob:
        tak = []
        for key in ('w', 'd', 's', 'a'):
            p0 = await ev("JSON.stringify([P.x,P.z])"); await pg.keyboard.down(key); await pg.wait_for_timeout(1200); await pg.keyboard.up(key)
            p1 = await ev("JSON.stringify([P.x,P.z])"); a, c = json.loads(p0), json.loads(p1)
            if math.hypot(a[0] - c[0], a[1] - c[1]) < .3: tak.append(key)
        if len(tak) >= 2: B.ekle(f'akis:takilma:{nm}', 'akis', 'O', nm, f'Başlangıçta {len(tak)} yöne yürünemiyor', f"tuşlar {tak}: 1,2 sn'de < 0,3 birim", 'Doğma noktasının çevresini aç ya da çarpışma kutularını incelt.')
    # 4 · etkileşim: en yakın NPC'ye yaklaş, etkileşim tuşu görünsün, tıkla, panel açılsın
    await hazir()
    hedef = await ev("(()=>{const i=Z.inter.filter(i=>i.kind==='npc'&&i.npc==='smith'&&!i.hidden)[0]||Z.inter.filter(i=>i.kind==='npc'&&!i.hidden)[0];if(!i)return null;P.x=i.x+1.3;P.z=i.z+1.3;return JSON.stringify({ad:i.label,x:i.x,z:i.z})})()")
    if hedef:
        hd = json.loads(hedef); await pg.wait_for_timeout(1500); await hazir()
        h3 = [await pg.evaluate(HUD)]; h3 += [h3[0], h3[0]]
        await shot('2-etkilesim'); hud_yorum(B, nm, 'etkileşim', h3, f'{nm}-2-etkilesim.png')
        c = h3[0]['g'].get('ctx')
        if not c: B.ekle(f'dok:ctx-yok:{nm}', 'dokunma', 'Y', nm, f"{hd['ad']} yanında etkileşim tuşu görünmüyor", '1,3 birim uzakta #ctx gizli', 'Yakınlık eşiğini ve #ctx görünürlüğünü denetle.', f'{nm}-2-etkilesim.png')
        else:
            if hd['ad'].split()[0].lower() not in h3[0]['ctxTxt'].lower() and hd['ad'].split()[-1].lower() not in h3[0]['ctxTxt'].lower():
                B.ekle(f'dok:ctx-yanlis:{nm}', 'dokunma', 'Y', nm, f"{hd['ad']} yanında etkileşim tuşu başka şeyi gösteriyor", f"tuş \"{h3[0]['ctxTxt'][:30]}\" diyor; oyuncu NPC'ye 1,8 birim uzakta",
                       'En yakın etkileşim seçimine bakış yönü ve tür önceliği ekle (konuşulan NPC > masa/eşya), ya da yakın öğeleri birbirinden ayır.', f'{nm}-2-etkilesim.png')
            ust = await pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);return e&&(e.id==='ctx'||e.closest('#ctx'))?'':(e?(e.id||e.tagName):'yok')}", [c['l'] + c['w'] / 2, c['t'] + c['h'] / 2])
            if ust: B.ekle(f'dok:ctx-kapali:{nm}', 'dokunma', 'K', nm, 'Etkileşim tuşunun üstünü başka öğe kapatıyor', f'orta noktada {ust}', 'Kapatan öğeye pointer-events:none ver ya da z-index düzelt.', f'{nm}-2-etkilesim.png')
            else:
                fb0 = await ev("(()=>{const l=document.getElementById('lootlog'),b=document.getElementById('banner'),m=document.getElementById('msgs');return [l?l.childElementCount:0,b?b.textContent.length+':'+getComputedStyle(b).opacity:'',m?m.childElementCount:0].join('|')})()")
                await pg.mouse.click(c['l'] + c['w'] / 2, c['t'] + c['h'] / 2) if not mob else await pg.touchscreen.tap(c['l'] + c['w'] / 2, c['t'] + c['h'] / 2)
                await pg.wait_for_timeout(1500)
                po = await ev("(()=>{const p=document.getElementById('panel');return (typeof PANEL!=='undefined'&&!!PANEL)||!!(p&&getComputedStyle(p).display!=='none'&&p.getBoundingClientRect().width>50)||!!document.querySelector('.modal')})()")
                fb1 = await ev("(()=>{const l=document.getElementById('lootlog'),b=document.getElementById('banner'),m=document.getElementById('msgs');return [l?l.childElementCount:0,b?b.textContent.length+':'+getComputedStyle(b).opacity:'',m?m.childElementCount:0].join('|')})()")
                if not po and fb0 != fb1: pass  # kilitli özellik: mesaj/afiş ile geri bildirim verdi, sorun değil
                elif po:
                    h3 = [await pg.evaluate(HUD)]; h3 += [h3[0], h3[0]]; await shot('3-npc-panel'); hud_yorum(B, nm, 'npc-paneli', h3, f'{nm}-3-npc-panel.png')
                elif await ev("(()=>{const it=nearestInter();if(!it)return false;it.act();return true})()") and (await pg.wait_for_timeout(1200) or True) and await ev("(typeof PANEL!=='undefined'&&!!PANEL)||!!document.querySelector('.modal')"):
                    B.ekle(f'akis:ctx-tik:{nm}', 'akis', 'Y', nm, 'Etkileşim tuşu tepki vermiyor (F/act çalışıyor)', hd['ad'], 'Tuşun click/touch dinleyicisini ve üstündeki saydam katmanları denetle.', f'{nm}-2-etkilesim.png')
                else: B.ekle(f'akis:ctx-tik:{nm}', 'akis', 'Y', nm, 'Etkileşim tuşuna basınca hiçbir şey açılmadı', f"{hd['ad']} yanında; tuş \"{h3[0]['ctxTxt'][:24]}\"", 'Oyuncu bastı ve geri bildirim yok: act() en azından bir ses/afiş/panel vermeli.', f'{nm}-2-etkilesim.png')
                await ev("(()=>{try{closePanel()}catch(e){};try{modalClose()}catch(e){};return 1})()")
    # 5 · zindan + savaş + az can
    await hazir(); await ev("(()=>{enterFloor(1,1);return 1})()"); await pg.wait_for_timeout(4500); await ev(CLEAN)
    await ev("(()=>{try{closePanel()}catch(e){};const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,4);for(let i=0;i<6;i++){const a=i*1.05,r=2.5+(i%3);spawnEnemy(Z,ks[i%ks.length],P.x+Math.cos(a)*r,P.z+Math.sin(a)*r)}return 1})()")
    for k in ['Space', '1', 'Space', '2', 'Space', '3', 'Space', '4']:
        await ev("(()=>{P.hp=ST.maxHp;return 1})()"); await pg.keyboard.press(k); await pg.wait_for_timeout(250)
    h3 = []
    for r in range(3):
        if r: await pg.wait_for_timeout(700)
        await ev("(()=>{P.hp=ST.maxHp;P.dead=false;return 1})()"); await pg.keyboard.press('Space'); h3.append(await pg.evaluate(HUD))
    await shot('4-savas'); hud_yorum(B, nm, 'savaş', h3, f'{nm}-4-savas.png')
    await ev("(()=>{P.hp=Math.max(1,ST.maxHp*.15|0);return 1})()"); await pg.wait_for_timeout(900); await shot('5-az-can')
    # 6 · paneller
    for pk in ('inv', 'skills', 'set'):
        try:
            await ev(f"(()=>{{openPanel('{pk}');return 1}})()"); await pg.wait_for_timeout(1100)
            h3 = [await pg.evaluate(HUD)]; h3 += [h3[0], h3[0]]; await shot(f'6-{pk}'); hud_yorum(B, nm, f'panel-{pk}', h3, f'{nm}-6-{pk}.png')
            await ev("(()=>{try{closePanel()}catch(e){};return 1})()")
        except Exception as ex: errs.append(f'panel {pk}: {str(ex)[:80]}')
    fr = await ev("JSON.stringify(window.__fr||[])"); fr = json.loads(fr)[30:]
    if fr:
        s = sorted(fr); p95 = s[int(len(s) * .95)]; tk = sum(1 for x in fr if x > 120)
        globals().setdefault('KARE', {})[nm] = dict(n=len(fr), med=round(s[len(s) // 2], 1), p95=round(p95, 1), takilma=tk)
    globals().setdefault('GIRIS', {})[nm] = dict(sn=round(sure, 1), tik=tik, bekleme=atla)
    if sure > 40: B.ekle(f'akis:giris-sure:{nm}', 'akis', 'D', nm, f'Oynanabilir ana kadar {sure:.0f} sn', f'{tik} tık, sinematik/tur {atla} sn', 'İlk girişte tanıtım kısa olmalı; "Atla" hep görünür olsun (yazılım çizicide süre şişer, göreli).')
    for e in errs[:5]: B.ekle(f'akis:hata:{nm}:{e[:40]}', 'akis', 'K', nm, 'Sayfa/konsol hatası', e, 'Hatayı yeniden üret ve düzelt.')
    await b.close(); return errs


def rapor(B, sure):
    taban = set(json.load(open(TABAN))['k']) if os.path.exists(TABAN) else None
    sira = {'K': 0, 'Y': 1, 'O': 2, 'D': 3}; L = sorted(B.L, key=lambda f: (sira[f['cid']], f['kat'], f['k']))
    for f in L: f['yeni'] = taban is not None and f['k'] not in taban
    duz = [k for k in (taban or []) if k not in B.seen]
    say = {c: sum(1 for f in L if f['cid'] == c) for c in 'KYOD'}
    o = ['# Deneyim testçisi raporu', '', f"Süre {sure:.0f} sn · görünümler: {', '.join(v[0] for v in VIEWS)} · bulgular: " + ' · '.join(f"{CID[c]} {say[c]}" for c in 'KYOD'), '']
    if taban is not None: o += [f"Tabana göre: yeni {sum(f['yeni'] for f in L)} · düzelen {len(duz)}", '']
    for kat, bas in (('hud', 'HUD ve yerleşim'), ('ferahlik', 'Ferahlık'), ('dokunma', 'Dokunma ve etkileşim'), ('okunur', 'Okunurluk'), ('npc', 'NPC duruş ve hareket'), ('sehir', 'Şehir yerleşimi ve kalabalık'), ('akis', 'Akış, takılma, hata')):
        F = [f for f in L if f['kat'] == kat]
        if not F: continue
        o += [f'## {bas} ({len(F)})', '']
        grp = {}
        for f in F: grp.setdefault((f['cid'], f['baslik']), []).append(f)
        for (_, _), G in grp.items():
            f = G[0]; ekr = ', '.join(sorted(set(g['ekran'] for g in G)))
            o.append(f"- **[{CID[f['cid']]}]{' YENİ' if any(g.get('yeni') for g in G) else ''}** {f['baslik']} · _{ekr}_")
            o.append(f"  - kanıt: {f['kanit']}"); o.append(f"  - öneri: {f['oneri']}")
            if f['img']: o.append(f"  - görüntü: qa_out/deneyim/{f['img']}")
        o.append('')
    if globals().get('ONERI'):
        o += ['## NPC yer önerisi (sayı korunur)', '', '| NPC | şimdi | öneri |', '|---|---|---|']
        o += [f"| {a} | ({x:.1f}, {z:.1f}) | ({nx_:.1f}, {nz_:.1f}) |" for a, x, z, nx_, nz_ in globals()['ONERI']]; o.append('')
    if globals().get('GIRIS') or globals().get('KARE'):
        o += ['## Akış ölçüleri (göreli; yazılım çizici)', '']
        for k, g in globals().get('GIRIS', {}).items():
            kr = globals().get('KARE', {}).get(k, {}); o.append(f"- {k}: giriş {g['sn']} sn / {g['tik']} tık · kare medyan {kr.get('med')} ms, p95 {kr.get('p95')} ms, >120 ms takılma {kr.get('takilma')}")
        o.append('')
    if duz: o += ['## Düzelenler (tabanda vardı, şimdi yok)', ''] + [f'- {k}' for k in duz] + ['']
    o += ['Görüntüler: qa_out/deneyim/*.png · yoğunluk haritası: qa_out/deneyim/yogunluk.png (.svg) · ham veri: bulgular.json, npc.json']
    open(os.path.join(OUT, 'rapor.md'), 'w').write('\n'.join(o))
    json.dump(L, open(os.path.join(OUT, 'bulgular.json'), 'w'), ensure_ascii=False, indent=1)
    if '--taban' in A: json.dump({'k': sorted(B.seen)}, open(TABAN, 'w'), ensure_ascii=False, indent=0)
    print('\n'.join(o[:3]))
    tek = {}
    for f in L: tek.setdefault((f['cid'], f['kat'], f['baslik']), []).append(f['ekran'])
    for i, ((c, k, b), e) in enumerate(tek.items()):
        if i >= 25: print(f'  … +{len(tek) - 25} (rapor.md)'); break
        print(f"  [{c}] {k:8} {b[:80]} · {','.join(sorted(set(e)))}")
    print('rapor:', os.path.relpath(os.path.join(OUT, 'rapor.md'), ROOT))
    return say['K']


async def main():
    from playwright.async_api import async_playwright
    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(os.path.join(OUT, '*')): os.remove(f)
    s, port = serve(); B = Bul(); t = time.time()
    async with async_playwright() as p:
        for i, v in enumerate(VIEWS):
            print('▶', v[0], flush=True)
            try: await gorunum(p, port, *v, B, i == 0)
            except Exception as ex:
                B.ekle(f'akis:cokme:{v[0]}', 'akis', 'K', v[0], 'Test akışı yarıda kaldı', str(ex)[:200], 'Aracı ya da oyunu incele (önce tek görünümle -g ile yeniden koş).')
    s.shutdown(); sys.exit(1 if rapor(B, time.time() - t) else 0)


if __name__ == '__main__': asyncio.run(main())
