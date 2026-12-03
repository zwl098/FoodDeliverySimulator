<script setup lang="ts">
import { computed, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import DeliveryMap from '@/components/delivery/DeliveryMap.vue'
import DriverCard from '@/components/delivery/DriverCard.vue'
import EtaBadge from '@/components/delivery/EtaBadge.vue'
import StatusTimeline from '@/components/delivery/StatusTimeline.vue'
import { useFakeMap } from '@/composables/useFakeMap'
import { DeliveryTimeline, createStandardDeliveryConfig } from '@/simulation/delivery'
import { getDriver, getRestaurant, STAGE_CONFIG } from '@/data'
import { useOrderStore } from '@/stores/order'


const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()
const timeline = new DeliveryTimeline(createStandardDeliveryConfig())

const order = computed(() => orderStore.getById(String(route.params.orderId)))
const restaurantName = computed(() =>
  order.value ? getRestaurant(order.value.restaurantId)?.name ?? '餐厅' : '',
)
const driver = computed(() => {
  const id = order.value?.delivery.driverId
  return id ? getDriver(id) ?? null : null
})

const etaLabel = computed(() => {
  const clock = order.value?.delivery.clock
  if (!clock) return '计算中'
  if (clock.paused && order.value?.delivery.status !== 'DELIVERED') return '配送已暂停'
  const frame = timeline.frameAt(clock.elapsedMs, clock.speed, clock.paused)
  return frame.etaMs === null || frame.etaMs <= 0 ? '即将完成' : '约 ' + Math.max(1, Math.ceil(frame.etaMs / 60000)) + ' 分钟'
})
const { restaurantMarker, addressMarker, courierMarker, routePoints } = useFakeMap(order)
watch(
  () => order.value?.delivery.status,
  (status) => {
    if (status === 'DELIVERED' && order.value) {
      void router.replace({ name: 'arrived', params: { orderId: order.value.id } })
    }
  },
  { immediate: true },
)
</script>

<template>
  <EmptyState
    v-if="!order"
    title="找不到这笔订单"
    hint="从订单列表再进一次看看。"
  />
  <article v-else class="page">
    <header class="head">
      <RouterLink to="/orders" class="back">订单</RouterLink>
      <h1>{{ STAGE_CONFIG[order.delivery.status].label }}</h1>
      <p>{{ restaurantName }}</p>
      <EtaBadge :label="etaLabel" />
    </header>
    <div class="delivery-layout"><DeliveryMap
      :restaurant="restaurantMarker"
      :address="addressMarker"
      :courier="courierMarker" :route-points="routePoints"
    />
    <aside class="delivery-details" aria-label="骑手与配送进度"><DriverCard class="driver" :driver="driver" />
    <StatusTimeline class="timeline" :stage="order.delivery.status" /></aside></div>
  </article>
</template>

<style scoped>
.page {
  padding: var(--space-4) var(--space-4) var(--space-6);
}

.head h1 {
  margin: var(--space-2) 0 var(--space-1);
  font-size: 22px;
}

.head p {
  margin: 0 0 var(--space-3);
  color: var(--color-text-muted);
  font-size: 13px;
}

.back {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-accent-text);
  font-weight: 600;
  text-decoration: none;
}

.driver,
.timeline {
  margin-top: var(--space-4);
}

.delivery-layout { display: grid; gap: var(--space-5); margin-top: var(--space-5); }
.delivery-details { min-width: 0; padding: var(--space-5); border: 1px solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-surface); }
.delivery-details .driver { margin-top: 0; background: transparent; box-shadow: none; padding: 0; }
@media (min-width: 768px) { .delivery-layout { grid-template-columns: minmax(0, 1fr) 300px; align-items: start; } }

</style>
