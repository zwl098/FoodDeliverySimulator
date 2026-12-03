<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import ConfirmSheet from '@/components/common/ConfirmSheet.vue'
import OrderItemList from '@/components/orders/OrderItemList.vue'
import FeeBreakdown from '@/components/cart/FeeBreakdown.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { useOrderStore } from '@/stores/order'
import { useReorder } from '@/composables/useReorder'
import { STAGE_CONFIG } from '@/data'
import type { VirtualPayMethod } from '@/types'
const route = useRoute()
const router = useRouter()
const orders = useOrderStore()
const reorder = useReorder()
const order = computed(() => orders.getById(String(route.params.orderId)))
const paymentLabels: Record<VirtualPayMethod, string> = { wechat: '模拟微信支付', alipay: '模拟支付宝', balance: '模拟余额', free: '优惠已抵完，无需支付' }
function again(): void { if (order.value && reorder.request(order.value)) void router.push('/cart') }
function confirmReplace(): void { if (reorder.confirm()) void router.push('/cart') }
</script>
<template>
  <section class="detail-page"><RouterLink class="back" to="/orders">返回订单记录</RouterLink><EmptyState v-if="!order" title="没有找到这笔订单" hint="从订单列表重新打开看看。" /><template v-else><header><h1>{{ order.restaurantName }}</h1><p>{{ STAGE_CONFIG[order.delivery.status].label }} · {{ new Date(order.placedAt).toLocaleString('zh-CN') }}</p></header><div class="detail-grid"><div><OrderItemList :items="order.items" /><dl class="metadata"><div><dt>送到</dt><dd>{{ order.addressSnapshot.label }}，{{ order.addressSnapshot.detail }}</dd></div><div v-if="order.note"><dt>备注</dt><dd>{{ order.note }}</dd></div><div><dt>确认方式</dt><dd>{{ paymentLabels[order.payment.method] }}</dd></div><div><dt>订单编号</dt><dd class="order-id">{{ order.id }}</dd></div></dl></div><aside><h2>当时的这一单</h2><FeeBreakdown :subtotal-fen="order.subtotalFen" :delivery-fee-fen="order.deliveryFeeFen" :packing-fee-fen="order.packingFeeFen" :total-fen="order.totalFen" :discounts="order.discounts" :total-discount-fen="order.totalDiscountFen" /><p class="snapshot-note">价格和优惠记录于下单当时，不会随活动改变。</p><AppButton block @click="again">再来一单</AppButton><RouterLink class="back" :to="{ name: order.delivery.status === 'DELIVERED' ? 'arrived' : 'track', params: { orderId: order.id } }">{{ order.delivery.status === 'DELIVERED' ? '回顾送达时刻' : '继续查看配送' }}</RouterLink></aside></div><p v-if="reorder.error.value" class="error" role="alert">{{ reorder.error.value }}</p></template><ConfirmSheet :open="!!reorder.pendingOrder.value" title="清空当前购物车，再来一单？" message="这是另一家店的餐。确认后按当前价格重新加入，并重新计算可用优惠。" @confirm="confirmReplace" @cancel="reorder.cancel" /></section>
</template>
<style scoped>
.detail-page { padding: var(--space-5) var(--space-4) var(--space-7); }.back { display: inline-flex; align-items: center; min-height: 44px; margin-block: var(--space-2); color: var(--color-accent-text); }h1 { margin: var(--space-2) 0; font-size: var(--fs-2xl); }header p, .snapshot-note { color: var(--color-text-muted); font-size: var(--fs-sm); line-height: var(--lh-body); }.detail-grid { display: grid; gap: var(--space-6); margin-top: var(--space-5); }.detail-grid > * { min-width: 0; }h2 { margin: 0 0 var(--space-3); font-size: var(--fs-lg); }.metadata { padding: var(--space-4); }.metadata div { margin-bottom: var(--space-4); }dt { margin-bottom: var(--space-1); font-size: var(--fs-sm); color: var(--color-text-muted); }dd { margin: 0; line-height: var(--lh-body); }.order-id { overflow-wrap: anywhere; font-size: var(--fs-sm); }.error { color: var(--color-destructive); }
@media (min-width: 768px) { .detail-grid { grid-template-columns: minmax(0, 1fr) 350px; gap: var(--space-7); align-items: start; } }
</style>
