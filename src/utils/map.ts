import type { MapMarker } from '@/types/ui'

export function routeBetween(from: MapMarker, to: MapMarker): MapMarker[] {
  const middleX = (from.x + to.x) / 2
  return [from, { x: middleX, y: from.y }, { x: middleX, y: to.y }, to]
}
export function pointAlongRoute(points: readonly MapMarker[], progress: number): MapMarker {
  const first = points[0]
  if (!first) return { x: 50, y: 50 }
  const segments = points.slice(1).map((to, index) => {
    const from = points[index] ?? first
    return { from, to, length: Math.hypot(to.x - from.x, to.y - from.y) }
  })
  const total = segments.reduce((sum, segment) => sum + segment.length, 0)
  let remaining = Math.min(1, Math.max(0, progress)) * total
  for (const segment of segments) {
    if (remaining <= segment.length && segment.length > 0) {
      const t = remaining / segment.length
      return { x: segment.from.x + (segment.to.x - segment.from.x) * t, y: segment.from.y + (segment.to.y - segment.from.y) * t }
    }
    remaining -= segment.length
  }
  return points[points.length - 1] ?? first
}
