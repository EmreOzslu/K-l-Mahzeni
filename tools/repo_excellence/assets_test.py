#!/usr/bin/env python3
import importlib.util,json,struct,tempfile,unittest
from pathlib import Path

spec=importlib.util.spec_from_file_location("assets_guard",Path(__file__).with_name("assets_guard.py"))
g=importlib.util.module_from_spec(spec);spec.loader.exec_module(g)


def make_glb(path,doc=None,blob=b"\0"*36):
    doc=doc or {"asset":{"version":"2.0"},"buffers":[{"byteLength":len(blob)}],
        "bufferViews":[{"buffer":0,"byteLength":len(blob)}],
        "accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3"}],
        "meshes":[{"primitives":[{"attributes":{"POSITION":0}}]}]}
    j=json.dumps(doc).encode();j+=b" "*(-len(j)%4);blob+=b"\0"*(-len(blob)%4)
    content=struct.pack("<I4s",len(j),b"JSON")+j+struct.pack("<I4s",len(blob),b"BIN\0")+blob
    path.write_bytes(struct.pack("<4sII",b"glTF",2,len(content)+12)+content)


class AssetGateTest(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name)
        for p in ("assets/hero","assets/tex","src"): (self.root/p).mkdir(parents=True)
        self.policy=json.loads(Path(__file__).with_name("assets_policy.json").read_text())
    def tearDown(self): self.tmp.cleanup()
    def test_scope(self):
        self.assertFalse(g.segment_match("hero/a.glb","*.glb"))
        self.assertTrue(g.segment_match("hero/a.glb","hero/**/*.glb"))
        self.assertTrue(g.segment_match("hero/a.glb","hero/*.glb"))
        self.assertFalse(g.segment_match("hero/k/a.glb","hero/*.glb"))
    def test_duplicate_stable_and_provenance(self):
        for path in ("assets/hero/a.glb","assets/b.glb"):make_glb(self.root/path)
        (self.root/"assets/CREDITS.md").write_text("## Eşleme\n- `*.glb` · CC0\n")
        (self.root/"src/game.js").write_text("a='assets/b.glb'; b='assets/hero/'+name")
        d=g.manifest(self.root,self.policy);e={e["path"]:e for e in d["entries"]}
        self.assertEqual(len(d["duplicate_groups"]),1)
        self.assertEqual(e["assets/b.glb"]["provenance"]["status"],"recorded")
        self.assertEqual(e["assets/hero/a.glb"]["provenance"]["status"],"scope-ambiguous")
        self.assertEqual(e["assets/b.glb"]["reference"]["status"],"static-reference")
        self.assertEqual(e["assets/hero/a.glb"]["reference"]["status"],"dynamic-candidate")
        self.assertEqual(e["assets/b.glb"]["id"],"ash:assets/b.glb")
        self.assertEqual(g.manifest(self.root,self.policy),d)
    def test_corrupt_header(self):
        p=self.root/"assets/b.glb";p.write_bytes(b"broken")
        self.assertEqual(g.glb(p,self.root)["status"],"invalid-structure")
    def test_accessor_out_of_bounds(self):
        p=self.root/"assets/b.glb"
        make_glb(p,{"asset":{"version":"2.0"},"buffers":[{"byteLength":36}],
            "bufferViews":[{"buffer":0,"byteLength":36}],
            "accessors":[{"bufferView":0,"componentType":5126,"count":4,"type":"VEC3"}]})
        self.assertIn("accessor[0] out-of-bounds",g.glb(p,self.root)["errors"])
    def test_compare_no_geometry_change_does_not_prove_pixels(self):
        p=self.root/"assets/a.glb";q=self.root/"assets/b.glb";make_glb(p);make_glb(q)
        self.assertTrue(g.compare_glb(p,q,self.root)["pass"])
        self.assertIn("pixel",g.compare_glb(p,q,self.root)["warning"])
    def test_png_header_and_role(self):
        p=self.root/"assets/tex/a_diff.png";p.write_bytes(b"\x89PNG\r\n\x1a\n"+b"\x00\x00\x00\x0dIHDR"+struct.pack(">II",512,256))
        self.assertEqual(g.image_info(p)["width"],512)
        self.assertEqual(g.texture_role(str(p)),"color-srgb")
        self.assertEqual(g.texture_role("assets/tex/a_nor.webp"),"normal-linear")
    def test_raw_source_gate(self):
        (self.root/"assets/model.blend").write_bytes(b"raw")
        self.assertTrue(any(e["check"]=="raw-source-in-runtime" for e in g.manifest(self.root,self.policy)["errors"]))
    def test_select_only(self):
        for name in ("a.glb","b.glb"):make_glb(self.root/"assets"/name)
        d=g.manifest(self.root,self.policy,selected={"assets/a.glb"})
        self.assertEqual(d["summary"]["files"],1)

    def test_missing_selected_file(self):
        d=g.manifest(self.root,self.policy,selected={"assets/no.glb"})
        self.assertEqual(d["errors"][0]["check"],"missing-selected-file")
    def test_virtual_meshopt_fallback(self):
        p=self.root/"assets/a.glb"
        d={"asset":{"version":"2.0"},"buffers":[{"byteLength":36},{"byteLength":36,"extensions":{"EXT_meshopt_compression":{"fallback":True}}}],
           "extensionsRequired":["EXT_meshopt_compression"],
           "bufferViews":[{"buffer":1,"byteLength":36,"extensions":{"EXT_meshopt_compression":{"buffer":0,"byteLength":36}}}],
           "accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3"}]}
        make_glb(p,d);self.assertEqual(g.glb(p,self.root)["errors"],[])
        d["bufferViews"][0].pop("extensions");make_glb(p,d)
        self.assertIn("buffer[1] invalid virtual meshopt fallback",g.glb(p,self.root)["errors"])
    def test_package(self):
        p=self.root/"stage";p.mkdir();(p/"index.html").write_text("ok")
        self.assertTrue(g.package_guard(p)["pass"])
        (p/"leak.blend").write_bytes(b"raw");self.assertFalse(g.package_guard(p)["pass"])
    def test_concept_hash(self):
        p=self.root/"docs/art/pack";p.mkdir(parents=True);f=p/"a.webp";f.write_bytes(b"test")
        (p/"manifest.json").write_text(json.dumps({"images":[{"path":"a.webp","bytes":4,"sha256":g.digest(f),"generation":"test"}]}))
        self.assertEqual(g.concept_manifests(self.root)["summary"]["validated"],1)
        f.write_bytes(b"changed");self.assertTrue(g.concept_manifests(self.root)["summary"]["errors"])
    def test_cross_case_collision_selected(self):
        a=self.root/"assets/A.glb";b=self.root/"assets/a.glb";make_glb(a);make_glb(b)
        d=g.manifest(self.root,self.policy,selected={"assets/a.glb"})
        self.assertTrue(any(x["check"]=="case-normalization-collision" for x in d["errors"]))

if __name__=="__main__":unittest.main()
