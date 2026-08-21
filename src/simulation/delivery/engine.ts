import { clampSimSpeed, createStandardDeliveryConfig } from './config'
import { DeliveryTimeline } from './timeline'
import type { DeliveryConfig, DeliverySimEvent, DeliverySimulationFrame } from './types'

export interface EngineSnapshot {
  elapsedMs: number
  speed: number
  paused: boolean
}

/**
 * Deterministic clock: state = f(elapsedMs, config).
 * No timers. Caller passes `now` into `tick`.
 */
export class DeliverySimulationEngine {
  private elapsedMs = 0
  private paused = true
  private lastTickAt: number | null = null
  private speed: number
  private readonly timeline: DeliveryTimeline
  private readonly events: readonly DeliverySimEvent[]

  constructor(
    private config: DeliveryConfig = createStandardDeliveryConfig(),
    snapshot?: EngineSnapshot,
  ) {
    this.timeline = new DeliveryTimeline(config)
    this.events = config.events
    this.speed = clampSimSpeed(snapshot?.speed ?? config.speed)
    this.elapsedMs = snapshot?.elapsedMs ?? 0
    this.paused = snapshot?.paused ?? true
  }

  getConfig(): DeliveryConfig {
    return this.config
  }

  snapshot(): EngineSnapshot {
    return {
      elapsedMs: this.elapsedMs,
      speed: this.speed,
      paused: this.paused,
    }
  }

  peek(): DeliverySimulationFrame {
    return this.timeline.frameAt(this.elapsedMs, this.speed, this.paused)
  }

  tick(now: number): DeliverySimulationFrame {
    if (!this.paused && this.lastTickAt !== null) {
      const delta = Math.max(0, now - this.lastTickAt)
      const multiplier = this.eventMultiplier()
      this.elapsedMs = Math.min(
        this.timeline.totalDurationMs,
        this.elapsedMs + delta * this.speed * multiplier,
      )
    }
    this.lastTickAt = this.paused ? null : now
    const frame = this.timeline.frameAt(this.elapsedMs, this.speed, this.paused)
    if (frame.completed) {
      this.paused = true
      this.lastTickAt = null
      return this.timeline.frameAt(this.elapsedMs, this.speed, true)
    }
    return frame
  }

  pause(): DeliverySimulationFrame {
    this.paused = true
    this.lastTickAt = null
    return this.peek()
  }

  resume(): DeliverySimulationFrame {
    if (this.elapsedMs >= this.timeline.totalDurationMs) return this.peek()
    this.paused = false
    this.lastTickAt = null
    return this.peek()
  }

  reset(): DeliverySimulationFrame {
    this.elapsedMs = 0
    this.paused = true
    this.lastTickAt = null
    return this.peek()
  }

  restart(): DeliverySimulationFrame {
    this.reset()
    return this.resume()
  }

  setSpeed(speed: number): DeliverySimulationFrame {
    this.speed = clampSimSpeed(speed)
    return this.peek()
  }

  private eventMultiplier(): number {
    const active = this.events.find((event) => {
      const end = event.atElapsedMs + event.durationMs
      return this.elapsedMs >= event.atElapsedMs && this.elapsedMs < end
    })
    return active?.speedMultiplier ?? 1
  }
}
