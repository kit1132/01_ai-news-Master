"""--hook の標準出力は許可・拒否の JSON だけ。

2026-12-14 の修正。検査の文言が標準出力に混ざると PreToolUse が
JSON を読めず、タグが正しくても commit / push が止まる。
不合格は終了コード 2 と拒否 JSON。検査の文言は標準エラーに残す。

実行: python3 -m unittest discover -s tests -v
"""

from __future__ import annotations

import contextlib
import importlib.util
import io
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "check-update-tags.py"
MESSAGE = "不一致のままコミット・push しない。対象行を直してからやり直す。"
ALLOW = {"permission": "allow"}

VALID = """## 今日のハイライト

### 1. [新機能] 追加した — 使える

## 分野

- [新機能] 本文
"""

INVALID = """## 今日のハイライト

### 1. [新機能+セキュリティ] 追加した — 壊れる

## 分野

- [新機能+セキュリティ] 本文
"""


def load_checker():
    spec = importlib.util.spec_from_file_location("check_update_tags_hook", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


tags = load_checker()


def allow_line() -> str:
    return json.dumps(ALLOW, ensure_ascii=False) + "\n"


def deny_line() -> str:
    return (
        json.dumps(
            {
                "permission": "deny",
                "user_message": MESSAGE,
                "agent_message": MESSAGE,
            },
            ensure_ascii=False,
        )
        + "\n"
    )


def run(raw: str, targets: list[Path] | None = None):
    stdout = io.StringIO()
    stderr = io.StringIO()
    with contextlib.ExitStack() as stack:
        stack.enter_context(patch("sys.stdin", io.StringIO(raw)))
        stack.enter_context(patch("sys.stdout", stdout))
        stack.enter_context(patch("sys.stderr", stderr))
        if targets is not None:
            stack.enter_context(patch.object(tags, "hook_targets", return_value=targets))
        code = tags.run_hook()
    return code, stdout.getvalue(), stderr.getvalue()


class HookStdoutTest(unittest.TestCase):
    def test_skips_emit_allow_json_only(self):
        payloads = (
            "",
            " \n\t",
            "{",
            "{}",
            json.dumps({"tool_input": {}}),
            json.dumps({"tool_input": {"command": "git status"}}),
            json.dumps({"tool_input": {"command": "mygit commit"}}),
            json.dumps({"tool_input": {"cmd": "npm test"}}),
            json.dumps({"tool_input": {"command": ["git", "commit"]}}),
        )
        for raw in payloads:
            with self.subTest(raw=raw):
                code, out, err = run(raw)
                self.assertEqual(code, 0)
                self.assertEqual(out, allow_line())
                self.assertEqual(err, "")

    def test_passing_commit_and_push_keep_the_verdict_off_stdout(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "ai-news-2026-12-15.md"
            path.write_text(VALID, encoding="utf-8")
            commands = (
                {"command": "git commit -m 'digest'"},
                {"command": "git push origin HEAD:main"},
                {"cmd": "git commit -m 'via cmd'"},
            )
            for tool_input in commands:
                with self.subTest(tool_input=tool_input):
                    raw = json.dumps({"tool_input": tool_input})
                    code, out, err = run(raw, [path])
                    self.assertEqual(code, 0)
                    self.assertEqual(out, allow_line())
                    self.assertIn(f"{path}: 合格", err)
                    self.assertNotIn("合格", out)

    def test_no_news_files_still_emits_allow_json(self):
        raw = json.dumps({"tool_input": {"command": "git commit -m x"}})
        code, out, err = run(raw, [])
        self.assertEqual(code, 0)
        self.assertEqual(out, allow_line())
        self.assertIn("検査対象の日次・ダイジェストは無い", err)
        self.assertNotIn("検査対象", out)

    def test_failing_commit_blocks_with_deny_json(self):
        with tempfile.TemporaryDirectory() as tmp:
            good = Path(tmp) / "ai-news-2026-12-15.md"
            bad = Path(tmp) / "ai-news-2026-12-16.md"
            good.write_text(VALID, encoding="utf-8")
            bad.write_text(INVALID, encoding="utf-8")
            raw = json.dumps({"tool_input": {"command": "git commit -m x"}})
            code, out, err = run(raw, [good, bad])
        self.assertEqual(code, 2)
        self.assertEqual(out, deny_line())
        self.assertIn(MESSAGE, err)
        self.assertIn("副は主より優先順が下", err)
        self.assertIn(f"{good}: 合格", err)
        self.assertNotIn("合格", out)
        self.assertNotIn("permission\": \"allow", out)

    def test_cli_hook_allow_is_one_json_line(self):
        proc = subprocess.run(
            [sys.executable, "scripts/check-update-tags.py", "--hook"],
            input=json.dumps({"tool_input": {"command": "ls"}}),
            text=True,
            capture_output=True,
            cwd=ROOT,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        self.assertEqual(proc.stdout, allow_line())
        self.assertEqual(proc.stderr, "")


CHIPS = ROOT / "scripts" / "check-viewer-chips.py"


def load_chips():
    spec = importlib.util.spec_from_file_location("check_viewer_chips_hook", CHIPS)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


chips = load_chips()


def run_chips(raw: str, viewer_hit: bool = False):
    stdout = io.StringIO()
    stderr = io.StringIO()
    with contextlib.ExitStack() as stack:
        stack.enter_context(patch("sys.stdin", io.StringIO(raw)))
        stack.enter_context(patch("sys.stdout", stdout))
        stack.enter_context(patch("sys.stderr", stderr))
        stack.enter_context(patch.object(chips, "touches_viewer", return_value=viewer_hit))
        code = chips.run_hook()
    return code, stdout.getvalue(), stderr.getvalue()


class ViewerChipsHookStdoutTest(unittest.TestCase):
    def test_skip_emits_allow_json_only(self):
        raw = json.dumps({"tool_input": {"command": "git status"}})
        code, out, err = run_chips(raw)
        self.assertEqual(code, 0)
        self.assertEqual(out, allow_line())
        self.assertEqual(err, "")

    def test_passing_push_keeps_合格_off_stdout(self):
        raw = json.dumps({"tool_input": {"command": "git push origin HEAD"}})
        code, out, err = run_chips(raw, viewer_hit=True)
        self.assertEqual(code, 0)
        self.assertEqual(out, allow_line())
        self.assertIn("合格", err)
        self.assertNotIn("合格", out)


if __name__ == "__main__":
    unittest.main()

