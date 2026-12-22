import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from preflight import inspect, rev, collisions

class Preflight(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.addCleanup(self.tmp.cleanup)
        self.repo=Path(self.tmp.name)
        self.git('init','-q','-b','main')
        self.git('config','user.name','Ash tests');self.git('config','user.email','ash@example.invalid')
        self.file('old','stable\n'*30);self.file('plain','start');self.file('nest','tracked file')
        self.base=self.commit('base');self.git('switch','-qc','candidate')
    def git(self,*a):
        return subprocess.check_output(['git','-C',str(self.repo),*a],stderr=subprocess.STDOUT).decode().strip()
    def file(self,name,body):
        f=self.repo/name;f.parent.mkdir(exist_ok=True,parents=True);f.write_text(body)
    def commit(self,name):
        self.git('add','-A');self.git('commit','-qm',name);return self.git('rev-parse','HEAD')
    def main_branch(self):
        self.git('switch','-q','main')
    def report(self):
        self.git('switch','-q','candidate')
        return inspect(str(self.repo),self.base,'main','candidate')
    def test_disjoint_readonly(self):
        self.file('candidate','x');self.commit('candidate')
        self.main_branch();self.file('other','x');self.commit('incoming')
        r=self.report();self.assertTrue(r['ready']);self.assertEqual([],r['overlap'])
        snap={p: p.stat().st_mtime_ns for p in (self.repo/'.git').rglob('*') if p.is_file()}
        inspect(str(self.repo),self.base,'main','candidate')
        self.assertEqual(snap,{p:p.stat().st_mtime_ns for p in snap})
    def test_rename_against_edit_and_delete(self):
        self.git('mv','old','renamed');self.commit('rename')
        self.main_branch();(self.repo/'old').unlink();self.commit('delete')
        r=self.report();self.assertEqual([('old','old')],r['overlap'])
        self.assertEqual(['old','renamed'],r['candidate'][0]['paths'])
        self.assertEqual('D',r['incoming'][0]['status'])
    def test_uncommitted_rename_delete_untracked(self):
        self.main_branch();self.file('old','revised');self.file('plain','new');self.file('untracked\tline\nname','main');self.commit('incoming')
        self.git('switch','-q','candidate');self.git('mv','old','renamed');(self.repo/'plain').unlink();self.file('untracked\tline\nname','local')
        r=inspect(str(self.repo),self.base,'main')
        self.assertTrue(r['dirty']);self.assertFalse(r['ready'])
        self.assertEqual(['old','renamed'],r['staged'][0]['paths'])
        self.assertIn(('plain','plain'),r['overlap'])
        self.assertIn(('untracked\tline\nname','untracked\tline\nname'),r['overlap'])
    def test_directory_file_overlap(self):
        (self.repo/'nest').unlink();self.file('nest/child','nested');self.commit('candidate')
        self.main_branch();self.file('nest','changed');self.commit('incoming')
        r=self.report();self.assertIn(('nest/child','nest'),r['overlap'])
    def test_wrong_base_and_wrong_checkout(self):
        self.file('candidate','x');head=self.commit('candidate')
        self.main_branch();self.file('other','x');self.commit('incoming')
        with self.assertRaisesRegex(ValueError,'checked-out HEAD'):
            inspect(str(self.repo),self.base,'main',head)
        with self.assertRaisesRegex(ValueError,'ancestor'):
            inspect(str(self.repo),head,'main')
    def test_stale_common_ancestor(self):
        self.file('second','x');self.commit('second')
        self.git('branch','peer');self.file('candidate','x');self.commit('candidate')
        with self.assertRaisesRegex(ValueError,'unique current merge base'):
            inspect(str(self.repo),self.base,'peer','candidate')
    def test_nonconflicting_dirty_block(self):
        self.file('local','x')
        r=inspect(str(self.repo),self.base,'main','candidate')
        self.assertTrue(r['dirty']);self.assertFalse(r['ready']);self.assertFalse(r['overlap'])

if __name__=='__main__':unittest.main()
