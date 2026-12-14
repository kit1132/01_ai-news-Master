"""逆順を許す更新タグは3組だけ。

2026-12-14 の変更。従量の既定オン（料金+破壊的変更）に加え、
既定オンで入るだけ（新機能+破壊的変更）と導入価格（新機能+料金）を許す。
隣の逆順は不合格のままにする。

実行: python3 -m unittest discover -s tests -v
"""

from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "check-update-tags.py"


def load_checker():
    spec = importlib.util.spec_from_file_location("check_update_tags", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


tags = load_checker()


class AllowedInversionTest(unittest.TestCase):
    def test_allowlist_is_exactly_the_three_pairs(self):
        self.assertEqual(
            tags.ALLOWED_INVERSION,
            {
                ("新機能", "破壊的変更"),
                ("新機能", "料金"),
                ("料金", "破壊的変更"),
            },
        )

    def test_three_inversions_pass_and_neighbors_fail(self):
        allowed = (
            "新機能+破壊的変更",
            "新機能+料金",
            "料金+破壊的変更",
            # 優先順どおりの組は、許可リストが無くても通る。
            "破壊的変更+新機能",
            "料金+新機能",
            "セキュリティ+新機能",
            "新機能+仕様",
        )
        rejected = (
            "新機能+セキュリティ",
            "新機能+廃止",
            "料金+セキュリティ",
            "料金+廃止",
            "破壊的変更+廃止",
            "仕様+新機能",
            "仕様+料金",
        )
        for token in allowed:
            with self.subTest(token=token):
                self.assertIsNone(tags.tag_error(token))
        for token in rejected:
            with self.subTest(token=token):
                self.assertEqual(tags.tag_error(token), "副は主より優先順が下")

    def test_digest_accepts_the_three_inversions(self):
        text = """## 今日のハイライト

### 1. [新機能+破壊的変更] 既定オン — 入るだけで壊れる
### 2. [新機能+料金] 導入価格 — 新しい単価
### 3. [料金+破壊的変更] 従量の既定オン — 課金が始まる

## 分野

- [新機能+破壊的変更] 既定オンで入る
- [新機能+料金] 導入価格
- [料金+破壊的変更] 従量の既定オン
"""
        self.assertEqual(tags.check_text(text, "digest"), [])

    def test_digest_rejects_a_nearby_inversion_on_its_line(self):
        text = """## 分野

- [新機能+セキュリティ] 許されない逆順
"""
        self.assertEqual(
            tags.check_text(text, "digest"),
            ["3: [新機能+セキュリティ] 副は主より優先順が下"],
        )

    def test_daily_category_accepts_introduction_price(self):
        text = """## カテゴリ別まとめ

- [新機能+料金] **導入価格** — 本文
"""
        self.assertEqual(tags.check_text(text, "daily"), [])


if __name__ == "__main__":
    unittest.main()
