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

