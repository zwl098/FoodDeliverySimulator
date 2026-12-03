import { inject, onUnmounted, watch, type InjectionKey } from 'vue'
import { createStandardDeliveryConfig, DeliverySimulationEngine } from '@/simulation/delivery'
import { restoredElapsed } from '@/simulation/delivery/clock'
import type { DeliverySimulationFrame } from '@/simulation/delivery'
import { useOrderStore } from '@/stores/order'
import { useUserStore } from '@/stores/user'
import { playFeedbackSound } from '@/utils/sound'

export interface DeliveryControls {
  pause(orderId: string): DeliverySimulationFrame | null
  resume(orderId: string): DeliverySimulationFrame | null
  reset(orderId: string): DeliverySimulationFrame | null
  restart(orderId: string): DeliverySimulationFrame | null
  setSpeed(orderId: string, speed: number): DeliverySimulationFrame | null
  peek(orderId: string): DeliverySimulationFrame | null
}
export const deliveryControlsKey: InjectionKey<DeliveryControls> = Symbol('delivery-controls')
export function useDeliveryControls(): DeliveryControls {
  const controls = inject(deliveryControlsKey)
  if (!controls) throw new Error('Delivery controls must be provided by App')
  return controls
}
/** The only delivery RAF loop. The engine uses epoch samples so suspended pages catch up. */
export function useDeliverySimulation(): DeliveryControls {
  const orders = useOrderStore()
  const user = useUserStore()
  const engines = new Map<string, DeliverySimulationEngine>()
  let raf = 0
  let lastPersistAt = 0
  let lastStepAt = Date.now()
  function stop(): void { if (raf) window.cancelAnimationFrame(raf); raf = 0 }
  function engineFor(orderId: string): DeliverySimulationEngine | null {
    const order = orders.getById(orderId)
    if (!order) return null
    const existing = engines.get(orderId)
    if (existing) return existing
    const config = createStandardDeliveryConfig(order.delivery.clock.speed)
    const total = config.stages.reduce((sum, stage) => sum + stage.durationMs, 0)
    const now = Date.now()
    const engine = new DeliverySimulationEngine(config, {
      elapsedMs: restoredElapsed(order.delivery.clock, now, total), speed: order.delivery.clock.speed, paused: order.delivery.clock.paused,
    })
    engines.set(orderId, engine)
    orders.applySimulationFrame(orderId, engine.tick(now), now)
    return engine
  }
  function step(now: number, announce = true): void {
    const live = new Set(orders.inFlightOrders.map(order => order.id))
    for (const id of engines.keys()) if (!live.has(id)) engines.delete(id)
    for (const order of [...orders.inFlightOrders]) {
      const before = order.delivery.status
      const engine = engineFor(order.id)
      if (!engine) continue
      const frame = engine.tick(now)
      orders.applySimulationFrame(order.id, frame, now)
      if (announce && now - lastStepAt < 5000 && before !== frame.status) {
        if (frame.status === 'NEARBY') playFeedbackSound('nearby', user.preferences.soundEnabled)
        if (frame.status === 'DELIVERED') playFeedbackSound('delivered', user.preferences.soundEnabled)
      }
    }
    lastStepAt = now
    if (now - lastPersistAt >= 1500) { orders.persist(); lastPersistAt = now }
  }
  function loop(): void {
    step(Date.now())
    if (orders.inFlightOrders.some(order => !order.delivery.clock.paused)) raf = window.requestAnimationFrame(loop)
    else raf = 0
  }
  function start(): void { if (!raf && orders.inFlightOrders.some(order => !order.delivery.clock.paused)) raf = window.requestAnimationFrame(loop) }
  function apply(orderId: string, frame: DeliverySimulationFrame): DeliverySimulationFrame {
    orders.applySimulationFrame(orderId, frame)
    orders.persist()
    return frame
  }
  function pause(orderId: string): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    engine.tick(Date.now())
    return apply(orderId, engine.pause())
  }
  function resume(orderId: string): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    const frame = apply(orderId, engine.resume())
    start()
    return frame
  }
  function reset(orderId: string): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    const order = orders.getById(orderId)
    if (order) order.delivery.driverId = null
    return apply(orderId, engine.reset())
  }
  function restart(orderId: string): DeliverySimulationFrame | null {
    reset(orderId)
    return resume(orderId)
  }
  function setSpeed(orderId: string, speed: number): DeliverySimulationFrame | null {
    const engine = engineFor(orderId)
    if (!engine) return null
    engine.tick(Date.now())
    const frame = apply(orderId, engine.setSpeed(speed))
    start()
    return frame
  }
  function peek(orderId: string): DeliverySimulationFrame | null { return engineFor(orderId)?.peek() ?? null }
  watch(() => orders.inFlightOrders.map(order => order.id + ':' + order.delivery.clock.paused).join(','), ids => {
    if (!ids) { stop(); engines.clear(); return }
    for (const order of [...orders.inFlightOrders]) engineFor(order.id)
    start()
  }, { immediate: true })
  function persistOnLeave(): void { step(Date.now(), false); orders.persist() }
  function onVisibility(): void {
    step(Date.now(), false)
    orders.persist()
    if (document.visibilityState === 'visible') start()
  }
  window.addEventListener('pagehide', persistOnLeave)
  document.addEventListener('visibilitychange', onVisibility)
  onUnmounted(() => {
    window.removeEventListener('pagehide', persistOnLeave)
    document.removeEventListener('visibilitychange', onVisibility)
    persistOnLeave()
    stop()
    engines.clear()
  })
  return { pause, resume, reset, restart, setSpeed, peek }
}
