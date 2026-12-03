import type { DeliverySimulationClock } from '@/types'

/** Restore wall-clock time without creating timers or replaying missed events. */
export function restoredElapsed(clock: DeliverySimulationClock, now: number, totalDurationMs: number): number {
  const sampledAt = Number.isFinite(clock.sampledAt) ? clock.sampledAt ?? now : now
  const offlineMs = clock.paused ? 0 : Math.max(0, now - sampledAt) * clock.speed
  return Math.min(totalDurationMs, Math.max(0, clock.elapsedMs + offlineMs))
}
