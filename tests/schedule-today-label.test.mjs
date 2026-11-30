// 注目予定の「M/D（本日）」が、日付を残したまま本日の印になることを検査する。
// 実行: node --test tests/*.test.mjs
// 2026-11-30 のダイジェストは、退役の束を **11/30（本日）** で書いている。
// 括弧ごと日付を捨てると、その束は時期トグルへ落ち、今週の欄から消える。
// 修飾が「（本日）」でも「本日」でも、同じ本日の印として残す。
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
const { parseScheduleLabel, schedAnchor, weekTitle, state } = Function(
  `${script}\nreturn { parseScheduleLabel, schedAnchor, weekTitle, state };`,
)();

const DIGEST_ID = '2026-11-30';
const DIGEST = new Date(2026, 10, 30);

function placed(raw, activeId = DIGEST_ID) {
  state.activeId = activeId;
  const parsed = parseScheduleLabel(raw);
  const [y, m, d] = activeId.slice(0, 10).split('-').map(Number);
  return { parsed, anchor: schedAnchor(parsed, new Date(y, m - 1, d)) };
}

test('「11/30（本日）」は日付を残し、本日の印だけを修飾にする', () => {
  assert.deepEqual(placed('11/30（本日）'), {
    parsed: { day: '11/30', quals: ['（本日）'], year: null },
    anchor: { kind: 'day', y: 2026, m: 11, d: 30 },
  });
  assert.deepEqual(placed('11/30 本日'), {
    parsed: { day: '11/30', quals: ['本日'], year: null },
    anchor: { kind: 'day', y: 2026, m: 11, d: 30 },
  });
});

test('その日と翌日の停止は今週、翌月曜は来週', () => {
  assert.equal(weekTitle(new Date(2026, 10, 30), DIGEST), '今週');
  assert.equal(weekTitle(new Date(2026, 11, 1), DIGEST), '今週');
  assert.equal(weekTitle(new Date(2026, 11, 7), DIGEST), '来週');
  assert.deepEqual(placed('12/1').anchor, { kind: 'day', y: 2026, m: 12, d: 1 });
});
