// 注目予定の「日の無い月」が、今週の日付に潰れないことを検査する。
// 実行: node --test tests/*.test.mjs
// 2026-12-01 のダイジェストは、日が決まっていない期限を次の形で書いている。
//   industry「今後の期限」: **12月中（日付未公表）**
//   daily「直近の注目予定」: **12月上旬** / **12月中旬**
//   Copilot「次の節目」: **2027年1月中旬** / **2027年2月末**
// 同じ日の **12月1日** は今週の日付である。中・上旬・中旬・末を日として読むと、
// 日付未公表の統合や月の幅が 12/1 の停止と同じ今週トグルへ入る。
// 括弧を「（本日）」と取り違えると、未公表の注記が本日の印に変わる。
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

const DIGEST_ID = '2026-12-01';
const DIGEST = new Date(2026, 11, 1);

function placed(raw, activeId = DIGEST_ID) {
  state.activeId = activeId;
  const parsed = parseScheduleLabel(raw);
  const [y, m, d] = activeId.slice(0, 10).split('-').map(Number);
  return { parsed, anchor: schedAnchor(parsed, new Date(y, m - 1, d)) };
}

test('12月1日は今週の日付、12月中（日付未公表）は12月の月トグル', () => {
  const day = placed('12月1日');
  assert.deepEqual(day, {
    parsed: { day: '12/1', quals: [], year: null },
    anchor: { kind: 'day', y: 2026, m: 12, d: 1 },
  });
  assert.equal(weekTitle(new Date(2026, 11, 1), DIGEST), '今週');

  const unpublished = placed('12月中（日付未公表）');
  assert.deepEqual(unpublished, {
    parsed: { day: '', quals: ['12月中（日付未公表）'], year: null },
    anchor: { kind: 'month', y: 2026, m: 12 },
  });
  assert.equal(unpublished.parsed.quals.includes('（本日）'), false);
  assert.equal(unpublished.parsed.quals.includes('本日'), false);
});

test('12月上旬と12月中旬は日付にせず、旬を残して12月に置く', () => {
  assert.deepEqual(placed('12月上旬'), {
    parsed: { day: '', quals: ['12月上旬'], year: null },
    anchor: { kind: 'month', y: 2026, m: 12 },
  });
  assert.deepEqual(placed('12月中旬'), {
    parsed: { day: '', quals: ['12月中旬'], year: null },
    anchor: { kind: 'month', y: 2026, m: 12 },
  });
});

test('年付きの中旬と月末は、その年の月トグルに幅を残す', () => {
  assert.deepEqual(placed('2027年1月中旬'), {
    parsed: { day: '', quals: ['2027', '1月中旬'], year: 2027 },
    anchor: { kind: 'month', y: 2027, m: 1 },
  });
  assert.deepEqual(placed('2027年2月末'), {
    parsed: { day: '', quals: ['2027', '2月末'], year: 2027 },
    anchor: { kind: 'month', y: 2027, m: 2 },
  });
});
