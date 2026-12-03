<script setup lang="ts">
import { computed, onUnmounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import FeeBreakdown from '@/components/cart/FeeBreakdown.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import OrderItemList from '@/components/orders/OrderItemList.vue'
import CouponControl from '@/components/coupon/CouponControl.vue'
import VirtualPaySheet from '@/components/checkout/VirtualPaySheet.vue'
import AddressBar from '@/components/home/AddressBar.vue'
import AddressPicker from '@/components/home/AddressPicker.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { addresses, getFood } from '@/data'
import { useCartStore } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'
import { useUserStore } from '@/stores/user'
import { useCheckout } from '@/composables/useCheckout'
import { optionSummary } from '@/utils/options'
import type { OrderItem, VirtualPayMethod } from '@/types'
import { playFeedbackSound } from '@/utils/sound'

const router = useRouter()
const cart = useCartStore()
const user = useUserStore()
const ui = useUiStore()
const { quote, note, error, paymentQuote, openPayment, confirm } = useCheckout()
const rows = computed<OrderItem[]>(() => cart.lines.map(line => {
  const food = getFood(line.foodId)
  return { ...line, foodName: food?.name ?? '已下架餐品', imageId: food?.imageId ?? 'missing', optionSummary: food ? optionSummary(food, line.selectedOptions) : '' }
}))
function selectAddress(id: string): void { user.setAddressId(id); ui.closeAddressPicker() }
async function onPaid(method: VirtualPayMethod): Promise<void> {
  const order = confirm(method)
  if (!order) { ui.closePaySheet(); return }
  ui.confirmedOrderId = order.id
  playFeedbackSound('success', user.preferences.soundEnabled)
  try { await router.replace({ name: 'track', params: { orderId: order.id } }) }
  finally { ui.closePaySheet() }
}
onUnmounted(() => { ui.closePaySheet(); ui.closeAddressPicker() })
</script>
<template>
  <section class="page">
    <header><RouterLink class="back" to="/cart">返回购物车</RouterLink><h1>确认这一顿好心情</h1></header>
    <EmptyState v-if="!cart.lines.length" title="没有待结算的餐品" hint="回首页挑一份喜欢的，再来确认。" />
    <div v-else class="checkout-grid">
      <div class="checkout-content">
        <AddressBar :label="user.address?.label ?? '选择地址'" :detail="user.address?.detail ?? '请选择收货地址'" @open="ui.openAddressPicker()" />
        <OrderItemList :items="rows" />
        <CouponControl />
        <label class="note">备注<textarea v-model="note" maxlength="80" rows="2" placeholder="口味、餐具或放门口的偏好" /></label>
      </div>
      <aside class="checkout-summary" aria-label="费用与确认">
        <h2>每一笔，都算清楚</h2>
        <FeeBreakdown v-bind="quote" />
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <AppButton class="pay" block :disabled="!user.address || !quote.eligible" @click="openPayment">{{ quote.totalFen === 0 ? '0 元确认下单' : '去虚拟支付' }}</AppButton>
        <p class="legal">{{ quote.totalFen === 0 ? '本单优惠已抵完全部费用，无需支付。' : '仅模拟支付，不会扣款或生成外部订单。' }}</p>
      </aside>
    </div>
    <AddressPicker :open="ui.addressPickerOpen" :addresses="addresses" :selected-id="user.profile.addressId" @close="ui.closeAddressPicker()" @select="selectAddress" />
    <VirtualPaySheet :open="ui.paySheetOpen" :total-fen="paymentQuote?.totalFen ?? quote.totalFen" @close="ui.closePaySheet()" @paid="onPaid" />
  </section>
</template>
<style scoped>
.page { padding: var(--space-5) var(--space-4) var(--space-7); }h1 { margin: 0 0 var(--space-4); font-size: var(--fs-2xl); }.back { display: inline-flex; align-items: center; min-height: 44px; margin-bottom: var(--space-2); color: var(--color-accent-text); }
.checkout-grid { display: grid; gap: var(--space-6); }.checkout-content, .checkout-summary { min-width: 0; }.checkout-content :deep(.address-bar) { padding: var(--space-4) 0; }h2 { margin: 0 0 var(--space-4); font-size: var(--fs-lg); }.note { display: block; margin-top: var(--space-4); color: var(--color-text-muted); font-size: var(--fs-sm); }
textarea { display: block; width: 100%; margin-top: var(--space-2); padding: var(--space-3); border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); resize: vertical; }
.pay { margin-top: var(--space-4); }.legal { margin: var(--space-3) 0 0; color: var(--color-text-muted); text-align: center; font-size: var(--fs-sm); line-height: var(--lh-body); }.error { color: var(--color-destructive); font-size: var(--fs-sm); }
@media (min-width: 768px) { .checkout-grid { grid-template-columns: minmax(0, 1fr) 350px; gap: var(--space-7); align-items: start; }.checkout-summary { position: sticky; top: calc(var(--header-h) + var(--space-6)); } }
</style>
