import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import type { GeoPoint, Order } from '@/types'
import type { MapMarker } from '@/types/ui'
import { pointAlongRoute, routeBetween } from '@/utils/map'
export type { MapMarker }

function project(point: GeoPoint, from: GeoPoint, to: GeoPoint): MapMarker {
  const latSpan = Math.max(Math.abs(from.lat - to.lat), 0.002)
  const lngSpan = Math.max(Math.abs(from.lng - to.lng), 0.002)
  return {
    x: 16 + (point.lng - Math.min(from.lng, to.lng)) / lngSpan * 68,
    y: 84 - (point.lat - Math.min(from.lat, to.lat)) / latSpan * 68,
  }
}
export function useFakeMap(orderSource: MaybeRefOrGetter<Order | undefined>) {
  const order = computed(() => toValue(orderSource))
  const restaurantMarker = computed<MapMarker | null>(() => {
    const route = order.value?.delivery.route
    return route ? project(route.origin, route.origin, route.destination) : null
  })
  const addressMarker = computed<MapMarker | null>(() => {
    const route = order.value?.delivery.route
    return route ? project(route.destination, route.origin, route.destination) : null
  })
  const routePoints = computed(() => restaurantMarker.value && addressMarker.value ? routeBetween(restaurantMarker.value, addressMarker.value) : [])
  const courierMarker = computed<MapMarker | null>(() => {
    const shop = restaurantMarker.value
    const t = order.value?.delivery.clock.routeProgress
    if (!shop || t === null || t === undefined) return null
    if (t <= 0.12) {
      const start = { x: Math.max(6, shop.x - 10), y: Math.min(94, shop.y + 8) }
      return pointAlongRoute([start, shop], t / 0.12)
    }
    return pointAlongRoute(routePoints.value, (t - 0.12) / 0.88)
  })
  return { restaurantMarker, addressMarker, courierMarker, routePoints }
}
