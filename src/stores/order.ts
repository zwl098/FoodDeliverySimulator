import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { getAddress, getFood, getRestaurant, pickDriverId } from '@/data'
import type { DeliveryStatus, Order, OrderItem, PricingInput, VirtualPayMethod } from '@/types'
import { isTerminalStage, nextStage, stageIndex } from '@/utils/delivery'
import { createId } from '@/utils/id'
import { writeJson } from '@/utils/storage'
import { loadOrders } from '@/utils/order-storage'
import { optionSummary } from '@/utils/options'
import { quoteSignature } from '@/utils/pricing'
import type { DeliverySimulationFrame } from '@/simulation/delivery'
import { useCartStore } from './cart'
import { useCouponStore } from './coupon'
import { useUserStore } from './user'

function toOrderItems(cart: ReturnType<typeof useCartStore>): OrderItem[] {
  return cart.snapshotLines().map(item => {
    const food = getFood(item.foodId)
    return { ...item, foodName: food?.name ?? '已下架餐品', imageId: food?.imageId ?? 'missing', optionSummary: food ? optionSummary(food, item.selectedOptions) : '' }
  })
}
export const useOrderStore = defineStore('order', () => {
  const loaded = loadOrders()
  const orders = ref<Order[]>(loaded.orders)
  const activeOrderId = ref<string | null>(loaded.activeOrderId)
  const lastCheckoutError = ref('')
  const coupons = useCouponStore()
  coupons.reconcile(orders.value)
  const activeOrder = computed(() => orders.value.find(item => item.id === activeOrderId.value) ?? null)
  const inFlightOrders = computed(() => orders.value.filter(item => !isTerminalStage(item.delivery.status)))
  const totals = computed(() => ({
    count: orders.value.length,
    paidFen: orders.value.reduce((sum, order) => sum + order.totalFen, 0),
    savedFen: orders.value.reduce((sum, order) => sum + order.totalDiscountFen, 0),
  }))
  function getById(orderId: string): Order | undefined { return orders.value.find(item => item.id === orderId) }
  function placeOrder(note = '', method: VirtualPayMethod = 'wechat', expectedQuote?: string): Order | null {
    lastCheckoutError.value = ''
    const cart = useCartStore()
    const user = useUserStore()
    const restaurant = cart.restaurantId ? getRestaurant(cart.restaurantId) : undefined
    const address = getAddress(user.profile.addressId)
    if (!cart.lines.length || !cart.minOrderMet || !restaurant || !address) { lastCheckoutError.value = '请检查餐品、起送价和收货地址'; return null }
    coupons.refresh()
    coupons.reconcile(orders.value)
    const now = Date.now()
    const input: PricingInput = { restaurantId: restaurant.id, subtotalFen: cart.subtotalFen, deliveryFeeFen: cart.deliveryFeeFen, packingFeeFen: cart.packingFeeFen, minOrderFen: restaurant.minOrderFen }
    const quote = coupons.quote(input, now)
    if (!quote.eligible || expectedQuote && expectedQuote !== quoteSignature(quote)) {
      lastCheckoutError.value = quote.error ?? '优惠或金额已变化，请重新确认；尚未下单，也未消耗优惠券'
      return null
    }
    const order: Order = {
      id: createId('ord'), pricingVersion: 2, restaurantId: restaurant.id, restaurantName: restaurant.name,
      addressId: address.id, addressSnapshot: { ...address, point: { ...address.point } }, items: toOrderItems(cart), note: note.trim(),
      subtotalFen: quote.subtotalFen, deliveryFeeFen: quote.deliveryFeeFen, packingFeeFen: quote.packingFeeFen,
      discounts: quote.discounts.map(line => ({ ...line })), totalDiscountFen: quote.totalDiscountFen, totalFen: quote.totalFen,
      payment: { method: quote.totalFen === 0 ? 'free' : method, paidAt: now }, placedAt: now,
      delivery: { status: 'ORDER_PLACED', statusStartedAt: now, modeId: 'standard', driverId: null,
        route: { origin: { ...restaurant.point }, destination: { ...address.point }, modeId: 'standard' },
        clock: { elapsedMs: 0, speed: 1, paused: false, progress: 0, routeProgress: null, sampledAt: now },
      },
    }
    const next = [order, ...orders.value]
    if (!writeJson('orders', { version: 2, orders: next, activeOrderId: order.id })) { lastCheckoutError.value = '订单无法保存，请检查浏览器存储空间；优惠券尚未消耗'; return null }
    orders.value = next
    activeOrderId.value = order.id
    coupons.markUsed(quote.selectedCouponIds, order.id, now)
    cart.clear()
    return order
  }
  function advanceStage(orderId: string): DeliveryStatus | null {
    const order = getById(orderId)
    if (!order) return null
    const following = nextStage(order.delivery.status)
    if (!following) return null
    order.delivery.status = following
    order.delivery.statusStartedAt = Date.now()
    if (stageIndex(following) >= stageIndex('DRIVER_PICKING_UP') && !order.delivery.driverId) order.delivery.driverId = pickDriverId(order.id)
    return following
  }
  function applySimulationFrame(orderId: string, frame: DeliverySimulationFrame, sampledAt = Date.now()): void {
    const order = getById(orderId)
    if (!order) return
    if (order.delivery.status !== frame.status) order.delivery.statusStartedAt = sampledAt
    order.delivery.status = frame.status
    order.delivery.clock = { elapsedMs: frame.elapsedTime, speed: frame.speed, paused: frame.paused, progress: frame.progress, routeProgress: frame.routeProgress, sampledAt }
    if (stageIndex(frame.status) >= stageIndex('DRIVER_PICKING_UP') && !order.delivery.driverId) order.delivery.driverId = pickDriverId(order.id)
  }
  function persist(): void { writeJson('orders', { version: 2, orders: orders.value, activeOrderId: activeOrderId.value }) }
  function setActiveOrderId(orderId: string | null): void { if (!orderId || getById(orderId)) activeOrderId.value = orderId }
  watch(() => activeOrderId.value + '|' + orders.value.map(item => item.id + ':' + item.delivery.status + ':' + item.delivery.clock.speed + ':' + item.delivery.clock.paused).join(','), persist)
  return { orders, activeOrderId, activeOrder, inFlightOrders, totals, lastCheckoutError, getById, placeOrder, advanceStage, applySimulationFrame, persist, setActiveOrderId }
})
