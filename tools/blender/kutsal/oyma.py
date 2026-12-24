#!/usr/bin/env python3
"""Kutsal kuşam oyma dokusu (döşenir, 1024²): R akantus · G gotik/güneş · B damar/şimşek → assets/hero/kutsal/oyma.webp"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter
KOK=Path(__file__).resolve().parents[3];N=1024;S=3;M=N*S;rng=np.random.default_rng(36)
class Tuval:
    def __init__(s):s.i=Image.new('L',(M,M),0);s.d=ImageDraw.Draw(s.i)
    def ciz(s,y,w):
        y=np.asarray(y,float);w=np.broadcast_to(w,len(y))
        for ox in(-M,0,M):
            for oy in(-M,0,M):
                q=y+[ox,oy]
                if q[:,0].max()<-60 or q[:,1].max()<-60 or q[:,0].min()>M+60 or q[:,1].min()>M+60:continue
                for a,b,k in zip(q,q[1:],w):r=k/2;s.d.line([*a,*b],fill=255,width=max(1,int(k)));s.d.ellipse([b[0]-r,b[1]-r,b[0]+r,b[1]+r],fill=255)
    def kabart(s,yum=5.):a=np.asarray(s.i.resize((N,N),Image.LANCZOS),float)/255;g=lambda k:gaussian_filter(a,k,mode='wrap');return np.clip(.55*g(.8)+.45*np.clip(g(yum)*1.5,0,1)*a,0,1)
def yap(T,p,b,L,w,yon):u=np.linspace(0,1,16);T.ciz(np.c_[p[0]+L*u*np.cos(b-yon*u*1.1),p[1]+L*u*np.sin(b-yon*u*1.1)],w*np.sin(np.pi*np.clip(u*.86+.12,0,1)))
def sarmal(T,c,a0,yon,R,tur=1.7,w=30):
    t=np.linspace(0,1,120);r=R*(1-t)**1.1+R*.05;a=a0+yon*t*tur*2*np.pi;x=c[0]+r*np.cos(a);y=c[1]+r*np.sin(a);T.ciz(np.c_[x,y],w*(1-.6*t));T.d.ellipse([x[-1]-w*.6,y[-1]-w*.6,x[-1]+w*.6,y[-1]+w*.6],fill=255)
    for k in(.04,.12,.20,.30,.42,.55):
        i=int(k*119);yap(T,(x[i],y[i]),a[i]+yon*.9,R*.46*(1-k),w*1.7,yon);yap(T,(x[i],y[i]),a[i]+yon*1.5,R*.26*(1-k),w*1.2,yon)
def akantus():
    T=Tuval();g=M/3
    for i in range(3):
        for j in range(3):
            if (i+j)%2 and i==2:pass
            s=1 if (i+j)%2 else -1;c=np.array([g*(i+.5),g*(j+.5)]);sarmal(T,c,np.pi*(.5 if s>0 else 1.5),s,g*.47,2.1,26);sarmal(T,c+[g*.5,g*.5],np.pi*(1. if s>0 else 0),-s,g*.24,1.5,18);sarmal(T,c+[g*.5,0],np.pi*(.5 if s>0 else 1.5),-s,g*.13,1.2,13)
    return T.kabart()
def gotik():
    T=Tuval();g=M/4
    for i in range(4):
        for j in range(4):
            c=np.array([g*(i+.5),g*(j+.5)]);t=np.linspace(0,1,24)
            if (i+j)%2==0:
                for k in range(16):a=k*np.pi/8;L=g*(.46 if k%4==0 else .34 if k%2==0 else .24);yap(T,c+g*.12*np.array([np.cos(a),np.sin(a)]),a,L-g*.12,26,0)
                a=np.linspace(0,2*np.pi,60);T.ciz(c+np.c_[np.cos(a),np.sin(a)]*g*.12,12);T.ciz(c+np.c_[np.cos(a),np.sin(a)]*g*.055,16)
            else:
                for q in(1,.72,.40):
                    for s in(1,-1):[T.ciz(c+np.c_[s*g*.42*q*(1-t)**.62,z*g*.48*q*t**1.25],15*q+4) for z in(1,-1)]
    return T.kabart()
def damar():
    T=Tuval()
    def dal(p,a,L,w,k):
        if k<0 or w<4:return
        q=[p]
        for _ in range(int(L/26)):a+=rng.normal(0,.42);q.append(q[-1]+26*np.array([np.cos(a),np.sin(a)]))
        q=np.array(q);T.ciz(q,np.linspace(w,w*.45,len(q)))
        for i in range(3,len(q)-1,4):dal(q[i],a+rng.choice([-1,1])*rng.uniform(.6,1.1),L*.42,w*.55,k-1)
    for i in range(5):
        for j in range(3):dal(np.array([M*(i+rng.random()*.6)/5,M*(j+rng.random()*.6)/3]),rng.normal(1.57,.5),M*.30,20,2)
    return T.kabart(3.)
o=np.stack([akantus(),gotik(),damar()],-1);y=KOK/'assets/hero/kutsal/oyma.webp';y.parent.mkdir(exist_ok=True);Image.fromarray((o*255).astype('u1')).save(y,quality=84,method=6);print(y.stat().st_size,(o>.4).mean((0,1)))
