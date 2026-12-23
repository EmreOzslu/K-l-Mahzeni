#!/usr/bin/env python3
"""Zırh ayrıntı dokusu (döşenir, 512²): R kıvrımdal işleme · G çizik ve dövme izi · B dokuma/deri taneciği → assets/hero/zirh_doku.webp"""
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter,distance_transform_edt
from ortak import KOK
N=512;S=4;M=N*S;rng=np.random.default_rng(7)
im=Image.new('L',(M,M),0);d=ImageDraw.Draw(im)
def ciz(y,w):
    for ox in(-M,0,M):
        for oy in(-M,0,M):
            q=y+[ox,oy]
            if q[:,0].max()<-40 or q[:,1].max()<-40 or q[:,0].min()>M+40 or q[:,1].min()>M+40:continue
            for a,b,k in zip(q,q[1:],w):
                d.line([*a,*b],fill=255,width=max(1,int(k)));r=k/2;d.ellipse([b[0]-r,b[1]-r,b[0]+r,b[1]+r],fill=255)
def sarmal(c,a0,yon,R,tur=1.55,w=25):
    t=np.linspace(0,1,90);r=R*(1-t)**1.15+R*.05;a=a0+yon*t*tur*2*np.pi;ciz(np.c_[c[0]+r*np.cos(a),c[1]+r*np.sin(a)],w*(1-.62*t));
    for k in(.06,.17,.29,.42):  # yapraklar
        i=int(k*89);p=np.array([c[0]+r[i]*np.cos(a[i]),c[1]+r[i]*np.sin(a[i])]);b=a[i]+yon*.9;u=np.linspace(0,1,14);L=R*.42*(1-k);x=p[0]+L*u*np.cos(b+yon*-u*1.1);y=p[1]+L*u*np.sin(b+yon*-u*1.1);ciz(np.c_[x,y],w*1.5*np.sin(np.pi*np.clip(u*.86+.12,0,1)))
g=M/2
for i in range(2):
    for j in range(2):
        s=1 if (i+j)%2 else -1;c=np.array([g*(i+.5),g*(j+.5)]);sarmal(c,np.pi*(.5 if s>0 else 1.5),s,g*.47);sarmal(c+[g*.5,g*.5*0],np.pi*(1. if s>0 else 0),-s,g*.20,1.2,15)
t=np.linspace(0,1,160)
for k in range(2):ciz(np.c_[t*M,g*(k+.0)+g*.06*np.sin(t*4*np.pi)],np.full(160,17))
R=np.asarray(im.resize((N,N),Image.LANCZOS),float)/255
def sar(s,sigma):f=np.fft.rfft2(rng.normal(size=(N,N)));y=np.fft.fftfreq(N)[:,None];x=np.fft.rfftfreq(N)[None];f*=np.exp(-2*np.pi**2*((x*sigma[0])**2+(y*sigma[1])**2));a=np.fft.irfft2(f,(N,N));return a/a.std()*s
c=Image.new('L',(M//2,M//2),0);e=ImageDraw.Draw(c)
for _ in range(210):
    p=rng.random(2)*M/2;a=rng.normal(.6,.7);l=rng.exponential(60)+14
    for ox in(-M//2,0):
        for oy in(-M//2,0):e.line([p[0]+ox,p[1]+oy,p[0]+l*np.cos(a)+ox,p[1]+l*np.sin(a)+oy],fill=int(rng.integers(70,230)),width=int(rng.integers(1,3)))
G=np.clip(.5+sar(.12,(9,9))+sar(.05,(2,2))+.38*np.asarray(c.resize((N,N),Image.LANCZOS),float)/255,0,1)
y,x=np.mgrid[:N,:N];q=8;ip=((x//(q//2)+y//(q//2))%2);B=np.clip(.45+.22*np.sin(x*2*np.pi/q)*np.where(ip,1,-.4)+.16*np.sin(y*2*np.pi/q)*np.where(ip,-.4,1)+sar(.09,(5,26))+sar(.05,(1,1)),0,1)
o=np.stack([R,G,B],-1);Image.fromarray((o*255).astype('u1')).save(KOK/'assets/hero/zirh_doku.webp',quality=88,method=6);print((KOK/'assets/hero/zirh_doku.webp').stat().st_size)
