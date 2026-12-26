#!/usr/bin/env python3
import base64
import json
import unittest

import dependency_inventory as d


class Inventory(unittest.TestCase):
    def test_purls_canonical(self):
        self.assertEqual(d.purl("npm","@scope/pkg","1.2.3"),"pkg:npm/%40scope/pkg@1.2.3")
        self.assertEqual(d.purl("pypi","My_Package","1.2.3"),"pkg:pypi/my-package@1.2.3")
        self.assertEqual(d.purl("maven","androidx.core/core-ktx","1.13.1"),"pkg:maven/androidx.core/core-ktx@1.13.1")

    def test_integrity_records_and_dedup_no_raw_url(self):
        c={};sri="sha512-"+base64.b64encode(bytes(64)).decode()
        raw=json.dumps({"lockfileVersion":3,"packages":{
          "":{},"node_modules/a":{"version":"1.2.3","license":"MIT","integrity":sri,"resolved":"https://secret-sentinel@example.invalid"},
          "node_modules/x/node_modules/a":{"version":"1.2.3","integrity":sri},
          "node_modules/b":{"version":"git+https://example.invalid"} }}).encode()
        r=d.parse_npm(raw,"package-lock.json",c)
        self.assertEqual(r,{"format":"npm-lock","entries":2,"valid_integrity_records":2,"unresolved_entries":1})
        self.assertEqual(len(c),1)
        self.assertNotIn("secret-sentinel",json.dumps(d.normalize(c)))

    def test_uv_platform_hashes_require_all_valid(self):
        c={};raw=b'''
[[package]]
name="local"
version="0.1.0"
source={virtual="."}
[[package]]
name="Foo"
version="1.2.3"
source={registry="https://example.invalid"}
sdist={hash="sha256:''' + b"a"*64 + b'''"}
wheels=[{hash="broken"}]
'''
        r=d.parse_uv(raw,"uv.lock",c)
        self.assertEqual(r["entries"],1)
        self.assertEqual(r["valid_integrity_records"],0)
        self.assertEqual(r["local_project_entries_skipped"],1)

    def test_gradle_direct_only(self):
        c={};raw=b'implementation("a.b:dep:1.0.0")\nimplementation("a.b:range:latest")\nid("plugin") version "1.2.3"'
        r=d.parse_gradle(raw,"android/a.gradle.kts",c)
        self.assertEqual(r["direct_dependency_declarations"],1)
        self.assertEqual(r["unresolved_declarations"],1)
        self.assertFalse(r["transitive_lock_verified"])

    def test_cyclonedx_unknown_embedded_not_fake_version(self):
        c={};d.merge_component(c,"npm","three","0.147.0","vendor","runtime-vendored","MIT")
        doc=d.cyclonedx({"source_sha":"a"*40,"components":d.normalize(c),"vendor":{"embedded_unknown_version_components":["meshoptimizer decoder"]}})
        self.assertEqual(doc["bomFormat"],"CycloneDX")
        self.assertEqual(len(doc["components"]),2)
        embedded=doc["components"][1]
        self.assertNotIn("purl",embedded)
        self.assertNotIn("version",embedded)


if __name__=="__main__":unittest.main()
