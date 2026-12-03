<script setup lang="ts">
import Price from '@/components/common/Price.vue'
defineProps<{ totals: { count: number; paidFen: number; savedFen: number } }>()
</script>
<template>
  <section class="history-overview" aria-label="全部历史订单汇总"><div class="saved-total"><span>累计节省</span><strong><Price :fen="totals.savedFen" /></strong><small>只计算成功确认订单实际享受的优惠</small></div><dl><div><dt>累计订单</dt><dd>{{ totals.count }} 单</dd></div><div><dt>累计模拟支付</dt><dd><Price :fen="totals.paidFen" /></dd></div></dl></section>
</template>
<style scoped>
.history-overview { display: grid; gap: var(--space-5); padding: var(--space-6); margin-block: var(--space-5); border: 1px solid var(--sage-200); border-radius: var(--radius-lg); background: var(--sage-50); }.saved-total span, .saved-total strong, .saved-total small { display: block; }.saved-total > span { font-size: var(--fs-sm); }.saved-total strong { margin-block: var(--space-2); color: var(--color-success); font-size: var(--fs-3xl); font-variant-numeric: tabular-nums; }.saved-total small { color: var(--color-text-muted); font-size: var(--fs-xs); }
dl { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-5) var(--space-7); margin: 0; }dt { margin-bottom: var(--space-2); color: var(--color-text-muted); font-size: var(--fs-sm); }dd { margin: 0; font-size: var(--fs-lg); font-weight: var(--fw-semibold); font-variant-numeric: tabular-nums; }
@media (min-width: 768px) { .history-overview { grid-template-columns: minmax(0, 1fr) auto; align-items: center; } }
</style>
