"""python resim.py NO [--bak]: EXR (renk, derinlik, figür maskesi) → yağlıboya kahraman karesi. Bütün yarıçaplar kare genişliğine oranlı."""
import sys,json,pathlib,numpy as np
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent.parent/'canavar'))
import OpenEXR
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter,uniform_filter
from boyama import rgb,fbm
import cekim_ad as AD
CIK=pathlib.Path('/tmp/bl/boss')
SIS={1:(0x4A2014,0xFF9A4E),2:(0x0E4A4A,0x8FE0D0),3:(0x3E4E32,0xD6E4A6),4:(0x6E2208,0xFF8A2E),5:(0x4A3E5E,0xEED8A8),6:(0x4A2018,0xFF7A36)}
def bul_(a,w,s):   # büyük bulanıklık: küçültüp yap
    k=max(1,int(s*w/6));
    if k==1:return gaussian_filter(a,(s*w,s*w)+(0,)*(a.ndim-2))
    h,W=a.shape[:2];q=lambda x,sz,m:np.asarray(Image.fromarray(x.astype(np.float32)).resize(sz,m));ch=a[...,None] if a.ndim==2 else a;o=np.stack([q(gaussian_filter(q(ch[...,c],(W//k,h//k),Image.BOX),s*w/k),(W,h),Image.BICUBIC) for c in range(ch.shape[2])],-1);return o[...,0] if a.ndim==2 else o
def firca(a,r):
    """Kuwahara (dört çeyrek): renk lekeleri, kenar korunur."""
    a=a.astype(np.float32);L=a.mean(-1);l=uniform_filter(L,r+1);q=uniform_filter(L*L,r+1)-l*l;m=np.stack([uniform_filter(a[...,c],r+1) for c in range(3)],-1);o=(r+1)//2;en=None
    for dy in(-o,o):
        for dx in(-o,o):
            v=np.roll(q,(dy,dx),(0,1));c=np.roll(m,(dy,dx),(0,1))
            if en is None:en,s=v.copy(),c.copy()
            else:k=v<en;en[k]=v[k];s[k]=c[k]
    return s
def agx(x):
    """Blender'ın AgX (orta-yüksek kontrast) görünümüne yakın ton eğrisi."""
    M=np.array([[.842479,.0784336,.0792237],[.0423283,.878469,.0791661],[.0423757,.0784336,.879142]],np.float32);x=np.maximum(x,1e-8)@M.T.astype(np.float32);x=np.clip((np.log2(x)+12.47393)/(4.026069+12.47393),0,1);x2=x*x;x4=x2*x2;y=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232
    y=np.maximum(y,0)**1.18;l=(y@np.array([.2126,.7152,.0722],np.float32))[...,None];y=l+(y-l)*1.22;I=np.array([[1.19688,-.0980209,-.0990297],[-.0529,1.1519,-.0989612],[-.0529716,-.0980435,1.15107]],np.float32);y=np.clip(y@I.T,0,1);return y
def boya(n,kay=1.):
    d=AD.DIYAR[n];K=json.load(open(CIK/f'{n:02d}_kam.json'));f=OpenEXR.File(str(CIK/f'{n:02d}_hero.exr'),separate_channels=True);C={k:v for q in f.parts for k,v in q.channels.items()};al=lambda s:next(C[k].pixels for k in C if k.endswith(s))
    a=np.stack([al('Combined.'+c) for c in 'RGB'],-1).astype(np.float32);Z=al('Depth.Z').astype(np.float32);F=np.clip(al('Object Index.X').astype(np.float32),0,1);h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w].astype(np.float32);x/=w;y/=h;sis,ac=[rgb(q).astype(np.float32) for q in SIS[d]];uz=K['uz'];R=max(K['b'][:2])*.5
    # sis: uzaklık + alçakta birikim; figürün arkasından ışık vurur
    g=fbm(w,h,2.4,n+20,6,.8).astype(np.float32);t=np.clip((Z-uz-R*.55)/(R*4.2+5.),0,1);s=(1-np.exp(-2.6*t));s=s*(.62+.6*g);glow=np.exp(-(((x-.5)/.36)**2+((y-.40)/.30)**2));SR=(sis**2.2)[None,None]*(.20+1.5*glow[...,None]*(.45+.9*g[...,None]));a=a*(1-s[...,None])+SR*s[...,None]
    t2=np.clip((y-.76)/.24,0,1)*np.clip(g*1.9-.62,0,1)*.55;a=a*(1-t2[...,None])+(sis**2.2*.55)*t2[...,None]
    # ışık huzmesi
    q=(x-.5+(y-.02)*.30);P=0;r=np.random.default_rng(n)
    for _ in range(6):c=r.uniform(-.28,.30);b=r.uniform(.012,.045);P=P+np.exp(-((q-c*(1+y*.7))/(b*(1+y*1.6)))**2)*r.uniform(.5,1)
    a=a+(ac**2.2*.030)*(P*np.clip(1.05-y,0,1)*(.35+g)*(1-.72*F))[...,None]
    # parlama (doğrusal ışıkta)
    L=np.minimum(np.maximum(a-1.7,0),12);a=a+bul_(L,w,.0035)*.45+bul_(L,w,.012)*.22+bul_(L,w,.045)*.13
    p=agx(a*kay*1.05);del a,L
    # fırça: figürde ince, arkada iri; ayrıntı geri karışır
    M=gaussian_filter(F,w*.0006)[...,None];i1=firca(p,max(2,round(w*.0016)));i2=firca(p,max(3,round(w*.0058)));ay=p-gaussian_filter(p,(w*.0007,w*.0007,0));p=(p*.50+i1*.50+ay*.85)*M+(i2*.8+p*.2)*(1-M);del i1,i2,ay
    # kenar ışığı ve kor/toz
    e=Image.new('L',(w,h));D=ImageDraw.Draw(e);r=np.random.default_rng(n+5)
    for _ in range(260):
        X,Y=r.uniform(0,w),r.uniform(.04*h,h);l=r.uniform(.0009,.0030)*w*(1.8 if r.random()<.07 else 1);u=r.uniform(-1,1);D.line([(X,Y),(X+u*l*1.6,Y-l*r.uniform(.6,2.4))],fill=int(r.uniform(60,255)),width=max(1,int(l*.75)))
    e=np.asarray(e,np.float32)/255;e=np.clip(gaussian_filter(e,w*.0004)+bul_(e,w,.004)*1.5,0,1);p=1-(1-p)*(1-e[...,None]*ac*(.9 if d in(1,4,6) else .5));del e
    # renk: gölge soğuk, ışık sıcak; köşe karartma; tuval dokusu
    l=p.mean(-1,keepdims=True);p=p*(1+(l-.30)*.40)+(1-l)**4*np.array([.002,.003,.014],np.float32);v=1-.72*np.clip(np.sqrt(((x-.5)/.70)**2+((y-.45)/.74)**2)-.42,0,1)**1.3;p=p*v[...,None]
    r=np.random.default_rng(1).normal(size=(h,w)).astype(np.float32);k=w/1500;r=gaussian_filter(r,(.6*k,1.3*k))+gaussian_filter(r,(1.3*k,.6*k));r/=r.std();p=p*(1+r[...,None]*.014)
    return Image.fromarray((np.clip(p,0,1)*255+.5).astype(np.uint8))
if __name__=='__main__':
    for n in(int(x) for x in sys.argv[1:] if x.isdigit()):
        im=boya(n);im.save(CIK/f'{n:02d}_tam.png');im.resize((900,1260),Image.LANCZOS).save(CIK/f'{n:02d}_k.png');print(n,im.size)
