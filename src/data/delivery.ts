import type { DeliveryMode, DeliveryStage, DeliveryStatus } from '@/types'

export const STAGE_SEQUENCE: readonly DeliveryStatus[] = [
  'ORDER_PLACED',
  'PREPARING',
  'READY_FOR_PICKUP',
  'DRIVER_PICKING_UP',
  'ON_THE_WAY',
  'NEARBY',
  'DELIVERED',
] as const

export const STAGE_CONFIG: Record<DeliveryStatus, DeliveryStage> = {
  ORDER_PLACED: { id: 'ORDER_PLACED', label: '订单已提交', durationMs: 3_000 },
  PREPARING: { id: 'PREPARING', label: '商家备餐中', durationMs: 20_000 },
  READY_FOR_PICKUP: { id: 'READY_FOR_PICKUP', label: '等待骑手取餐', durationMs: 7_000 },
  DRIVER_PICKING_UP: { id: 'DRIVER_PICKING_UP', label: '骑手正在取餐', durationMs: 10_000 },
  ON_THE_WAY: { id: 'ON_THE_WAY', label: '骑手配送中', durationMs: 35_000 },
  NEARBY: { id: 'NEARBY', label: '即将送达', durationMs: 15_000 },
  DELIVERED: { id: 'DELIVERED', label: '已送达', durationMs: 0 },
}

export const STANDARD_DELIVERY_MODE: DeliveryMode = {
  id: 'standard',
  name: '标准配送',
  sequence: STAGE_SEQUENCE,
}

export const PACKING_FEE_FEN = 200

export const VIRTUAL_PAY_DURATION_MS = 900
