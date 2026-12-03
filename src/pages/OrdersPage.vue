<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import ConfirmSheet from '@/components/common/ConfirmSheet.vue'
import OrderCard from '@/components/orders/OrderCard.vue'
import HistoryOverview from '@/components/orders/HistoryOverview.vue'
import { useOrderStore } from '@/stores/order'
import { useReorder } from '@/composables/useReorder'
import type { Order } from '@/types'
const orders = useOrderStore()
const router = useRouter()
const reorder = useReorder()
const filter = ref<'all' | 'active' | 'completed'>('all')
const filters: { id: 'all' | 'active' | 'completed'; label: string }[] = [{ id: 'all', label: '全部订单' }, { id: 'active', label: '配送中' }, { id: 'completed', label: '已完成' }]
const items = computed(() => orders.orders.filter(order => filter.value === 'all' || (order.delivery.status === 'DELIVERED') === (filter.value === 'completed')))
function again(order: Order): void { if (reorder.request(order)) void router.push('/cart') }
function confirmReplace(): void { if (reorder.confirm()) void router.push('/cart') }
</script>
<template>
  <section class="orders-page"><header><h1>每一单，都值得记住</h1><p>点过的好味道，省下的小确幸。</p></header><HistoryOverview :totals="orders.totals" /><nav class="filters" aria-label="订单状态"><button v-for="tab in filters" :key="tab.id" type="button" :aria-pressed="filter === tab.id" @click="filter = tab.id">{{ tab.label }}</button></nav><p v-if="reorder.error.value" class="error" role="alert">{{ reorder.error.value }}</p><ul v-if="items.length" class="order-list"><li v-for="order in items" :key="order.id"><OrderCard :order="order" @reorder="again" /></li></ul><EmptyState v-else title="这里还没有订单" hint="一顿喜欢的餐，和用掉的好券，都会记在这里。"><template #action><RouterLink class="back" to="/">去首页选餐</RouterLink></template></EmptyState><p class="note">总览汇总全部成功确认的订单，状态筛选仅影响下面的列表。金额均为模拟金额。</p>
    <ConfirmSheet :open="!!reorder.pendingOrder.value" title="换一家店，再来一单？" message="当前购物车是另一家店的餐。确认后将清空并按当前价格重新加入，不会恢复已用的优惠券。" @confirm="confirmReplace" @cancel="reorder.cancel" />
  </section>
</template>
<style scoped>
.orders-page { padding: var(--space-6) var(--space-4); }h1 { margin: 0; font-size: var(--fs-2xl); }header p, .note { color: var(--color-text-muted); font-size: var(--fs-sm); line-height: var(--lh-body); }.filters { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-block: var(--space-5); }.filters button { min-height: 44px; padding-inline: var(--space-4); border: 1px solid var(--color-border); border-radius: var(--radius-full); background: var(--color-surface); color: var(--color-text-muted); }.filters button[aria-pressed=true] { color: var(--color-accent-text); border-color: var(--color-accent-text); background: var(--color-accent-soft); }.order-list { display: grid; gap: var(--space-4); margin: 0; padding: 0; list-style: none; }.note { margin-top: var(--space-5); }.error { color: var(--color-destructive); }.back { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-accent-text); }
</style>
