"""Kahraman karesi: diyar arka planı, sis, kor, fırça dokusu (Kuwahara), parlama, renk."""
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import uniform_filter,gaussian_filter
from yont import gur
def rgb(h):return np.array([(h>>k)&255 for k in(16,8,0)],float)/255
def fbm(w,h,s,toh=0,sek=5,esn=1.):
    k=4;y,x=np.mgrid[0:h//k+1,0:w//k+1]*k/float(w);g=(gur(np.stack([x*esn,y,np.full_like(x,toh*3.7)],-1),s,sek)+1)/2
    return np.asarray(Image.fromarray(g.astype(np.float32)).resize((w,h),Image.BICUBIC))
def kuwa(a,r):
    """Klasik Kuwahara: en sakin çeyreğin ortalaması; fırça lekesi verir."""
    L=a.mean(-1);n=2*r+1;m=[uniform_filter(a[...,c],r+1) for c in range(3)];l=uniform_filter(L,r+1);q=uniform_filter(L*L,r+1)-l*l;o=(r+1)//2;en=None
    for dy in(-o,o):
        for dx in(-o,o):
            v=np.roll(q,(dy,dx),(0,1));c=np.stack([np.roll(x,(dy,dx),(0,1)) for x in m],-1)
            if en is None:en,s=v,c
            else:k=v<en;en=np.where(k,v,en);s=np.where(k[...,None],c,s)
    return s
RENK={1:(0x120D0B,0x6A3A28,0xE07A3C),2:(0x081312,0x2A6462,0x7FC9C0),3:(0x0F1511,0x5E7458,0xC9D6A8),4:(0x140907,0x8E3414,0xFF9A3A),5:(0x110E13,0x6E5E70,0xE6CFA0),6:(0x0B1012,0x35585A,0xD0935A)}
def arka(w,h,d,toh=0):
    ko,or_,ac=[rgb(x) for x in RENK[d]];g=np.random.default_rng(d*100+toh);y,x=np.mgrid[0:h,0:w].astype(float);x/=w;y/=h
    R=np.exp(-(((x-.52)/.42)**2+((y-.40)/.34)**2));F=fbm(w,h,3.2,d+toh);B=ko[None,None]+(or_-ko)*(np.clip(R*(.25+1.15*F)+.06,0,1.2))[...,None]
    def kat(ciz,blur,guc,renk):
        nonlocal B
        im=Image.new('L',(w,h),0);ciz(ImageDraw.Draw(im));m=np.asarray(im.filter(ImageFilter.GaussianBlur(blur*w)),float)/255*guc;m=m*(.55+.6*fbm(w,h,5,toh+blur*90))
        B=B*(1-m[...,None])+renk*m[...,None]
    def kemer(cx,g_,ust,kal,D):   # sivri kemer: açıklık koyu silmeyle çevrili
        T=np.linspace(0,1,30);sol=[(cx-g_+ (g_)*(1-np.cos(t*1.25))/ (1-np.cos(1.25)),ust+.20-.20*np.sin(t*1.25)/np.sin(1.25)) for t in T];P=[(cx-g_,1.)]+sol+[(2*cx-a,b) for a,b in sol[::-1]]+[(cx+g_,1.)]
        for k in range(3):D.line([(a*w,b*h) for a,b in P],fill=255,width=int(kal*w*(1-.25*k)),joint='curve')
        for s in(-1,1):D.rectangle([(cx+s*g_-kal*.9)*w,(ust+.19)*h,(cx+s*g_+kal*.9)*w,(ust+.215)*h],fill=255)
    def uzak(D):
        if d in(1,2,5,6):
            kemer(.52,.20,.16,.035,D);kemer(.02,.20,.14,.04,D);kemer(1.02,.20,.14,.04,D)
        if d==5:
            for i in range(12):a=i*np.pi/6;D.line([(.52*w,.13*h),((.52+.12*np.cos(a))*w,(.13+.12*np.sin(a)*w/h)*h)],fill=220,width=int(.006*w))
            for r in(.05,.085,.12):D.ellipse([(.52-r)*w,.13*h-r*w,(.52+r)*w,.13*h+r*w],outline=230,width=int(.008*w))
        if d==3:
            for i in range(13):
                a=g.uniform(0,1);k=g.uniform(.01,.03);u=g.uniform(-.03,.03);D.polygon([((a-k)*w,h),((a+u-k*.5)*w,0),((a+u+k*.5)*w,0),((a+k)*w,h)],fill=255)
                for _ in range(5):b=g.uniform(.05,.55);s=g.choice([-1,1]);l=g.uniform(.05,.16);D.line([((a+u*(1-b))*w,b*h),((a+s*l*.5)*w,(b-.03)*h),((a+s*l)*w,(b-g.uniform(.04,.10))*h)],fill=255,width=int(.006*w))
        if d==4:
            for i in range(6):a=g.uniform(0,1);k=g.uniform(.03,.07);D.rectangle([(a-k)*w,g.uniform(.05,.4)*h,(a+k)*w,h],fill=255)
            for i in range(9):a=g.uniform(0,1);D.line([(a*w,0),((a+g.uniform(-.01,.01))*w,g.uniform(.2,.55)*h)],fill=255,width=int(.006*w))
    kat(uzak,.010,.66,ko*.6)
    def yakin(D):
        for s in(0,1):
            k=.05;a=s*1.
            if d==3:
                D.polygon([((a-k)*w,h),((a-k*.7)*w,0),((a+k*.7)*w,0),((a+k)*w,h)],fill=255)
            else:D.rectangle([(a-k)*w,0,(a+k)*w,h],fill=255);D.rectangle([(a-k*1.35)*w,.70*h,(a+k*1.35)*w,.74*h],fill=255)
    kat(yakin,.020,.8,ko*.4)
    # ışık huzmeleri
    hz=np.clip(fbm(w,h,9,toh+9,3,1.)-.45,0,1);t=(x-.52+(y-.02)*.28)*w;P=np.zeros((h,w))
    for i in range(5):c=g.uniform(-.25,.25)*w;b=g.uniform(.012,.04)*w;P+=np.exp(-((t-c*(1+y*.7))/(b*(1+y*1.6)))**2)
    B=B+(ac*.12)*(P*np.clip(1-y*1.05,0,1)*(.4+hz*1.4))[...,None]
    return np.clip(B,0,1)
def kahraman(yol,d,w,h,no=0,zem=.80):
    ac=rgb(RENK[d][2]);or_=rgb(RENK[d][1]);im=Image.open(yol).convert('RGBA').resize((w,h),Image.LANCZOS);q=np.asarray(im,float)/255;A=q[...,3:];C=q[...,:3];B=arka(w,h,d,no);y,x=np.mgrid[0:h,0:w].astype(float);x/=w;y/=h
    C=C/np.maximum(A,1e-3)*(A>0) if False else C
    F=fbm(w,h,2.6,no+20,6,.8);B=kuwa(B,max(3,w//160))
    # zemin uca doğru sise karışır
    r=np.sqrt(((x-.5)/.56)**2+((y-zem)/.26)**2);so=np.clip(1.25-r,0,1)**.8*(y>.5)+(y<=.5);M=A
    P=B*(1-M)+C*M
    P=kuwa(P,max(2,w//430))*.62+P*.38
    # alçak sis ve sıcak hava
    s=np.clip((y-.62)/.38,0,1)*np.clip(F*1.7-.55,0,1);P=P*(1-.55*s[...,None])+(or_*.62)*(.55*s[...,None])
    # parlama
    L=np.clip(P-.72,0,1);bl=sum(gaussian_filter(L,(w*s_,w*s_,0))*g for s_,g in((.006,.9),(.02,.8),(.06,.7)));P=1-(1-np.clip(P,0,1))*(1-np.clip(bl*1.25,0,1))
    # kor / toz
    g=np.random.default_rng(no+5);K=np.zeros((h,w))
    im=Image.new('L',(w*2,h*2));D=ImageDraw.Draw(im)
    for _ in range(130):
        a,b=g.uniform(0,2*w),g.uniform(.05*h,2*h);l=g.uniform(1,3.4)*w/650*(1.6 if g.random()<.08 else 1);u=g.uniform(-1,1);D.line([(a,b),(a+u*l*2,b-l*g.uniform(1,3))],fill=int(g.uniform(70,255)),width=max(1,int(l)))
    K=np.asarray(im.resize((w,h),Image.LANCZOS),float)/255;K=np.clip(K+gaussian_filter(K,w*.004)*1.4,0,1);P=1-(1-P)*(1-K[...,None]*ac*(.95 if d in(1,4,6) else .55))
    # renk: gölge soğuk, ışık sıcak; köşe karartma; tuval
    l=P.mean(-1,keepdims=True);P=P*(1+(l-.35)*.35);P=P+(1-l)**3*np.array([-.006,.0,.010]);v=1-.62*np.clip(np.sqrt(((x-.5)/.72)**2+((y-.46)/.74)**2)-.45,0,1)**1.4;P=P*v[...,None]
    t=np.random.default_rng(1).normal(size=(h,w));t=gaussian_filter(t,(.6,1.1))+gaussian_filter(t,(1.1,.6));P=P*(1+t[...,None]*.030)
    return Image.fromarray((np.clip(P,0,1)*255).astype(np.uint8))
if __name__=='__main__':
    import sys
    for n in map(int,sys.argv[1:]):kahraman(f'/tmp/bl/can/{n:02d}_hero.png',(n-1)//3+1,650,875,n).save(f'/tmp/bl/can/{n:02d}_boya.png')
