// 注目予定の「YYYY年M月」が、同じ月の YYYY-MM-DD に潰れないことを検査する。
// 実行: node --test tests/*.test.mjs
// 2026-12-02 の日次「直近の注目予定」は、月の幅と特定の日を隣に置いている。
//   **2027-01-01**: Anthropic の新しい開示期限
//   **2027年1月**: Power Automate の AI 機能と、管理者主導のオンボーディング
//   **2027-02-01**: gpt-5.5-cyber-preview の停止、ほか
//   **2027年2月**: VS Code の Copilot から Local harness を削除
// 「年＋月」の空の余りを 1 日と読むと、月全体の予定が 1/1・2/1 の週トグルへ入る。
// 中旬・末が付いた形は別検査。ここでは余りが空のラベルだけを固定する。
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
const { parseScheduleLabel, schedAnchor, state } = Function(
  `${script}\nreturn { parseScheduleLabel, schedAnchor, state };`,
)();

const DIGEST_ID = '2026-12-02';

function placed(raw, activeId = DIGEST_ID) {
  state.activeId = activeId;
  const parsed = parseScheduleLabel(raw);
  const [y, m, d] = activeId.slice(0, 10).split('-').map(Number);
  return { parsed, anchor: schedAnchor(parsed, new Date(y, m - 1, d)) };
}

test('2027年1月は1月の月トグル、2027-01-01は1月1日のまま', () => {
  assert.deepEqual(placed('2027年1月'), {
    parsed: { day: '', quals: ['2027', '1月'], year: 2027 },
    anchor: { kind: 'month', y: 2027, m: 1 },
  });
  assert.deepEqual(placed('2027-01-01'), {
    parsed: { day: '1/1', quals: ['2027'], year: 2027 },
    anchor: { kind: 'day', y: 2027, m: 1, d: 1 },
  });
});

test('2027年2月は2月の月トグル、2027-02-01は2月1日のまま', () => {
  assert.deepEqual(placed('2027年2月'), {
    parsed: { day: '', quals: ['2027', '2月'], year: 2027 },
    anchor: { kind: 'month', y: 2027, m: 2 },
  });
  assert.deepEqual(placed('2027-02-01'), {
    parsed: { day: '2/1', quals: ['2027'], year: 2027 },
    anchor: { kind: 'day', y: 2027, m: 2, d: 1 },
  });
});
