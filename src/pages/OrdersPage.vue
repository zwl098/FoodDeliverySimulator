<script setup lang="ts">
import { RouterLink } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import Price from '@/components/common/Price.vue'
import { STAGE_CONFIG } from '@/data'
import { useOrderStore } from '@/stores/order'
import type { DeliveryStatus } from '@/types'

const orderStore = useOrderStore()

function toOrder(orderId: string, status: DeliveryStatus): { name: 'track' | 'arrived'; params: { orderId: string } } {
  return {
    name: status === 'DELIVERED' ? 'arrived' : 'track',
    params: { orderId },
  }
}
</script>

<template>
  <section class="page">
    <h1>订单</h1>
    <EmptyState
      v-if="orderStore.orders.length === 0"
      title="还没有订单"
      hint="点一单模拟外卖，整段配送都会记在这里。"
    />
    <ul v-else class="list">
      <li v-for="item in orderStore.orders" :key="item.id">
        <RouterLink class="row" :to="toOrder(item.id, item.delivery.status)">
          <span>
            <strong>{{ item.restaurantName }}</strong>
            <small>{{ STAGE_CONFIG[item.delivery.status].label }}</small>
          </span>
          <Price :fen="item.totalFen" compact />
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-5) var(--space-4) var(--space-6);
}

.page h1 {
  margin: 0 0 var(--space-4);
  font-size: 22px;
}

.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-height: 64px;
  margin-bottom: var(--space-2);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  color: inherit;
  text-decoration: none;
}

.row strong {
  display: block;
  font-size: 15px;
}

.row small {
  display: block;
  margin-top: 4px;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}
</style>
