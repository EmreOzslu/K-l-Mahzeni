#!/usr/bin/env python3
"""Local Git remote only: two concurrent allocators, no external connection."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import time
import unittest

SOURCE = Path(__file__).resolve().parents[1] / 'plan.py'
REF = 'refs/heads/ops/sonek-rezervasyonlari'

RUNNER = """import importlib.util,sys,time
from pathlib import Path
p=Path(sys.argv[1]); sp=importlib.util.spec_from_file_location('plan',p); m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
old=m.git_result; once=True; barrier=Path(sys.argv[2]); who=sys.argv[3]
def wrap(*args,**kw):
    global once
    if once and args[0]=='push' and args[-1].endswith(m.SONEK_REF):
        once=False;(barrier/who).touch()
        until=time.monotonic()+15
        while len(list(barrier.iterdir()))<2 and time.monotonic()<until:time.sleep(.01)
        assert len(list(barrier.iterdir()))==2
    return old(*args,**kw)
m.git_result=wrap
m.cmd_sonek(['armour'])
"""


def git(cwd, *args, check=True):
    return subprocess.run(['git', '-C', str(cwd), *args], capture_output=True, text=True, check=check)


class Allocator(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.base = Path(self.tmp.name)
        self.remote = self.base / 'remote.git'
        self.remote.mkdir()
        git(self.remote, 'init', '--bare', '--initial-branch=main')
        seed = self.base / 'seed'
        seed.mkdir()
        git(seed, 'init', '--initial-branch=main')
        self.identity(seed)
        (seed / 'tools').mkdir()
        shutil.copy(SOURCE, seed / 'tools/plan.py')
        (seed / 'src/js/x').mkdir(parents=True)
        (seed / 'src/js/x/1101_first.js').write_text('x')
        (seed / 'other.txt').write_text('original')
        git(seed,'add','.')
        git(seed,'commit','-m','seed')
        git(seed,'remote','add','origin',str(self.remote))
        git(seed,'push','-u','origin','main')
        git(seed,'switch','-c','older-agent')
        (seed / 'src/js/x/1120a_other.js').write_text('x')
        git(seed,'add','.')
        git(seed,'commit','-m','reserved source only')
        git(seed,'push','-u','origin','older-agent')
        self.clones = []
        for name in ('one','two'):
            git(self.base,'clone','--single-branch','--branch','main',str(self.remote),name)
            c=self.base/name
            self.identity(c)
            git(c,'switch','-c',name)
            git(c,'push','-u','origin',name)
            self.clones.append(c)

    def tearDown(self):
        self.tmp.cleanup()

    @staticmethod
    def identity(c):
        git(c,'config','user.name','Test runner')
        git(c,'config','user.email','test@example.invalid')

    def ledger(self):
        return json.loads(git(self.remote,'show',REF+':reservations.json').stdout)['numbers']

    def race(self, stage):
        barrier=self.base/stage;barrier.mkdir()
        ps=[subprocess.Popen(['python3','-c',RUNNER,str(c/'tools/plan.py'),str(barrier),c.name],
                              stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True) for c in self.clones]
        for p in ps:
            out,err=p.communicate(timeout=60)
            self.assertEqual(p.returncode,0,(out,err))
        self.assertEqual(len(list(barrier.iterdir())),2)

    def test_concurrent_initial_and_existing(self):
        for c in self.clones:
            (c/'other.txt').write_text('unrelated staged edit')
            git(c,'add','other.txt')
        self.race('first')
        self.assertEqual(set(self.ledger()),{'1121','1122'})
        self.race('second')
        self.assertEqual(set(self.ledger()),{'1121','1122','1123','1124'})
        for c in self.clones:
            self.assertIn('other.txt',git(c,'diff','--cached','--name-only').stdout)
            self.assertEqual(git(c,'show','HEAD:other.txt').stdout,'original')
            self.assertEqual(len(list((c/'docs/plan/sonek').glob('*.txt'))),2)
        self.assertEqual(len({v['token'] for v in self.ledger().values()}),4)

    def test_remote_failure_closed(self):
        c=self.clones[0]
        git(c,'remote','set-url','origin',str(self.base/'missing'))
        p=subprocess.run(['python3',str(c/'tools/plan.py'),'sonek','armour'],capture_output=True,text=True)
        self.assertNotEqual(p.returncode,0)
        self.assertFalse((c/'docs/plan/sonek').exists())
        self.assertNotEqual(git(self.remote,'show-ref','--verify',REF,check=False).returncode,0)

    def test_lost_ack_and_rejection(self):
        c=self.clones[0]
        runner="""import importlib.util,sys,subprocess
sp=importlib.util.spec_from_file_location('plan',sys.argv[1]);m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
old=m.git_result
def wrap(*args,**kw):
    if args[0]=='push' and args[-1].endswith(m.SONEK_REF):
        if sys.argv[2]=='deny':
            return subprocess.CompletedProcess(args,1,'','denied')
        r=old(*args,**kw)
        assert r.returncode==0
        return subprocess.CompletedProcess(args,1,'','lost response after remote accepted')
    return old(*args,**kw)
m.git_result=wrap
m.cmd_sonek(['armour'])
"""
        denied=subprocess.run(['python3','-c',runner,str(c/'tools/plan.py'),'deny'],capture_output=True,text=True)
        self.assertNotEqual(denied.returncode,0)
        self.assertFalse((c/'docs/plan/sonek').exists())
        self.assertNotEqual(git(self.remote,'show-ref','--verify',REF,check=False).returncode,0)
        accepted=subprocess.run(['python3','-c',runner,str(c/'tools/plan.py'),'lost'],capture_output=True,text=True)
        self.assertEqual(accepted.returncode,0,accepted.stderr)
        self.assertEqual(set(self.ledger()),{'1121'})
        self.assertTrue((c/'docs/plan/sonek/1121.txt').exists())

    def test_invalid_name_closed(self):
        c=self.clones[0]
        p=subprocess.run(['python3',str(c/'tools/plan.py'),'sonek','../invalid'],capture_output=True,text=True)
        self.assertNotEqual(p.returncode,0)
        self.assertFalse((c/'docs/plan/sonek').exists())
        self.assertNotEqual(git(self.remote,'show-ref','--verify',REF,check=False).returncode,0)

if __name__=='__main__':unittest.main()
