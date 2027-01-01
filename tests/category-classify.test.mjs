// カテゴリ別ページの振り分け（extractCategoryDay / catClassifySlugs）を検査する。
// 実行: node --test tests/*.test.mjs
// 2026-10-20: Cursor の PR #14・#15・#18・#20・#21・#22 の実例をまとめた。
// 方針は「同点は2カテゴリまで両方に出す」（kit 決定）。
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
const { extractCategoryDay, catClassifySlugs, catHeadingSlugs, catHeadingTarget } = Function(
  `${script}\nreturn { extractCategoryDay, catClassifySlugs, catHeadingSlugs, catHeadingTarget };`,
)();

// 抽出結果から、項目とハイライトの見出し（太字か ### の題）を取り出す
function titles(day) {
  if (!day) return [];
  const item = day.items.map((md) => (md.match(/\*\*([^*]+)\*\*/) || [])[1] || md.slice(0, 40));
  const hl = day.highlights.map((md) => (md.match(/^###\s*\d+\.\s*(?:\[[^\]]*\]\s*)?(.+?)\s+—/m) || [])[1] || md.slice(0, 40));
  return [...item, ...hl];
}
const has = (md, slug, title) => titles(extractCategoryDay(md, slug)).some((t) => t.includes(title));

// --- 語の一致（単語の途中に当てない） ---
test('英字の語は単語の途中に当てない', () => {
  assert.ok(!catClassifySlugs('DeepSeek-V4ForCausalLM の重みを公開').includes('cursor'), 'ForCausalLM を Orca と読んだ');
  assert.ok(!catClassifySlugs('研究者の curiosity を測る').includes('apple'), 'curiosity を iOS と読んだ');
  assert.ok(!catClassifySlugs('MiniMaxAI が M3.1 を公開').includes('cursor'), 'MiniMaxAI を xAI と読んだ');
});

test('英字の語は単語の頭なら当たる', () => {
  assert.deepEqual(catClassifySlugs('Orca v1.4.230 を出した'), ['cursor']);
  assert.deepEqual(catClassifySlugs('iOS 27 の新機能'), ['apple']);
  assert.deepEqual(catClassifySlugs('AgentsView が履歴を集める'), ['cursor']);
});

// --- 同点の扱い（2カテゴリまで） ---
test('同点が2カテゴリなら両方を返す', () => {
  assert.deepEqual(catClassifySlugs('Copilot Studio の GA 期日。GitHub Copilot ハーネスは未反映').sort(), ['github-copilot', 'studio']);
});

test('同点が3カテゴリ以上なら空。見出しのカテゴリが分かれば、それと重なるものに絞る', () => {
  const runtime = 'Cowork・Copilot Code・Copilot Studio で作ったアプリを M365 テナント内で動かす。設定は管理センター。';
  assert.deepEqual(catClassifySlugs(runtime), []);
  assert.deepEqual(catClassifySlugs(runtime, ['m365-copilot', 'studio']).sort(), ['m365-copilot', 'studio']);
});

test('最高点が1つなら、そのカテゴリだけ（Claude 遮断の記事を OpenAI へ出さない）', () => {
  assert.deepEqual(catClassifySlugs('Anthropic が OpenAI 社員の Claude 利用を遮断した'), ['claude']);
});

// --- #14: 同点で全カテゴリから消える ---
const HL1 = `### 1. [破壊的変更] GitHub が Copilot Business / Enterprise の未設定機能を 10/22 から既定ポリシーに従わせる — 前提が崩れる

**要点**: 明示的に設定していない GA 機能を 10/22 から既定ポリシーに従わせる。

- 対象: Copilot Code Review のポリシー、MCP サーバーのポリシー
- https://github.blog/changelog/2026-09-24-default-enablement-of-copilot-features-for-copilot-business-and-enterprise
`;
const DAY0926 = `# AI News Daily Summary — 2026-09-26

## 今日のハイライト

${HL1}

## カテゴリ別まとめ

### Microsoft 365 Copilot / Copilot Studio

- [新機能] **Copilot Managed Runtime の Public Preview** — Cowork・Copilot Code・Copilot Studio で作ったアプリを M365 テナント内で動かす。設定は管理センター。
- [予定] **Copilot Studio の9月 GA 期日（残り4日）** — GitHub Copilot ハーネスの GA は未反映。

### GitHub Copilot / GitHub

- [新機能] **Copilot for Slack** — 会話の途中でモデルを切り替えられる。
`;

test('#14: 同点のハイライトと項目が、該当カテゴリから消えない', () => {
  assert.ok(has(DAY0926, 'github-copilot', 'GitHub が Copilot Business'), 'HL1 が GitHub Copilot に無い');
  assert.ok(has(DAY0926, 'studio', 'Copilot Managed Runtime'), 'Runtime が Studio に無い');
  assert.ok(has(DAY0926, 'm365-copilot', 'Copilot Managed Runtime'), 'Runtime が M365 Copilot に無い');
  assert.ok(has(DAY0926, 'studio', 'Copilot Studio の9月 GA 期日'), 'GA 期日が Studio に無い');
  assert.ok(!has(DAY0926, 'm365-admin', 'Copilot Managed Runtime'), '見出しに無い M365 管理へ漏れた');
});

// --- #15: 複合見出しの下で語の無い項目が消える ---
const MIXED = `## カテゴリ別まとめ

### Microsoft 365 Copilot / Copilot Studio / Power Platform

- [新機能] **Power Pages の Modern List** — Microsoft が Power Pages の Modern List を GA にし、新規サイトの既定のリスト表示にした（9/23）。
- [新機能] **Copilot Studio の Hooks（preview）** — メーカーが、GitHub Copilot ハーネスのセッション開始でワークフローを走らせられる。
- [予定] **OneDrive の Prompt Gallery** — Microsoft が Roadmap 571308 で、OneDrive の Copilot にプロンプト集が入ると起票した。
`;

test('#15: 複合見出しの下で語の無い項目は、見出しのカテゴリへ戻す', () => {
  assert.deepEqual(catHeadingSlugs('Microsoft 365 Copilot / Copilot Studio / Power Platform').sort(), ['m365-copilot', 'studio']);
  assert.ok(has(MIXED, 'studio', 'Power Pages の Modern List'));
  assert.ok(has(MIXED, 'm365-copilot', 'OneDrive の Prompt Gallery'));
  assert.ok(has(MIXED, 'studio', 'Copilot Studio の Hooks'));
  assert.ok(!has(MIXED, 'claude', 'Power Pages'), '無関係なカテゴリへ漏れた');
});

// --- #18: 1カテゴリ専用の「その他」見出しの下にある、別カテゴリの項目 ---
const DAY1006 = `# AI News Daily Summary — 2026-10-06

## カテゴリ別まとめ

### Cursor / AWS / その他エージェント

- [新機能] **Strands Decider 2B** — AWS が文章を生成せず選択だけ返す 2B モデルを公開した。
- [新機能] **Pi 1.0** — Earendil がターミナル型エージェント Pi の安定版を出し、MCP にネイティブ対応した。Anthropic モデル向けのキャッシュ温めもある。
- [予定] **Reflection AI のオープンウェイトモデル** — Nvidia が出資する Reflection AI が初のオープンウェイトモデルを近く公開すると報じられた。Hugging Face に該当リポジトリは見つからない。

### Claude / Anthropic

- [新機能] **Models API の line フィールド** — Anthropic がモデル系統を返すようになった。
`;

test('#18: 「その他」見出しの下で別カテゴリに一意に当たる項目は、そのカテゴリにも出す', () => {
  for (const t of ['Strands Decider 2B', 'Pi 1.0', 'Reflection AI']) assert.ok(has(DAY1006, 'cursor', t), `${t} が Cursor に無い`);
  assert.ok(has(DAY1006, 'open-weight', 'Reflection AI'), 'Reflection AI がオープンウェイトに無い');
  assert.ok(!has(DAY1006, 'open-weight', 'Strands Decider 2B'));
  assert.ok(!has(DAY1006, 'mcp', 'Pi 1.0'), '同点の Pi を MCP へ出した（一意でなければ出さない）');
  assert.ok(!has(DAY1006, 'claude', 'Reflection AI'));
});

// --- #20〜#22: 「その他エージェント」見出しと、足りない語 ---
const DAY1016 = `# AI News Daily Summary — 2026-10-16

## カテゴリ別まとめ

### OpenAI / Google / その他エージェント

- [新機能] **TypeSafe AI \`jev-1.14.0\`** — TypeSafe AI が 10/14 に Jev の新版を \`jev-preview\` で出した。
- [観測] **Orca \`v1.4.225\` のリリースが GitHub から消えた** — Stably AI の GitHub からタグが消えた。
`;
const DAY1017 = `# AI News Daily Summary — 2026-10-17

## カテゴリ別まとめ

### その他エージェント / 開発ツール

- [新機能] **OpenRouter Armor（ベータ）** — OpenRouter が 10/16 に、エージェントの操作を別の AI で事前に検査する機能をベータ公開した。同日に Perplexity もサンドボックス SPACE をオープンソース化した。
- [版更新] **Orca \`v1.4.227\`** — Stably AI が 10/16 に Orca を GitHub に出した。
`;
const DAY1018 = `# AI News Daily Summary — 2026-10-18

## カテゴリ別まとめ

### その他エージェント / 開発ツール

- [新機能] **Cursor cloud agent の Environments API（ベータ）** — Cursor が cloud agent の実行環境を API で作れるようにした。
- [新機能] **AgentsView** — GIGAZINE が紹介した OSS の AgentsView は、Claude Code・Codex・Cursor・Copilot・Gemini などのローカル履歴を集める。
`;

test('#20: TypeSafe と Orca が Cursor に出る', () => {
  assert.ok(has(DAY1016, 'cursor', 'TypeSafe AI'));
  assert.ok(has(DAY1016, 'cursor', 'Orca'));
});
test('#21: 「その他エージェント / 開発ツール」の OpenRouter と Orca が Cursor に出る', () => {
  assert.ok(has(DAY1017, 'cursor', 'OpenRouter Armor'));
  assert.ok(has(DAY1017, 'cursor', 'Orca'));
});
test('#22: AgentsView が Cursor に出て、同点の多い他カテゴリへは出ない', () => {
  assert.ok(has(DAY1018, 'cursor', 'AgentsView'));
  assert.ok(has(DAY1018, 'cursor', 'Environments API'));
  for (const s of ['claude', 'openai', 'google']) assert.ok(!has(DAY1018, s, 'AgentsView'), `AgentsView が ${s} へ漏れた`);
});

// --- 実データ（手元に 05_ai-news-daily があるときだけ。CI ではスキップ） ---
const DAILY = join(ROOT, '..', '05_ai-news-daily', 'daily', '2026');
const real = (d) => readFileSync(join(DAILY, `ai-news-daily-2026-${d}.md`), 'utf8');
const realCases = [
  ['09-26', 'github-copilot', 'GitHub'],
  ['09-29', 'studio', 'Power Pages'],
  ['10-06', 'open-weight', 'Reflection AI'],
  ['10-16', 'cursor', 'Orca'],
  ['10-17', 'cursor', 'OpenRouter'],
  ['10-18', 'cursor', 'AgentsView'],
];
for (const [d, slug, word] of realCases) {
  test(`実データ ${d}: ${slug} に「${word}」が出る`, { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
    const got = titles(extractCategoryDay(real(d), slug));
    assert.ok(got.some((t) => t.includes(word)), `${d} の ${slug}: ${JSON.stringify(got)}`);
  });
}

// --- 2026-10-20 実データ比較で見つけた後退の防止 ---
test('Ollama はオープンウェイト（llama の部分一致に頼らない）', () => {
  assert.ok(catClassifySlugs('JetBrains 版の Copilot memory と Ollama 連携').includes('open-weight'));
});
test('「Microsoft（その他）」見出しは M365 Copilot と M365 管理を指す', () => {
  assert.deepEqual(catHeadingSlugs('Microsoft（その他）').sort(), ['m365-admin', 'm365-copilot']);
});

// --- 2026-12-29: 「開発ツール / 他社モデル」は複合だが受け皿が空で、3同点の Orca が消える ---
// 開発ツール のフォールバックで target は * になる。他社モデル はどの CAT_HEAD_RE にも
// 当たらないので catHeadingSlugs が空。Orca 本文の Claude / Codex と合わせて 3 同点になり、
// 全カテゴリから消える。題だけなら Orca で Cursor 一意。
const DAY1229_TOOLS = `# AI News Daily Summary — 2026-12-29

## 今日のハイライト

### 2. [廃止+破壊的変更] Gemini API のエージェント設定 \`base_environment\` が 1/15 に削除される — 名前だけ置き換えると、利用者どうしのファイルが混ざる

**要点**: Google が設定を削除すると告知した。

## カテゴリ別まとめ

### Google

- **Gemini API の \`base_environment\` の削除**（ハイライト2参照）
- [動向] **広告管理ツールの AI エージェント禁止** — Google が来年1月から禁止する。

### 開発ツール / 他社モデル

- [新機能] **Orca \`v1.4.325\`** — Stably AI が 12/28、ボットが作業用エージェントを立てる動きと、作業や質問の追跡を、全体でもボットごとでも切れるようにした。切ると、ボットが自分で作業してチャットで答える
  - 課題の受け渡し: GitHub に加えて、GitLab・Linear・Jira の課題もボットに渡せる
  - Claude のモデル: 一覧を自動で取得するので、新モデルが Orca の更新を待たずに出る
  - 修正: アカウントを切り替えて再起動しても、Codex が前のアカウントのままになる問題が直った
  - https://github.com/stablyai/orca/releases/tag/v1.4.325
- [新機能] **Orca の Android 版 \`v0.0.86\`** — Stably AI が、課題をボットに渡して新しいチャットを始められる pre-release を出した。
- [動向] **短い依頼で測る Senior SWE-bench** — 首位の Claude Fable 5 でも34.6%だった。試した Claude の3モデルは中ほどの設定で総合点が最も高い。
`;

test('「開発ツール / 他社モデル」は Cursor を受け皿にする複合見出し', () => {
  assert.equal(catHeadingTarget('開発ツール / 他社モデル'), '*');
  assert.deepEqual(catHeadingSlugs('開発ツール / 他社モデル'), ['cursor']);
});

test('Orca 本文の Claude+Codex は 3 同点で空（見出しが無いとき）', () => {
  const item = `- [新機能] **Orca \`v1.4.325\`** — ボットが作業を下請けに出さない
  - Claude のモデル: 一覧を自動で取得する
  - 修正: Codex が前のアカウントのままになる問題が直った`;
  assert.deepEqual(catClassifySlugs(item), []);
});

test('開発ツール / 他社モデル見出しで、3同点の Orca が Cursor から消えない', () => {
  assert.ok(has(DAY1229_TOOLS, 'cursor', 'Orca'), '3同点の Orca が Cursor から消えた');
  assert.ok(!has(DAY1229_TOOLS, 'claude', 'Orca `v1.4.325`'), 'Orca が Claude へ漏れた');
  assert.ok(!has(DAY1229_TOOLS, 'openai', 'Orca'), 'Orca が OpenAI へ漏れた');
  assert.ok(!has(DAY1229_TOOLS, 'google', 'Orca'), 'Orca が Google へ漏れた');
  assert.ok(has(DAY1229_TOOLS, 'cursor', 'Orca の Android 版'), 'Android 版が Cursor に無い');
  assert.ok(has(DAY1229_TOOLS, 'claude', '短い依頼で測る Senior SWE-bench'), 'SWE-bench が Claude から消えた');
  assert.ok(!has(DAY1229_TOOLS, 'cursor', '短い依頼で測る Senior SWE-bench'), 'SWE-bench が Cursor へ漏れた');
  assert.ok(has(DAY1229_TOOLS, 'google', '広告管理ツールの AI エージェント禁止'));
});

test('実データ 12-29: Orca v1.4.325 が Cursor に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('12-29');
  assert.ok(has(md, 'cursor', 'Orca `v1.4.325`'), '12-29 の Orca が Cursor から消えた');
  assert.ok(!has(md, 'claude', 'Orca `v1.4.325`'), '12-29 の Orca が Claude へ漏れた');
  assert.ok(!has(md, 'openai', 'Orca `v1.4.325`'), '12-29 の Orca が OpenAI へ漏れた');
  assert.ok(has(md, 'cursor', 'Orca の Android 版'), '12-29 の Android 版が Cursor に無い');
  assert.ok(has(md, 'claude', '短い依頼で測る Senior SWE-bench'), '12-29 の SWE-bench が Claude から消えた');
  assert.ok(!has(md, 'cursor', '短い依頼で測る Senior SWE-bench'), '12-29 の SWE-bench が Cursor へ漏れた');
});

