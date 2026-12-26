#!/usr/bin/env python3
import hashlib
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import staged_release as s

SHA="a"*40


def write(root,name,value):
    path=root/name
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes(value if isinstance(value,bytes) else value.encode())


class Package(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root=Path(self.temp.name)
        self.source=self.root/"source"
        self.source.mkdir()
        self.demo=self.root/"demo";self.demo.mkdir()
        self.beta=self.root/"beta";self.beta.mkdir()
        write(self.source,"ops/cloudflare/demo.assets","demo/index.html\nassets/a.webp\n")
        write(self.source,"ops/cloudflare/beta.assets","assets/a.webp\n")
        write(self.source,"assets/a.webp",b"asset")
        write(self.source,"ops/cloudflare/km-version.js",b"version")
        write(self.demo,"assets/a.webp",b"asset")
        write(self.demo,"index.html",f'const KM2D=1;d2v1:<script data-release="{SHA}"></script>')
        write(self.demo,"version.json",'{"release":"'+SHA+'"}')
        write(self.demo,"km-version.js",b"version")
        write(self.demo,"_headers",b"/version.json")
        sources={p:p for p in {"assets/a.webp","assets/ui/brorest-fener.webp",
                               "manifest.webmanifest","icon-192.png","icon-512.png"}|s.BETA_EDITOR}
        for p in s.BETA_BESTIARY:
            sources[p]="ops/cloudflare/account/bestiary-art/"+Path(p).name
        for p in s.BETA_ACCOUNT:
            sources[p]="ops/cloudflare/account/"+p
        sources["signin-art/wordmark.svg"]="assets/ashbelow-wordmark.svg"
        for p in s.BETA_LOGIN_ART-{"signin-art/wordmark.svg"}:
            sources[p]="assets/intro/"+Path(p).name
        for dest,source in sources.items():
            if not(self.source/source).exists():
                write(self.source,source,source)
            write(self.beta,dest,(self.source/source).read_bytes())
        split=b"console.log('staged');"
        self.split="game-"+hashlib.sha256(split).hexdigest()[:16]+".js"
        write(self.beta,self.split,split)
        write(self.beta,"index.html",f'<!--KM_PRIVATE_SAVE_BOOTSTRAP--><script src="/{self.split}" data-release="{SHA}"></script>')
        write(self.beta,"version.json",'{"release":"'+SHA+'"}')
        write(self.beta,"km-version.js",b"version")

    def test_demo_exact_layout(self):
        _,out=s.static_layout(self.source,self.demo,"demo",SHA)
        self.assertEqual(out["artifact_count"],5)
        self.assertEqual(out["copied_files_verified"],2)
        self.assertTrue(out["inventory_exact"])

    def test_beta_exact_layout(self):
        _,out=s.static_layout(self.source,self.beta,"beta",SHA)
        self.assertEqual(out["split_files"],1)
        self.assertTrue(out["source_copies_exact"])

    def test_extra_and_protected_path_refused(self):
        write(self.demo,"assets/extra.webp",b"extra")
        with self.assertRaisesRegex(ValueError,"package_inventory_mismatch"):
            s.static_layout(self.source,self.demo,"demo",SHA)
        (self.demo/"assets/extra.webp").unlink()
        write(self.demo,"assets/vo/private.mp3",b"extra")
        with self.assertRaisesRegex(ValueError,"demo_contains_protected_path"):
            s.static_layout(self.source,self.demo,"demo",SHA)

    def test_equal_size_asset_tamper(self):
        write(self.demo,"assets/a.webp",b"other")
        with self.assertRaisesRegex(ValueError,"copied_asset_digest_mismatch"):
            s.static_layout(self.source,self.demo,"demo",SHA)

    def test_split_corruption_and_wrong_release(self):
        write(self.beta,self.split,b"changed")
        with self.assertRaisesRegex(ValueError,"beta_split_digest_mismatch"):
            s.static_layout(self.source,self.beta,"beta",SHA)
        write(self.demo,"version.json",'{"release":"'+"b"*40+'"}')
        with self.assertRaisesRegex(ValueError,"package_release_identity_mismatch"):
            s.static_layout(self.source,self.demo,"demo",SHA)

    def test_hidden_and_symlink(self):
        write(self.demo,".env",b"fake")
        with self.assertRaisesRegex(ValueError,"hidden_package_path"):
            s.static_layout(self.source,self.demo,"demo",SHA)
        (self.demo/".env").unlink()
        (self.demo/"alias").symlink_to(self.demo/"index.html")
        with self.assertRaisesRegex(ValueError,"package_symlink"):
            s.static_layout(self.source,self.demo,"demo",SHA)

    def test_proxy_credentials_not_forwarded(self):
        with patch.dict("os.environ",{"HTTPS_PROXY":"https://user:sentinel@proxy.example.invalid",
                                     "HTTP_PROXY":"http://proxy.example.invalid:8080"}):
            env=s.clean_env(self.root,SHA)
        self.assertNotIn("HTTPS_PROXY",env)
        self.assertEqual(env.get("HTTP_PROXY"),"http://proxy.example.invalid:8080")
        self.assertNotIn("sentinel",str(env))

    def test_synthetic_environment_no_production_secret(self):
        with patch.dict("os.environ",{"CLOUDFLARE_API_TOKEN":"sentinel","SESSION_SECRET":"sentinel",
                                     "KM_OWNER_UID":"sentinel","NPM_TOKEN":"sentinel"}):
            env=s.clean_env(self.root,SHA)
        self.assertNotIn("sentinel",str(env))
        self.assertEqual(env["GITHUB_SHA"],SHA)
        self.assertEqual(env["HOME"],str(self.root/"synthetic-home"))


if __name__ == "__main__":
    unittest.main()
