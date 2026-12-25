import sys,tempfile,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from suffix_guard import conflicts
class Guard(unittest.TestCase):
    def test_real_collision(self):
        with tempfile.TemporaryDirectory() as root:
            r=Path(root)
            def add(p,body=''):
                f=r/p;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(body);return f
            nums={'1135':{'module':'kulsoy'},'1136':{'module':'sondaj'}}
            self.assertEqual(conflicts(r,nums),[])
            f=add('src/js/x/sondaj1135/1135a_defter.js')
            m=add('docs/plan/sonek/1135.txt','modül: src/js/x/sondaj1135/\n')
            css=add('src/css/1135_sondaj.css')
            self.assertEqual(len(conflicts(r,nums)),3)
            f.unlink();m.unlink();css.unlink()
            add('src/js/x/kulsoy1135/1135a_kod.js')
            add('src/css/1135_kulsoy_panel.css')
            add('docs/plan/sonek/1135.txt','modül: src/js/x/kulsoy1135/\n')
            add('src/js/x/sondaj1136/1136a_defter.js')
            add('docs/plan/sonek/1136.txt','modül: src/js/x/1136_sondaj.js\n')
            self.assertEqual(conflicts(r,nums),[])
            add('src/js/x/1135_farkli.js')
            self.assertEqual(len(conflicts(r,nums)),1)
    def test_invalid_module(self):
        with tempfile.TemporaryDirectory() as root:
            with self.assertRaises(ValueError):conflicts(Path(root),{'1135':{'module':'../../wrong'}})
if __name__=='__main__':unittest.main()
