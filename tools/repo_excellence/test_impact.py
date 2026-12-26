#!/usr/bin/env python3
import unittest
import impact


def report(edges, skipped=None):
    return {"schema": 1, "kind": "ash-source-audit", "skipped": skipped or [], "modules": [
        {"file": path, "dependencies": [{"file": d} for d in deps]} for path, deps in edges.items()]}


class Graph(unittest.TestCase):
    def test_reverse_not_forward(self):
        r = impact.affected(report({"a": ["base"], "base": [], "b": ["a"], "c": ["b"]}), ["a"], 1)
        self.assertEqual(r["candidate_paths"], ["a", "b"])
        self.assertEqual(r["beyond_depth"], ["c"])
        self.assertTrue(r["full_required"])

    def test_cycle_deduplication(self):
        r = impact.affected(report({"a": ["b"], "b": ["a"]}), ["a"], 2)
        self.assertEqual(r["candidate_paths"], ["a", "b"])
        self.assertFalse(r["full_required"])

    def test_deleted_module_forces_full(self):
        r = impact.affected(report({"a": []}), ["src/js/x/9999_missing.js"], 2)
        self.assertTrue(r["full_required"])
        self.assertEqual(r["unknown_changed_js"], ["src/js/x/9999_missing.js"])


if __name__ == "__main__":
    unittest.main()
