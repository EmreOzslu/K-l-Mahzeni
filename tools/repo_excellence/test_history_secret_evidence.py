#!/usr/bin/env python3
import json
import unittest
from pathlib import Path
import tempfile
from unittest.mock import patch

import history_secret_evidence as h


class Evidence(unittest.TestCase):
    def test_only_safe_aggregate_fields(self):
        sample=[{"RuleID":"generic-api-key","File":"src/auth.js","StartLine":4,"Commit":"a"*40,
                 "Secret":"SENSITIVE_SENTINEL","Match":"SENSITIVE_SENTINEL","Message":"secret commit",
                 "Description":"secret desc","Author":"secret author","Email":"secret@example.invalid","Fingerprint":"secret fingerprint"}]
        text=json.dumps(h.summarize(sample))
        for value in ("SENSITIVE_SENTINEL","secret commit","secret desc","secret author","secret@example.invalid","secret fingerprint"):
            self.assertNotIn(value,text)
        self.assertIn("generic-api-key",text)
        self.assertIn("src/auth.js",text)

    def test_occurrences_grouped(self):
        rows=[{"RuleID":"x","File":"file","Commit":a*40,"StartLine":1} for a in ("a","b")]
        r=h.summarize(rows)
        self.assertEqual(r["finding_occurrences"],2)
        self.assertEqual(r["unique_rule_path_groups"],1)
        self.assertEqual(r["distinct_reported_commits"],2)

    def test_unsafe_location_hidden(self):
        for p in ("/tmp/file","../private","bad\npath"):
            self.assertEqual(h.safe_location(p),"unreported_path")

    def test_invalid_report_not_clean(self):
        with self.assertRaisesRegex(ValueError,"invalid_gitleaks_report"):
            h.summarize({"findings":[]})

    def test_coverage_distinguishes_shallow_and_scope(self):
        with patch.object(h,"git",side_effect=["a"*40,"true","100","15"]):
            r=h.coverage(Path("."),"a"*40,"high_risk")
        self.assertFalse(r["full_reachable_path_history"])
        self.assertFalse(r["all_repository_paths_covered"])
        self.assertEqual(r["selected_path_history_commits"],15)


if __name__=="__main__":unittest.main()
