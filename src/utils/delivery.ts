import { STAGE_CONFIG, STAGE_SEQUENCE } from '@/data/delivery'
import type { DeliveryStage, DeliveryStatus, GeoPoint } from '@/types'

export function isDeliveryStatus(value: unknown): value is DeliveryStatus {
  return typeof value === 'string' && STAGE_SEQUENCE.some((status) => status === value)
}

export function stageConfig(status: DeliveryStatus): DeliveryStage {
  return STAGE_CONFIG[status]
}

export function stageIndex(status: DeliveryStatus): number {
  return STAGE_SEQUENCE.indexOf(status)
}

export function nextStage(current: DeliveryStatus): DeliveryStatus | null {
  const index = stageIndex(current)
  if (index < 0 || index >= STAGE_SEQUENCE.length - 1) return null
  return STAGE_SEQUENCE[index + 1] ?? null
}

export function isTerminalStage(status: DeliveryStatus): boolean {
  return status === 'DELIVERED'
}

export function stageLocalProgress(statusStartedAt: number, durationMs: number, now: number): number {
  if (durationMs <= 0) return 1
  return Math.min(1, Math.max(0, (now - statusStartedAt) / durationMs))
}

export function remainingJourneyMs(status: DeliveryStatus, statusStartedAt: number, now: number): number {
  let total = 0
  let current: DeliveryStatus | null = status
  let first = true
  while (current) {
    const duration = stageConfig(current).durationMs
    total += first ? Math.max(0, duration - (now - statusStartedAt)) : duration
    first = false
    current = nextStage(current)
  }
  return total
}

export function lerpPoint(a: GeoPoint, b: GeoPoint, t: number): GeoPoint {
  return {
    lat: a.lat + (b.lat - a.lat) * t,
    lng: a.lng + (b.lng - a.lng) * t,
  }
}

/** Path t: 0 spawn, ~0.12 restaurant, 1 address. null = courier not on map. */
export function courierPathT(status: DeliveryStatus, localProgress: number): number | null {
  const t = Math.min(1, Math.max(0, localProgress))
  switch (status) {
    case 'ORDER_PLACED':
    case 'PREPARING':
    case 'READY_FOR_PICKUP':
      return null
    case 'DRIVER_PICKING_UP':
      return t * 0.12
    case 'ON_THE_WAY':
      return 0.12 + t * 0.7
    case 'NEARBY':
      return 0.82 + t * 0.18
    case 'DELIVERED':
      return 1
  }
}
