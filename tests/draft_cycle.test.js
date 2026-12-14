'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { rotatePacks, pickDraftCycles, normalizeDraftCycle, DRAFT_CYCLES } = require('../session.js');
const { mulberry32 } = require('../pack_generator.js');

test('選別の儀：回す順番どおりに、前の人の束が次の人へ渡る', () => {
  const packs = { 1: 'a', 2: 'b', 3: 'c', 4: 'd' };
  // 4→2→1→3→4
  assert.deepEqual(rotatePacks(packs, [4, 2, 1, 3]), { 2: 'd', 1: 'b', 3: 'a', 4: 'c' });
  // 以前の左右の指定も使える
  assert.deepEqual(rotatePacks(packs, 'L'), { 4: 'a', 1: 'b', 2: 'c', 3: 'd' });
  assert.deepEqual(rotatePacks(packs, 'R'), { 2: 'a', 3: 'b', 4: 'c', 1: 'd' });
});

test('選別の儀：直前の束と同じ順番は続かない（ラウンドをまたいでも）', () => {
  assert.equal(DRAFT_CYCLES.length, 6);
  for (let seed = 1; seed <= 200; seed++) {
    const rng = mulberry32(seed);
    let prev = null;
    for (let round = 0; round < 3; round++) {
      const cycles = pickDraftCycles(round === 0 ? 3 : 1, rng, prev);
      for (const c of cycles) {
        const now = normalizeDraftCycle(c);
        assert.ok(now, '4人を一周する順番になっている');
        if (prev) assert.notDeepEqual(now, normalizeDraftCycle(prev));
        prev = c;
      }
    }
  }
});
