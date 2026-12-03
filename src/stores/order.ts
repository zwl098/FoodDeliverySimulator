import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { getAddress, getFood, getRestaurant, pickDriverId } from '@/data'
import type {
  Address,
  Delivery,
  DeliveryRoute,
  DeliverySimulationClock,
  DeliveryStatus,
  GeoPoint,
  Order,
  OrderItem,
  SelectedFoodOption,
  VirtualPayMethod,
  VirtualPayment,
} from '@/types'
import { isDeliveryStatus, isTerminalStage, nextStage, stageIndex } from '@/utils/delivery'
import { createId } from '@/utils/id'
import { isRecord, readJson, writeJson } from '@/utils/storage'
import type { DeliverySimulationFrame } from '@/simulation/delivery'
import { useCartStore } from './cart'
import { useUserStore } from './user'

const STORAGE_KEY = 'orders'

function isGeoPoint(value: unknown): value is GeoPoint {
  return isRecord(value) && typeof value.lat === 'number' && typeof value.lng === 'number'
}

function isAddress(value: unknown): value is Address {
  if (!isRecord(value)) return false
  return (
    typeof value.id === 'string'
    && typeof value.label === 'string'
    && typeof value.detail === 'string'
    && isGeoPoint(value.point)
  )
}

function isSelectedOption(value: unknown): value is SelectedFoodOption {
  if (!isRecord(value)) return false
  return (
    typeof value.groupId === 'string'
    && Array.isArray(value.choiceIds)
    && value.choiceIds.every((id) => typeof id === 'string')
  )
}

function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) return false
  return (
    typeof value.id === 'string'
    && typeof value.foodId === 'string'
    && typeof value.foodName === 'string'
    && typeof value.quantity === 'number'
    && Array.isArray(value.selectedOptions)
    && value.selectedOptions.every(isSelectedOption)
    && typeof value.unitPriceFen === 'number'
  )
}

function isRoute(value: unknown): value is DeliveryRoute {
  if (!isRecord(value)) return false
  return isGeoPoint(value.origin) && isGeoPoint(value.destination) && value.modeId === 'standard'
}

function isClock(value: unknown): value is DeliverySimulationClock {
  if (!isRecord(value)) return false
  return (
    typeof value.elapsedMs === 'number'
    && typeof value.speed === 'number'
    && typeof value.paused === 'boolean'
    && typeof value.progress === 'number'
    && (value.routeProgress === null || typeof value.routeProgress === 'number')
  )
}

function isDelivery(value: unknown): value is Delivery {
  if (!isRecord(value)) return false
  return (
    isDeliveryStatus(value.status)
    && typeof value.statusStartedAt === 'number'
    && value.modeId === 'standard'
    && (value.driverId === null || typeof value.driverId === 'string')
    && isRoute(value.route)
    && isClock(value.clock)
  )
}

function isPayment(value: unknown): value is VirtualPayment {
  if (!isRecord(value)) return false
  return (
    (value.method === 'wechat' || value.method === 'alipay' || value.method === 'balance')
    && typeof value.paidAt === 'number'
  )
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) return false
  return (
    typeof value.id === 'string'
    && typeof value.restaurantId === 'string'
    && typeof value.restaurantName === 'string'
    && typeof value.addressId === 'string'
    && isAddress(value.addressSnapshot)
    && Array.isArray(value.items)
    && value.items.every(isOrderItem)
    && typeof value.note === 'string'
    && typeof value.subtotalFen === 'number'
    && typeof value.deliveryFeeFen === 'number'
    && typeof value.packingFeeFen === 'number'
    && typeof value.totalFen === 'number'
    && isPayment(value.payment)
    && isDelivery(value.delivery)
    && typeof value.placedAt === 'number'
  )
}

function loadState(): { orders: Order[]; activeOrderId: string | null } {
  const raw = readJson(STORAGE_KEY)
  if (!isRecord(raw) || !Array.isArray(raw.orders)) {
    return { orders: [], activeOrderId: null }
  }
  const orders = raw.orders.filter(isOrder)
  const activeOrderId = typeof raw.activeOrderId === 'string' && orders.some((item) => item.id === raw.activeOrderId)
    ? raw.activeOrderId
    : null
  return { orders, activeOrderId }
}

function toOrderItems(cart: ReturnType<typeof useCartStore>): OrderItem[] {
  return cart.snapshotLines().map((item) => ({
    id: item.id,
    foodId: item.foodId,
    foodName: getFood(item.foodId)?.name ?? '已下架餐品',
    quantity: item.quantity,
    selectedOptions: item.selectedOptions,
    unitPriceFen: item.unitPriceFen,
  }))
}

export const useOrderStore = defineStore('order', () => {
  const loaded = loadState()
  const orders = ref<Order[]>(loaded.orders)
  const activeOrderId = ref<string | null>(loaded.activeOrderId)

  const activeOrder = computed(() =>
    orders.value.find((item) => item.id === activeOrderId.value) ?? null,
  )

  const inFlightOrders = computed(() =>
    orders.value.filter((item) => !isTerminalStage(item.delivery.status)),
  )

  function getById(orderId: string): Order | undefined {
    return orders.value.find((item) => item.id === orderId)
  }

  function placeOrder(note = '', method: VirtualPayMethod = 'wechat'): Order | null {
    const cart = useCartStore()
    const user = useUserStore()
    if (cart.lines.length === 0 || !cart.minOrderMet) return null
    const restaurantId = cart.restaurantId
    if (!restaurantId) return null
    const restaurant = getRestaurant(restaurantId)
    const address = getAddress(user.profile.addressId)
    if (!restaurant || !address) return null

    const now = Date.now()
    const order: Order = {
      id: createId('ord'),
      restaurantId,
      restaurantName: restaurant.name,
      addressId: address.id,
      addressSnapshot: { ...address, point: { ...address.point } },
      items: toOrderItems(cart),
      note: note.trim(),
      subtotalFen: cart.subtotalFen,
      deliveryFeeFen: cart.deliveryFeeFen,
      packingFeeFen: cart.packingFeeFen,
      totalFen: cart.totalFen,
      payment: { method, paidAt: now },
      delivery: {
        status: 'ORDER_PLACED',
        statusStartedAt: now,
        modeId: 'standard',
        driverId: null,
        route: {
          origin: { ...restaurant.point },
          destination: { ...address.point },
          modeId: 'standard',
        },
        clock: {
          elapsedMs: 0,
          speed: 1,
          paused: false,
          progress: 0,
          routeProgress: null,
        },
      },
      placedAt: now,
    }

    orders.value.unshift(order)
    activeOrderId.value = order.id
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
    if (following === 'DRIVER_PICKING_UP' && !order.delivery.driverId) {
      order.delivery.driverId = pickDriverId(order.id)
    }
    return following
  }

  function applySimulationFrame(orderId: string, frame: DeliverySimulationFrame): void {
    const order = getById(orderId)
    if (!order) return
    const prevStatus = order.delivery.status
    order.delivery.status = frame.status
    order.delivery.clock = {
      elapsedMs: frame.elapsedTime,
      speed: frame.speed,
      paused: frame.paused,
      progress: frame.progress,
      routeProgress: frame.routeProgress,
    }
    if (prevStatus !== frame.status) {
      order.delivery.statusStartedAt = Date.now()
    }
    if (stageIndex(frame.status) >= stageIndex('DRIVER_PICKING_UP') && !order.delivery.driverId) {
      order.delivery.driverId = pickDriverId(order.id)
    }
  }

  function persist(): void {
    writeJson(STORAGE_KEY, { orders: orders.value, activeOrderId: activeOrderId.value })
  }

  function setActiveOrderId(orderId: string | null): void {
    if (orderId && !getById(orderId)) return
    activeOrderId.value = orderId
  }

  watch(
    () =>
      `${activeOrderId.value ?? ''}|${orders.value.map((item) =>
        `${item.id}:${item.delivery.status}:${item.delivery.clock.paused}:${item.delivery.clock.speed}`,
      ).join(',')}`,
    persist,
  )

  return {
    orders,
    activeOrderId,
    activeOrder,
    inFlightOrders,
    getById,
    placeOrder,
    advanceStage,
    applySimulationFrame,
    persist,
    setActiveOrderId,
  }
})
