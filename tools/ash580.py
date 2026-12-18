#!/usr/bin/env python3
"""Pack Ashbelow's three CC0 mixes as 34 audio sprites. Never transcode lossy masters."""
import argparse, csv, hashlib, json, re, subprocess, wave
from collections import defaultdict
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'assets/ash580'
TARGET=ROOT/'src/js/x/580_ashbelow_ses.js'
SPECS=(('d','Ashbelow-Darbe-Ses-Paketi',14,3),
       ('e','Ashbelow-Epik-Dovus-50',10,5),
       ('w','Ashbelow-Cadi-50',10,5))
# At 48 kHz: 50 ms per side protects adjacent cuts, including MP3 priming.
PAD=2400
RATE=48000
def digest(data):
    return hashlib.sha256(data).hexdigest()

def master(folder,record):
    name=record['id']
    path=folder/'wav'/(name+'.wav')
    if not path.exists():path=folder/'wav-tmp'/(name+'.wav')
    if path.exists():
        with wave.open(str(path)) as w:
            assert (w.getnchannels(),w.getframerate(),w.getsampwidth())==(1,RATE,2),name
            raw=w.readframes(w.getnframes())
        if record.get('wav_sha256'):
            assert digest(path.read_bytes())==record['wav_sha256'],name
    else:
        path=folder/'flac'/(name+'.flac')
        if not path.is_file():raise FileNotFoundError(path)
        raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(path),'-f','s16le','-ac','1','-ar',str(RATE),'-'])
    assert abs(len(raw)/96-float(record['duration_ms']))<=1,name
    return raw

def make(root):
    book={}
    master_hashes=set()
    silence=bytes(2*PAD)
    with TemporaryDirectory() as tmp:
        stage=Path(tmp)
        for prefix,folder,groups,takes in SPECS:
            base=root/folder
            by=defaultdict(list)
            with (base/'manifest.csv').open(encoding='utf-8-sig') as f:
                for row in csv.DictReader(f):
                    assert re.fullmatch(r'\d\d_[a-z_]+_\d\d',row['id']),row['id']
                    by[row['id'][:-3]].append(row)
            assert len(by)==groups,folder
            for idx,(group,rows) in enumerate(sorted(by.items()),1):
                rows.sort(key=lambda r:r['id'])
                assert len(rows)==takes and group.startswith(f'{idx:02d}_')
                assert [r['id'] for r in rows]==[f'{group}_{i:02d}' for i in range(1,takes+1)]
                assert len({r['event'] for r in rows})==1
                clips=[master(base,row) for row in rows]
                for clip in clips:
                    assert digest(clip) not in master_hashes,'duplicate PCM'
                    master_hashes.add(digest(clip))
                audio=b''.join(silence+clip+silence for clip in clips)
                book[prefix+group[:2]]=[group[3:],rows[0]['event'],[len(c)//2 for c in clips]]
                for ext,codec in [('ogg',['libvorbis','-q:a','5']),('mp3',['libmp3lame','-b:a','112k'])]:
                    dst=stage/(prefix+group+'.'+ext)
                    subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(RATE),'-ac','1','-i','-',
                                    '-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact',
                                    '-af','volume=0.68','-c:a',*codec,str(dst)],input=audio,check=True)
        assert len(book)==34 and len(master_hashes)==142
        generated='\n'.join('  '+key+':'+json.dumps(v,separators=(',',':'))+',' for key,v in book.items())
        src,n=re.subn(r'(?s)/\* SPRITES580 \*/.*?/\* END580 \*/',
                      '/* SPRITES580 */\n'+generated+'\n  /* END580 */',TARGET.read_text())
        assert n==1
        OUT.mkdir(parents=True,exist_ok=True)
        for file in stage.iterdir():(OUT/file.name).write_bytes(file.read_bytes())
        TARGET.write_text(src)
    print(len(book),'families;',len(master_hashes),'unique PCM masters; 68 OGG/MP3 sprites')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('masters',type=Path,help='Folder containing the three Ashbelow sound pack directories')
    make(parser.parse_args().masters)
