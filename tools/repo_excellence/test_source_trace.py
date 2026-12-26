#!/usr/bin/env python3
import unittest
import source_trace as st


class Trace(unittest.TestCase):
    def test_equal_lines(self):
        self.assertEqual(st.line_ranges("x\ny", "z\ny"), [
            {"generated": [1, 2], "source": [1, 2], "precision": "line"}])

    def test_multiline_replacement(self):
        ranges = st.line_ranges("a\ncatch\n{}\nz", "a\ncatch(e){}\nz")
        index = {"modules": [{"path": "src/js/x/42_test.js", "html": [10, 12], "ranges": ranges}]}
        self.assertEqual(st.locate(index, 10)["source_line"], 1)
        self.assertEqual(st.locate(index, 11)["source_range"], [2, 3])
        self.assertEqual(st.locate(index, 11)["precision"], "approximate")
        self.assertEqual(st.locate(index, 12)["source_line"], 4)
        self.assertEqual(st.locate(index, 13)["outcome"], "outside_game_js")

    def test_second_module_boundary(self):
        ranges = st.line_ranges("a", "a")
        index = {"modules": [{"path": "x", "html": [3, 3], "ranges": ranges},
                             {"path": "y", "html": [4, 4], "ranges": ranges}]}
        self.assertEqual(st.locate(index, 4)["path"], "y")


if __name__ == "__main__":
    unittest.main()
