import assert from 'node:assert/strict'
import test from 'node:test'
import { restoredElapsed } from '../src/simulation/delivery/clock.ts'
import { DeliveryTimeline } from '../src/simulation/delivery/timeline.ts'
import { STAGE_CONFIG, STAGE_SEQUENCE } from '../src/data/delivery.ts'
import type { DeliveryConfig, DeliverySimulationFrame } from '../src/simulation/delivery/types.ts'
import type { DeliverySimulationClock } from '../src/types/domain.ts'

const clock: DeliverySimulationClock = { elapsedMs: 10000, speed: 1, paused: false, progress: 1 / 9, routeProgress: null, sampledAt: 100000 }
const spans = { ORDER_PLACED: 0, PREPARING: 0, READY_FOR_PICKUP: 0, DRIVER_PICKING_UP: .12, ON_THE_WAY: .7, NEARBY: .18, DELIVERED: 0 }
const config: DeliveryConfig = { modeId: 'standard', speed: 1, events: [], stages: STAGE_SEQUENCE.map(status => ({ status, label: STAGE_CONFIG[status].label, durationMs: STAGE_CONFIG[status].durationMs, routeSpan: spans[status] })) }
const timeline = new DeliveryTimeline(config)
function frame(elapsed: number): DeliverySimulationFrame { return timeline.frameAt(elapsed, 1, false) }
test('default journey is exactly 90 seconds', () => assert.equal(timeline.totalDurationMs, 90000))
test('stage boundaries come from configured timings', () => {
  assert.equal(frame(2999).status, 'ORDER_PLACED')
  assert.equal(frame(3000).status, 'PREPARING')
  assert.equal(frame(23000).status, 'READY_FOR_PICKUP')
  assert.equal(frame(30000).status, 'DRIVER_PICKING_UP')
  assert.equal(frame(40000).status, 'ON_THE_WAY')
  assert.equal(frame(75000).status, 'NEARBY')
  assert.equal(frame(90000).status, 'DELIVERED')
})
test('offline time advances at last selected speed', () => assert.equal(restoredElapsed({ ...clock, speed: 4 }, 105000, 90000), 30000))
test('restoration never exceeds terminal time', () => assert.equal(restoredElapsed(clock, 9999999, 90000), 90000))
test('paused order does not advance offline', () => assert.equal(restoredElapsed({ ...clock, paused: true }, 200000, 90000), 10000))
test('clock going backward does not subtract progress', () => assert.equal(restoredElapsed(clock, 90000, 90000), 10000))
test('old snapshots without epoch sample do not invent elapsed time', () => assert.equal(restoredElapsed({ ...clock, sampledAt: undefined }, 200000, 90000), 10000))
test('speed changes ETA without changing route progress', () => {
  const normal = timeline.frameAt(50000, 1, false)
  const fast = timeline.frameAt(50000, 4, false)
  assert.equal(normal.routeProgress, fast.routeProgress)
  assert.equal(fast.etaMs, 10000)
})
test('completed frame is paused and at the destination', () => {
  assert.equal(frame(95000).paused, true)
  assert.equal(frame(95000).routeProgress, 1)
})
