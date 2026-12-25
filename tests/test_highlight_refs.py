"""ハイライト4・5の参照行は、更新タグが無くても合格にする。

2026-12-24 にハイライト上限が5件になった。2026-12-25 の日次は
「（ハイライト4参照）」「（ハイライト5参照）」を使っている。
参照行の除外が1〜3だけだと、タグの無い参照行で commit が止まる。

実行: python3 -m unittest discover -s tests -v
"""

from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "check-update-tags.py"


def load_checker():
    spec = importlib.util.spec_from_file_location("check_update_tags_hl", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


tags = load_checker()

DAILY = """## 今日のハイライト

### 4. [新機能] 音声生成 — 別のツールが要らない
### 5. [新機能] 重み公開 — 自社の環境で動かせる

## カテゴリ別まとめ

- **音声生成**（ハイライト4参照）
- **重み公開**（ハイライト5参照）
- **重み公開の別表記**（ハイライト５参照）
"""

DIGEST = """## 今日のハイライト

### 4. [新機能] 音声生成 — 別のツールが要らない
### 5. [新機能] 重み公開 — 自社の環境で動かせる

## OpenAI / Codex / ChatGPT

- ChatGPT の音声生成（ハイライト4参照）
- GLM の重み公開（ハイライト5参照）
"""


class HighlightRefTest(unittest.TestCase):
    def test_daily_accepts_highlight_4_and_5_refs(self):
        self.assertEqual(tags.check_text(DAILY, "daily"), [])

    def test_digest_accepts_highlight_4_and_5_refs(self):
        self.assertEqual(tags.check_text(DIGEST, "digest"), [])

    def test_untagged_daily_line_without_a_ref_still_fails(self):
        text = """## カテゴリ別まとめ

- **音声生成** — 参照ではない
"""
        self.assertEqual(
            tags.check_text(text, "daily"),
            ["3: カテゴリ行は「- [タグ] **見出し** — 本文」"],
        )

    def test_untagged_digest_line_without_a_ref_still_fails(self):
        text = """## OpenAI / Codex / ChatGPT

- ChatGPT の音声生成
"""
        self.assertEqual(
            tags.check_text(text, "digest"),
            ["3: 項目の行頭に [タグ] が無い"],
        )


if __name__ == "__main__":
    unittest.main()
