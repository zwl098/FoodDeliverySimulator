import { onMounted, onUnmounted, ref, toValue, type MaybeRefOrGetter } from 'vue'
import type { GeoPoint, Order } from '@/types'
import type { MapMarker } from '@/types/ui'
import {
  courierPathT,
  lerpPoint,
  stageConfig,
  stageLocalProgress,
} from '@/utils/delivery'

export type { MapMarker }

function spawnPoint(shop: GeoPoint): GeoPoint {
  return { lat: shop.lat + 0.0016, lng: shop.lng - 0.0014 }
}

function project(point: GeoPoint, from: GeoPoint, to: GeoPoint): MapMarker {
  const minLat = Math.min(from.lat, to.lat)
  const maxLat = Math.max(from.lat, to.lat)
  const minLng = Math.min(from.lng, to.lng)
  const maxLng = Math.max(from.lng, to.lng)
  const latSpan = Math.max(maxLat - minLat, 0.002)
  const lngSpan = Math.max(maxLng - minLng, 0.002)
  const pad = 0.16
  const y = 1 - (point.lat - minLat) / latSpan
  const x = (point.lng - minLng) / lngSpan
  return {
    x: (pad + x * (1 - 2 * pad)) * 100,
    y: (pad + y * (1 - 2 * pad)) * 100,
  }
}

function courierPoint(order: Order, now: number): GeoPoint | null {
  const shop = order.delivery.route.origin
  const dropoff = order.delivery.route.destination
  const local = stageLocalProgress(
    order.delivery.statusStartedAt,
    stageConfig(order.delivery.status).durationMs,
    now,
  )
  const t = courierPathT(order.delivery.status, local)
  if (t === null) return null
  const spawn = spawnPoint(shop)
  if (t <= 0.12) return lerpPoint(spawn, shop, t / 0.12)
  return lerpPoint(shop, dropoff, (t - 0.12) / 0.88)
}

export function useFakeMap(orderSource: MaybeRefOrGetter<Order | undefined>) {
  const restaurantMarker = ref<MapMarker | null>(null)
  const addressMarker = ref<MapMarker | null>(null)
  const courierMarker = ref<MapMarker | null>(null)
  let raf = 0

  function tick(): void {
    const order = toValue(orderSource)
    if (!order) {
      restaurantMarker.value = null
      addressMarker.value = null
      courierMarker.value = null
    } else {
      const shop = order.delivery.route.origin
      const dropoff = order.delivery.route.destination
      restaurantMarker.value = project(shop, shop, dropoff)
      addressMarker.value = project(dropoff, shop, dropoff)
      const courier = courierPoint(order, Date.now())
      courierMarker.value = courier ? project(courier, shop, dropoff) : null
    }
    raf = window.requestAnimationFrame(tick)
  }

  onMounted(() => {
    raf = window.requestAnimationFrame(tick)
  })

  onUnmounted(() => {
    window.cancelAnimationFrame(raf)
  })

  return { restaurantMarker, addressMarker, courierMarker }
}
