<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import Price from '@/components/common/Price.vue'
import OrderItemList from '@/components/orders/OrderItemList.vue'
import FeeBreakdown from '@/components/cart/FeeBreakdown.vue'
import { useOrderStore } from '@/stores/order'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()
const order = computed(() => orderStore.getById(String(route.params.orderId)))
watchEffect(() => {
  if (order.value && order.value.delivery.status !== 'DELIVERED') {
    void router.replace({ name: 'track', params: { orderId: order.value.id } })
  }
})
</script>

<template>
  <EmptyState v-if="!order" title="找不到这笔订单" hint="从订单记录重新打开看看。" />
  <article v-else-if="order.delivery.status === 'DELIVERED'" class="page">
    <header class="arrival-heading">
      <p class="receipt">这一单，已完成</p>
      <h1>{{ order.restaurantName }}</h1>
      <p class="lead">点餐的满足感，和这次省下的，都记在这里。</p>
      <p v-if="order.totalDiscountFen > 0" class="saved">这单省下 <Price :fen="order.totalDiscountFen" /></p>
    </header>
    <div class="recap">
      <OrderItemList :items="order.items" />
      <FeeBreakdown :subtotal-fen="order.subtotalFen" :delivery-fee-fen="order.deliveryFeeFen" :packing-fee-fen="order.packingFeeFen" :total-fen="order.totalFen" :discounts="order.discounts" :total-discount-fen="order.totalDiscountFen" />
    </div>
    <section class="twist" aria-labelledby="twist-title">
      <h2 id="twist-title">唯一没到的，是食物。</h2>
      <p class="lead">备餐、取餐、配送都走完了。这是一场外卖体验模拟，没有真实付款，也不会有骑手按响门铃。期待可以留着，饿了记得认真吃饭。</p>
      <div class="links">
        <RouterLink class="cta" :to="{ name: 'order-detail', params: { orderId: order.id } }">查看账单，再来一单</RouterLink>
        <RouterLink class="secondary" to="/">继续逛逛</RouterLink>
        <RouterLink class="secondary" to="/orders">全部订单记录</RouterLink>
      </div>
    </section>
  </article>
</template>

<style scoped>
.page { padding: var(--space-6) var(--space-4); }
.arrival-heading { margin-bottom: var(--space-5); }
.receipt { margin: 0; color: var(--color-success); font-size: var(--fs-sm); font-weight: var(--fw-semibold); }
h1 { margin: var(--space-2) 0; font-size: var(--fs-2xl); overflow-wrap: break-word; }
.lead { margin: var(--space-3) 0 0; color: var(--color-text-muted); line-height: var(--lh-body); }
.saved { display: flex; gap: var(--space-2); align-items: baseline; margin: var(--space-4) 0 0; color: var(--color-success); font-size: var(--fs-lg); font-weight: var(--fw-bold); }
.recap { display: grid; gap: var(--space-4); align-items: start; }
.recap > * { min-width: 0; }
.twist { margin-top: var(--space-6); padding-top: var(--space-5); border-top: 1px solid var(--color-border); max-width: 70ch; }
h2 { margin: 0; font-size: var(--fs-xl); }
.links { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-5); }
.links a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding-inline: var(--space-4); border-radius: var(--radius-full); text-decoration: none; font-size: var(--fs-sm); font-weight: var(--fw-semibold); }
.cta { background: var(--color-accent); color: var(--color-on-primary); }
.secondary { color: var(--color-accent-text); border: 1px solid var(--color-border); }
@media (min-width: 768px) { .recap { grid-template-columns: minmax(0, 1fr) 350px; gap: var(--space-6); } }
</style>
