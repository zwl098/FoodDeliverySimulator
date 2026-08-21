import type { DeliveryModeId, DeliveryStatus } from '@/types'

/** Future hook: traffic / lost rider / wait. Empty in v1. */
export type DeliverySimEventType = 'traffic' | 'lost' | 'wait'

export interface DeliverySimEvent {
  id: string
  type: DeliverySimEventType
  atElapsedMs: number
  durationMs: number
  /** 1 = no change, 0.4 = jam, 0 = frozen */
  speedMultiplier: number
}

export interface DeliveryStageSpec {
  status: DeliveryStatus
  label: string
  durationMs: number
  /** Share of SVG path consumed in this stage. Kitchen stages are 0. Sum of moving stages = 1. */
  routeSpan: number
}

export interface DeliveryConfig {
  modeId: DeliveryModeId
  speed: number
  stages: readonly DeliveryStageSpec[]
  events: readonly DeliverySimEvent[]
}

export interface DeliverySimulationFrame {
  status: DeliveryStatus
  stage: DeliveryStageSpec
  stageElapsedMs: number
  stageRemainingMs: number
  elapsedTime: number
  remainingTime: number
  progress: number
  routeProgress: number | null
  speed: number
  paused: boolean
  completed: boolean
  etaMs: number | null
}
