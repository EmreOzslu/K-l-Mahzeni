#!/usr/bin/env python3
import json,struct,tempfile,unittest
from pathlib import Path
import assets_ktx2_prepare as prep
import assets_ktx2_browser as browser
import assets_ktx2_report as report
def fixture():
    # Header-only synthetic fixture for bounds/transfer reader; actual files separately ktx validated.
    dfd=bytearray(24);dfd[14]=2
    dfd_off=104;leveloff=128
    h=prep.MAGIC+struct.pack("<13I2Q",0,1,1,1,0,0,1,1,1,dfd_off,len(dfd),0,0,0,0)
    return h+struct.pack("<3Q",leveloff,4,4)+dfd+b"RGBA"
class KTXProbe(unittest.TestCase):
    def test_valid_header_levels_transfer(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"one.ktx2";p.write_bytes(fixture());d=prep.header(p)
            self.assertEqual((d["width"],d["height"],d["levels"],d["transfer"]),(1,1,1,2))
            self.assertEqual(d["level_index"][0]["stored_bytes"],4)
    def test_truncated_level_rejected(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"bad.ktx2";p.write_bytes(fixture()[:-1])
            with self.assertRaises(ValueError):prep.header(p)
    def test_wrong_magic_rejected(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"bad.ktx2";p.write_bytes(b"bad")
            with self.assertRaises(ValueError):prep.header(p)
    def test_optional_required_actual_gltf_fixture(self):
        o=json.loads(browser.fixture(False));r=json.loads(browser.fixture(True))
        self.assertNotIn("extensionsRequired",o);self.assertEqual(r["extensionsRequired"],["KHR_texture_basisu"])
        self.assertEqual(o["textures"][0]["source"],0);self.assertEqual(o["textures"][0]["extensions"]["KHR_texture_basisu"]["source"],1)
        self.assertEqual(o["images"][0]["uri"],"orig/floor.webp")
    def test_report_release_mismatch(self):
        with self.assertRaises(ValueError):report.summarize({"release":"a","schema":1},{"release":"b","schema":1})
    def test_report_requires_all_profiles(self):
        m={"release":"a","schema":1,"originals":{},"candidates":[]};b={"release":"a","schema":1,"profiles":[]}
        with self.assertRaises(ValueError):report.summarize(m,b)
if __name__=="__main__":unittest.main()
