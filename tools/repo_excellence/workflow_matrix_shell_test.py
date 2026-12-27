#!/usr/bin/env python3
"""Offline strict matrix shell fixture: actual Bash argv, no external tools or network."""
from __future__ import annotations
import argparse
import hashlib
import os
from pathlib import Path
import subprocess
import tempfile
import yaml

SPECS={
 'gorsel744.yml':('kabul','is','KM_MATRIX_IS',('gelmeyen','ikon'),('Dene',)),
 'panel626.yml':('sonda','surum','KM_MATRIX_SURUM',('onc','sonra'),('Sürüm seç','Panel sondası')),
 'perf101.yml':('tezgah','surum','KM_MATRIX_SURUM',('onc','sonra'),('Sürüm seç','Tezgâh','Özet')),
 'saglik1015.yml':('bot','kip','KM_MATRIX_KIP',('mob 5','pc 8'),('Bot',)),
}
# Review a changed script and explicitly update its fixture fingerprint before any Bash execution.
REVIEWED_SHA256={('baseline', 'gorsel744.yml', 'Dene'): 'fc031342da1a8054e39fc95152c72fa25511ecf83d282072ac3a79ba559e0b91',
 ('baseline', 'panel626.yml', 'Panel sondası'): '106bd6d9b45dbdd2c0a16eac95e760c9c46f88183aa359a7323f083a8e8e628d',
 ('baseline', 'panel626.yml', 'Sürüm seç'): '85338d09314917bd074d89b06f3c959de23ab1835c4fa33543620815d6204be3',
 ('baseline', 'perf101.yml', 'Sürüm seç'): '144f4dae6d028a60529ae72a656ff414bc1cd83d784d8ea6b8a956e6c72e6b1e',
 ('baseline', 'perf101.yml', 'Tezgâh'): '7860a8b8136a8b96859504766276bcfa24bbbfdc7449bf3c5fc3bf5e69a899f9',
 ('baseline', 'perf101.yml', 'Özet'): '984ad38c2d5537979246820f81452d81a6e677f345813382759fd52022e5797b',
 ('baseline', 'saglik1015.yml', 'Bot'): '1bc183163fff9cd703c5637e600b539c893b86de27e510d9da4eb6cbd6a100d3',
 ('candidate', 'gorsel744.yml', 'Dene'): '69c30b344349c887c119005b57fa22c9083537af0f423e9dc435a2a46fec1ba0',
 ('candidate', 'panel626.yml', 'Panel sondası'): '1e212af85a2940f8838b724d9e41597037779a5074614881f95564dacdc10f5b',
 ('candidate', 'panel626.yml', 'Sürüm seç'): '1576ae92cdc60a468d69ad7eb3aca3c5bce0568f95c00b4134231109c3b0d558',
 ('candidate', 'perf101.yml', 'Sürüm seç'): '6b8630685320a4165c1c48d3db6554bfb563bc24af6137bc9035b3a3895f5e70',
 ('candidate', 'perf101.yml', 'Tezgâh'): '116be84d2ec7b0af11d1e6854badad7a41702adcf1d04e181d4b51f071913eb1',
 ('candidate', 'perf101.yml', 'Özet'): 'af49e24eed37442375e359201c06cf3bf887e0d660385e0a9f6152f8f5b8b592',
 ('candidate', 'saglik1015.yml', 'Bot'): '4a6fe299459eb4235e036e747b2aa39753b3e5e44c8c3f8f92f671e01ac325da'}
MOCKS=r'''
record() { local line; printf -v line '%q ' "$@"; printf '%s\n' "$line" >> "$MOCK_LOG"; }
git() { record git "$@"; case "$1" in merge-base|rev-parse) printf 'abc123\n';; show) printf 'html\n';; esac; }
python3() { record python3 "$@"; }
node() { record node "$@"; }
timeout() { record timeout "$@"; }
mkdir() { record mkdir "$@"; }
cp() { record cp "$@"; }
tee() { record tee "$@"; }
cat() { record cat "$@"; printf 'abc123\n'; }
'''
NEGATIVE=('', 'unknown', 'onc/../sonra', '$(printf unexpected)', '"; printf unexpected; #', 'mob 5\npc 8')

def load(path):
    return yaml.load(path.read_text(encoding='utf-8'),Loader=yaml.BaseLoader)

def reviewed(script,phase,filename,name):
    digest=hashlib.sha256(script.encode()).hexdigest()
    if REVIEWED_SHA256.get((phase,filename,name))!=digest:
        raise ValueError(f"Unreviewed shell body: {filename}/{name}")

def run(script,value,env_name):
    # Shell redirection only to isolated local fixture paths; mocked tools never touch git/network.
    for name in ('sonda.html','oyun.html','sha'):script=script.replace('/tmp/'+name,'./'+name)
    with tempfile.TemporaryDirectory() as tmp:
        log=Path(tmp)/'commands';log.touch()
        env={'PATH':os.environ['PATH'],'MOCK_LOG':str(log),'GITHUB_STEP_SUMMARY':'./summary','PANEL626':'sample filter','KM_SENARYO':'rota,rng','KM_TOHUM':'fixed',env_name:value}
        result=subprocess.run(['/bin/bash','--noprofile','--norc','-e','-o','pipefail','-c',MOCKS+script],cwd=tmp,env=env,text=True,capture_output=True,timeout=5)
        commands=log.read_text().splitlines()
        if any(line.startswith("tee ") for line in commands):commands.sort() # concurrent pipe stages
        return result.returncode,commands,result.stdout

def verify(root,before=None):
    positive=negative=parity=0
    try:reviewed("unreviewed body", "candidate", "gorsel744.yml", "Dene")
    except ValueError:pass
    else:raise AssertionError("unknown body accepted")
    for filename,(job,key,env_name,values,names) in SPECS.items():
        wf=load(root/'.github/workflows'/filename);jobs=wf['jobs']; assert tuple(jobs[job]['strategy']['matrix'][key])==values
        steps={s.get('name'):s for s in jobs[job]['steps']}
        old_steps={s.get('name'):s for s in load(before/filename)['jobs'][job]['steps']} if before else None
        for name in names:
            s=steps[name]; script=s['run']; assert s['env'][env_name]=='${{ matrix.'+key+' }}'; assert '${{' not in script
            reviewed(script,'candidate',filename,name)
            if old_steps:reviewed(old_steps[name]['run'],'baseline',filename,name)
            for value in values:
                rc,commands,stdout=run(script,value,env_name)
                assert rc==0 and commands,(filename,name,value,rc)
                if filename=='saglik1015.yml': assert commands==[f'timeout 400 python3 -u tools/tests/saglik1015_web.py {value} ']
                if old_steps:
                    old_script=old_steps[name]['run'].replace('${{ matrix.'+key+' }}',value)
                    old_rc,old_commands,old_stdout=run(old_script,value,env_name)
                    assert (rc,commands,stdout)==(old_rc,old_commands,old_stdout),(filename,name,value,commands,old_commands)
                    parity+=1
                positive+=1
            for value in NEGATIVE:
                rc,commands,stdout=run(script,value,env_name)
                assert rc==2 and not commands and 'unexpected' not in stdout,(filename,name,value,rc,commands)
                negative+=1
    return {'positive':positive,'negative':negative,'baseline_trace_parity':parity,'unreviewed_script_rejected':1,'external_tools_executed':False}

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);parser.add_argument('--before',type=Path);args=parser.parse_args()
    print(verify(args.root,args.before))
