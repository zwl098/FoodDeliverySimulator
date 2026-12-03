import { onUnmounted, watch } from 'vue'
import { createStandardDeliveryConfig, DeliverySimulationEngine } from '@/simulation/delivery'
import type { DeliverySimulationFrame } from '@/simulation/delivery'
import { useOrderStore } from '@/stores/order'
import { isTerminalStage } from '@/utils/delivery'

/**
 * Single RAF clock for in-flight deliveries.
 * Engine has no timers; this composable is the only ticker.
 * Unmount cancels RAF so nothing continues in the background.
 */
export function useDeliverySimulation() {
  const orderStore = useOrderStore()
  const engines = new Map<string, DeliverySimulationEngine>()
  let raf = 0
  let lastPersistAt = 0

  function stop(): void {
    if (raf === 0) return
    window.cancelAnimationFrame(raf)
    raf = 0
  }

  function engineFor(orderId: string): DeliverySimulationEngine | null {
    const order = orderStore.getById(orderId)
    if (!order) return null
    const existing = engines.get(orderId)
    if (existing) return existing
    const engine = new DeliverySimulationEngine(
      createStandardDeliveryConfig(order.delivery.clock.speed),
      {
        elapsedMs: order.delivery.clock.elapsedMs,
        speed: order.delivery.clock.speed,
        paused: order.delivery.clock.paused,
      },
    )
    engines.set(orderId, engine)
    return engine
  }

  function prune(): void {
    const live = new Set(orderStore.inFlightOrders.map((item) => item.id))
    for (const orderId of [...engines.keys()]) {
      if (!live.has(orderId)) engines.delete(orderId)
    }
  }

  function step(now: number): void {
    prune()
    for (const order of orderStore.inFlightOrders) {
      const engine = engineFor(order.id)
      if (!engine) continue
      const frame = engine.tick(now)
      orderStore.applySimulationFrame(order.id, frame)
    }
    if (now - lastPersistAt >= 1500) { orderStore.persist(); lastPersistAt = now }
  }

  function loop(now: number): void {
    raf = window.requestAnimationFrame(loop)
    step(now)
  }

  function start(): void {
    if (raf !== 0) return
    raf = window.requestAnimationFrame(loop)
  }

  function apply(orderId: string, frame: DeliverySimulationFrame): void {
    orderStore.applySimulationFrame(orderId, frame)
    orderStore.persist()
  }

  function pause(orderId: string): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    const frame = engine.pause()
    apply(orderId, frame)
    return frame
  }

  function resume(orderId: string): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    const frame = engine.resume()
    apply(orderId, frame)
    start()
    return frame
  }

  function reset(orderId: string): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    const order = orderStore.getById(orderId)
    if (order) order.delivery.driverId = null
    const frame = engine.reset()
    apply(orderId, frame)
    return frame
  }

  function restart(orderId: string): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    const order = orderStore.getById(orderId)
    if (order) order.delivery.driverId = null
    const frame = engine.restart()
    apply(orderId, frame)
    start()
    return frame
  }

  function setSpeed(orderId: string, speed: number): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    const frame = engine.setSpeed(speed)
    apply(orderId, frame)
    return frame
  }

  function peek(orderId: string): DeliverySimulationFrame | null {
    return engineFor(orderId)?.peek() ?? null
  }

  watch(
    () => orderStore.inFlightOrders.map((item) => item.id).join(','),
    (ids) => {
      prune()
      if (ids.length === 0) {
        stop()
        return
      }
      for (const order of orderStore.inFlightOrders) {
        if (isTerminalStage(order.delivery.status)) continue
        engineFor(order.id)
      }
      start()
    },
    { immediate: true },
  )

  function persistOnHide(): void {
    if (document.visibilityState === 'hidden') orderStore.persist()
  }
  window.addEventListener('pagehide', orderStore.persist)
  document.addEventListener('visibilitychange', persistOnHide)

  onUnmounted(() => {
    window.removeEventListener('pagehide', orderStore.persist)
    document.removeEventListener('visibilitychange', persistOnHide)
    stop()
    orderStore.persist()
    engines.clear()
  })

  return { pause, resume, reset, restart, setSpeed, peek }
}
