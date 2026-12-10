"""Unit tests for the scoring rules in replicate_scores.py.

    python3 -m unittest "6 - Replication Script/test_scoring_rules.py"   (from the study folder)
"""
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import replicate_scores as rs  # noqa: E402


class LandBands(unittest.TestCase):
    def test_band_edges(self):
        cases = [(0.01, 1), (0.499, 1), (0.5, 2), (0.999, 2), (1, 3), (1.999, 3),
                 (2, 4), (4.999, 4), (5, 5), (9.999, 5), (10, 6), (129.17, 6)]
        for acres, pts in cases:
            self.assertEqual(rs.land_points(acres), pts, acres)


class NeedPoints(unittest.TestCase):
    def test_income_edges(self):
        a = rs.AMI
        cases = [(0.30 * a, 6), (0.30 * a + 1, 5), (0.50 * a, 5), (0.50 * a + 1, 4),
                 (0.60 * a, 4), (0.80 * a, 3), (a, 2), (1.20 * a, 1), (1.20 * a + 1, 0)]
        for income, pts in cases:
            self.assertEqual(rs.income_points(income), pts, income)

    def test_income_uses_unrounded_share(self):
        # 51,160 / 102,100 = 50.1% of AMI, just above the 50% limit
        self.assertEqual(rs.income_points(51_160), 4)

    def test_home_value_edges(self):
        cases = [(199_999, 0), (200_000, 1), (299_999, 1), (300_000, 2),
                 (449_999, 2), (450_000, 3), (749_999, 3), (750_000, 4)]
        for value, pts in cases:
            self.assertEqual(rs.home_value_points(value), pts, value)


class Composite(unittest.TestCase):
    def test_maximum_is_100(self):
        self.assertAlmostEqual(rs.composite(46, 15, 10, 6), 100.0)

    def test_minimum_is_0(self):
        self.assertEqual(rs.composite(0, 0, 0, 0), 0.0)

    def test_weights(self):
        self.assertAlmostEqual(rs.composite(46, 0, 0, 0), 35.0)
        self.assertAlmostEqual(rs.composite(0, 15, 0, 0), 30.0)
        self.assertAlmostEqual(rs.composite(0, 0, 10, 0), 25.0)
        self.assertAlmostEqual(rs.composite(0, 0, 0, 6), 10.0)

    def test_weights_sum_to_100(self):
        self.assertEqual(sum(rs.WEIGHTS.values()), 100)


class PublishedTable(unittest.TestCase):
    def test_full_replication(self):
        rebuilt, published, _ = rs.rebuild()
        self.assertEqual(len(rebuilt), 60)
        for n, r in rebuilt.items():
            self.assertAlmostEqual(round(r["composite"], 2), float(published[n]["Composite Index (of 100)"]), places=9)
            self.assertEqual(r["need"], int(published[n]["Regional Housing Need (of 10)"]))
            self.assertEqual(r["land"], int(published[n]["Land Size Points (of 6)"]))


if __name__ == "__main__":
    unittest.main()
