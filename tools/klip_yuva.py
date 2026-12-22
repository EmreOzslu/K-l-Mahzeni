#!/usr/bin/env python3
"""Compile selected clip channels into a local, inspectable event-slot packet."""
import argparse
import base64
import json
import math
import re
import struct
from pathlib import Path

SAFE = re.compile(r'^[a-zA-Z_][a-zA-Z_0-9-]{0,81}$')
NARA = ('spine_01','spine_02','spine_03','clavicle_l','clavicle_r',
        'upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','neck_01','head')
BUILTIN = {
    'nara': ('sovalye','dovus358_s_nara',NARA,(0,8,16,20,26,33,39,43,48,53,59,65,71,78,85,92,100)),
    'head': ('sovalye',None,('spine_03','neck_01','head'),tuple(range(0,101,5))),
}

def packets(obj):
    if isinstance(obj, list):
        return obj
    if 'clip' in obj:
        return [obj]
    if 'items' in obj:
        return obj['items']
    return [r for group in obj.values() if isinstance(group,list) for r in group]

def compile_slot(doc, choice, clip=None):
    rig, fixed, names, phases = BUILTIN[choice]
    wanted=clip or fixed
    if not wanted or not SAFE.fullmatch(wanted):
        raise ValueError('Geçerli bir kaynak klip kimliği ver.')
    if fixed and wanted!=fixed:
        raise ValueError('Bu beceri yuvası başka bir kaynak kabul etmiyor.')
    matches=[p for p in packets(doc) if isinstance(p,dict) and p.get('id')==wanted]
    if len(matches)!=1:
        raise ValueError('Tam bir eşleşen kaynak gerekli.')
    p=matches[0]
    if p.get('rig',p.get('source',{}).get('rig','sovalye'))!=rig:
        raise ValueError('İskelet uyuşmuyor.')
    c=p['clip'];n=c['n'];duration=c['sn'];k=p['kemik']
    if not (isinstance(n,int) and 2<=n<=256 and isinstance(duration,(int,float)) and
            math.isfinite(duration) and 0<duration<=10 and len(k)==len(set(k))<=64):
        raise ValueError('Klip biçimi geçersiz.')
    by={}
    for i,w,data in c['t']:
        if w!=4:
            continue
        if type(i) is not int or not 0<=i<len(k):
            raise ValueError('Kemik indeksi geçersiz.')
        if k[i] not in names:
            continue
        if k[i] in by:
            raise ValueError('Kemik izi tekrarlı.')
        values=struct.unpack('<'+'h'*(n*4),base64.b64decode(data,validate=True))
        for j in range(0,len(values),4):
            if abs(math.hypot(*values[j:j+4])/32767-1)>.002:
                raise ValueError('Kemik dönüşü hatalı.')
        by[k[i]]=values
    if set(by)!=set(names):
        raise ValueError('Gerekli eklem izi eksik.')
    rows=[]
    for phase in phases:
        i=round((n-1)*phase/100)
        rows.append([phase,*(q for name in names for q in by[name][4*i:4*i+4])])
    return {'schema':'km.motion-slot.v1','rig':rig,'profile':choice,'clip':wanted,
            'title':c['ad'],'sourceDuration':duration,'joints':names,'rows':rows,
            'policy':'Local pose only; original root, collision, timing and event remain authoritative.'}

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('profile',choices=BUILTIN);p.add_argument('input',type=Path)
    p.add_argument('--clip')
    a=p.parse_args()
    if a.input.stat().st_size>8*1024*1024:
        p.error('Kaynak dosya 8 MB sınırını aşıyor.')
    try:
        out=compile_slot(json.loads(a.input.read_text()),a.profile,a.clip)
    except (ValueError,KeyError,TypeError,struct.error) as e:p.error(str(e))
    print(json.dumps(out,ensure_ascii=False,separators=(',',':')))

if __name__=='__main__':
    main()
