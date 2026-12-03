<script setup lang="ts">
import { RouterLink } from 'vue-router'
defineProps<{ unusedCount: number; newcomerClaimed: boolean }>()
</script>
<template>
  <RouterLink class="coupon-entry" to="/coupons"><span><strong>{{ newcomerClaimed ? '今天的优惠，也替你留着' : '先收下好券，再挑一顿喜欢的' }}</strong><small>{{ newcomerClaimed ? '券包每天可领；有 ' + unusedCount + ' 张未使用券' : '新人 6 张券，含最高抵 ¥100 的整单体验券' }}</small></span><span class="action">{{ newcomerClaimed ? '我的优惠券' : '去领好券' }}</span></RouterLink>
</template>
<style scoped>
.coupon-entry { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); min-height: 76px; margin: var(--space-3) var(--space-4); padding: var(--space-4); border: 1px dashed var(--tomato-200); border-radius: var(--radius-md); background: var(--color-accent-soft); color: var(--color-text); text-decoration: none; }
strong, small { display: block; }strong { font-size: var(--fs-md); }small { margin-top: var(--space-1); color: var(--color-text-muted); font-size: var(--fs-sm); line-height: var(--lh-body); }.action { flex: none; color: var(--color-accent-text); font-size: var(--fs-sm); font-weight: var(--fw-semibold); }
@media (max-width: 374px) { .coupon-entry { flex-wrap: wrap; } }
</style>
