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

// --- 2026-12-15: 「オープンウェイト / その他ツール」が一意に open-weight だと Orca が消える ---
// その他ツール が見出しの Cursor 側に当たらないと、Orca / Devin / Muse が
// オープンウェイトへダンプされ、Orca は Antigravity と同点で Cursor へも出ない。
// DeepSeek は Claude Opus 比較で Claude 独勝になり、Hugging Face があっても
// オープンウェイトから消えて Claude ページへ抜ける。
const DAY1215_DEEPSEEK = `- [新機能] **DeepSeek-V4.1-Flash-1214** — DeepSeek が \`DeepSeek-V4.1-Flash-1214\` を Web・アプリ・API に出し、重みを MIT ライセンスで Hugging Face と ModelScope に公開した（12/14）。API の呼び出し方と料金は変わらず、\`deepseek-flash\` で新版に切り替わる。
  - 性能: Terminal-Bench 4.1 が **61.1**（前版 1017 は 39.2、GPT 6.2 Sol 61.5、Claude Opus 5.5 66.4）、OSWorld V2.1 が 83.3。エージェント評価のハーネスは Claude Code
  - https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214`;
const DAY1215_ORCA = `- [新機能] **Orca \`v1.4.310\`** — Stably AI が Orca \`v1.4.310\`（12/14）で、ボット・プロジェクト・ワークスペース・タブを別ウィンドウで開けるようにした。Antigravity のサインインが \`agy login\` に対応し、Telegram コネクターが加わった。https://github.com/stablyai/orca/releases`;
const DAY1215_DEVIN = `- [新機能] **Devin の draft PR 強制** — Cognition が Devin で、組織の管理者が全メンバーの pull request を draft で開かせる設定を加えた（12/11）。https://docs.devin.ai/release-notes/overview`;
const DAY1215_INKLING = `- [新機能] **Inkling 2 Mini Base** — Thinking Machines Lab が 12/11、事後学習前のベースモデル Inkling 2 Mini Base を Apache 2.0 で Hugging Face と Tinker に出した。`;
const DAY1215_OTHER = `# AI News Daily Summary — 2026-12-15

## 今日のハイライト

### 1. [料金] Power Apps Premium が 2027-01-01 から1ユーザー月 $2 値上げされる — 単価の前提が変わる

**要点**: 値上げする。

## カテゴリ別まとめ

### オープンウェイト / その他ツール

${DAY1215_DEEPSEEK}

${DAY1215_INKLING}

${DAY1215_ORCA}

${DAY1215_DEVIN}

- [予定] **Meta Muse の新機能準備** — TestingCatalog によると、Meta は Muse に会議 bot・ゲーム・動画編集の機能を準備している（12/14・二次・未発表）。https://www.testingcatalog.com/

### Google / Gemini

- [新機能] **Gemini アプリの Gemini agent** — Google が Gemini アプリにエージェントを出した。
`;

test('「オープンウェイト / その他ツール」はオープンウェイトと Cursor の複合見出し', () => {
  assert.equal(catHeadingTarget('オープンウェイト / その他ツール'), '*');
  assert.deepEqual(catHeadingSlugs('オープンウェイト / その他ツール').sort(), ['cursor', 'open-weight']);
});

test('DeepSeek は本文だけでは Claude に一意で当たる', () => {
  assert.deepEqual(catClassifySlugs(DAY1215_DEEPSEEK), ['claude']);
});

test('Orca の Antigravity 言及は本文だけでは Google と Cursor の同点', () => {
  assert.deepEqual(catClassifySlugs(DAY1215_ORCA).sort(), ['cursor', 'google']);
});

test('オープンウェイト / その他ツール見出しで Orca は Cursor に残り、DeepSeek はオープンウェイトに残る', () => {
  assert.ok(has(DAY1215_OTHER, 'cursor', 'Orca'), 'Orca が Cursor から消えた');
  assert.ok(!has(DAY1215_OTHER, 'open-weight', 'Orca'), 'Orca がオープンウェイトへダンプされた');
  assert.ok(has(DAY1215_OTHER, 'cursor', 'Devin'), 'Devin が Cursor から消えた');
  assert.ok(!has(DAY1215_OTHER, 'open-weight', 'Devin'), 'Devin がオープンウェイトへダンプされた');
  assert.ok(has(DAY1215_OTHER, 'open-weight', 'DeepSeek'), 'DeepSeek がオープンウェイトから消えた');
  assert.ok(!has(DAY1215_OTHER, 'claude', 'DeepSeek'), 'DeepSeek が Claude へ漏れた');
  assert.ok(has(DAY1215_OTHER, 'open-weight', 'Inkling 2 Mini Base'), 'Inkling がオープンウェイトから消えた');
  assert.ok(has(DAY1215_OTHER, 'google', 'Gemini agent'), 'Gemini の項目が消えた');
});

test('実データ 12-15: Orca が Cursor に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-15');
  assert.ok(has(md, 'cursor', 'Orca'), '12-15 の cursor から Orca が消えた');
  assert.ok(!has(md, 'open-weight', 'Orca'), '12-15 の Orca がオープンウェイトへ漏れた');
  assert.ok(has(md, 'open-weight', 'DeepSeek'), '12-15 の DeepSeek がオープンウェイトから消えた');
  assert.ok(!has(md, 'claude', 'DeepSeek'), '12-15 の DeepSeek が Claude へ漏れた');
  assert.ok(has(md, 'cursor', 'Devin'), '12-15 の Devin が Cursor から消えた');
});

