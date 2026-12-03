<script setup lang="ts">
/** Store-connected coupon selection control shared by cart and checkout. */
import { ref } from 'vue'
import CouponSelector from './CouponSelector.vue'
import Price from '@/components/common/Price.vue'
import { useCouponStore } from '@/stores/coupon'
import { usePricing } from '@/composables/usePricing'
const coupons = useCouponStore()
const { input, quote } = usePricing()
const open = ref(false)
</script>
<template>
  <div class="coupon-control">
    <button type="button" class="selection-row" :aria-expanded="open" @click="open = true"><span>优惠券 <small>{{ coupons.selection.mode === 'auto' ? '自动选最省' : coupons.selection.mode === 'none' ? '本次不用券' : '手动选择' }}</small></span><strong>{{ quote.selectedCouponIds.length ? '已选 ' + quote.selectedCouponIds.length + ' 张' : '选择 / 领券' }}</strong></button>
    <p v-if="quote.error && input.subtotalFen > 0" class="error" role="alert">{{ quote.error }}</p>
    <p v-else-if="quote.totalDiscountFen > 0" class="saved">本单已省 <Price :fen="quote.totalDiscountFen" compact />，明细都在下面</p>
    <CouponSelector :open="open" :input="input" :quote="quote" :wallet="coupons.wallet" :selection="coupons.selection" :now="coupons.now" @close="open = false" @select="coupons.setSelection" />
  </div>
</template>
<style scoped>
.coupon-control { margin-block: var(--space-4); padding: var(--space-4); border: 1px dashed var(--tomato-200); border-radius: var(--radius-md); background: var(--color-accent-soft); }
.selection-row { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); width: 100%; min-height: 44px; padding: 0; border: 0; background: transparent; text-align: left; }
small { display: block; margin-top: var(--space-1); color: var(--color-text-muted); font-size: var(--fs-xs); }strong, .saved { color: var(--color-accent-text); font-size: var(--fs-sm); }
.saved, .error { margin: var(--space-2) 0 0; line-height: var(--lh-body); }.error { color: var(--color-destructive); font-size: var(--fs-sm); }
</style>
