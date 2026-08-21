import type { DeliveryConfig, DeliverySimulationFrame, DeliveryStageSpec } from './types'

function clamp01(value: number): number {
  if (value <= 0) return 0
  if (value >= 1) return 1
  return value
}

export class DeliveryTimeline {
  readonly totalDurationMs: number
  readonly terminal: DeliveryStageSpec
  private readonly timed: DeliveryStageSpec[]

  constructor(config: DeliveryConfig) {
    this.timed = config.stages.filter((stage) => stage.durationMs > 0)
    const last = config.stages[config.stages.length - 1]
    if (!last) throw new Error('DeliveryConfig.stages must not be empty')
    this.terminal = last
    this.totalDurationMs = this.timed.reduce((sum, stage) => sum + stage.durationMs, 0)
  }

  frameAt(elapsedMs: number, speed: number, paused: boolean): DeliverySimulationFrame {
    const elapsed = Math.min(Math.max(0, elapsedMs), this.totalDurationMs)
    const remaining = this.totalDurationMs - elapsed
    const completed = this.totalDurationMs <= 0 || elapsed >= this.totalDurationMs
    const progress = this.totalDurationMs <= 0 ? 1 : elapsed / this.totalDurationMs
    const etaMs = paused || completed ? null : remaining / speed

    if (completed) {
      return this.toFrame({
        stage: this.terminal,
        stageElapsedMs: 0,
        stageRemainingMs: 0,
        elapsed,
        remaining: 0,
        progress: 1,
        routeProgress: 1,
        speed,
        paused: true,
        completed: true,
        etaMs: null,
      })
    }

    let acc = 0
    let routeAcc = 0
    for (const stage of this.timed) {
      const end = acc + stage.durationMs
      if (elapsed < end) {
        const stageElapsedMs = elapsed - acc
        const local = stage.durationMs <= 0 ? 1 : stageElapsedMs / stage.durationMs
        const routeProgress = stage.routeSpan > 0
          ? clamp01(routeAcc + stage.routeSpan * local)
          : routeAcc > 0
            ? routeAcc
            : null
        return this.toFrame({
          stage,
          stageElapsedMs,
          stageRemainingMs: stage.durationMs - stageElapsedMs,
          elapsed,
          remaining,
          progress,
          routeProgress,
          speed,
          paused,
          completed: false,
          etaMs,
        })
      }
      acc = end
      routeAcc += stage.routeSpan
    }

    return this.toFrame({
      stage: this.terminal,
      stageElapsedMs: 0,
      stageRemainingMs: 0,
      elapsed,
      remaining: 0,
      progress: 1,
      routeProgress: 1,
      speed,
      paused: true,
      completed: true,
      etaMs: null,
    })
  }

  private toFrame(input: {
    stage: DeliveryStageSpec
    stageElapsedMs: number
    stageRemainingMs: number
    elapsed: number
    remaining: number
    progress: number
    routeProgress: number | null
    speed: number
    paused: boolean
    completed: boolean
    etaMs: number | null
  }): DeliverySimulationFrame {
    return {
      status: input.stage.status,
      stage: input.stage,
      stageElapsedMs: input.stageElapsedMs,
      stageRemainingMs: input.stageRemainingMs,
      elapsedTime: input.elapsed,
      remainingTime: input.remaining,
      progress: input.progress,
      routeProgress: input.routeProgress,
      speed: input.speed,
      paused: input.paused,
      completed: input.completed,
      etaMs: input.etaMs,
    }
  }
}
