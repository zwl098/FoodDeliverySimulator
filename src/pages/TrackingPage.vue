<script setup lang="ts">
import { computed, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import DeliveryMap from '@/components/delivery/DeliveryMap.vue'
import DriverCard from '@/components/delivery/DriverCard.vue'
import EtaBadge from '@/components/delivery/EtaBadge.vue'
import StatusTimeline from '@/components/delivery/StatusTimeline.vue'
import { useFakeMap } from '@/composables/useFakeMap'
import { useNow } from '@/composables/useCountdown'
import { getDriver, getRestaurant, STAGE_CONFIG } from '@/data'
import { useOrderStore } from '@/stores/order'
import { remainingJourneyMs } from '@/utils/delivery'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()
const now = useNow()

const order = computed(() => orderStore.getById(String(route.params.orderId)))
const restaurantName = computed(() =>
  order.value ? getRestaurant(order.value.restaurantId)?.name ?? '餐厅' : '',
)
const driver = computed(() => {
  const id = order.value?.delivery.driverId
  return id ? getDriver(id) ?? null : null
})

const etaLabel = computed(() => {
  if (!order.value) return '计算中'
  const ms = remainingJourneyMs(
    order.value.delivery.status,
    order.value.delivery.statusStartedAt,
    now.value,
  )
  if (ms <= 0) return '即将完成'
  const minutes = Math.max(1, Math.ceil(ms / 60000))
  return `约 ${minutes} 分钟`
})

const { restaurantMarker, addressMarker, courierMarker } = useFakeMap(order)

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
    <DeliveryMap
      :restaurant="restaurantMarker"
      :address="addressMarker"
      :courier="courierMarker"
    />
    <DriverCard class="driver" :driver="driver" />
    <StatusTimeline class="timeline" :stage="order.delivery.status" />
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
  color: var(--color-accent);
  font-weight: 600;
  text-decoration: none;
}

.driver,
.timeline {
  margin-top: var(--space-4);
}
</style>
