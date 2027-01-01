// 2027 年のダイジェストパスと、年付きの予定ラベルを固定する。
// files.json の先頭が digests/2027/01/ になったあと、日付一覧や注目予定が
// 2026 年前提に戻ると、最新日が消えるか 1 月の期限が時期トグルへ落ちる。
// 実行: node --test tests/*.test.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
const { parseEntry, parseScheduleLabel, schedAnchor, digestDate, digestYear, state } = Function(
  `${script}\nreturn { parseEntry, parseScheduleLabel, schedAnchor, digestDate, digestYear, state };`,
)();

test('2027 年のダイジェストと日次パスは日付一覧の項目になる', () => {
  const digest = parseEntry('digests/2027/01/ai-news-2027-01-01.md');
  assert.equal(digest.kind, 'date');
  assert.equal(digest.id, '2027-01-01');
  assert.equal(digest.bucket, '2027-01');
  assert.equal(digest.sort, '20270101');
  assert.equal(digest.fullLabel, '2027-01-01');

  const daily = parseEntry('daily/2027/ai-news-daily-2027-01-01.md');
  assert.equal(daily.kind, 'date');
  assert.equal(daily.id, '2027-01-01');
  assert.equal(daily.bucket, '2027-01');
  assert.equal(daily.sort, '20270101');
});

test('開いている 2027-01-01 では、年付きの予定が 2027 年の日付と月に残る', () => {
  state.activeId = '2027-01-01';
  assert.equal(digestYear(), 2027);

  const day = parseScheduleLabel('2027-01-05');
  assert.equal(day.day, '1/5');
  assert.equal(day.year, 2027);
  assert.deepEqual(schedAnchor(day, digestDate()), { kind: 'day', y: 2027, m: 1, d: 5 });

  const month = parseScheduleLabel('2027年1月');
  assert.equal(month.year, 2027);
  assert.deepEqual(month.quals, ['1月']);
  assert.deepEqual(schedAnchor(month, digestDate()), { kind: 'month', y: 2027, m: 1 });
});
