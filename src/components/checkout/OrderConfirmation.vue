<script setup lang="ts">
import Price from '@/components/common/Price.vue'
defineProps<{ totalFen: number; savedFen: number }>()
</script>
<template><section class="order-confirmation" role="status"><svg viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="18" /><path d="m11 20 6 6 12-13" /></svg><div><strong>{{ totalFen === 0 ? '0 元订单确认成功' : '模拟支付成功' }}</strong><p>{{ savedFen > 0 ? '这顿好心情，已经帮你省下 ' : '这顿好心情，已经安排上了。' }}<Price v-if="savedFen > 0" :fen="savedFen" compact /></p></div></section></template>
<style scoped>
.order-confirmation { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-4); margin-bottom: var(--space-5); border: 1px solid var(--sage-200); border-radius: var(--radius-md); background: var(--sage-50); color: var(--color-success); animation: confirmation-in var(--duration-reward) var(--ease-out); }
svg { flex: none; }circle { stroke: var(--sage-200); stroke-width: 2; }path { stroke: var(--color-success); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 35; animation: confirmation-check var(--duration-reward) var(--ease-out); }
strong { font-size: var(--fs-lg); }p { margin: var(--space-1) 0 0; font-size: var(--fs-sm); }
@keyframes confirmation-in { from { opacity: 0; transform: translateY(8px) scale(.98); }to { opacity: 1; transform: none; } }
@keyframes confirmation-check { from { stroke-dashoffset: 35; }to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .order-confirmation, path { animation: none; } }
</style>
