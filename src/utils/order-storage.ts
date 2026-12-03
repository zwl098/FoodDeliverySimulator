import { getFood } from '@/data'
import type { Address, Delivery, DeliveryRoute, DeliverySimulationClock, DiscountSnapshot, GeoPoint, Order, OrderItem, SelectedFoodOption, VirtualPayment } from '@/types'
import { isDeliveryStatus } from './delivery'
import { isRecord, readJson } from './storage'
import { optionSummary } from './options'

type LegacyItem = Omit<OrderItem, 'imageId' | 'optionSummary'>
type LegacyOrder = Omit<Order, 'pricingVersion' | 'discounts' | 'totalDiscountFen' | 'items'> & { items: LegacyItem[] }
function finite(value: unknown): value is number { return typeof value === 'number' && Number.isFinite(value) }
function money(value: unknown): value is number { return finite(value) && Number.isSafeInteger(value) && value >= 0 }
function point(value: unknown): value is GeoPoint { return isRecord(value) && finite(value.lat) && finite(value.lng) }
function address(value: unknown): value is Address { return isRecord(value) && typeof value.id === 'string' && typeof value.label === 'string' && typeof value.detail === 'string' && point(value.point) }
function selected(value: unknown): value is SelectedFoodOption { return isRecord(value) && typeof value.groupId === 'string' && Array.isArray(value.choiceIds) && value.choiceIds.every((id: unknown) => typeof id === 'string') }
function item(value: unknown): value is LegacyItem { return isRecord(value) && typeof value.id === 'string' && typeof value.foodId === 'string' && money(value.unitPriceFen) && money(value.quantity) && value.quantity > 0 && Array.isArray(value.selectedOptions) && value.selectedOptions.every(selected) && typeof value.foodName === 'string' }
function route(value: unknown): value is DeliveryRoute { return isRecord(value) && point(value.origin) && point(value.destination) && value.modeId === 'standard' }
function clock(value: unknown): value is DeliverySimulationClock { return isRecord(value) && finite(value.elapsedMs) && value.elapsedMs >= 0 && finite(value.speed) && value.speed > 0 && typeof value.paused === 'boolean' && finite(value.progress) && (value.routeProgress === null || finite(value.routeProgress)) }
function delivery(value: unknown): value is Delivery { return isRecord(value) && isDeliveryStatus(value.status) && finite(value.statusStartedAt) && value.modeId === 'standard' && (value.driverId === null || typeof value.driverId === 'string') && route(value.route) && clock(value.clock) }
function payment(value: unknown): value is VirtualPayment { return isRecord(value) && ['wechat', 'alipay', 'balance', 'free'].some(method => method === value.method) && finite(value.paidAt) }
function legacy(value: unknown): value is LegacyOrder {
  return isRecord(value) && typeof value.id === 'string' && typeof value.restaurantId === 'string' && typeof value.restaurantName === 'string' && typeof value.addressId === 'string'
    && address(value.addressSnapshot) && Array.isArray(value.items) && value.items.every(item) && typeof value.note === 'string'
    && money(value.subtotalFen) && money(value.deliveryFeeFen) && money(value.packingFeeFen) && money(value.totalFen)
    && payment(value.payment) && delivery(value.delivery) && finite(value.placedAt)
}
function extraField(value: unknown, key: string): unknown { return isRecord(value) ? value[key] : undefined }
function discount(value: unknown): value is DiscountSnapshot {
  return isRecord(value) && typeof value.id === 'string' && typeof value.label === 'string' && ['merchant', 'fixed', 'percent', 'delivery', 'waiver'].some(kind => kind === value.kind) && money(value.amountFen) && (value.couponId === null || typeof value.couponId === 'string')
}
export function migrateOrder(value: unknown, now = Date.now()): Order | null {
  if (!isRecord(value) || !legacy(value)) return null
  const candidate = extraField(value, 'discounts')
  const discounts: DiscountSnapshot[] = Array.isArray(candidate) ? candidate.filter(discount) : []
  const totalDiscountFen = discounts.reduce((sum, line) => sum + line.amountFen, 0)
  const validDiscounts = totalDiscountFen === value.subtotalFen + value.deliveryFeeFen + value.packingFeeFen - value.totalFen
  return {
    ...value,
    pricingVersion: 2,
    discounts: validDiscounts ? discounts : [],
    totalDiscountFen: validDiscounts ? totalDiscountFen : 0,
    items: value.items.map(line => {
      const imageId = extraField(line, 'imageId')
      const summary = extraField(line, 'optionSummary')
      const food = getFood(line.foodId)
      return { ...line, imageId: typeof imageId === 'string' ? imageId : food?.imageId ?? 'missing', optionSummary: typeof summary === 'string' ? summary : food ? optionSummary(food, line.selectedOptions) : '历史规格' }
    }),
    delivery: { ...value.delivery, clock: { ...value.delivery.clock, sampledAt: finite(value.delivery.clock.sampledAt) ? value.delivery.clock.sampledAt : now } },
  }
}
export function loadOrders(): { orders: Order[]; activeOrderId: string | null } {
  const raw = readJson('orders')
  if (!isRecord(raw) || !Array.isArray(raw.orders)) return { orders: [], activeOrderId: null }
  const orders = raw.orders.map((value: unknown) => migrateOrder(value)).filter((value): value is Order => value !== null)
  return { orders, activeOrderId: typeof raw.activeOrderId === 'string' && orders.some(order => order.id === raw.activeOrderId) ? raw.activeOrderId : null }
}
