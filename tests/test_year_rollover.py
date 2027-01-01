"""2027 年のファイル名でも更新タグ検査が動くことを固定する。

公開日の読み取りが 2026 年で止まると、2027 年のダイジェストは
ROLLOUT より前と同じ扱いになり、タグが無くても commit が通る。

実行: python3 -m unittest discover -s tests -v
"""

from __future__ import annotations

import importlib.util
import tempfile
import unittest
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "check-update-tags.py"

VALID = """## 今日のハイライト

### 1. [新機能] 追加した — 使える

## 分野

- [新機能] 本文
"""

INVALID = """## 分野

- タグの無い行
"""


def load_checker():
    spec = importlib.util.spec_from_file_location("check_update_tags_year", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


tags = load_checker()


class YearRolloverTest(unittest.TestCase):
    def test_published_date_reads_2027_digest_and_daily_names(self):
        self.assertEqual(
            tags.published_date(Path("digests/2027/01/ai-news-2027-01-01.md")),
            date(2027, 1, 1),
        )
        self.assertEqual(
            tags.published_date(Path("daily/2027/ai-news-daily-2027-01-01.md")),
            date(2027, 1, 1),
        )

    def test_2027_digest_is_still_checked(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "ai-news-2027-01-01.md"
            path.write_text(VALID, encoding="utf-8")
            self.assertEqual(tags.check_file(path), [])

            path.write_text(INVALID, encoding="utf-8")
            self.assertEqual(
                tags.check_file(path),
                ["3: 項目の行頭に [タグ] が無い"],
            )


if __name__ == "__main__":
    unittest.main()
