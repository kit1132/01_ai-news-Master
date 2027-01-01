"""check-viewer-chips --hook の標準出力は許可・拒否の JSON だけ。

index.html を含む commit / push で「手元のビューア: 合格」が標準出力に
混ざると PreToolUse が JSON を読めず、チップが正しくても push が止まる。

実行: python3 -m unittest discover -s tests -v
"""

from __future__ import annotations

import contextlib
import importlib.util
import io
import json
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "check-viewer-chips.py"
ALLOW = {"permission": "allow"}
DENY_MESSAGE = "チップの検査が不合格のままコミット・push しない。index.html を直してからやり直す。"


def load_checker():
    spec = importlib.util.spec_from_file_location("check_viewer_chips_hook", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


chips = load_checker()


def allow_line() -> str:
    return json.dumps(ALLOW, ensure_ascii=False) + "\n"


def run(raw: str, touches: bool | None = None):
    stdout = io.StringIO()
    stderr = io.StringIO()
    with contextlib.ExitStack() as stack:
        stack.enter_context(patch("sys.stdin", io.StringIO(raw)))
        stack.enter_context(patch("sys.stdout", stdout))
        stack.enter_context(patch("sys.stderr", stderr))
        if touches is not None:
            stack.enter_context(patch.object(chips, "touches_viewer", return_value=touches))
        code = chips.run_hook()
    return code, stdout.getvalue(), stderr.getvalue()


class ViewerChipsHookStdoutTest(unittest.TestCase):
    def test_skips_emit_allow_json_only(self):
        payloads = (
            "",
            "{",
            json.dumps({"tool_input": {"command": "git status"}}),
        )
        for raw in payloads:
            with self.subTest(raw=raw):
                code, out, err = run(raw)
                self.assertEqual(code, 0)
                self.assertEqual(out, allow_line())
                self.assertEqual(err, "")

    def test_passing_push_keeps_the_verdict_off_stdout(self):
        raw = json.dumps({"tool_input": {"command": "git push origin HEAD:main"}})
        code, out, err = run(raw, touches=True)
        self.assertEqual(code, 0)
        self.assertEqual(out, allow_line())
        self.assertIn("手元のビューア: 合格", err)
        self.assertNotIn("合格", out)

    def test_failing_push_blocks_with_deny_json(self):
        raw = json.dumps({"tool_input": {"command": "git push origin HEAD"}})
        with patch.object(chips, "problems", return_value=[".tag が縮んで欠ける"]):
            code, out, err = run(raw, touches=True)
        self.assertEqual(code, 2)
        payload = json.loads(out)
        self.assertEqual(payload["permission"], "deny")
        self.assertIn(DENY_MESSAGE, err)
        self.assertNotIn("permission\": \"allow", out)


if __name__ == "__main__":
    unittest.main()
