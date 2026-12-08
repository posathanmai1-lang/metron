import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateProjection, scheduledPeriods } from './attendance.mjs';

test('unselected dates preserve the original attendance', () => {
  assert.deepEqual(calculateProjection(new Map()), { present: 0, missed: 0, percentage: 78 });
});

test('two nonconsecutive selections use their individual class loads', () => {
  const selections = new Map();
  selections.set(9, 'present');
  selections.set(18, 'leave');
  assert.deepEqual(calculateProjection(selections), {
    present: 6, missed: 5, percentage: 16200 / 211,
  });
});

test('past days, weekends and the sample holiday add no periods', () => {
  assert.deepEqual([8, 12, 13, 25, 32].map(scheduledPeriods), [0, 0, 0, 0, 0]);
});
