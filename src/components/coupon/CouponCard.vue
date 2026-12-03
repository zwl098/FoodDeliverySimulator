<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import type { WalletCoupon } from '@/types'
import { couponStatus, couponTerms, couponValue } from '@/utils/coupon'
const props = withDefaults(defineProps<{ coupon: WalletCoupon; now: number; selectable?: boolean; selected?: boolean; reason?: string | null }>(), { selectable: false, selected: false, reason: null })
const emit = defineEmits<{ select: [coupon: WalletCoupon] }>()
const state = computed(() => couponStatus(props.coupon, props.now))
const expires = computed(() => new Date(props.coupon.expiresAt).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }))
</script>
<template>
  <article class="coupon-card" :class="{ 'is-selected': selected, 'is-inactive': state !== 'available' }">
    <div class="ticket-value"><strong>{{ couponValue(coupon.definition) }}</strong><span>{{ coupon.definition.kind === 'waiver' ? '整单最高抵' : coupon.definition.kind === 'delivery' ? '配送最高抵' : coupon.definition.kind === 'percent' ? '商品折扣' : '商品立减' }}</span></div>
    <div class="ticket-body"><h3>{{ coupon.definition.name }}</h3><p>{{ couponTerms(coupon.definition) }}</p><p class="expiry">{{ state === 'used' ? '已使用' : state === 'expired' ? '已过期' : expires + ' 到期' }}</p><p v-if="reason" class="reason">{{ reason }}</p>
      <AppButton v-if="selectable" size="sm" :variant="selected ? 'soft' : 'outline'" :disabled="!!reason && !selected" :aria-pressed="selected" @click="emit('select', coupon)">{{ selected ? '已选用，点击取消' : '选择这张券' }}</AppButton>
      <RouterLink v-else-if="coupon.usedByOrderId" class="used-link" :to="{ name: 'order-detail', params: { orderId: coupon.usedByOrderId } }">查看使用订单</RouterLink>
    </div>
  </article>
</template>
<style scoped>
.coupon-card { display: grid; grid-template-columns: 108px minmax(0, 1fr); overflow: hidden; border: 1px solid var(--color-border-strong); border-radius: var(--radius-md); background: var(--color-surface); }
.ticket-value { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-2); padding: var(--space-3); background: var(--color-accent-soft); border-right: 1px dashed var(--color-border-strong); color: var(--color-accent-text); }
.ticket-value strong { font-size: var(--fs-2xl); font-variant-numeric: tabular-nums; }
.ticket-value span { font-size: var(--fs-xs); }
.ticket-body { min-width: 0; padding: var(--space-4); }
h3 { margin: 0 0 var(--space-2); font-family: var(--font-body); font-size: var(--fs-md); }
p { margin: var(--space-1) 0; color: var(--color-text-muted); font-size: var(--fs-sm); line-height: var(--lh-body); }
.expiry { font-size: var(--fs-xs); }
.reason { color: var(--color-destructive); }
.ticket-body :deep(button) { margin-top: var(--space-2); min-height: 44px; }
.is-selected { border-color: var(--color-accent-text); }
.is-inactive .ticket-value { color: var(--color-text-muted); background: var(--color-surface-2); }
.used-link { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-accent-text); font-size: var(--fs-sm); }
@media (max-width: 374px) { .coupon-card { grid-template-columns: 86px minmax(0, 1fr); }.ticket-body { padding: var(--space-3); } }
</style>
