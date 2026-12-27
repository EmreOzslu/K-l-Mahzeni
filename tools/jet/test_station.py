import tempfile, pathlib, subprocess, unittest, os
from unittest.mock import patch
import station
class TestStation(unittest.TestCase):
    def test_guards_shared_object(self):
        with tempfile.TemporaryDirectory() as td:
            root=pathlib.Path(td)/"r"; root.mkdir()
            subprocess.run(["git","init","-q",str(root)],check=True)
            subprocess.run(["git","-C",str(root),"-c","user.name=T","-c","user.email=t@example.invalid","commit","--allow-empty","-qm","base"],check=True)
            d=station.worktree(root,td,"jet/one","HEAD")
            self.assertEqual(d["base"],station.git(root,"rev-parse","HEAD"))
            self.assertEqual(d["git_common_dir"],station.git(root,"rev-parse","--path-format=absolute","--git-common-dir"))
            with self.assertRaises(ValueError):station.worktree(root,td,"jet/one","HEAD")
            with self.assertRaises(ValueError):station.valid_branch("main")
            with self.assertRaises(ValueError):station.valid_branch("jet/../bad")
            with patch.dict(os.environ,{"KM_CLAIM":"test"},clear=True):
                # no Git subprocess without PATH from system default
                r=station.station(pathlib.Path(d["path"]),"safe",False,False)
                self.assertIn("--full",r["command"]);self.assertIn("--perf",r["command"])
                with self.assertRaises(ValueError):station.station(pathlib.Path(d["path"]),"bad",False,True)
if __name__=="__main__":unittest.main()
