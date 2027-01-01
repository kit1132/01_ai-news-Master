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
const {
  extractCategoryDay, catClassifySlugs, catHeadingSlugs, catHeadingTarget,
  catClassifyHighlight, catClassifyItem, catHighlightSlugs,
} = Function(
  `${script}\nreturn { extractCategoryDay, catClassifySlugs, catHeadingSlugs, catHeadingTarget, catClassifyHighlight, catClassifyItem, catHighlightSlugs };`,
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

// ===== source PR #40 =====
// --- 2026-11-13: 「開発ツール」付きの専用見出しからも、語の当たる項目を本来のページへ出す ---
// 「その他」と同じ二重出し。複合にすると SlopCodeBench が GPT- だけで OpenAI へ移り、
// Cursor の受け皿から消える。
const DAY1113_DEVTOOLS = `# AI News Daily Summary — 2026-11-13

## カテゴリ別まとめ

### GitHub Copilot / Microsoft 開発ツール

- [予定] **Copilot CLI の pre-release で旧リモート操作を削除** — GitHub が Copilot CLI の pre-release で旧来のリモート操作を削除した。
- [観測] **Copilot Studio の「GitHub Copilot harness」が新名に揃った** — Copilot Studio の Learn から「GitHub Copilot harness」の表記が消えた。

### Cursor / 開発ツール / エージェント

- [予定] **MCP 仕様のリリースを年2回に** — MCP の Core Maintainers が仕様のリリースを年2回にすると決めた。
- [版更新] **Orca v1.4.257 と Devin の 11/11 版** — Stably AI が Orca を出した。
- [動向] **SlopCodeBench で Strict 合格率が1割台** — コーディングエージェントの合格率。最高は GPT-6 Astra の16.33%。
`;

test('GitHub Copilot / Microsoft 開発ツール の Studio 項目は Studio から消えない', () => {
  assert.ok(has(DAY1113_DEVTOOLS, 'studio', 'GitHub Copilot harness'), 'ハーネス改名が Studio から消えている');
  assert.ok(has(DAY1113_DEVTOOLS, 'github-copilot', 'GitHub Copilot harness'), 'ハーネス改名が GitHub Copilot からも消えている');
  assert.ok(has(DAY1113_DEVTOOLS, 'github-copilot', 'Copilot CLI'), 'Copilot CLI が GitHub Copilot から消えている');
  assert.ok(!has(DAY1113_DEVTOOLS, 'studio', 'Copilot CLI'), 'Copilot CLI が Studio へ漏れた');
});

test('Cursor / 開発ツール / エージェント の MCP 項目は MCP から消えない', () => {
  assert.ok(has(DAY1113_DEVTOOLS, 'mcp', 'MCP 仕様のリリースを年2回に'), 'MCP 仕様が MCP ページから消えている');
  assert.ok(has(DAY1113_DEVTOOLS, 'cursor', 'MCP 仕様のリリースを年2回に'), 'MCP 仕様が Cursor の受け皿からも消えている');
  assert.ok(has(DAY1113_DEVTOOLS, 'cursor', 'Orca'), 'Orca が Cursor から消えている');
  assert.ok(!has(DAY1113_DEVTOOLS, 'mcp', 'Orca'), 'Orca が MCP へ漏れた');
  assert.ok(has(DAY1113_DEVTOOLS, 'cursor', 'SlopCodeBench'), 'SlopCodeBench が Cursor から消えている');
});

test('実データ 11-13: MCP 仕様が MCP に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('11-13');
  assert.ok(has(md, 'mcp', 'MCP 仕様のリリースを年2回に'), '11-13 の MCP 仕様が MCP から消えた');
  assert.ok(has(md, 'studio', 'GitHub Copilot harness'), '11-13 のハーネス改名が Studio から消えた');
  assert.ok(has(md, 'github-copilot', 'Copilot CLI'), '11-13 の Copilot CLI が GitHub Copilot から消えた');
  assert.ok(has(md, 'cursor', 'Orca'), '11-13 の Orca が Cursor から消えた');
  assert.ok(has(md, 'cursor', 'SlopCodeBench'), '11-13 の SlopCodeBench が Cursor から消えた');
  assert.ok(!has(md, 'mcp', 'Orca'), '11-13 の Orca が MCP へ漏れた');
  assert.ok(!has(md, 'studio', 'Copilot CLI'), '11-13 の Copilot CLI が Studio へ漏れた');
});

test('実データ 11-12: MCP File Uploads が MCP に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('11-12');
  assert.ok(has(md, 'mcp', 'File Uploads'), '11-12 の File Uploads が MCP から消えた');
  assert.ok(has(md, 'cursor', 'File Uploads'), '11-12 の File Uploads が Cursor の受け皿からも消えた');
});

// ===== source PR #42 =====
// --- 2026-11-18: Studio 見出しにガバナンスが付くと、管理項目が M365 管理から消える ---
// Copilot Studio / Power Platform が一意に studio へ当たるため、Purview DLP が
// Studio ページにしか出ず、管理者が見る M365 管理からは落ちる。
const DAY1118_GOV = `## カテゴリ別まとめ

### Microsoft 365 Copilot

- [新機能] **Home と Office in Copilot の GA** — Chat と Cowork を1つの入力欄にまとめた。

### Copilot Studio / Power Platform / ガバナンス

- [新機能] **Copilot Studio の Fable 5.2 GA** — Microsoft が Copilot Studio のモデル表に Claude Fable 5.2 を GA として載せた。
- [予定] **Purview の Copilot 向け DLP の強化** — ラベルのないファイルでも機微情報を含めば Copilot の参照を止める DLP。
- [据え置き] **Copilot Studio と Power Platform のその他の一次** — Copilot Studio What's New は前日のまま。
`;

test('Studio / ガバナンス見出しは Studio と M365 管理の複合', () => {
  assert.deepEqual(
    catHeadingSlugs('Copilot Studio / Power Platform / ガバナンス').sort(),
    ['m365-admin', 'studio'],
  );
  assert.deepEqual(
    catHeadingSlugs('Copilot Studio / Power Platform / ライセンス').sort(),
    ['m365-admin', 'studio'],
  );
});

test('ガバナンス見出しの Purview は M365 管理から消えず、Studio 項目は Studio に残る', () => {
  assert.ok(has(DAY1118_GOV, 'm365-admin', 'Purview の Copilot 向け DLP'), 'Purview DLP が M365 管理から消えた');
  assert.ok(has(DAY1118_GOV, 'studio', 'Copilot Studio の Fable 5.2 GA'), 'Fable 5.2 が Studio から消えた');
  assert.ok(!has(DAY1118_GOV, 'm365-admin', 'Copilot Studio の Fable 5.2 GA'), 'Studio の GA が管理へ漏れた');
  assert.ok(!has(DAY1118_GOV, 'm365-copilot', 'Purview の Copilot 向け DLP'), 'Purview DLP が Copilot へ漏れた');
});

const DAY1114_LICENSE = `## カテゴリ別まとめ

### Copilot Studio / Power Platform / ライセンス

- [据え置き] **Copilot Studio と Power Platform の Learn** — Copilot Studio What's New は動いていない。
- [据え置き] **Partner Center 11月ページ** — Purview Data Governance の退役の節は残っている。
`;

test('ライセンス見出しの Partner Center / Purview は M365 管理から消えない', () => {
  assert.ok(has(DAY1114_LICENSE, 'm365-admin', 'Partner Center 11月ページ'), 'Partner Center が M365 管理から消えた');
  assert.ok(has(DAY1114_LICENSE, 'studio', 'Copilot Studio と Power Platform の Learn'), 'Studio の Learn が Studio から消えた');
  assert.ok(!has(DAY1114_LICENSE, 'studio', 'Partner Center 11月ページ'), 'Partner Center が Studio へ残った');
});

test('実データ 11-18: Purview DLP が M365 管理に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('11-18');
  assert.ok(has(md, 'm365-admin', 'Purview の Copilot 向け DLP'), '11-18 の m365-admin から Purview DLP が消えた');
  assert.ok(has(md, 'studio', 'Copilot Studio の Fable 5.2 GA'), '11-18 の studio から Fable 5.2 が消えた');
});

test('実データ 11-14: Partner Center が M365 管理に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('11-14');
  assert.ok(has(md, 'm365-admin', 'Partner Center 11月ページ'), '11-14 の m365-admin から Partner Center が消えた');
});

// ===== source PR #43 =====

// --- 2026-11-19: Microsoft（MAI…）見出しは括弧を落とすと何も指さず、項目が全カテゴリから消える ---
const DAY1119_MAI = `## カテゴリ別まとめ

### Microsoft 365 Copilot

- [新機能] **Cowork の Ignite 追加分** — Brand Kit と Planner プラグインを GA にした。

### Microsoft（MAI モデル・実行基盤）

- [新機能] **Copilot Managed Runtime の正式提供** — AI で作ったアプリを自社の M365 テナント内で動かす。Entra ID の認証・アクセス制御・監査ログが使え、Copilot Studio・GitHub Copilot・VS Code で作ったアプリを載せられる。
- [新機能] **MAI モデル7種** — Microsoft が MAI モデルを7種まとめて出し、一部製品の外部モデルを置き換える。OpenRouter と GPT-6.1 Sol の比較が載っている。
`;

test('Microsoft（MAI モデル・実行基盤）は M365 Copilot を指す（括弧を落としても捨てない）', () => {
  assert.equal(catHeadingTarget('Microsoft（MAI モデル・実行基盤）'), 'm365-copilot');
  assert.deepEqual(catHeadingSlugs('Microsoft（MAI モデル・実行基盤）'), ['m365-copilot']);
  assert.equal(catHeadingTarget('Microsoft (runtime)'), 'm365-copilot');
});

test('Microsoft（その他）の複合扱いは維持する', () => {
  assert.equal(catHeadingTarget('Microsoft（その他）'), '*');
  assert.deepEqual(catHeadingSlugs('Microsoft（その他）').sort(), ['m365-admin', 'm365-copilot']);
});

test('MAI 見出しの Managed Runtime と MAI モデルは M365 Copilot から消えない', () => {
  assert.ok(has(DAY1119_MAI, 'm365-copilot', 'Copilot Managed Runtime の正式提供'), 'Managed Runtime が M365 Copilot から消えた');
  assert.ok(has(DAY1119_MAI, 'm365-copilot', 'MAI モデル7種'), 'MAI モデルが M365 Copilot から消えた');
  assert.ok(has(DAY1119_MAI, 'm365-copilot', 'Cowork の Ignite 追加分'));
  assert.ok(!has(DAY1119_MAI, 'openai', 'MAI モデル7種'), 'MAI モデルが OpenAI へ漏れた');
  assert.ok(!has(DAY1119_MAI, 'cursor', 'MAI モデル7種'), 'MAI モデルが Cursor へ漏れた');
});

test('実データ 11-19: Managed Runtime と MAI モデルが M365 Copilot に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('11-19');
  assert.ok(has(md, 'm365-copilot', 'Copilot Managed Runtime の正式提供'), '11-19 の m365-copilot から Managed Runtime が消えた');
  assert.ok(has(md, 'm365-copilot', 'MAI モデル7種'), '11-19 の m365-copilot から MAI モデルが消えた');
});

// ===== source PR #44 =====
// --- 2026-11-20: 参照の無い Copilot Code ハイライトが M365 Copilot から消える ---
// 本文の「M365 管理センター」だけが当たり、管理ページへ独占される。
const DAY1120_HL3 = `### 3. [破壊的変更] Copilot Code のローカル Sandbox が11月下旬に既定でオンになり、利用者はオフにできなくなる — ポリシーを明示していないテナントでは、ローカルのファイル・ネットワークアクセスが許可範囲に絞られる

**要点**: 今は既定オフで利用者が切り替えられる Windows のローカル Sandbox が、11月下旬からポリシー未設定のテナントで既定オンになり、利用者は切れなくなる。

**詳細**: MC1519871 の 11/18 更新（Frontier 向け）で告知された（Copilot）。
- 前提: ローカルのコーディングセッションはもともと既定で無効で、M365 管理センターの Code execution location を Cloud and local にしたときだけ PC で使える
`;
const DAY1120_CODE = `# AI News Daily Summary — 2026-11-20

## 今日のハイライト

${DAY1120_HL3}

## カテゴリ別まとめ

### Microsoft 365 Copilot

- [新機能] **Work IQ MCP 経由のメモリ** — 許可済みの自社エージェントが Work IQ MCP 経由でメモリを読める。

### GitHub Copilot / GitHub

- [新機能] **Copilot のコネクタ8件** — GitHub が検証した MCP サーバー経由で Box などを Copilot に接続できる。
`;

test('Copilot Code の… は M365 Copilot。GitHub の code review には当てない', () => {
  assert.ok(catClassifySlugs(DAY1120_HL3).includes('m365-copilot'), 'Copilot Code が M365 Copilot に無い');
  assert.ok(catClassifySlugs(DAY1120_HL3).includes('m365-admin'), '管理センターの語が M365 管理に無い');
  assert.ok(!catClassifySlugs(DAY1120_HL3).includes('github-copilot'), 'Sandbox が GitHub Copilot へ漏れた');
  assert.ok(!catClassifySlugs('GitHub が Copilot code review を API から依頼できるようにした').includes('m365-copilot'), 'code review を Copilot Code と読んだ');
  assert.ok(!catClassifySlugs('Copilot Code Review のポリシー').includes('m365-copilot'), 'Code Review を Copilot Code と読んだ');
  assert.deepEqual(catClassifySlugs('Cowork・Copilot Code・Copilot Studio で作ったアプリを M365 テナント内で動かす。設定は管理センター。'), []);
});

test('参照の無い Copilot Code Sandbox ハイライトは M365 Copilot から消えない', () => {
  assert.ok(has(DAY1120_CODE, 'm365-copilot', 'Copilot Code のローカル Sandbox'), 'Sandbox が M365 Copilot から消えた');
  assert.ok(has(DAY1120_CODE, 'm365-admin', 'Copilot Code のローカル Sandbox'), 'Sandbox が M365 管理から消えた');
  assert.ok(has(DAY1120_CODE, 'm365-copilot', 'Work IQ MCP 経由のメモリ'));
  assert.ok(!has(DAY1120_CODE, 'github-copilot', 'Copilot Code のローカル Sandbox'), 'Sandbox が GitHub Copilot へ漏れた');
});

test('実データ 11-20: Copilot Code の Sandbox が M365 Copilot に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('11-20');
  assert.ok(has(md, 'm365-copilot', 'Copilot Code のローカル Sandbox'), '11-20 の m365-copilot から Sandbox が消えた');
  assert.ok(has(md, 'm365-admin', 'Copilot Code のローカル Sandbox'), '11-20 の m365-admin から Sandbox が消えた');
  assert.ok(!has(md, 'github-copilot', 'Copilot Code のローカル Sandbox'), '11-20 の GitHub Copilot に Sandbox が漏れた');
});

// ===== source PR #45 =====

// --- 2026-11-23: 「開発ツール・エージェント」は複合だが受け皿が空で、語の無い項目が消える ---
// 開発ツール のフォールバックで target は * になる。見出しの語が Cursor に当たらないと
// catHeadingSlugs が空になり、Vercel eve のようにキーワードの無い GA が全カテゴリから消える。
const DAY1123_TOOLS = `# AI News Daily Summary — 2026-11-23

## カテゴリ別まとめ

### Google

- [新機能] **Gemini API のツール検索** — Google が関数検索を Gemini API に加えた。

### 開発ツール・エージェント

- [新機能] **Perplexity Monitor API** — Perplexity が検索を定期実行する API を公開した。
- [新機能] **Vercel eve 1.0 の一般提供** — Vercel がオープンソースのエージェント開発フレームワーク eve 1.0 を一般提供にした。
- [動向] **職場を模した環境でのエージェント評価** — Claude Opus 5.5 も GPT-6 Astra も完了できたタスクは10件に1件未満だった。
`;

test('「開発ツール・エージェント」は Cursor を受け皿にする複合見出し', () => {
  assert.equal(catHeadingTarget('開発ツール・エージェント'), '*');
  assert.deepEqual(catHeadingSlugs('開発ツール・エージェント'), ['cursor']);
});

test('開発ツール・エージェント見出しで、語の無い Vercel eve が Cursor から消えない', () => {
  assert.ok(has(DAY1123_TOOLS, 'cursor', 'Vercel eve 1.0 の一般提供'), '語の無い Vercel eve が Cursor から消えた');
  assert.ok(has(DAY1123_TOOLS, 'cursor', 'Perplexity Monitor API'), 'Perplexity が Cursor に無い');
  assert.ok(!has(DAY1123_TOOLS, 'google', 'Vercel eve 1.0 の一般提供'), 'Vercel eve が Google へ漏れた');
  assert.ok(!has(DAY1123_TOOLS, 'openai', 'Vercel eve 1.0 の一般提供'), 'Vercel eve が OpenAI へ漏れた');
  assert.ok(has(DAY1123_TOOLS, 'claude', '職場を模した環境でのエージェント評価'), 'Claude 評価が Claude から消えた');
  assert.ok(!has(DAY1123_TOOLS, 'cursor', '職場を模した環境でのエージェント評価'), 'Claude 評価が Cursor へ漏れた');
  assert.ok(has(DAY1123_TOOLS, 'google', 'Gemini API のツール検索'));
});

test('実データ 11-23: Vercel eve が Cursor に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('11-23');
  assert.ok(has(md, 'cursor', 'Vercel eve 1.0 の一般提供'), '11-23 の Vercel eve が Cursor から消えた');
  assert.ok(has(md, 'cursor', 'Perplexity Monitor API'), '11-23 の Perplexity が Cursor に無い');
  assert.ok(!has(md, 'google', 'Vercel eve 1.0 の一般提供'), '11-23 の Vercel eve が Google へ漏れた');
});

// ===== source PR #48 =====
// --- 2026-11-30: 複合見出しの項目が、見出し外の1語（A2A）だけで Studio から消える ---
const DAY1130_RUNTIME = `# AI News Daily Summary — 2026-11-30

## 今日のハイライト

### 1. [廃止] Claude Sonnet 4.5 が本日で終わる — 旧 ID は本日からエラーになる

**要点**: 退役する。

## カテゴリ別まとめ

### Microsoft 365 Copilot / Copilot Studio / Power Platform

- [仕様] **Microsoft Copilot ハーネスの実行上限** — Microsoft が Learn の runtime-limits に、Microsoft Copilot ハーネスで動くエージェントの1ターンあたりの上限を表で載せた。
  - ツール呼び出し: 1ターン200回。Foundry・Agents SDK・A2A の外部エージェントは120秒
  - https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/runtime-limits
- [仕様] **標準ハーネスからのアップグレード（プレビュー）** — メーカーは Copilot Studio のホーム画面に「upgrade my 〜 agent」と入力すると複製できる。
`;

test('複合見出しで見出し外の1語（A2A）だけ当たっても Studio から消えない', () => {
  assert.deepEqual(
    catClassifySlugs('Foundry・Agents SDK・A2A の外部エージェントは120秒'),
    ['mcp'],
  );
  assert.ok(has(DAY1130_RUNTIME, 'studio', 'Microsoft Copilot ハーネスの実行上限'), '実行上限が Studio に無い');
  assert.ok(has(DAY1130_RUNTIME, 'studio', '標準ハーネスからのアップグレード'), 'アップグレードが Studio に無い');
  assert.ok(!has(DAY1130_RUNTIME, 'mcp', 'Microsoft Copilot ハーネスの実行上限'), 'Studio の実行上限が MCP へ抜けた');
});

// ===== source PR #50 =====

// --- 2026-12-03: AWS re:Invent / Amazon が見出し未登録で全日消える ---
const DAY1203_AWS = `# AI News Daily Summary — 2026-12-03

## カテゴリ別まとめ

### AWS re:Invent / Amazon

- [新機能] **Amazon Ergo のオープンウェイト** — Amazon が 1.1T パラメーターのコーディングエージェント向けモデル Ergo の重みを Hugging Face（\`Amazon-FMR/Ergo\`）で公開した。
- [新機能] **Trainium3SR** — Amazon が推論専用システムを限定プレビューで公開した。
- [新機能] **Continuum for agents** — AWS が、AWS・Azure・Google Cloud のエージェントを自動で洗い出すサービスを招待制プレビューで発表した。
- [新機能] **AWS Ops Agent のコード変更リスク分析** — AWS が 12/2 に一般提供にした。

### Anthropic / Claude

- [新機能] **Apple Watch の Claude** — Anthropic が 12/1、Apple Watch から Claude と音声で会話できるようにした。
`;

test('AWS re:Invent / Amazon 見出しは市場へ戻し、語のある項目は製品カテゴリへ出す', () => {
  assert.equal(catHeadingTarget('AWS re:Invent / Amazon'), '*');
  assert.deepEqual(catHeadingSlugs('AWS re:Invent / Amazon'), ['market']);
  assert.ok(has(DAY1203_AWS, 'open-weight', 'Amazon Ergo のオープンウェイト'), 'Ergo がオープンウェイトから消えている');
  assert.ok(has(DAY1203_AWS, 'google', 'Continuum for agents'), 'Continuum が Gemini / Google から消えている');
  assert.ok(has(DAY1203_AWS, 'market', 'Trainium3SR'), '語の無い Trainium が市場・企業から消えている');
  assert.ok(has(DAY1203_AWS, 'market', 'AWS Ops Agent'), '語の無い Ops Agent が市場・企業から消えている');
  assert.ok(!has(DAY1203_AWS, 'claude', 'Trainium3SR'), '語の無い AWS 項目が Claude へ漏れた');
  assert.ok(!has(DAY1203_AWS, 'cursor', 'Trainium3SR'), '語の無い AWS 項目が Cursor へ漏れた');
});

test('実データ 12-03: AWS re:Invent / Amazon の項目がカテゴリから消えない', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-03');
  assert.ok(has(md, 'open-weight', 'Amazon Ergo のオープンウェイト'), '12-03 の open-weight から Ergo が消えた');
  assert.ok(has(md, 'google', 'Continuum for agents'), '12-03 の google から Continuum が消えた');
  assert.ok(has(md, 'market', 'Trainium3SR'), '12-03 の market から Trainium が消えた');
  assert.ok(has(md, 'market', 'AWS Ops Agent'), '12-03 の market から Ops Agent が消えた');
});

// ===== source PR #51 =====

// --- 2026-12-04: Copilot / SharePoint / ガバナンス が一意の Copilot だと管理項目が消える ---
// Microsoft 365 Copilot だけが CAT_HEAD_RE に当たるため、SharePoint 管理者向けの統制と
// アクセス拒否レポートが Copilot ページにしか出ず、M365 管理のその日が空になる。
const DAY1204_GOV = `## カテゴリ別まとめ

### Microsoft 365 Copilot / SharePoint / ガバナンス

- [新機能+予定] **SharePoint のエージェント統制** — SharePoint 管理者は、サイト単位でエージェントのアクセスを可視化して止められるようになる。管理者向け Governance Hub は12月に GA。
- [新機能] **SharePoint のアクセス拒否レポートの拡張** — SharePoint 管理者は、ポリシーで拒否された操作も Actions Blocked by Policy レポートで確かめられるようになる。
- [予定] **Teams モバイルの Facilitator で対面の会話を記録** — M365 Copilot のライセンスを持つ利用者は、Teams モバイルから対面の会話を書き起こせる。
- [予定] **Roadmap 12/2 バッチ** — Word の Legal プラグインと GCC の Facilitator が該当する。

### Anthropic / Claude

- [新機能] **Claude Code 2.1.335** — 許可リストに無いローカル MCP サーバーを起動しなくなった。
`;

test('Copilot / SharePoint / ガバナンス見出しは Copilot と M365 管理の複合', () => {
  assert.equal(catHeadingTarget('Microsoft 365 Copilot / SharePoint / ガバナンス'), '*');
  assert.deepEqual(
    catHeadingSlugs('Microsoft 365 Copilot / SharePoint / ガバナンス').sort(),
    ['m365-admin', 'm365-copilot'],
  );
  assert.equal(catHeadingTarget('Microsoft 365 Copilot / ライセンス / ガバナンス'), '*');
  assert.deepEqual(
    catHeadingSlugs('Microsoft 365 Copilot / ライセンス / ガバナンス').sort(),
    ['m365-admin', 'm365-copilot'],
  );
});

test('ガバナンス見出しの SharePoint 管理項目は M365 管理から消えず、Facilitator は Copilot に残る', () => {
  assert.ok(has(DAY1204_GOV, 'm365-admin', 'SharePoint のエージェント統制'), 'エージェント統制が M365 管理から消えた');
  assert.ok(has(DAY1204_GOV, 'm365-admin', 'SharePoint のアクセス拒否レポートの拡張'), 'アクセス拒否レポートが M365 管理から消えた');
  assert.ok(has(DAY1204_GOV, 'm365-admin', 'Roadmap 12/2 バッチ'), 'GCC Facilitator が M365 管理から消えた');
  assert.ok(has(DAY1204_GOV, 'm365-copilot', 'Teams モバイルの Facilitator'), 'Facilitator が M365 Copilot から消えた');
  assert.ok(!has(DAY1204_GOV, 'm365-admin', 'Teams モバイルの Facilitator'), '利用者向け Facilitator が管理へ漏れた');
  assert.ok(!has(DAY1204_GOV, 'claude', 'SharePoint のエージェント統制'), 'SharePoint 管理が Claude へ漏れた');
});

test('実データ 12-04: SharePoint 管理項目が M365 管理に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-04');
  assert.ok(has(md, 'm365-admin', 'SharePoint のエージェント統制'), '12-04 の m365-admin からエージェント統制が消えた');
  assert.ok(has(md, 'm365-admin', 'SharePoint のアクセス拒否レポートの拡張'), '12-04 の m365-admin からアクセス拒否レポートが消えた');
  assert.ok(has(md, 'm365-copilot', 'Teams モバイルの Facilitator'), '12-04 の m365-copilot から Facilitator が消えた');
  assert.ok(!has(md, 'm365-admin', 'Teams モバイルの Facilitator'), '12-04 の Facilitator が管理へ漏れた');
});

test('実データ 12-03: Purview DSPM が M365 管理に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-03');
  assert.ok(has(md, 'm365-admin', 'Purview の DSPM classic'), '12-03 の m365-admin から Purview DSPM が消えた');
  assert.ok(has(md, 'm365-admin', 'Search の旧 Connector Analytics'), '12-03 の m365-admin から Connector Analytics が消えた');
  assert.ok(has(md, 'm365-copilot', 'Cowork のローカルブラウザーの統制'), '12-03 の m365-copilot から Cowork 統制が消えた');
});

// ===== source PR #52 =====

// --- 2026-12-05: 参照の無い Copilot Studio 退役ハイライトが Studio から消える ---
// 本文の Claude / Sonnet / Opus が3点、Copilot Studio が1点なので、題を見ないと Claude へ独占される。
const DAY1205_HL2 = `### 2. [廃止] Copilot Studio の標準ハーネスで Claude Sonnet 4.6 が 2027-01-15 に退役する — 標準ハーネスで Claude を使い続けられる前提に期限がついた

**要点**: Copilot Studio の標準ハーネスの退役表に Sonnet 4.6 が加わり、置き換え先は GPT-6 Luna Think deeper、退役は 2027-01-15 になった（最大30日の延長可）。

**詳細**: Claude Opus 4.6・4.7・4.8 は退役表に載っていない。Microsoft Copilot ハーネスの Sonnet 4.6 は 2027-02-15 退役。
`;
const DAY1204_HL2 = `### 2. [廃止+仕様] Copilot Studio の GPT Chat Latest が月ごとの版になり、10月版は 12/23 に延長なしで退役する — 「常に最新の1モデル」という前提が版の切り替えに変わった

**要点**: Copilot Studio の標準ハーネスの既定モデルが GPT Chat Latest (Nov 2026) になり、(Oct 2026) は 12/23 に退役する。

**詳細**: OpenAI は番号つきの新モデルを出す代わりに GPT Chat Latest を継続更新しており、モデルピッカーは名前の後ろに月を表示する。
`;
const DAY1205_STUDIO_HL = `# AI News Daily Summary — 2026-12-05

## 今日のハイライト

${DAY1205_HL2}

## カテゴリ別まとめ

### Copilot Studio / Power Platform

- [新機能] **Copilot Studio What's New の November 2026 節** — タスクエージェントが加わった。

### Anthropic / Claude

- [新機能] **Inference hooks の File checks** — 添付ファイルを保存前に検査できる。
`;
const DAY1204_STUDIO_HL = `# AI News Daily Summary — 2026-12-04

## 今日のハイライト

${DAY1204_HL2}

## カテゴリ別まとめ

### Copilot Studio / Power Platform

- [新機能] **Teams の HTML ウィジェット** — エージェントの返信に対話型ビューを埋め込める。

### OpenAI / Codex / ChatGPT

- [新機能] **Codex CLI 0.174.0** — \`codex --cloud\` でクラウドのチャットを始められる。
`;

test('Copilot Studio の題は本文のモデル名より Studio を優先する', () => {
  assert.ok(catClassifyHighlight(DAY1205_HL2).includes('studio'), 'Sonnet 退役の題が Studio に無い');
  assert.ok(!catClassifySlugs(DAY1205_HL2).includes('studio'), '本文だけだと Studio より Claude が勝つ前提が崩れた');
  assert.deepEqual(catClassifyHighlight(DAY1204_HL2), ['studio']);
  assert.ok(!catClassifyHighlight(DAY1204_HL2).includes('openai'), 'GPT Chat Latest 退役が OpenAI へ漏れた');
});

test('参照の無い Copilot Studio 退役ハイライトは Studio から消えない', () => {
  assert.ok(has(DAY1205_STUDIO_HL, 'studio', 'Copilot Studio の標準ハーネスで Claude Sonnet 4.6'), 'Sonnet 退役が Studio から消えた');
  assert.ok(has(DAY1205_STUDIO_HL, 'studio', 'Copilot Studio What\'s New'));
  assert.ok(has(DAY1204_STUDIO_HL, 'studio', 'GPT Chat Latest'), 'GPT Chat Latest 退役が Studio から消えた');
  assert.ok(!has(DAY1204_STUDIO_HL, 'openai', 'GPT Chat Latest'), 'GPT Chat Latest 退役が OpenAI へ漏れた');
  assert.ok(has(DAY1204_STUDIO_HL, 'openai', 'Codex CLI 0.174.0'));
});

test('実データ 12-05: Copilot Studio の Sonnet 4.6 退役が Studio に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-05');
  assert.ok(has(md, 'studio', 'Copilot Studio の標準ハーネスで Claude Sonnet 4.6'), '12-05 の studio から Sonnet 退役が消えた');
  assert.ok(has(md, 'claude', 'claude.ai のモデル選択から Claude Sonnet 4.6'), '12-05 の claude から claude.ai の退役が消えた');
});

test('実データ 12-04: Copilot Studio の GPT Chat Latest 退役が Studio に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-04');
  assert.ok(has(md, 'studio', 'GPT Chat Latest'), '12-04 の studio から GPT Chat Latest 退役が消えた');
  assert.ok(!has(md, 'openai', 'GPT Chat Latest'), '12-04 の OpenAI に GPT Chat Latest 退役が漏れた');
  assert.ok(has(md, 'openai', 'Codex のモデル選択から GPT-5.6'), '12-04 の openai から Codex 退役が消えた');
});

// ===== source PR #53 =====

// --- 2026-12-06: Copilot / Agent 365 / ガバナンス が一意の Copilot だと管理項目が消える ---
// Microsoft 365 Copilot と Agent 365 だけが CAT_HEAD_RE に当たると、Purview eDiscovery と
// Studio 向け DLP が Copilot ページにしか出ず、M365 管理のその日が空になる。
const DAY1206_GOV = `## カテゴリ別まとめ

### Microsoft 365 Copilot / Agent 365 / ガバナンス

- [予定] **Purview DLP を Copilot Studio のエージェントに掛ける** — 管理者は、DLP ポリシーの場所に「Agents」を選び、プロンプト・応答・ツール呼び出しとその結果に含まれる機密情報をブロックできるようになる。
- [予定] **Roadmap 12/4 バッチの Copilot 関連** — 577548 Agent 365 Business Analytics と 567315 Cowork の Planner プラグインが Launched になった。
- [新機能] **Cowork の Brand Kit の展開日程** — 利用者は、Cowork への指示でブランドキットを名指しすると文書やスライドを作れる。GCC・GCC High・DoD では使えない。
- [新機能] **高等教育の学生に Study and Learn を事前選択** — 高等教育テナントの学生が Copilot Chat を開くと Study and Learn が既定になる。管理者は M365 管理センターの Education settings で止められる。
- [予定] **eDiscovery で利用者所有の SharePoint Embedded コンテナーを対象に** — 管理者は、Purview eDiscovery のケース・検索・保留で利用者所有の SharePoint Embedded コンテナーを選べるようになる。

### Anthropic / Claude

- [新機能] **Claude Code 2.1.337 の追加点** — auto mode の審査失敗で claude -p が終了コード1になる。
`;

test('Copilot / Agent 365 / ガバナンス見出しは Copilot と M365 管理の複合', () => {
  assert.equal(catHeadingTarget('Microsoft 365 Copilot / Agent 365 / ガバナンス'), '*');
  assert.deepEqual(
    catHeadingSlugs('Microsoft 365 Copilot / Agent 365 / ガバナンス').sort(),
    ['m365-admin', 'm365-copilot'],
  );
  // 2語の別名は管理のまま。複合にしない
  assert.equal(catHeadingTarget('Microsoft 365 Copilot / ガバナンス'), 'm365-admin');
  assert.deepEqual(catHeadingSlugs('Microsoft 365 Copilot / ガバナンス'), ['m365-admin']);
});

test('ガバナンス見出しの管理項目は M365 管理から消えず、Agent 365 / Cowork は Copilot に残る', () => {
  assert.ok(has(DAY1206_GOV, 'm365-admin', 'eDiscovery で利用者所有の SharePoint Embedded コンテナーを対象に'), 'eDiscovery が M365 管理から消えた');
  assert.ok(has(DAY1206_GOV, 'm365-admin', 'Purview DLP を Copilot Studio のエージェントに掛ける'), 'Purview DLP が M365 管理から消えた');
  assert.ok(has(DAY1206_GOV, 'm365-copilot', 'Roadmap 12/4 バッチの Copilot 関連'), 'Agent 365 Roadmap が M365 Copilot から消えた');
  assert.ok(has(DAY1206_GOV, 'm365-copilot', 'Cowork の Brand Kit の展開日程'), 'Cowork Brand Kit が M365 Copilot から消えた');
  assert.ok(!has(DAY1206_GOV, 'm365-copilot', 'eDiscovery で利用者所有の SharePoint Embedded コンテナーを対象に'), 'eDiscovery が Copilot へ漏れた');
  assert.ok(!has(DAY1206_GOV, 'claude', 'eDiscovery で利用者所有の SharePoint Embedded コンテナーを対象に'), 'eDiscovery が Claude へ漏れた');
});

test('実データ 12-06: Purview 管理項目が M365 管理に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-06');
  assert.ok(has(md, 'm365-admin', 'eDiscovery で利用者所有の SharePoint Embedded コンテナーを対象に'), '12-06 の m365-admin から eDiscovery が消えた');
  assert.ok(has(md, 'm365-admin', 'Purview DLP を Copilot Studio のエージェントに掛ける'), '12-06 の m365-admin から Purview DLP が消えた');
  assert.ok(has(md, 'm365-copilot', 'Cowork の Brand Kit の展開日程'), '12-06 の m365-copilot から Cowork Brand Kit が消えた');
  assert.ok(!has(md, 'm365-copilot', 'eDiscovery で利用者所有の SharePoint Embedded コンテナーを対象に'), '12-06 の eDiscovery が Copilot へ漏れた');
});

// ===== source PR #54 =====

// --- 2026-12-07: Microsoft / Copilot Studio / M365 が一意の Studio だと M365 ページが空になる ---
// Copilot Studio だけが CAT_HEAD_RE に当たると、Frontier Tuning の管理者ガイドが Studio にしか出ず、
// M365 Copilot と M365 管理のその日が空になる。見出しの M365 を Copilot 側でも拾う。
const DAY1207_MS = `## カテゴリ別まとめ

### Microsoft / Copilot Studio / M365

- [仕様] **Frontier Tuning の管理者ガイド** — Microsoft が、Frontier Tuning（旧 Copilot Tuning）のチューニング環境と、そこから公開されたエージェント・スキルを管理者が統制する手順を Learn に載せた。Agent 365: M365 管理センターの Agents > Registry で Platform フィルターに「Frontier Tuning」を選ぶ。SharePoint Embedded: チューニング環境ごとにコンテナーが1つできる。
- [新機能] **Intelligent Terminal \`v0.3.33\`** — Microsoft が 12/2 の版で、AI エージェントが作業状態を端末に知らせる OSC 7501 に対応した。
- [動向] **SharePoint リストから作る Power Apps の自動生成アプリ** — 米国リージョンの環境で SharePoint リストから生成されるキャンバスアプリが、Microsoft Lists に似た構成に変わった。

### Anthropic / Claude

- [予定] **claude.ai の Sonnet 4.6 は明日外れる（残り1日）** — Anthropic が 12/8 にモデル選択から Claude Sonnet 4.6 を外す。
`;

test('Microsoft / Copilot Studio / M365 見出しは Studio と M365 Copilot の複合', () => {
  assert.equal(catHeadingTarget('Microsoft / Copilot Studio / M365'), '*');
  assert.deepEqual(
    catHeadingSlugs('Microsoft / Copilot Studio / M365').sort(),
    ['m365-copilot', 'studio'],
  );
  // 既存の一意見出しは壊さない
  assert.equal(catHeadingTarget('Copilot Studio / Power Platform'), 'studio');
  assert.equal(catHeadingTarget('Microsoft 365 Copilot'), 'm365-copilot');
});

test('複合 Microsoft 見出しの管理項目は M365 から消えず、Power Apps は Studio に残る', () => {
  assert.ok(has(DAY1207_MS, 'm365-admin', 'Frontier Tuning の管理者ガイド'), 'Frontier Tuning が M365 管理から消えた');
  assert.ok(has(DAY1207_MS, 'm365-copilot', 'Frontier Tuning の管理者ガイド'), 'Frontier Tuning が M365 Copilot から消えた');
  assert.ok(has(DAY1207_MS, 'studio', 'SharePoint リストから作る Power Apps の自動生成アプリ'), 'Power Apps が Studio から消えた');
  assert.ok(!has(DAY1207_MS, 'studio', 'Frontier Tuning の管理者ガイド'), 'Frontier Tuning が Studio へ独占された');
  assert.ok(!has(DAY1207_MS, 'm365-admin', 'SharePoint リストから作る Power Apps の自動生成アプリ'), 'Power Apps が M365 管理へ漏れた');
  assert.ok(!has(DAY1207_MS, 'claude', 'Frontier Tuning の管理者ガイド'), 'Frontier Tuning が Claude へ漏れた');
  assert.ok(has(DAY1207_MS, 'claude', 'claude.ai の Sonnet 4.6 は明日外れる'), 'Claude の項目が消えた');
});

test('実データ 12-07: Frontier Tuning が M365 管理と M365 Copilot に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-07');
  assert.ok(has(md, 'm365-admin', 'Frontier Tuning の管理者ガイド'), '12-07 の m365-admin から Frontier Tuning が消えた');
  assert.ok(has(md, 'm365-copilot', 'Frontier Tuning の管理者ガイド'), '12-07 の m365-copilot から Frontier Tuning が消えた');
  assert.ok(has(md, 'studio', 'SharePoint リストから作る Power Apps の自動生成アプリ'), '12-07 の studio から Power Apps が消えた');
  assert.ok(!has(md, 'studio', 'Frontier Tuning の管理者ガイド'), '12-07 の Frontier Tuning が Studio へ独占された');
  assert.ok(has(md, 'claude', 'claude.ai の Sonnet 4.6 は明日外れる'), '12-07 の claude から Sonnet 退役が消えた');
});

// ===== source PR #56 =====
test('Claude Haiku は Claude と Haiku を重ねて数えない', () => {
  assert.deepEqual(catClassifySlugs('Anthropic が Claude Haiku 5.5 を出した'), ['claude']);
  assert.ok(catClassifySlugs('Haiku 5.5 だけの言及').includes('claude'), '単独の Haiku が外れた');
});

// --- 2026-12-10: 「Claude Haiku 5.5」比較が Claude+Haiku の2点になり、Meta の発表が Claude へ漏れる ---
// Cursor / xAI / その他エージェント の spill は一意の別カテゴリだけ。比較の二重カウントを止める。
const DAY1210_MUSE = `# AI News Daily Summary — 2026-12-10

## 今日のハイライト

### 1. [破壊的変更+セキュリティ] Anthropic が Claude の Microsoft 365 コネクタで、既定オフだった書き込みツールを 12/9 から順次オンにし始めた — 管理者が止めていなければ、Claude が M365 に書き込めるようになる

**要点**: 11/9 より前に M365 コネクタを追加した Team / Enterprise では、ブロックされていない書き込みツールが「Always ask」で順次オンになる。

## カテゴリ別まとめ

### Anthropic / Claude

- **Claude の M365 コネクタの書き込みツールの既定オン**（ハイライト1参照）

### Cursor / xAI / その他エージェント

- [料金+新機能] **Meta Muse Ember 1.1** — Meta が小型モデル Muse Ember 1.1 を Meta Model API で公開し、単価を下げた（12/8〜9）。
  - 性能: Artificial Analysis Intelligence Index で 41 と、Claude Haiku 5.5（37）と GPT-6 Luna（28）を上回る
  - Google Cloud・Cloudflare でも使える
- [版更新] **Orca \`v1.4.300\` / \`v1.4.301\`** — Stably AI が、ペアリングしたサーバーの WSL ホストで別のコンピューターからエージェントを起動できるようにした（12/9）。
`;

test('Claude Haiku 比較では Muse Ember が Claude へ漏れない', () => {
  const muse = '- [料金+新機能] **Meta Muse Ember 1.1** — Claude Haiku 5.5（37）と GPT-6 Luna（28）を上回る。Google Cloud でも使える';
  assert.notDeepEqual(catClassifySlugs(muse), ['claude'], 'Claude Haiku 比較が一意の Claude になった');
  assert.ok(has(DAY1210_MUSE, 'cursor', 'Meta Muse Ember 1.1'), 'Muse が Cursor から消えた');
  assert.ok(has(DAY1210_MUSE, 'cursor', 'Orca'), 'Orca が Cursor から消えた');
  assert.ok(!has(DAY1210_MUSE, 'claude', 'Meta Muse Ember 1.1'), 'Muse が Claude へ漏れた');
  assert.ok(has(DAY1210_MUSE, 'claude', 'Claude の M365 コネクタ'), 'Claude の項目が消えた');
});

test('実データ 12-10: Muse Ember が Claude に出ない', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-10');
  assert.ok(has(md, 'cursor', 'Meta Muse Ember 1.1'), '12-10 の cursor から Muse が消えた');
  assert.ok(!has(md, 'claude', 'Meta Muse Ember 1.1'), '12-10 の Muse が Claude へ漏れた');
  assert.ok(has(md, 'claude', 'Claude の M365 コネクタ'), '12-10 の claude から M365 コネクタが消えた');
  assert.ok(has(md, 'github-copilot', 'GitHub Copilot CLI'), '12-10 の github-copilot から Copilot CLI が消えた');
});

// ===== source PR #57 =====
// --- 2026-12-11: Cursor / Orca / その他ツール の Orca が Gemini ページへ抜ける ---
// Workspace Cleanup と Antigravity が Google 2点、Orca は1点。見出し側の Cursor にも
// 語が当たっているので、一意の Google でも その他 spill しない。
const DAY1211_ORCA_ITEM = `- [新機能] **Orca \`v1.4.302\` / \`v1.4.304\`** — Stably AI が 12/9 の版で、会話の途中でエージェントを切り替えられるようにし、利用上限に達した Claude の端末とワーカーを別アカウントへ自動で切り替えるようにした。12/10 の \`v1.4.304\` で自動切り替えを Codex と Antigravity にも広げた。
  - 挙動の変更: Workspace Cleanup が squash / rebase でマージ済みの PR のローカルブランチを消す（未マージの作業があるブランチは残す）。7日間静かなボットのサイドチャットは閉じる
  - https://github.com/stablyai/orca/releases`;
const DAY1211_ORCA = `# AI News Daily Summary — 2026-12-11

## 今日のハイライト

### 1. [廃止] OpenAI が ChatGPT のカスタム GPT を本日 12/11 に退役させる — GPT に業務手順を詰めて配る運用は終わり

**要点**: 退役する。

## カテゴリ別まとめ

### Cursor / Orca / その他ツール

${DAY1211_ORCA_ITEM}

### Google

- [新機能] **Gemini アプリのプラグイン** — Google が連携アプリとスキルをまとめたプラグインを Gemini アプリに加えた。
`;

test('Orca の Workspace Cleanup は本文だけでは Google に一意で当たる', () => {
  assert.deepEqual(catClassifySlugs(DAY1211_ORCA_ITEM), ['google']);
});

test('その他見出しの Orca は Cursor に残り、Gemini へ抜けない', () => {
  assert.ok(has(DAY1211_ORCA, 'cursor', 'Orca'), 'Orca が Cursor から消えた');
  assert.ok(!has(DAY1211_ORCA, 'google', 'Orca'), 'Orca が Gemini へ漏れた');
  assert.ok(has(DAY1211_ORCA, 'google', 'Gemini アプリのプラグイン'), 'Gemini の項目が消えた');
});

test('見出し側に語が無い項目は、その他見出しから別カテゴリへ出せる', () => {
  // #18 の Reflection AI は Cursor の語が無く、オープンウェイトへ一意
  assert.ok(has(DAY1006, 'open-weight', 'Reflection AI'), 'Reflection AI の spill が壊れた');
  assert.ok(has(DAY1006, 'cursor', 'Reflection AI'), 'Reflection AI が見出しの Cursor から消えた');
});

test('実データ 12-11: Orca が Gemini に出ない', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-11');
  assert.ok(has(md, 'cursor', 'Orca'), '12-11 の cursor から Orca が消えた');
  assert.ok(!has(md, 'google', 'Orca'), '12-11 の Orca が Gemini へ漏れた');
  assert.ok(has(md, 'google', 'Gemini アプリのプラグイン') || has(md, 'google', 'Google AI Ultra'), '12-11 の google から Gemini 項目が消えた');
});

// ===== source PR #58 =====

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
  // #56 が Claude Opus の二重加点を止めたので、Hugging Face と同点になる。見出し無しでは Claude も含む。
  assert.ok(catClassifySlugs(DAY1215_DEEPSEEK).includes('claude'), 'DeepSeek 本文から Claude が外れた');
  assert.ok(catClassifySlugs(DAY1215_DEEPSEEK).includes('open-weight'), 'DeepSeek 本文から Hugging Face が外れた');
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

// ===== source PR #59 =====
// --- 2026-12-16: Cowork の Mistral が オープンウェイト＋管理センターに同点勝ちし M365 Copilot から消える ---
// 複合見出し Microsoft / M365 Copilot / Copilot Studio の下で、Mistral と オープンウェイトが
// 2、管理センターと GCC が 2、Cowork が 1。headSlugs を見ない 1〜2同点は見出し外へ出す。
const DAY1216_COWORK = `- [新機能] **Copilot Cowork に Mistral Large 4** — Microsoft が Frontier Program の組織向けに、Copilot Cowork のモデル選択へ Mistral Large 4 を加えた（12/14〜）。Cowork で初めてのオープンウェイトモデルで、有効にするとデータは Mistral に渡り、DPA・Product Terms・データ所在地・SLA・Customer Copyright Commitment がどれも適用されない。既定は無効で、Auto の選択候補にも入らない。https://learn.microsoft.com/en-us/copilot/cowork/whats-new
  - 有効化: M365 管理センターの Copilot > Settings で「AI providers operating as independent processors」の Mistral AI に同意し、「Additional AI model choices (Frontier)」で有効にする（AI 管理者かグローバル管理者）
  - 前提: Copilot Credits の従量課金を構成する。GCC・GCC High・DoD とソブリンクラウドでは設定項目が出ない
  - \`cowork-models\` に「Open source and open weight models」節が新設された
  - https://learn.microsoft.com/en-us/copilot/cowork/cowork-models`;
const DAY1216_PURVIEW = `- [廃止] **Communication Compliance の Security Copilot 要約停止** — Microsoft が、Purview の Communication Compliance でレビュー担当者が Security Copilot のコンテキスト要約を作れないようにした（MC1593030・12/15 公開）。`;
const DAY1216_POWERAPPS = `- [破壊的変更] **XSLT 廃止で Power Apps の旧画面が崩れる** — Microsoft が、主要ブラウザーが XSLT を外したため Power Apps の旧 Advanced Find・レポートビューアーなどが空白や崩れた表示になると告知した（MC1592704・12/15）。`;
const DAY1216 = `# AI News Daily Summary — 2026-12-16

## 今日のハイライト

### 1. [廃止] Claude Science の単体アプリが本日 12/16 に終わる — 作業は自分で移す

**要点**: 終了する。

## カテゴリ別まとめ

### Microsoft / M365 Copilot / Copilot Studio

${DAY1216_COWORK}

${DAY1216_PURVIEW}

${DAY1216_POWERAPPS}

### Anthropic / Claude

- [新機能] **Claude Desktop の SSH セッション GA** — Anthropic が Claude Desktop の SSH セッションを GA にした。
`;

test('Cowork の Mistral は本文だけでは オープンウェイトと M365 管理の同点', () => {
  assert.deepEqual(catClassifySlugs(DAY1216_COWORK).sort(), ['m365-admin', 'open-weight']);
});

test('複合見出しでは Cowork の Mistral を M365 Copilot に残す', () => {
  const head = catHeadingSlugs('Microsoft / M365 Copilot / Copilot Studio');
  assert.deepEqual(head.sort(), ['m365-copilot', 'studio']);
  assert.deepEqual(catClassifySlugs(DAY1216_COWORK, head), ['m365-copilot']);
});

test('複合見出しの Cowork Mistral は M365 Copilot に出して オープンウェイトへ抜かない', () => {
  assert.ok(has(DAY1216, 'm365-copilot', 'Copilot Cowork に Mistral Large 4'), 'Cowork の Mistral が M365 Copilot から消えた');
  assert.ok(!has(DAY1216, 'open-weight', 'Copilot Cowork に Mistral Large 4'), 'Cowork の Mistral がオープンウェイトへ漏れた');
  assert.ok(!has(DAY1216, 'studio', 'Copilot Cowork に Mistral Large 4'), 'Cowork の Mistral が Studio へ漏れた');
  assert.ok(has(DAY1216, 'm365-admin', 'Communication Compliance'), 'Purview の項目が M365 管理から消えた');
  assert.ok(has(DAY1216, 'studio', 'Power Apps'), 'Power Apps の項目が Studio から消えた');
  assert.ok(has(DAY1216, 'claude', 'SSH セッション'), 'Claude の項目が消えた');
});

test('実データ 12-16: Cowork の Mistral が M365 Copilot に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-16');
  assert.ok(has(md, 'm365-copilot', 'Copilot Cowork に Mistral Large 4'), '12-16 の m365-copilot から Cowork の Mistral が消えた');
  assert.ok(!has(md, 'open-weight', 'Copilot Cowork に Mistral Large 4'), '12-16 の Cowork の Mistral がオープンウェイトへ漏れた');
});

// ===== source PR #61 =====
// --- 2026-12-19: 複合見出しで 3 同点1位が見出しを1つしか含まず、Studio が落ちる ---
// GitHub Copilot + Copilot Chat、M365 Copilot + Cowork、URL の openai + GPT- が各2。
// Copilot Studio は1なので、最高点∩見出しだと Studio が消える。
const DAY1219_ASTRA = `- [新機能+料金] **GPT-6.3 Astra が M365 Copilot で選べる** — Microsoft が 12/17、対象の利用者が Cowork・Word・Excel・PowerPoint・Copilot Studio で GPT-6.3 Astra を選べるようにした。Astra の利用は席ライセンスではなく従量課金で、管理者は M365 管理センターで使える人と支出を統制する。Copilot Chat には Frontier 経由で展開する（GitHub Copilot での GA は 12/13 既報。M365 Copilot での提供は本日はじめて）
  - Copilot Studio: Microsoft Copilot ハーネスのモデル表に GA・Available since December 16, 2026 として加わり、提供中のモデルは20から21になった
  - Cowork: \`cowork-models\` の表にはまだ載っていない（告知済み・表未掲載）
  - https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/available-today-openai-s-gpt-6-3-astra-in-microsoft-copilot/ba-p/4583376
  - https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-agent-model-availability`;
const DAY1219 = `# AI News Daily Summary — 2026-12-19

## 今日のハイライト

### 1. [破壊的変更] Claude Code の auto mode は 2027-02-16 からサーバー側の安全チェックが必須になる — 古い版では止まる

**要点**: 必須になる。

## カテゴリ別まとめ

### Microsoft 365 Copilot / Copilot Studio

${DAY1219_ASTRA}

- [予定] **XSLT 廃止で動かなくなる Power Apps の旧画面** — Microsoft が、代わりの新しい画面がまだ無い機能も含め、すべての代替を 2027年5月までに出すと書いた。

### Anthropic / Claude

- [新機能] **Claude Enterprise のプロジェクトタグ GA** — Anthropic がプロジェクトにタグを付けられるようにした。
`;

test('Astra 本文は GitHub Copilot・M365 Copilot・OpenAI の3同点', () => {
  assert.deepEqual(catClassifySlugs(DAY1219_ASTRA), []);
});

test('複合見出しでは Astra を Studio と M365 Copilot の両方に残す', () => {
  const head = catHeadingSlugs('Microsoft 365 Copilot / Copilot Studio');
  assert.deepEqual(head.sort(), ['m365-copilot', 'studio']);
  assert.deepEqual(catClassifySlugs(DAY1219_ASTRA, head).sort(), ['m365-copilot', 'studio']);
});

test('複合見出しの Astra は Studio から消さず GitHub Copilot へ抜かない', () => {
  assert.ok(has(DAY1219, 'studio', 'GPT-6.3 Astra が M365 Copilot で選べる'), 'Astra が Studio から消えた');
  assert.ok(has(DAY1219, 'm365-copilot', 'GPT-6.3 Astra が M365 Copilot で選べる'), 'Astra が M365 Copilot から消えた');
  assert.ok(!has(DAY1219, 'github-copilot', 'GPT-6.3 Astra が M365 Copilot で選べる'), 'Astra が GitHub Copilot へ漏れた');
  assert.ok(!has(DAY1219, 'openai', 'GPT-6.3 Astra が M365 Copilot で選べる'), 'Astra が OpenAI へ漏れた');
  assert.ok(has(DAY1219, 'studio', 'Power Apps'), 'Power Apps の項目が Studio から消えた');
  assert.ok(has(DAY1219, 'claude', 'プロジェクトタグ'), 'Claude の項目が消えた');
});

test('実データ 12-19: GPT-6.3 Astra が Studio に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-19');
  assert.ok(has(md, 'studio', 'GPT-6.3 Astra が M365 Copilot で選べる'), '12-19 の studio から Astra が消えた');
  assert.ok(has(md, 'm365-copilot', 'GPT-6.3 Astra が M365 Copilot で選べる'), '12-19 の m365-copilot から Astra が消えた');
  assert.ok(!has(md, 'github-copilot', 'GPT-6.3 Astra が M365 Copilot で選べる'), '12-19 の Astra が GitHub Copilot へ漏れた');
});

// ===== source PR #62 =====

// --- 2026-12-20: Microsoft / GitHub / Copilot Studio が一意の Studio だと M365 ページが空になる ---
// Copilot Studio だけが CAT_HEAD_RE に当たると、語の無い Edge 同期・タブ別会話が
// Studio にしか出ず、M365 Copilot のその日が空になる。Microsoft / GitHub の
// 複合判定を一意ヒットより先に行い、見出しカテゴリへ戻す。
const DAY1220_MS = `## カテゴリ別まとめ

### Microsoft / GitHub / Copilot Studio

- **CMR のアプリ起動と Power Apps Premium の自動割り当て**（ハイライト3参照）
- [予定] **Copilot デスクトップアプリと Edge の同期の延期** — Microsoft が Copilot デスクトップアプリと Edge のあいだでパスワード・個人情報・設定・閲覧履歴を任意で同期する機能の展開を延ばした。
- [予定] **Edge の Copilot のタブ別会話** — Microsoft が Edge の Copilot でタブごとに会話を分ける機能を起票した。
- [観測] **Targeted release の退役ページの改訂** — Microsoft が Targeted release を2027年1月に退役させると書いている。
- [観測] **Microsoft Foundry のモデル退役ページ** — Azure の \`gpt-4o\` はデプロイの退役が 2027-10-01。OpenAI API の削除日とは別の日付である。

### Anthropic / Claude

- **Claude Code \`2.1.353\`**（ハイライト1参照）
`;

test('Microsoft / GitHub / Copilot Studio 見出しは Studio 独占にしない', () => {
  assert.equal(catHeadingTarget('Microsoft / GitHub / Copilot Studio'), '*');
  assert.deepEqual(
    catHeadingSlugs('Microsoft / GitHub / Copilot Studio').sort(),
    ['github-copilot', 'm365-admin', 'm365-copilot', 'studio'],
  );
  assert.equal(catHeadingTarget('Copilot Studio / Power Platform'), 'studio');
  assert.equal(catHeadingTarget('Microsoft 365 Copilot'), 'm365-copilot');
  assert.equal(catHeadingTarget('GitHub Copilot'), 'github-copilot');
});

test('複合 Microsoft / GitHub 見出しの語無し項目は M365 Copilot から消えない', () => {
  assert.ok(has(DAY1220_MS, 'm365-copilot', 'Copilot デスクトップアプリと Edge の同期の延期'), 'Edge 同期が M365 Copilot から消えた');
  assert.ok(has(DAY1220_MS, 'm365-copilot', 'Edge の Copilot のタブ別会話'), 'タブ別会話が M365 Copilot から消えた');
  assert.ok(has(DAY1220_MS, 'studio', 'CMR のアプリ起動と Power Apps Premium の自動割り当て'), 'CMR が Studio から消えた');
  assert.ok(!has(DAY1220_MS, 'm365-copilot', 'CMR のアプリ起動と Power Apps Premium の自動割り当て'), 'Power Apps の CMR が M365 Copilot へ漏れた');
  assert.ok(has(DAY1220_MS, 'openai', 'Microsoft Foundry のモデル退役ページ'), 'Foundry が OpenAI から消えた');
  assert.ok(!has(DAY1220_MS, 'studio', 'Microsoft Foundry のモデル退役ページ'), 'Foundry が Studio へ独占された');
  assert.ok(!has(DAY1220_MS, 'claude', 'Copilot デスクトップアプリと Edge の同期の延期'), 'Edge 同期が Claude へ漏れた');
  assert.ok(has(DAY1220_MS, 'claude', 'Claude Code'), 'Claude の項目が消えた');
});

test('実データ 12-20: Edge 同期が M365 Copilot に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-20');
  assert.ok(has(md, 'm365-copilot', 'Copilot デスクトップアプリと Edge の同期の延期'), '12-20 の m365-copilot から Edge 同期が消えた');
  assert.ok(has(md, 'm365-copilot', 'Edge の Copilot のタブ別会話'), '12-20 の m365-copilot からタブ別会話が消えた');
  assert.ok(has(md, 'studio', 'CMR のアプリ起動と Power Apps Premium の自動割り当て'), '12-20 の studio から CMR が消えた');
  assert.ok(!has(md, 'm365-copilot', 'CMR のアプリ起動と Power Apps Premium の自動割り当て'), '12-20 の CMR が M365 Copilot へ漏れた');
  assert.ok(has(md, 'claude', 'Claude Code'), '12-20 の claude から Claude Code が消えた');
});

// ===== source PR #63 =====

// --- 2026-12-21: Microsoft / Copilot / Cowork が一意の M365 Copilot だと Studio が空になる ---
// Cowork だけが CAT_HEAD_RE に当たると、Copilot Studio の Learn 突合が M365 Copilot に
// 独占され、GCC の管理項目は Anthropic との3点同点で管理ページからも消える。
const DAY1221_MS = `## 今日のハイライト

### 1. [仕様] Microsoft IQ Business Plugins は Frontier テナントで既定「All users」になり、問い合わせデータを Fabric へ送る — Copilot の境界の外に出るデータが既定で生じる

**要点**: 設定は M365 管理センター。変更には AI Administrator が要る。

## カテゴリ別まとめ

### Microsoft / Copilot / Cowork

- **Microsoft IQ Business Plugins の既定**（ハイライト1参照）
- [新機能] **Cowork on mobile** — Microsoft が、iOS と Android の Microsoft Copilot アプリから Cowork を使えるようにした。GCC ではタスクがクラウドで動く。
- [仕様] **Cowork の GCC 向けページ** — Microsoft が、GCC の管理者は Cowork を含む支出ポリシーに利用者を加えて有効にすると明記した。Anthropic のモデル・App Builder・機能プラグインは使えず、Web 検索は既定オフ。
- [観測] **週次の Learn 文書突合** — 02 が目次3本（Copilot Studio 496・Copilot 148・Cowork 41 リンク）と追跡ページの計702 URL を突き合わせた。
- [仕様] **Cowork のメールヘッダー** — Cowork が送るメールに固定ヘッダーが付く。

### Anthropic / Claude

- [予定] **次の Opus での LLM 事前学習研究のブロック** — Anthropic が次の Opus から事前学習研究への利用をブロックする。
`;

test('Microsoft / Copilot / Cowork 見出しは M365 Copilot 独占にしない', () => {
  assert.equal(catHeadingTarget('Microsoft / Copilot / Cowork'), '*');
  assert.deepEqual(
    catHeadingSlugs('Microsoft / Copilot / Cowork').sort(),
    ['m365-admin', 'm365-copilot'],
  );
  assert.equal(catHeadingTarget('Microsoft 365 Copilot / Cowork'), 'm365-copilot');
  assert.equal(catHeadingTarget('Copilot Studio / Power Platform'), 'studio');
  assert.equal(catHeadingTarget('Anthropic / Claude'), 'claude');
});

test('複合 Microsoft / Copilot / Cowork 見出しの Studio と GCC は消えない', () => {
  assert.ok(has(DAY1221_MS, 'studio', '週次の Learn 文書突合'), 'Learn 突合が Studio から消えた');
  assert.ok(has(DAY1221_MS, 'm365-copilot', '週次の Learn 文書突合'), 'Learn 突合が M365 Copilot から消えた');
  assert.ok(has(DAY1221_MS, 'm365-admin', 'Cowork の GCC 向けページ'), 'GCC ページが M365 管理から消えた');
  assert.ok(has(DAY1221_MS, 'm365-admin', 'Cowork on mobile'), 'Cowork on mobile が M365 管理から消えた');
  assert.ok(has(DAY1221_MS, 'm365-copilot', 'Cowork のメールヘッダー'), 'メールヘッダーが M365 Copilot から消えた');
  assert.ok(!has(DAY1221_MS, 'studio', 'Cowork の GCC 向けページ'), 'GCC ページが Studio へ漏れた');
  assert.ok(!has(DAY1221_MS, 'claude', 'Cowork の GCC 向けページ'), 'GCC ページが Claude へ漏れた');
  assert.ok(!has(DAY1221_MS, 'apple', 'Cowork on mobile'), 'Cowork on mobile が Apple へ漏れた');
  assert.ok(has(DAY1221_MS, 'claude', '次の Opus での LLM 事前学習研究のブロック'), 'Claude の項目が消えた');
});

test('実データ 12-21: Learn 突合が Studio に、GCC が M365 管理に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-21');
  assert.ok(has(md, 'studio', '週次の Learn 文書突合'), '12-21 の studio から Learn 突合が消えた');
  assert.ok(has(md, 'm365-admin', 'Cowork の GCC 向けページ'), '12-21 の m365-admin から GCC ページが消えた');
  assert.ok(has(md, 'm365-admin', 'Cowork on mobile'), '12-21 の m365-admin から Cowork on mobile が消えた');
  assert.ok(has(md, 'm365-copilot', 'Cowork のメールヘッダー'), '12-21 の m365-copilot からメールヘッダーが消えた');
  assert.ok(!has(md, 'claude', 'Cowork の GCC 向けページ'), '12-21 の GCC ページが Claude へ漏れた');
  assert.ok(has(md, 'claude', '次の Opus での LLM 事前学習研究のブロック'), '12-21 の claude から Opus ブロックが消えた');
});

// ===== source PR #64 =====

// --- 2026-12-22: Microsoft / Copilot / GitHub がどの CAT_HEAD_RE にも当たらず消える ---
// Copilot$ は末尾一致なので「Microsoft / Copilot / GitHub」は落ちる。GitHub も
// GitHub Copilot と連続しない。見出しが null だと CLI・Studio・Partner Center・
// MAI Work Flash が全カテゴリから消える。
const DAY1222_MS = `## 今日のハイライト

### 3. [仕様] Agent 365 Business Analytics を使うには Copilot ライセンス50以上の割り当てが要る — 11/18 時点の条件は「1以上」だった

**要点**: Partner Center 12月と Learn の概要ページが利用条件を明記した。

## カテゴリ別まとめ

### Microsoft / Copilot / GitHub

- [新機能] **MAI Work Flash が Copilot Chat のモデルピッカーに加わる** — Microsoft が、北米の Frontier 参加者で M365 Copilot ライセンスを持つ利用者に、自社モデル MAI Work Flash を Copilot Chat のモデルピッカーで選べるようにし始めた。
- [新機能] **Copilot Managed Runtime のテスト用デプロイ先と承認** — CMR CLI 1.2.0 以降を使う開発者が、本番とは別の「test」デプロイ先で次の版を試し、本番へのデプロイに承認者の承認を必須にできるようになった。
- [仕様] **Partner Center 12月の新節** — Microsoft が Partner Center 12月に新節7本を加えた（ハイライト3のほか次の2点）。
- [予定] **Teams の Facilitator のフォローアップモードが2027年4月に延期** — Microsoft が会議チャットの Facilitator 機能のプレビューを延ばした。
- [仕様] **Copilot Studio ガイダンスハブの改訂** — Microsoft がガイダンスハブの December 節を更新した。
- [版更新] **Copilot CLI の pre-release** — GitHub が Copilot CLI の \`v1.0.130-0\` / \`v1.0.130-1\` を出した。

### Anthropic / Claude

- [仕様] **Claude の憲法 v2** — Anthropic が Claude の憲法を v2 に改めた。
`;

test('Microsoft / Copilot / GitHub 見出しは捨てない', () => {
  assert.equal(catHeadingTarget('Microsoft / Copilot / GitHub'), '*');
  assert.deepEqual(
    catHeadingSlugs('Microsoft / Copilot / GitHub').sort(),
    ['github-copilot', 'm365-admin', 'm365-copilot'],
  );
  assert.equal(catHeadingTarget('Microsoft / Copilot'), '*');
  assert.equal(catHeadingTarget('GitHub Copilot'), 'github-copilot');
  assert.equal(catHeadingTarget('Copilot Studio / Power Platform'), 'studio');
  assert.equal(catHeadingTarget('Microsoft 365 Copilot'), 'm365-copilot');
  assert.equal(catHeadingTarget('Anthropic / Claude'), 'claude');
  // 結合後は #63 / #62 がこれらの見出しを複合にする。単独 PR 時の一意前提は使わない。
  assert.equal(catHeadingTarget('Microsoft / Copilot / Cowork'), '*');
  assert.equal(catHeadingTarget('Microsoft / GitHub / Copilot Studio'), '*');
});

test('複合 Microsoft / Copilot / GitHub 見出しの項目は消えない', () => {
  assert.ok(has(DAY1222_MS, 'github-copilot', 'Copilot CLI の pre-release'), 'CLI が GitHub Copilot から消えた');
  assert.ok(has(DAY1222_MS, 'studio', 'Copilot Studio ガイダンスハブの改訂'), 'Studio ガイダンスが Studio から消えた');
  assert.ok(has(DAY1222_MS, 'm365-copilot', 'Copilot Managed Runtime のテスト用デプロイ先と承認'), 'CMR が M365 Copilot から消えた');
  assert.ok(has(DAY1222_MS, 'm365-copilot', 'MAI Work Flash'), 'MAI Work Flash が M365 Copilot から消えた');
  assert.ok(has(DAY1222_MS, 'm365-admin', 'Partner Center 12月の新節'), 'Partner Center が M365 管理から消えた');
  assert.ok(has(DAY1222_MS, 'm365-copilot', 'Teams の Facilitator'), 'Facilitator が M365 Copilot から消えた');
  assert.ok(!has(DAY1222_MS, 'studio', 'Partner Center 12月の新節'), 'Partner Center が Studio へ漏れた');
  assert.ok(!has(DAY1222_MS, 'claude', 'Copilot CLI の pre-release'), 'CLI が Claude へ漏れた');
  assert.ok(!has(DAY1222_MS, 'studio', 'Copilot CLI の pre-release'), 'CLI が Studio へ漏れた');
  assert.ok(has(DAY1222_MS, 'claude', 'Claude の憲法 v2'), 'Claude の項目が消えた');
});

test('実データ 12-22: GitHub Copilot と Studio が空にならない', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-22');
  assert.ok(has(md, 'github-copilot', 'Copilot CLI の pre-release'), '12-22 の github-copilot から CLI が消えた');
  assert.ok(has(md, 'studio', 'Copilot Studio ガイダンスハブの改訂'), '12-22 の studio からガイダンスが消えた');
  assert.ok(has(md, 'm365-copilot', 'Copilot Managed Runtime のテスト用デプロイ先と承認'), '12-22 の m365-copilot から CMR が消えた');
  assert.ok(has(md, 'm365-copilot', 'MAI Work Flash'), '12-22 の m365-copilot から MAI Work Flash が消えた');
  assert.ok(has(md, 'm365-admin', 'Partner Center 12月の新節'), '12-22 の m365-admin から Partner Center が消えた');
  assert.ok(!has(md, 'studio', 'Partner Center 12月の新節'), '12-22 の Partner Center が Studio へ漏れた');
  assert.ok(has(md, 'claude', 'Claude の憲法 v2'), '12-22 の claude から憲法 v2 が消えた');
});

// ===== source PR #65 =====

// --- 2026-12-26: 「開発ツール / オープンモデル」は複合だが受け皿が空で、語の無い項目が消える ---
// 開発ツール のフォールバックで target は * になる。オープンモデル は オープンウェイト に
// 当たらないので catHeadingSlugs が空になり、DeepSeek 画像検索のようにキーワードの無い
// API 更新が全カテゴリから消える。Orca / Grok は語があるので Cursor に残る。
const DAY1226_TOOLS = `# AI News Daily Summary — 2026-12-26

## 今日のハイライト

### 3. [新機能] Orca \`v1.4.323\` で Claude のサブエージェントの中身が見える — 止まっていた自作フックも動くようになった

**要点**: Stably AI が Orca を公開した。

## カテゴリ別まとめ

### Google

- [動向] **日常業務の試験 MultiVerse** — Google DeepMind が12モデルを試した。

### 開発ツール / オープンモデル

- **Orca \`v1.4.323\`**（ハイライト3参照）
- [新機能] **Tencent Hy4.1 flash の重み公開** — Tencent が Hugging Face で公開した。
- [新機能] **DeepSeek の画像検索** — DeepSeek が、検索 API で画像を探せるようにした（12/25）。
- [予定] **Grok 4.8 のモデル変更** — xAI の Grok 4.8 を差し替える。
`;

test('「開発ツール / オープンモデル」は Cursor とオープンウェイトの複合見出し', () => {
  assert.equal(catHeadingTarget('開発ツール / オープンモデル'), '*');
  assert.deepEqual(catHeadingSlugs('開発ツール / オープンモデル').sort(), ['cursor', 'open-weight']);
});

test('開発ツール / オープンモデル見出しで、語の無い DeepSeek が消えない', () => {
  assert.ok(has(DAY1226_TOOLS, 'cursor', 'DeepSeek の画像検索'), '語の無い DeepSeek が Cursor から消えた');
  assert.ok(has(DAY1226_TOOLS, 'open-weight', 'DeepSeek の画像検索'), '語の無い DeepSeek がオープンウェイトから消えた');
  assert.ok(has(DAY1226_TOOLS, 'cursor', 'Orca'), 'Orca が Cursor に無い');
  assert.ok(!has(DAY1226_TOOLS, 'open-weight', 'Orca'), 'Orca がオープンウェイトへ漏れた');
  assert.ok(has(DAY1226_TOOLS, 'cursor', 'Grok 4.8'), 'Grok が Cursor に無い');
  assert.ok(has(DAY1226_TOOLS, 'open-weight', 'Tencent Hy4.1'), 'Tencent がオープンウェイトに無い');
  assert.ok(!has(DAY1226_TOOLS, 'google', 'DeepSeek の画像検索'), 'DeepSeek が Google へ漏れた');
  assert.ok(has(DAY1226_TOOLS, 'google', '日常業務の試験 MultiVerse'));
});

test('実データ 12-26: DeepSeek が Cursor に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('12-26');
  assert.ok(has(md, 'cursor', 'DeepSeek の画像検索'), '12-26 の DeepSeek が Cursor から消えた');
  assert.ok(has(md, 'open-weight', 'DeepSeek の画像検索'), '12-26 の DeepSeek がオープンウェイトから消えた');
  assert.ok(has(md, 'cursor', 'Orca'), '12-26 の Orca が Cursor から消えた');
  assert.ok(!has(md, 'open-weight', 'Orca'), '12-26 の Orca がオープンウェイトへ漏れた');
  assert.ok(!has(md, 'google', 'DeepSeek の画像検索'), '12-26 の DeepSeek が Google へ漏れた');
});

// ===== source PR #67 =====

// --- 2026-12-27: 子行の macOS + OpenAI + MCP が3同点で Pomerado が全ページから消える ---
// 開発ツール / オープンモデル は複合だが catHeadingSlugs が空。本文は MCP・OpenAI・macOS
// （Apple）が1点ずつで空になる。先頭行は MCP だけなので、そこへ戻す。
const POMERADO = `- [新機能] **API の無いサイトを MCP サーバーに変える Pomerado** — Pomerado AI が、自然言語の指示からサイトを操作するコードを作るツールをオープンソースで公開している。AI を使うのは作るときだけで、実行時は決まった手順を繰り返す
  - 条件: コアは MIT ライセンス。macOS か Linux と、OpenAI の API キーが要る
  - https://github.com/Pomerado/pomerado
`;
const DAY1227_POM = `# AI News Daily Summary — 2026-12-27

## 今日のハイライト

### 3. [セキュリティ] Claude Opus 5.6 はルールを気にしすぎる — Anthropic の研究者も未修正だと認めた

**要点**: Opus 5.6 は制約を過剰に守る。

## カテゴリ別まとめ

### Anthropic / Claude

- **Claude Opus 5.6 の過剰なルール遵守**（ハイライト3参照）

### 開発ツール / オープンモデル

${POMERADO}
- [新機能] **Orca の Android 版 \`v0.0.84\`** — Stably AI がワークフローの進み具合を出した。
`;

test('Pomerado 本文は macOS+OpenAI+MCP の3同点で空、先頭行は MCP', () => {
  assert.deepEqual(catClassifySlugs(POMERADO), []);
  assert.deepEqual(catClassifyItem(POMERADO), ['mcp']);
});

test('複合見出しの Pomerado は MCP に出て Apple / OpenAI へ漏れない', () => {
  assert.ok(has(DAY1227_POM, 'mcp', 'Pomerado'), 'Pomerado が MCP から消えた');
  assert.ok(!has(DAY1227_POM, 'apple', 'Pomerado'), 'macOS で Apple へ漏れた');
  assert.ok(!has(DAY1227_POM, 'openai', 'Pomerado'), 'API キーで OpenAI へ漏れた');
  assert.ok(!has(DAY1227_POM, 'claude', 'Pomerado'), 'Pomerado が Claude へ漏れた');
  assert.ok(has(DAY1227_POM, 'cursor', 'Orca'), 'Orca が Cursor から消えた');
  assert.ok(has(DAY1227_POM, 'claude', 'Claude Opus 5.6 の過剰なルール遵守'));
});

test('実データ 12-27: Pomerado が MCP に出る', { skip: !existsSync(DAILY) && '05_ai-news-daily が無い' }, () => {
  const md = real('12-27');
  assert.ok(has(md, 'mcp', 'Pomerado'), '12-27 の MCP から Pomerado が消えた');
  assert.ok(!has(md, 'apple', 'Pomerado'), '12-27 の Pomerado が Apple へ漏れた');
  assert.ok(!has(md, 'openai', 'Pomerado'), '12-27 の Pomerado が OpenAI へ漏れた');
  assert.ok(has(md, 'cursor', 'Orca'), '12-27 の Orca が Cursor から消えた');
});

// ===== source PR #68 =====

// --- 2026-12-28: 「GitHub」見出しがどの CAT_HEAD_RE にも当たらず、GitHub Copilot が空になる ---
// GitHub Copilot は連続した語が要る。blog.github.com/changelog は github.blog と一致しない。
// ハイライト本文の Anthropic + Claude が一意の Claude になり、secret scanning が
// GitHub Copilot から消えて Claude へ漏れる。
const DAY1228_GH = `# AI News Daily Summary — 2026-12-28

## 今日のハイライト

### 3. [セキュリティ] Claude Code on the web と Cowork の障害で、クラウドのファイルが欠けた可能性がある — 復旧後も、中身が正しいとは限らない

**要点**: Anthropic が、12/27 の障害でクラウドのセッションの一部のファイルが失われたか壊れたおそれがあると公表した。

### 5. [新機能+破壊的変更] GitHub が Anthropic の OAuth トークンを含む push を既定で止める — Claude の認証情報の混入を、公開前に防げる

**要点**: GitHub が 12/26、secret scanning の検出対象に Anthropic の OAuth トークンとクライアントシークレットを加えた。

- https://blog.github.com/changelog/2026-12-26-secret-scanning-adds-anthropic-and-baseten-detectors/

## カテゴリ別まとめ

### Anthropic / Claude

- **Claude Code on the web と Cowork の障害**（ハイライト3参照）

### GitHub

- **secret scanning の Anthropic 対応**（ハイライト5参照）
- [仕様] **公開リポジトリでは無料で止まる** — 組織のプライベートでは GitHub Secret Protection の契約が要る。
`;

test('「GitHub」見出しは GitHub Copilot', () => {
  assert.equal(catHeadingTarget('GitHub'), 'github-copilot');
  assert.deepEqual(catHeadingSlugs('GitHub'), ['github-copilot']);
  assert.equal(catHeadingTarget('GitHub Copilot'), 'github-copilot');
  assert.equal(catHeadingTarget('Anthropic / Claude'), 'claude');
});

test('GitHub 見出しの secret scanning は GitHub Copilot に出る', () => {
  assert.ok(has(DAY1228_GH, 'github-copilot', 'secret scanning の Anthropic 対応'), '参照行が GitHub Copilot から消えた');
  assert.ok(has(DAY1228_GH, 'github-copilot', 'GitHub が Anthropic'), 'HL5 が GitHub Copilot から消えた');
  assert.ok(has(DAY1228_GH, 'github-copilot', '公開リポジトリでは無料で止まる'), '語の無い GitHub 項目が消えた');
  assert.ok(has(DAY1228_GH, 'claude', 'Claude Code on the web と Cowork の障害'), 'Claude の障害が消えた');
  assert.ok(!has(DAY1228_GH, 'github-copilot', 'Claude Code on the web と Cowork の障害'), 'Claude の障害が GitHub Copilot へ漏れた');
});

test('実データ 12-28: GitHub Copilot が空にならない', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-28');
  assert.ok(has(md, 'github-copilot', 'secret scanning の Anthropic 対応'), '12-28 の github-copilot から secret scanning が消えた');
  assert.ok(has(md, 'github-copilot', 'GitHub が Anthropic'), '12-28 の github-copilot から HL5 が消えた');
  assert.ok(has(md, 'claude', 'Claude Code on the web と Cowork の障害'), '12-28 の claude から障害が消えた');
  assert.ok(!has(md, 'github-copilot', 'Claude Code on the web と Cowork の障害'), '12-28 の障害が GitHub Copilot へ漏れた');
});

// ===== source PR #69 =====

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

// ===== source PR #70 =====

// --- 2026-12-30: 偽の配布サイトが管理の「配布」に当たり、Cursor 認証情報ハイライトが消える ---
// 題は Claude + Cursor。本文の ChatGPT と 配布サイト が加わると 3〜4 同点で空。
// Cursor 見出しからの参照は無いので、参照の無いハイライト経路で Cursor ページから消える。
const HL2_1230 = `### 2. [セキュリティ] Claude Code と Cursor の認証情報を盗むマルウェアが、偽の配布サイトで広がっている — ツールの欠陥ではなく、別のソフトの入手先から感染する

**要点**: Palo Alto Networks の Unit 42 が 12/28、Windows 向けマルウェア「Digger」の調査を公表した。狙いがブラウザーのパスワードだけでなく、コーディングツールのログイン情報にも広がった。

**詳細**:
- 入り口: PuTTY や FortiClient など約40製品をかたる、100以上の偽サイト。4月には、ChatGPT が案内したリンクから感染した例があった
- 盗むもの: Claude Code の認証情報、Cursor の認証トークン
`;
const DAY1230_MALWARE = `# AI News Daily Summary — 2026-12-30

## 今日のハイライト

${HL2_1230}

## カテゴリ別まとめ

### Anthropic / Claude

- **Claude Code の認証情報を狙うマルウェア**（ハイライト2参照）
- [セキュリティ] **Claude Desktop の端末検査の続報** — Anthropic が項目を公表した。

### 開発ツール / その他エージェント

- [新機能] **Orca の Android 版** — Stably AI が pre-release を出した。
`;

test('配布サイトは管理の配布に当てない', () => {
  assert.ok(!catClassifySlugs('偽の配布サイトでマルウェアが広がっている').includes('m365-admin'), '配布サイトを管理の配布と読んだ');
  assert.ok(catClassifySlugs('管理者が承認済みスキルを全社に配布できる').includes('m365-admin'), '管理の配布が外れた');
});

test('HL2 本文は ChatGPT で 3 同点、題だけなら Claude と Cursor', () => {
  assert.deepEqual(catClassifySlugs(HL2_1230), []);
  assert.deepEqual(catHighlightSlugs(HL2_1230).sort(), ['claude', 'cursor']);
});

test('Cursor 認証情報ハイライトは Cursor ページから消えない', () => {
  assert.ok(has(DAY1230_MALWARE, 'cursor', 'Claude Code と Cursor の認証情報'), 'Cursor ページから認証情報ハイライトが消えた');
  assert.ok(has(DAY1230_MALWARE, 'claude', 'Claude Code と Cursor の認証情報'), 'Claude ページから認証情報ハイライトが消えた');
  assert.ok(!has(DAY1230_MALWARE, 'm365-admin', 'Claude Code と Cursor の認証情報'), '配布サイトで M365 管理へ漏れた');
  assert.ok(!has(DAY1230_MALWARE, 'openai', 'Claude Code と Cursor の認証情報'), '本文の ChatGPT で OpenAI へ漏れた');
});

test('実データ 12-30: Cursor に認証情報マルウェアのハイライトが出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-30');
  assert.ok(has(md, 'cursor', 'Claude Code と Cursor の認証情報'), '12-30 の Cursor から認証情報ハイライトが消えた');
  assert.ok(has(md, 'claude', 'Claude Code と Cursor の認証情報'), '12-30 の Claude から認証情報ハイライトが消えた');
  assert.ok(!has(md, 'm365-admin', 'Claude Code と Cursor の認証情報'), '12-30 の認証情報ハイライトが M365 管理へ漏れた');
  assert.ok(!has(md, 'openai', 'Claude Code と Cursor の認証情報'), '12-30 の認証情報ハイライトが OpenAI へ漏れた');
  assert.ok(has(md, 'cursor', 'Orca の Android 版'), '12-30 の Android 版が Cursor に無い');
});

// ===== source PR #71 =====

// --- 2026-12-31: Copilot Studio / Power Platform / Microsoft が一意の Studio だと M365 ページが空になる ---
// Copilot Studio と Power Platform だけが CAT_HEAD_RE に当たると、GCC・SharePoint・Cowork
// の項目が Studio にしか出ず、M365 Copilot と M365 管理のその日が空になる。
// 末尾の Microsoft を Copilot 側でも拾い、複合見出しにする。
const DAY1231_MS = `## カテゴリ別まとめ

### Copilot Studio / Power Platform / Microsoft

- **Mac 版 Office の更新停止**（ハイライト2参照）
- **AB-620 の範囲変更**（ハイライト4参照）
- **Power Pages のクライアント API の GA**（ハイライト5参照）
- [廃止] **App Builder と Vibe の退役** — App Builder エージェントと vibe.powerapps.com が本日 12/31 に退役し、未移行のアプリは以後開けなくなる。自動移行: アプリの「Migrate app」から Copilot Cowork へ移す。手動移行: Cowork か Copilot Studio のアプリ機能で作り直す。
- [予定] **SharePoint のナレッジベースの日程と課金** — Frontier プレビュー中の SharePoint Knowledge Base が、2027年2月から3月にパブリックプレビュー、5月に GA になる。定期更新は MC が「Cowork か Autopilot で可能」としている。
- [予定] **政府クラウドへの展開** — イベントや予定でエージェントを動かすトリガーが、2027年2月に GCC High で GA になる。モデル駆動型アプリの行の要約は、2027年1月に GCC と GCC High で GA になる。
- [観測] **Copilot の管理者向け Learn の一括更新** — Copilot の管理者向け8ページが 12/30 00:45Z に同じコミットで更新された。

### Anthropic / Claude

- [予定] **claude.ai の Sonnet 4.6 は明日外れる（残り1日）** — Anthropic が 12/8 にモデル選択から Claude Sonnet 4.6 を外す。
`;

test('Copilot Studio / Power Platform / Microsoft 見出しは Studio と M365 Copilot の複合', () => {
  assert.equal(catHeadingTarget('Copilot Studio / Power Platform / Microsoft'), '*');
  assert.deepEqual(
    catHeadingSlugs('Copilot Studio / Power Platform / Microsoft').sort(),
    ['m365-copilot', 'studio'],
  );
  // 既存の一意見出しは壊さない
  assert.equal(catHeadingTarget('Copilot Studio / Power Platform'), 'studio');
  assert.equal(catHeadingTarget('Microsoft 365 Copilot'), 'm365-copilot');
});

test('複合 Studio / Microsoft 見出しの管理項目は M365 から消えず、Studio 項目は残る', () => {
  assert.ok(has(DAY1231_MS, 'm365-admin', '政府クラウドへの展開'), 'GCC が M365 管理から消えた');
  assert.ok(has(DAY1231_MS, 'm365-admin', 'Copilot の管理者向け Learn の一括更新'), '管理者向け Learn が M365 管理から消えた');
  assert.ok(has(DAY1231_MS, 'm365-copilot', 'SharePoint のナレッジベースの日程と課金'), 'SharePoint KB が M365 Copilot から消えた');
  assert.ok(has(DAY1231_MS, 'm365-copilot', 'App Builder と Vibe の退役'), 'App Builder が M365 Copilot から消えた');
  assert.ok(has(DAY1231_MS, 'studio', 'App Builder と Vibe の退役'), 'App Builder が Studio から消えた');
  assert.ok(has(DAY1231_MS, 'studio', 'AB-620 の範囲変更'), 'AB-620 が Studio から消えた');
  assert.ok(has(DAY1231_MS, 'studio', 'Power Pages のクライアント API の GA'), 'Power Pages が Studio から消えた');
  assert.ok(!has(DAY1231_MS, 'studio', '政府クラウドへの展開'), 'GCC が Studio へ独占された');
  assert.ok(!has(DAY1231_MS, 'studio', 'Copilot の管理者向け Learn の一括更新'), '管理者向け Learn が Studio へ独占された');
  assert.ok(!has(DAY1231_MS, 'claude', 'SharePoint のナレッジベース'), 'SharePoint KB が Claude へ漏れた');
  assert.ok(has(DAY1231_MS, 'claude', 'claude.ai の Sonnet 4.6 は明日外れる'), 'Claude の項目が消えた');
});

test('実データ 12-31: GCC と SharePoint が M365 に出る', {
  skip: !existsSync(DAILY) && '05_ai-news-daily が無い',
}, () => {
  const md = real('12-31');
  assert.ok(has(md, 'm365-admin', '政府クラウドへの展開'), '12-31 の m365-admin から GCC が消えた');
  assert.ok(has(md, 'm365-admin', 'Copilot の管理者向け Learn の一括更新'), '12-31 の m365-admin から管理者向け Learn が消えた');
  assert.ok(has(md, 'm365-copilot', 'SharePoint のナレッジベースの日程と課金'), '12-31 の m365-copilot から SharePoint KB が消えた');
  assert.ok(has(md, 'm365-copilot', 'App Builder と Vibe の退役'), '12-31 の m365-copilot から App Builder が消えた');
  assert.ok(has(md, 'studio', 'AB-620 の範囲変更'), '12-31 の studio から AB-620 が消えた');
  assert.ok(has(md, 'studio', 'Power Pages のクライアント API の GA'), '12-31 の studio から Power Pages が消えた');
  assert.ok(!has(md, 'studio', '政府クラウドへの展開'), '12-31 の GCC が Studio へ独占された');
  assert.ok(has(md, 'claude', 'Anthropic への侵入の試み'), '12-31 の claude から侵入の試みが消えた');
});
