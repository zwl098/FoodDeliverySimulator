<script setup lang="ts">
import { computed, useId } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AppDialog from '@/components/common/AppDialog.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AnimatedPrice from '@/components/common/AnimatedPrice.vue'
import Price from '@/components/common/Price.vue'
import CouponCard from './CouponCard.vue'
import type { CouponSelection, PricingInput, PricingQuote, WalletCoupon } from '@/types'
import { autoSelection, couponUnavailableReason } from '@/utils/pricing'
const props = defineProps<{ open: boolean; input: PricingInput; quote: PricingQuote; wallet: WalletCoupon[]; selection: CouponSelection; now: number }>()
const emit = defineEmits<{ close: []; select: [selection: CouponSelection] }>()
const titleId = useId()
const route = useRoute()
const displayed = computed(() => props.wallet.filter(coupon => !coupon.usedByOrderId).sort((a, b) => Number(!!couponUnavailableReason(a, props.input, props.now)) - Number(!!couponUnavailableReason(b, props.input, props.now)) || a.expiresAt - b.expiresAt))
function choose(coupon: WalletCoupon): void {
  const chosen = props.wallet.filter(item => props.quote.selectedCouponIds.includes(item.id))
  const current: CouponSelection = props.selection.mode === 'manual' ? { ...props.selection } : {
    mode: 'manual', productCouponId: chosen.find(item => item.definition.kind === 'fixed' || item.definition.kind === 'percent')?.id ?? null,
    deliveryCouponId: chosen.find(item => item.definition.kind === 'delivery')?.id ?? null, waiverCouponId: chosen.find(item => item.definition.kind === 'waiver')?.id ?? null,
  }
  if (coupon.definition.kind === 'waiver') {
    emit('select', { mode: 'manual', productCouponId: null, deliveryCouponId: null, waiverCouponId: current.waiverCouponId === coupon.id ? null : coupon.id })
  } else {
    current.mode = 'manual'
    current.waiverCouponId = null
    if (coupon.definition.kind === 'delivery') current.deliveryCouponId = current.deliveryCouponId === coupon.id ? null : coupon.id
    else current.productCouponId = current.productCouponId === coupon.id ? null : coupon.id
    emit('select', current)
  }
}
</script>
<template>
  <AppDialog :open="open" :labelled-by="titleId" @close="emit('close')">
    <h2 :id="titleId">这一单，怎么省</h2>
    <p class="help">店铺满减自动享受。商品券和配送券可叠加；整单体验券单独使用。</p>
    <div class="modes"><AppButton size="sm" :variant="selection.mode === 'auto' ? 'soft' : 'outline'" :aria-pressed="selection.mode === 'auto'" @click="emit('select', autoSelection())">自动选最省</AppButton><AppButton size="sm" :variant="selection.mode === 'none' ? 'soft' : 'outline'" :aria-pressed="selection.mode === 'none'" @click="emit('select', { ...autoSelection(), mode: 'none' })">这次不用券</AppButton></div>
    <p class="preview" role="status">预计模拟支付 <AnimatedPrice :fen="quote.totalFen" />，已省 <Price :fen="quote.totalDiscountFen" compact /></p>
    <p v-if="quote.error" class="error" role="alert">{{ quote.error }}。请重选或恢复自动最省。</p>
    <ul v-if="displayed.length" class="coupons"><li v-for="coupon in displayed" :key="coupon.id"><CouponCard :coupon="coupon" :now="now" selectable :selected="selection.mode === 'manual' ? [selection.productCouponId, selection.deliveryCouponId, selection.waiverCouponId].includes(coupon.id) : quote.selectedCouponIds.includes(coupon.id)" :reason="couponUnavailableReason(coupon, input, now)" @select="choose" /></li></ul>
    <p v-else class="help">还没有券，先去领一份好心情。</p>
    <RouterLink class="wallet-link" :to="{ name: 'coupons', query: { from: route.path } }" @click="emit('close')">领取券包 / 查看全部券</RouterLink>
    <AppButton block @click="emit('close')">确认选择</AppButton>
  </AppDialog>
</template>
<style scoped>
h2 { margin: 0; font-size: var(--fs-xl); }.help { color: var(--color-text-muted); font-size: var(--fs-sm); line-height: var(--lh-body); }
.modes { display: flex; flex-wrap: wrap; gap: var(--space-2); }.modes :deep(button) { min-height: 44px; }
.preview { margin-block: var(--space-4); font-size: var(--fs-sm); color: var(--color-accent-text); }
.error { color: var(--color-destructive); font-size: var(--fs-sm); }
.coupons { display: grid; gap: var(--space-3); max-height: 42dvh; overflow-y: auto; padding: var(--space-1); margin: 0; list-style: none; }
.wallet-link { display: inline-flex; align-items: center; min-height: 44px; margin-block: var(--space-2); color: var(--color-accent-text); font-size: var(--fs-sm); }
</style>
