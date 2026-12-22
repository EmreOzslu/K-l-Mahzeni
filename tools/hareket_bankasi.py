from pathlib import Path
import argparse,base64,json,struct
P=argparse.ArgumentParser(description='GLB sınıf kliplerini kompakt Hareket Atölyesi bankasına dönüştür')
P.add_argument('paket',type=Path);P.add_argument('hedef',type=Path);a=P.parse_args()
metadata=json.loads((a.paket/'animasyonlar.json').read_text(encoding='utf-8'))
for meta in metadata:
    key=meta['id'];src=(a.paket/'GLB'/f'{key}.glb').read_bytes();ln=struct.unpack_from('<I',src,12)[0]
    d=json.loads(src[20:20+ln]);raw=src[28+ln:]
    assert len(d['animations'])==30 and len(d['skins'][0]['joints'])==53
    def floats(i,width):
        x=d['accessors'][i];assert x['componentType']==5126
        v=d['bufferViews'][x['bufferView']]
        assert v.get('byteStride',width*4)==width*4
        return struct.unpack_from('<'+'f'*(x['count']*width),raw,v.get('byteOffset',0)+x.get('byteOffset',0))
    out={'v':1,'id':key,'ad':meta['ad'],'bilgi':meta['yön'],'klip':{}}
    names=[]
    for anim,card in zip(d['animations'],meta['klipler']):
        clip={'ad':card['ad'],'sn':card['saniye'],'loop':card['loop'],'n':0,'t':[]}
        if 'pose_accent_hint' in card:clip['vurgu']=card['pose_accent_hint']
        for ch in anim['channels']:
            s=anim['samplers'][ch['sampler']];ts=floats(s['input'],1);n=len(ts)
            assert n>=2 and abs(ts[0])<1.e-6 and abs(ts[-1]-card['saniye'])<.001
            assert all(abs(q-i*ts[-1]/(n-1))<1.e-5 for i,q in enumerate(ts))
            clip['n']=n
            bone=d['nodes'][ch['target']['node']]['name'];what=ch['target']['path'];assert what in {'rotation','translation'}
            if bone not in names:names.append(bone)
            width,scale=(4,32767) if what=='rotation' else (3,12000)
            values=floats(s['output'],width);assert len(values)==n*width
            ints=[max(-32767,min(32767,round(v*scale))) for v in values]
            b=struct.pack('<'+'h'*len(ints),*ints)
            clip['t'].append([names.index(bone),width,base64.b64encode(b).decode()])
        out['klip'][card['id']]=clip
    assert len(out['klip'])==30
    out['kemik']=names
    path=a.hedef/(key+'.json');path.write_text(json.dumps(out,separators=(',',':'),ensure_ascii=False)+'\n',encoding='utf-8')
    print(key,len(out['klip']),path.stat().st_size)
