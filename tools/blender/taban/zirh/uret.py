#!/usr/bin/env python3
"""Zırh takımlarını üretir: python3 uret.py [sovalye|cadi] → assets/hero/<sınıf>_zirh.glb (kademe tablosu ekrana)"""
import importlib,sys
from ortak import KOK,yaz
def bitir(B,D):
    M={k:v.cozul() for k,v in D.items() if v.parca};yol=KOK/f'assets/hero/{B.cls}_zirh.glb';yaz(yol,B,M)
    for s in('armor','helm','gloves','boots','belt'):
        n=[sum(len(m['t']) for k,m in M.items() if k.split('_')[0]==s and int(k.split('_')[1])<=t<=int(k.split('_')[2]) and k.split('_')[3:]in([],['0'])) for t in range(7)];print(B.cls,s,'üçgen',n)
    print(yol.name,round(yol.stat().st_size/1e6,2),'MB')
if __name__=='__main__':
    for c in sys.argv[1:] or('sovalye','cadi'):
        m=importlib.import_module(c);bitir(m.B,m.D)
