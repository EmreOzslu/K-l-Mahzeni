#!/usr/bin/env python3
import json
from pathlib import Path
import tempfile
import unittest
import dependency_scan_evidence as scan

PKG={"ecosystem":"npm","name":"a","version":"1.0.0"}
V={"id":"GHSA-test","summary":"DO_NOT_RENDER_SENTINEL","affected":[
 {"package":{"ecosystem":"npm","name":"a"},"ranges":[{"events":[{"introduced":"0"},{"fixed":"1.1.0"}]}]},
 {"package":{"ecosystem":"npm","name":"other"},"ranges":[{"events":[{"fixed":"99.0.0"}]}]}]}


class Scan(unittest.TestCase):
    def test_dedup_fixed_matching_and_redaction(self):
        report={"results":[{"packages":[{"package":PKG,"vulnerabilities":[V,V]}]}]}
        out=scan.summarize(report,1)
        self.assertEqual(out["unique_package_advisory_pairs"],1)
        self.assertEqual(out["findings"][0]["fixed_version_events"],["1.1.0"])
        self.assertNotIn("DO_NOT_RENDER_SENTINEL",json.dumps(out))

    def test_empty_or_invalid_report_not_clean(self):
        self.assertEqual(scan.summarize({"results":[]},0)["outcome"],"incomplete")
        self.assertEqual(scan.summarize({},0)["outcome"],"incomplete")

    def test_unmapped_coverage_review(self):
        r=scan.summarize({"results":[{"packages":[{"package":{"name":"unknown"}}]}]},0)
        self.assertEqual(r["outcome"],"incomplete")
        self.assertEqual(r["unmapped_entries"],1)

    def test_direct_lock_triage_and_no_exploit_claim(self):
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp);(root/"package-lock.json").write_text('{"packages":{"":{"devDependencies":{"a":"1.0.0"}}}}')
            f=scan.summarize({"results":[{"packages":[{"package":PKG,"vulnerabilities":[V]}]}]},1)["findings"]
            inv={"components":[{"purl":"pkg:npm/a@1.0.0","kinds":["development-lock"],"origins":["package-lock.json"]}]}
            row=scan.triage(root,inv,f)[0]
            self.assertEqual(row["direct_npm_lock_origins"],["package-lock.json"])
            self.assertFalse(row["runtime_exploit_proven"])


if __name__=="__main__":unittest.main()
