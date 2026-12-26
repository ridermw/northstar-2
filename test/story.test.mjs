import test from 'node:test'
import assert from 'node:assert/strict'
import { pose } from '../src/story.ts'

test('waiting cannot trigger a departure', () => {
  assert.deepEqual(pose(-1), pose(-100))
  assert.equal(pose(0).lit, 0)
  assert.equal(pose(0).distance, 0)
})
test('the lid clears the star, the star rises before crossing, and the train waits for the light', () => {
  for (let frame = 0; frame < 1200; frame++) {
    const p = pose(frame / 60)
    for (const value of Object.values(p)) if (typeof value === 'number') assert.ok(Number.isFinite(value))
    if (p.lift > 0.06) assert.ok(p.lid > 1.3)
    if (p.flight > 0) assert.equal(p.lift, 1)
    if (p.lit > 0.05) assert.equal(p.flight, 1)
    if (p.distance > 0) assert.equal(p.lit, 1)
  }
})
test('changed state persists and train clears the camera', () => {
  assert.ok(pose(17).distance > 42)
  assert.equal(pose(3600).lit, 1)
  assert.ok(pose(3600).done)
})
