import json
import subprocess
from pathlib import Path
import tempfile
import unittest
from gate import run


class Gate(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory(); self.addCleanup(temp.cleanup)
        self.repo=Path(temp.name)
        self.git('init','-q','-b','main')
        self.git('config','user.name','Ash tests')
        self.git('config','user.email','ash@example.invalid')
        self.file('ui/old.css','same line\n'*40)
        self.file('engine/base.js','base')
        self.base=self.commit('base')
        self.claims={'ABC':{'branch':'ash/ABC','base':self.base,'paths':['ui']},
                     'OTHER':{'branch':'ash/OTHER','base':self.base,'paths':['engine']}}
        self.git('branch','ash/ABC')
        self.git('switch','-qc','ops/ajan-kilitleri')
        self.write_locks()
        self.git('switch','-q','ash/ABC')

    def git(self,*args):
        return subprocess.check_output(['git','-C',str(self.repo),*args],text=True).strip()

    def file(self,name,content):
        p=self.repo/name
        p.parent.mkdir(parents=True,exist_ok=True)
        p.write_text(content)

    def commit(self,msg):
        self.git('add','-A'); self.git('commit','-qm',msg)
        return self.git('rev-parse','HEAD')

    def write_locks(self):
        self.file('claims.json',json.dumps({'claims':self.claims}))
        self.lock=self.commit('lock')

    def verdict(self, branch='ash/ABC'):
        return run(str(self.repo),branch,self.git('rev-parse','main'),self.git('rev-parse','HEAD'),self.lock)

    def test_owned_fresh(self):
        self.file('ui/new.css','new')
        self.commit('ui')
        self.assertTrue(self.verdict()['ready'])

    def test_unowned_new_file(self):
        self.file('outside.txt','x'); self.commit('outside')
        self.assertEqual(self.verdict()['out_of_scope'],['outside.txt'])

    def test_stale_even_when_disjoint(self):
        self.file('ui/new.css','new'); self.commit('ui')
        self.git('switch','-q','main'); self.file('README.md','updated'); self.commit('upstream')
        self.git('switch','-q','ash/ABC')
        out=self.verdict(); self.assertTrue(out['stale_main'])
        self.assertFalse(out['overlap']); self.assertFalse(out['ready'])
        self.git('merge','--no-edit','main')
        self.assertTrue(self.verdict()['ready'])

    def test_rename_both_endpoints_and_case_insensitive_foreign_lock(self):
        (self.repo/'ENGINE').mkdir()
        self.git('mv','ui/old.css','ENGINE/renamed.css')
        self.commit('rename')
        r=self.verdict()
        self.assertEqual(r['out_of_scope'],['ENGINE/renamed.css'])
        self.assertEqual(r['conflicting_claims'],[('ENGINE/renamed.css','OTHER','engine')])

    def test_missing_claim(self):
        with self.assertRaisesRegex(ValueError,'claim'):
            self.verdict('ash/NO-LOCK')

    def test_uncommitted_blocks(self):
        self.file('ui/local.css','dirty')
        out=self.verdict();self.assertTrue(out['dirty']);self.assertFalse(out['ready'])

    def test_wrong_lock_pin_rejected(self):
        with self.assertRaisesRegex(ValueError,'Pin the authoritative'):
            run(str(self.repo),'ash/ABC',self.base,self.base,'ops/ajan-kilitleri')


if __name__ == '__main__':
    unittest.main()
