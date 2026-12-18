#!/usr/bin/env python3
"""Minimal numpy quaternion rotation (x,y,z,w) — scipy Rotation alt kümesi."""
import numpy as np
class R:
    def __init__(s,q):s.q=np.asarray(q,float)/np.linalg.norm(q)
    @staticmethod
    def from_quat(q):return R(q)
    @staticmethod
    def identity():return R([0,0,0,1])
    @staticmethod
    def from_rotvec(v):
        v=np.asarray(v,float);a=np.linalg.norm(v)
        if a<1e-12:return R([*(v*.5),1.])
        return R([*(np.sin(a/2)*v/a),np.cos(a/2)])
    @staticmethod
    def from_matrix(m):
        m=np.asarray(m,float);t=np.trace(m)
        if t>0:
            S=np.sqrt(t+1)*2;w=.25*S;x=(m[2,1]-m[1,2])/S;y=(m[0,2]-m[2,0])/S;z=(m[1,0]-m[0,1])/S
        elif m[0,0]>m[1,1] and m[0,0]>m[2,2]:
            S=np.sqrt(1+m[0,0]-m[1,1]-m[2,2])*2;w=(m[2,1]-m[1,2])/S;x=.25*S;y=(m[0,1]+m[1,0])/S;z=(m[0,2]+m[2,0])/S
        elif m[1,1]>m[2,2]:
            S=np.sqrt(1+m[1,1]-m[0,0]-m[2,2])*2;w=(m[0,2]-m[2,0])/S;x=(m[0,1]+m[1,0])/S;y=.25*S;z=(m[1,2]+m[2,1])/S
        else:
            S=np.sqrt(1+m[2,2]-m[0,0]-m[1,1])*2;w=(m[1,0]-m[0,1])/S;x=(m[0,2]+m[2,0])/S;y=(m[1,2]+m[2,1])/S;z=.25*S
        return R([x,y,z,w])
    def as_quat(s):return s.q.copy()
    def as_matrix(s):
        x,y,z,w=s.q
        return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    def as_rotvec(s):
        q=s.q if s.q[3]>=0 else -s.q;v=q[:3];n=np.linalg.norm(v)
        if n<1e-12:return 2*v
        return v/n*2*np.arctan2(n,q[3])
    def inv(s):return R([-s.q[0],-s.q[1],-s.q[2],s.q[3]])
    def apply(s,v):return s.as_matrix()@np.asarray(v,float)
    def __mul__(a,b):
        x1,y1,z1,w1=a.q;x2,y2,z2,w2=b.q
        return R([w1*x2+x1*w2+y1*z2-z1*y2,w1*y2-x1*z2+y1*w2+z1*x2,w1*z2+x1*y2-y1*x2+z1*w2,w1*w2-x1*x2-y1*y2-z1*z2])
def gauss1d(a,sigma,axis=0):
    r=int(4*sigma+.5);k=np.exp(-.5*(np.arange(-r,r+1)/sigma)**2);k/=k.sum()
    a=np.moveaxis(a,axis,0);pad=np.concatenate([np.repeat(a[:1],r,0),a,np.repeat(a[-1:],r,0)])
    out=np.zeros_like(a)
    for i,w in enumerate(k):out+=w*pad[i:i+len(a)]
    return np.moveaxis(out,0,axis)
