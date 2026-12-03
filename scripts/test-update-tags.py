#!/usr/bin/env python3
"""更新タグ検査の契約を固定する。

output-style.md の11語・優先順・従量の例外と、対象外の行
（ハイライト参照、URL だけ、注目スケジュール等）を
check-update-tags.py が落とさず、壊れた行だけを落とす。
"""

from __future__ import annotations

import importlib.util
import io
import json
import sys
import tempfile
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "check-update-tags.py"

spec = importlib.util.spec_from_file_location("check_update_tags", SCRIPT)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

failures: list[str] = []


def check(name: str, got, want) -> None:
    if got == want:
        print(f"ok   {name}")
        return
    failures.append(name)
    print(f"FAIL {name}\n  got  {got!r}\n  want {want!r}", file=sys.stderr)


def test_tag_order() -> None:
    for token in ("廃止", "破壊的変更", "セキュリティ", "料金", "新機能", "仕様", "予定", "動向", "版更新", "据え置き", "観測"):
        check(f"単体 {token}", mod.tag_error(token), None)
    check("従量の例外 料金+破壊的変更", mod.tag_error("料金+破壊的変更"), None)
    check("優先順どおり 破壊的変更+新機能", mod.tag_error("破壊的変更+新機能"), None)
    check("優先順どおり 料金+新機能", mod.tag_error("料金+新機能"), None)
    check("副が主より上", mod.tag_error("新機能+破壊的変更"), "副は主より優先順が下")
    check("同じ語の重複", mod.tag_error("新機能+新機能"), "副は主より優先順が下")
    check("3語", mod.tag_error("廃止+新機能+料金"), "主は1語、副は1語まで")
    check("11語以外", mod.tag_error("未知"), "11語以外")
    check("空の副", mod.tag_error("新機能+"), "11語以外")


def test_digest_accepts_real_shapes() -> None:
    text = "\n".join(
        [
            "## 今日のハイライト",
            "",
            "### 1. [新機能] タイトル — 含意",
            "### 2. [料金+新機能] もう一つ — 含意",
            "",
            "## 本文",
            "- [破壊的変更+新機能] 見出し — 本文",
            "  - 子行の [未知] は見ない",
            "- [版更新] 刻み",
            "- [据え置き] 変化なし",
            "- [観測] 到達不能",
            "- （ハイライト1参照）",
            "- （ハイライト参照）",
            "- （ハイライト１参照）",
            "- https://example.com/only",
            "- 直近の期限は明日",
            "",
            "## 注目スケジュール",
            "- **12/7** タグが無くても対象外",
            "",
            "## 採録を見送った案件",
            "- タグなし",
            "",
            "## 改善メモ",
            "- タグなし",
        ]
    )
    check("ダイジェストの正規形", mod.check_text(text, "digest"), [])


def test_digest_reports_line_numbers() -> None:
    text = "\n".join(
        [
            "## 今日のハイライト",
            "",
            "### 1. [新機能+破壊的変更] 逆順 — 含意",
            "### 1. [新機能] ハイフン - 含意",
            "",
            "## 本文",
            "- タグなし",
            "- [未知] 見出し",
            "- [廃止+新機能+料金] 三つ",
            "- https://example.com 注記",
        ]
    )
    check(
        "壊れた行の番号",
        mod.check_text(text, "digest"),
        [
            "3: [新機能+破壊的変更] 副は主より優先順が下",
            "4: ハイライトは「### N. [タグ] タイトル — 含意」",
            "7: 項目の行頭に [タグ] が無い",
            "8: [未知] 11語以外",
            "9: [廃止+新機能+料金] 主は1語、副は1語まで",
            "10: 項目の行頭に [タグ] が無い",
        ],
    )


def test_daily_only_checks_two_sections() -> None:
    text = "\n".join(
        [
            "## 今日のハイライト",
            "",
            "### 1. [新機能] タイトル — 含意",
            "",
            "## その他",
            "- タグが無い行",
            "",
            "## カテゴリ別まとめ",
            "- [料金+破壊的変更] **見出し** — 本文",
            "- （ハイライト1参照）",
            "- https://example.com/a",
            "- 直近の期限は明日",
            "- [新機能] 太字が無い — 本文",
        ]
    )
    check(
        "日次はハイライトとカテゴリだけ",
        mod.check_text(text, "daily"),
        ["13: カテゴリ行は「- [タグ] **見出し** — 本文」"],
    )


def test_rollout_and_missing_file() -> None:
    with tempfile.TemporaryDirectory() as raw:
        tmp = Path(raw)
        old = tmp / "ai-news-2026-09-23.md"
        old.write_text("- タグなし\n", encoding="utf-8")
        check("ロールアウト前日は見ない", mod.check_file(old), [])

        first = tmp / "ai-news-2026-09-24.md"
        first.write_text("## 本文\n- タグなし\n", encoding="utf-8")
        check(
            "ロールアウト当日は見る",
            mod.check_file(first),
            ["2: 項目の行頭に [タグ] が無い"],
        )

        daily = tmp / "ai-news-daily-2026-12-03.md"
        daily.write_text(
            "## 今日のハイライト\n\n### 1. [新機能] タイトル — 含意\n",
            encoding="utf-8",
        )
        check("日次ファイル", mod.kind_of(daily), "daily")
        check("日次ファイルは合格", mod.check_file(daily), [])

    missing = Path(tempfile.gettempdir()) / "ai-news-2026-12-03-missing.md"
    if missing.exists():
        missing.unlink()
    check("無いファイル", mod.check_file(missing), [f"ファイルが無い: {missing}"])
    check("ニュース以外", mod.is_news_file(Path("README.md")), False)
    check("ダイジェスト名", mod.is_news_file(Path("ai-news-2026-12-03.md")), True)


def test_hook_targets() -> None:
    with patch.object(mod, "git_lines", return_value=["digests/2026/12/ai-news-2026-12-03.md", "README.md"]):
        got = [path.as_posix() for path in mod.hook_targets("git commit -m x")]
    check("commit はステージしたニュースだけ", got, ["digests/2026/12/ai-news-2026-12-03.md"])

    with patch.object(
        mod,
        "git_lines",
        side_effect=[[], ["digests/2026/12/ai-news-2026-12-03.md", "index.html"]],
    ):
        got = [path.as_posix() for path in mod.hook_targets("git push origin HEAD")]
    check("push は origin/main が空なら HEAD~1", got, ["digests/2026/12/ai-news-2026-12-03.md"])

    with patch.object(
        mod,
        "git_lines",
        return_value=[
            "M  digests/2026/12/ai-news-2026-12-03.md",
            "R  old.md -> digests/2026/12/ai-news-2026-12-04.md",
            "M  README.md",
        ],
    ):
        got = [path.as_posix() for path in mod.hook_targets("git commit --all")]
    check(
        "commit -a は改名後のパス",
        got,
        [
            "digests/2026/12/ai-news-2026-12-03.md",
            "digests/2026/12/ai-news-2026-12-04.md",
        ],
    )


def test_ci_since() -> None:
    with patch.object(mod, "git_lines", return_value=[]) as git:
        mod.ci_targets("0000000000000000000000000000000000000000")
        check("初回 push は HEAD~1", git.call_args.args[0], ["diff", "--name-only", "HEAD~1", "HEAD"])
    with patch.object(mod, "git_lines", return_value=[]) as git:
        mod.ci_targets("abc123")
        check("通常の push は before", git.call_args.args[0], ["diff", "--name-only", "abc123", "HEAD"])


def hook(raw: str, files: list[str] | None = None) -> tuple[int, str, str]:
    out = io.StringIO()
    err = io.StringIO()
    with patch.object(mod, "git_lines", return_value=files or []):
        with patch.object(mod.sys, "stdin", io.StringIO(raw)):
            with redirect_stdout(out), redirect_stderr(err):
                code = mod.run_hook()
    return code, out.getvalue(), err.getvalue()


def test_hook_exit_codes() -> None:
    code, out, _err = hook("")
    check("空の入力は通す", (code, out), (0, ""))
    code, out, _err = hook("not-json")
    check("JSON 以外は通す", (code, out), (0, ""))
    code, out, _err = hook(json.dumps({"tool_input": {"command": "ls"}}))
    check("git 以外は通す", (code, out), (0, ""))

    with tempfile.TemporaryDirectory() as raw:
        good = Path(raw) / "ai-news-2026-12-03.md"
        good.write_text("## 本文\n- [新機能] 見出し\n", encoding="utf-8")
        bad = Path(raw) / "ai-news-2026-12-04.md"
        bad.write_text("## 本文\n- タグなし\n", encoding="utf-8")
        payload = json.dumps({"tool_input": {"cmd": "git commit -m x"}})
        code, out, err = hook(payload, [str(good)])
        check("合格ファイルの commit は 0", (code, out), (0, ""))
        check("合格時の文言は標準出力に出ない", "検査対象" not in out and "合格" not in out, True)
        check("合格時の文言は標準エラー", "合格" in err, True)
        code, out, err = hook(payload, [str(bad)])
        check("不合格ファイルの commit は 2", (code, out), (2, ""))
        check("止め文は標準エラー", "不一致のままコミット・push しない" in err, True)


def test_main_exit_codes() -> None:
    with redirect_stderr(io.StringIO()):
        code = mod.main([])
    check("引数なしは 1", code, 1)
    with tempfile.TemporaryDirectory() as raw:
        old = Path(raw) / "ai-news-2026-09-23.md"
        old.write_text("- タグなし\n", encoding="utf-8")
        with redirect_stdout(io.StringIO()):
            code = mod.main([str(old)])
        check("対象が無いときは 0", code, 0)
        bad = Path(raw) / "ai-news-2026-12-03.md"
        bad.write_text("## 本文\n- タグなし\n", encoding="utf-8")
        with redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
            code = mod.main([str(bad)])
        check("不合格ファイルは 1", code, 1)


def main() -> int:
    test_tag_order()
    test_digest_accepts_real_shapes()
    test_digest_reports_line_numbers()
    test_daily_only_checks_two_sections()
    test_rollout_and_missing_file()
    test_hook_targets()
    test_ci_since()
    test_hook_exit_codes()
    test_main_exit_codes()
    if failures:
        print(f"{len(failures)} 件失敗", file=sys.stderr)
        return 1
    print("合格")
    return 0


if __name__ == "__main__":
    sys.exit(main())
