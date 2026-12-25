#!/usr/bin/env python3
"""1090 · Ağaç baskı ikon kalıbı: boyalı ikon sayfalarını tek kalıptan iki renkli ağaç baskıya çevirir (sunum_1083, 5. madde).
Kemik beyazı + tek mürekkep. Mürekkep ikonun kendi baskın renginden üç kaptan birine düşer (pas, kurşun, küf): ateş, buz ve zehir ayırt edilir.
Kusurlar hep aynı: mürekkep kaşığı (yarım nokta kayma), kuru yerlerde benek, çizgi genişliği ışığa göre açılan oyma.
Kaynaklar değişmez; çıktı assets/baski1090/. Yeniden üret: python3 tools/agac_baski.py [ad…]"""
import sys,os
import numpy as np
from PIL import Image,ImageFilter
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');CIK=os.path.join(K,'assets/baski1090')
IC={'w':(4,4),'a':(4,4),'cur':(4,4),'u1':(4,4),'sk1':(4,4),'sp':(4,4),'misc':(4,4),'wp2':(5,5),'skm':(5,5),'skd':(5,5),'gem':(5,6),'acc':(5,6),'st':(3,4),'poi':(3,4),'set':(3,4),'pas':(5,5),'u2':(5,5),'craft':(5,5),'cls':(2,4),'ban':(4,5)}
EQ={'category-00':(10,10),'category-01':(10,10),'gear-detail-00':(10,10),'gear-model-00':(10,10),'gear-model-01':(10,10),'gear-model-02':(10,10),'legacy-00':(10,10),'legacy-01':(10,10),'legacy-02':(10,10),'painted-equip-00':(6,10),'painted-weapons-01':(4,10),'painterly-400-00':(10,10),'painterly-400-01':(10,10),'painterly-400-02':(10,10),'painterly-400-03':(10,10)}
KEMIK=np.array([226,216,196.]);KAP=np.array([[176,74,42.],[104,124,140.],[112,122,66.]]);SIYAH=np.array([17,14,12.])
KART=['g-01','g-02','g-03','g-05','g-06','g-07','g-08','g-09']+[f'muhur-0{i}' for i in range(1,10)]
def bul(a,r):return np.asarray(Image.fromarray(np.clip(a*255,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)),float)/255
def hucre(im,tohum,opak):
    """im: RGBA hücre → RGBA baskı"""
    w,h=im.size;S=max(1,round(256/w)) if w<300 else 1;W,H=w*S,h*S;im=im.resize((W,H),Image.LANCZOS);A=np.asarray(im,float)/255;al=A[...,3];rgb=A[...,:3];u=W/128 if w<300 else 1.9 if w<600 else 1.6
    L=rgb@np.array([.3,.59,.11]);m=al>.5
    if m.sum()<30:return Image.new('RGBA',(w,h))
    lo,hi=np.percentile(L[m],[6,97]);L=np.clip((L-lo)/max(.08,hi-lo),0,1)*al
    yum=bul(L,1.1*u);genis=bul(L,9*u);or_=bul(L,20*u);sap=np.sqrt(np.maximum(bul((L-or_)**2,20*u),0));yer=np.clip(.5+(yum-or_)/(2.6*np.maximum(sap,.09)),0,1);D=np.clip(.42*yum+.58*yer+.5*(yum-genis),0,1)
    gy,gx=np.gradient(bul(L,3.2*u));Y,X=np.mgrid[0:H,0:W]/u
    # oyma: çizgiler biçimin yüksekliğine göre kıvrılır, kalınlığı ışıkla açılır
    faz=(X*.42+Y*.91)*(2*np.pi/5.4)+bul(L,5*u)*7
    r=np.random.default_rng(tohum);g=r.random((H//4+2,W//4+2));G=np.asarray(Image.fromarray((g*255).astype('uint8')).resize((W,H),Image.BICUBIC),float)/255-.5
    oyma=.5+.5*np.sin(faz+G*.9)
    esik=.36+.36*oyma+.07*G
    beyaz=D>esik;beyaz|=D>.78;beyaz&=~((L<.10)&(D<.7))
    # kenar kesiği: ışıktan karanlığa keskin dönüşte bıçak izi
    kenar=(yum-bul(L,2.6*u))<-.045;beyaz&=~kenar
    # beyaz bıçak çizgisi: koyu biçim koyu zeminden ince oyukla ayrılır
    ic=bul(L,1.0*u)-bul(L,3.0*u);oyuk=(ic>.028)&(D<.6)&m;beyaz|=oyuk
    mx=rgb.max(2);mn=rgb.min(2);sat=(mx-mn)/np.maximum(mx,.05);dolu=m&(mx>.16)&(sat>.44)
    R,G_,B=rgb[...,0],rgb[...,1],rgb[...,2]
    ag=sat*mx*dolu;sicak=(ag*((R>=G_)&(R>B))).sum();soguk=(ag*((B>=R)&(B>=G_*.8)|(G_>R)&(B>R))).sum();yes=(ag*((G_>=R)&(G_>B)&~((B>R)&(B>G_*.8)))).sum()
    kap=KAP[int(np.argmax([sicak,soguk*1.05,yes]))]
    k=max(1,round(.7*u));mur=np.roll(np.roll(bul((dolu&(bul(L,2*u)>.16)).astype(float),1.6*u)>.5,k,1),k,0)
    if mur.sum()<.01*m.sum():mur=(D>.24)&(D<.5)&m
    benek=np.asarray(Image.fromarray((r.random((H//2+1,W//2+1))*255).astype('uint8')).resize((W,H),Image.BICUBIC),float)/255
    mur&=(D>.12+.2*(1-oyma))&(benek<.93)
    parlak=D>.62+.16*(1-oyma)
    out=np.empty((H,W,3));out[:]=SIYAH;out[beyaz]=KEMIK;out[mur&~parlak]=kap;out[beyaz&(benek>.955)]=SIYAH
    a=np.where(al>.35,1.,0.) if not opak else np.ones((H,W))
    o=np.dstack([out,a*255]).clip(0,255).astype('uint8');return Image.fromarray(o,'RGBA').resize((w,h),Image.LANCZOS)
def sayfa(kay,R,C,cik,opak=False):
    im=Image.open(os.path.join(K,kay)).convert('RGBA')
    if cik.startswith('kart-'):im=im.resize((1120,round(im.height*1120/im.width)),Image.LANCZOS)
    w,h=im.size;o=Image.new('RGBA',im.size)
    for r in range(R):
        for c in range(C):
            b=(round(c*w/C),round(r*h/R),round((c+1)*w/C),round((r+1)*h/R));p=im.crop(b);o.paste(hucre(p,r*31+c+7,opak and np.asarray(p)[...,3].min()>250),b[:2])
    os.makedirs(CIK,exist_ok=True);o.save(os.path.join(CIK,cik),quality=84,method=6);return o
def sayfa_(*a):
    sayfa(*a);print(a[3],os.path.getsize(os.path.join(CIK,a[3]))//1024,'KB',flush=True)
if __name__=='__main__':
    ad=sys.argv[1:]
    isler=[(f'assets/ic12/{k}.webp',R,C,f'ic12-{k}.webp',True) for k,(R,C) in IC.items() if not ad or k in ad]
    isler+=[(f'assets/equip547/{k}.png',R,C,f'eq-{k}.webp',False) for k,(R,C) in EQ.items() if not ad or k in ad]
    # patron portresi: var olan çizim aynı kalıptan geçer (tek büyük hücre)
    isler+=[(f'assets/ui12/boss_{k}.webp',1,1,f'boss_{k}.webp',True) for k in ('agac','demir','kral','piskopos','rahibe') if not ad or k in ad]
    if not ad or 'worldmap' in ad:isler.append(('assets/ui12/worldmap.webp',1,1,'worldmap.webp',True))
    # yükleme kartları: geniş sahne, daha ince oyma
    isler+=[(f'assets/artbook/{k}.webp',1,1,f'kart-{k}.webp',True) for k in KART if not ad or k in ad]
    from multiprocessing import Pool
    with Pool(3) as p:p.starmap(sayfa_,isler)
