#!/usr/bin/env python3
"""Offline FFprobe + FFmpeg measurements. Does not rewrite or play media."""
from concurrent.futures import ThreadPoolExecutor
import argparse, hashlib, json, math, re, shutil, subprocess
from pathlib import Path

TYPES={'.mp3','.ogg','.wav','.flac','.m4a','.aac'}
NUMBER=r'(-?\d+(?:\.\d+)?|[-+]?inf)'
SUMMARY=re.compile(r'\bIntegrated loudness:\s*I:\s*'+NUMBER+r'\s*LUFS',re.I)
TRUE=re.compile(r'\bTrue peak:\s*Peak:\s*'+NUMBER+r'\s*dBFS',re.I)
SAMPLE=re.compile(r'max_volume:\s*'+NUMBER+r'\s*dB',re.I)
RANGE=re.compile(r'LRA:\s*'+NUMBER+r'\s*LU',re.I)
def value(regex,message):
    match=list(regex.finditer(message))
    if not match:return None
    n=float(match[-1][1])
    return n if math.isfinite(n) else None
def seconds(*values):
    for val in values:
        try:
            f=float(val)
            if math.isfinite(f) and f>=0:return f
        except (ValueError,TypeError):pass
    return None
def measure(root,path):
    rel=path.relative_to(root).as_posix()
    try:
        if path.is_symlink() or not path.resolve().is_relative_to(root):raise ValueError('symlink/escaping asset')
        if path.stat().st_size<=0:raise ValueError('empty audio')
        args=['ffprobe','-v','error','-select_streams','a:0','-show_entries','stream=codec_name,sample_rate,channels,duration:format=duration','-of','json',str(path)]
        p=subprocess.run(args,capture_output=True,text=True,timeout=15,check=True)
        d=json.loads(p.stdout);s=d['streams'][0]
        duration=seconds(s.get('duration'),d.get('format',{}).get('duration'))
        if duration is None or int(s.get('sample_rate',0))<=0 or int(s.get('channels',0))<=0:raise ValueError('bad audio metadata')
        args=['ffmpeg','-nostdin','-hide_banner','-threads','1','-filter_threads','1','-i',str(path),'-map','0:a:0','-af','ebur128=peak=true:framelog=verbose,volumedetect','-f','null','-']
        p=subprocess.run(args,capture_output=True,text=True,timeout=90,check=True)
        peak=value(SAMPLE,p.stderr);true_peak=value(TRUE,p.stderr);integrated=value(SUMMARY,p.stderr);lra=value(RANGE,p.stderr)
        # EBU R128 loudness gate needs 400 ms blocks; short one-shots or silent/gated signals have no useful integrated value.
        loudness='measured'
        if duration<.4 or integrated is None or integrated<=-70:
            loudness='below-gate-or-short';integrated=None;lra=None
        if peak is None and true_peak is None:status='no-finite-peak'
        else:status='measured'
        with path.open('rb') as f: checksum=hashlib.file_digest(f,'sha256').hexdigest()
        return {'path':rel,'sha256':checksum,
                'bytes':path.stat().st_size,'codec':s.get('codec_name'),'sample_rate':int(s['sample_rate']),
                'channels':int(s['channels']),'duration_s':duration,'sample_peak_dbfs':peak,
                'true_peak_dbtp':true_peak,'integrated_lufs':integrated,'loudness_range_lu':lra,
                'loudness_status':loudness,'status':status}
    except (ValueError,OSError,KeyError,IndexError,subprocess.SubprocessError) as e:
        return {'path':rel,'status':'failed','error':type(e).__name__}
def summarize(rows):
    codec={};rates={};channels={};loudness=0;errors=[];over=[];over_sample=[]
    for r in rows:
        if r['status']=='failed':errors.append({'path':r['path'],'error':r['error']});continue
        for table,key in [(codec,'codec'),(rates,'sample_rate'),(channels,'channels')]:
            label=str(r[key]);table[label]=table.get(label,0)+1
        if r['integrated_lufs'] is not None:loudness+=1
        if r['true_peak_dbtp'] is not None and r['true_peak_dbtp']>0:over.append(r['path'])
        # Volume detect uses PCM16 and clamps; 0dBFS is at ceiling, not unequivocal clipped waveform.
        if r['sample_peak_dbfs'] is not None and r['sample_peak_dbfs']>=0:over_sample.append(r['path'])
    return {'files':len(rows),'decoded':len(rows)-len(errors),'failures':errors,'duration_total_s':round(sum(r.get('duration_s',0) for r in rows),3),
            'codec':codec,'sample_rate':rates,'channels':channels,'measurable_loudness':loudness,
            'no_finite_peak':sum(r['status']=='no-finite-peak' for r in rows),
            'true_peak_over_0_candidates':over,'sample_peak_at_0_candidates':over_sample,
            'caution':'Positive reconstructed true peak is a review candidate, not proof of audible distortion. No audio files changed.'}
def audit(root,workers,selected=None):
    root=root.resolve();paths=sorted(p for p in (root/'assets').rglob('*') if p.is_file() and p.suffix.lower() in TYPES)
    if selected is not None:
        found={p.relative_to(root).as_posix() for p in paths}
        if selected-found:raise ValueError('selected audio path missing')
        paths=[p for p in paths if p.relative_to(root).as_posix() in selected]
    with ThreadPoolExecutor(max_workers=workers) as executor:rows=list(executor.map(lambda p:measure(root,p),paths))
    return {'schema':1,'summary':summarize(rows),'rows':rows}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--workers',type=int,default=2)
    p.add_argument('--file',action='append');p.add_argument('--json',type=Path);a=p.parse_args()
    if not (1<=a.workers<=8):p.error('workers 1–8 only')
    if not all(shutil.which(c) for c in ('ffmpeg','ffprobe')):p.error('FFmpeg and FFprobe required')
    report=audit(a.root,a.workers,set(a.file) if a.file else None)
    if a.json:a.json.write_text(json.dumps(report,ensure_ascii=False,sort_keys=True,indent=2)+'\n',encoding='utf-8')
    print(json.dumps({k:len(v) if isinstance(v,list) else v for k,v in report['summary'].items()},ensure_ascii=False,sort_keys=True))
    return int(bool(report['summary']['failures']))
if __name__=='__main__':raise SystemExit(main())
