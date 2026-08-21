import { STAGE_CONFIG, STAGE_SEQUENCE } from '@/data/delivery'
import type { DeliveryStatus } from '@/types'
import type { DeliveryConfig, DeliverySimEvent, DeliveryStageSpec } from './types'

/** Path share per status (not duration). Times live in STAGE_CONFIG only. */
const ROUTE_SPAN: Record<DeliveryStatus, number> = {
  ORDER_PLACED: 0,
  PREPARING: 0,
  READY_FOR_PICKUP: 0,
  DRIVER_PICKING_UP: 0.12,
  ON_THE_WAY: 0.7,
  NEARBY: 0.18,
  DELIVERED: 0,
}

export const MIN_SIM_SPEED = 0.1
export const MAX_SIM_SPEED = 8

export function clampSimSpeed(speed: number): number {
  if (!Number.isFinite(speed)) return 1
  return Math.min(MAX_SIM_SPEED, Math.max(MIN_SIM_SPEED, speed))
}

export function createStandardDeliveryConfig(
  speed = 1,
  events: readonly DeliverySimEvent[] = [],
): DeliveryConfig {
  const stages: DeliveryStageSpec[] = STAGE_SEQUENCE.map((status) => {
    const row = STAGE_CONFIG[status]
    return {
      status,
      label: row.label,
      durationMs: row.durationMs,
      routeSpan: ROUTE_SPAN[status],
    }
  })
  return {
    modeId: 'standard',
    speed: clampSimSpeed(speed),
    stages,
    events,
  }
}
