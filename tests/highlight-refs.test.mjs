// ハイライト4・5の参照が、カテゴリ別ページにそのハイライトを出すことを固定する。
// 2026-12-24 に上限が5件になり、2026-12-25 の日次がハイライト4・5を使った。
// 実行: node --test tests/*.test.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
const { extractCategoryDay } = Function(
  `${script}\nreturn { extractCategoryDay };`,
)();

function highlightNumbers(day) {
  if (!day) return [];
  return day.highlights.map((md) => (md.match(/^###\s*(\d+)\./m) || [])[1]).filter(Boolean);
}

const DAY = `# AI News Daily Summary — 2026-12-25

## 今日のハイライト

### 4. [新機能] ChatGPT と Codex が音声の生成に対応した — 別のツールが要らない

**要点**: OpenAI が音声生成を出した。

### 5. [新機能] Z.ai が GLM-5.4 の重みを公開した — 自社の環境で動かせる

**要点**: Z.ai が GLM-5.4 の重みを公開した。

## カテゴリ別まとめ

### OpenAI / Codex / ChatGPT

- **ChatGPT と Codex の音声生成**（ハイライト4参照）

### 開発ツール / その他エージェント

- **GLM-5.4 の重み公開**（ハイライト5参照）
`;

test('ハイライト4の参照は OpenAI のページにそのハイライトを出す', () => {
  assert.deepEqual(highlightNumbers(extractCategoryDay(DAY, 'openai')), ['4']);
  assert.ok(!highlightNumbers(extractCategoryDay(DAY, 'claude')).includes('4'));
});

test('ハイライト5の参照は開発ツールのページにそのハイライトを出す', () => {
  assert.deepEqual(highlightNumbers(extractCategoryDay(DAY, 'cursor')), ['5']);
  assert.ok(!highlightNumbers(extractCategoryDay(DAY, 'openai')).includes('5'));
});
