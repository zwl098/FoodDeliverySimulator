<script setup lang="ts">
import Price from '@/components/common/Price.vue'
import AnimatedPrice from '@/components/common/AnimatedPrice.vue'
import type { DiscountSnapshot } from '@/types'
withDefaults(defineProps<{ subtotalFen: number; deliveryFeeFen: number; packingFeeFen: number; totalFen: number; discounts?: DiscountSnapshot[]; totalDiscountFen?: number }>(), { discounts: () => [], totalDiscountFen: 0 })
</script>
<template>
  <div class="fees">
    <dl>
      <div><dt>商品小计</dt><dd><Price :fen="subtotalFen" compact /></dd></div>
      <div><dt>配送费</dt><dd><Price :fen="deliveryFeeFen" compact /></dd></div>
      <div><dt>打包费</dt><dd><Price :fen="packingFeeFen" compact /></dd></div>
      <div v-for="discount in discounts" :key="discount.id + (discount.couponId ?? '')" class="discount"><dt>{{ discount.label }}</dt><dd>−<Price :fen="discount.amountFen" compact /></dd></div>
      <div class="total"><dt>模拟支付合计</dt><dd><AnimatedPrice :fen="totalFen" compact /></dd></div>
    </dl>
    <p v-if="totalDiscountFen > 0" class="savings">这单省下 <Price :fen="totalDiscountFen" compact /></p>
  </div>
</template>
<style scoped>
.fees { margin: 0; padding: var(--space-4); border-radius: var(--radius-md); background: var(--color-surface); box-shadow: var(--shadow-card); }
dl, dd, dt { margin: 0; }dl > div { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-3); margin-top: var(--space-2); font-size: var(--fs-sm); }dl > div:first-child { margin-top: 0; }
dt { min-width: 0; color: var(--color-text-muted); line-height: var(--lh-body); }dd { flex: none; font-variant-numeric: tabular-nums; }
.discount dt, .discount dd { color: var(--color-accent-text); }.total { padding-top: var(--space-3); border-top: 1px solid var(--color-border); font-size: var(--fs-md); font-weight: var(--fw-bold); }.total dt { color: var(--color-text); }
.savings { margin: var(--space-3) 0 0; text-align: right; color: var(--color-success); font-size: var(--fs-sm); font-weight: var(--fw-semibold); }
</style>
