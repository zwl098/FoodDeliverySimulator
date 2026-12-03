<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import CouponCard from '@/components/coupon/CouponCard.vue'
import CouponPacks from '@/components/coupon/CouponPacks.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useCouponStore } from '@/stores/coupon'
import { couponStatus } from '@/utils/coupon'
import { useUserStore } from '@/stores/user'
import { playFeedbackSound } from '@/utils/sound'
const coupons = useCouponStore()
const user = useUserStore()
const route = useRoute()
const filter = ref<ReturnType<typeof couponStatus>>('available')
const filters: ReturnType<typeof couponStatus>[] = ['available', 'used', 'expired']
const labels = { available: '未使用', used: '已使用', expired: '已过期' }
const received = ref(0)
const receiptId = ref(0)
const items = computed(() => coupons.wallet.filter(coupon => couponStatus(coupon, coupons.now) === filter.value))
const returnPath = computed(() => route.query.from === '/cart' || route.query.from === '/checkout' ? route.query.from : '/')
function claim(kind: 'newcomer' | 'daily'): void {
  const ids = coupons.claimPack(kind)
  if (ids.length) { received.value = ids.length; receiptId.value++; filter.value = 'available'; playFeedbackSound('coupon', user.preferences.soundEnabled) }
}
</script>
<template>
  <section class="coupons-page">
    <header><h1>把优惠，装进口袋</h1><p>券包主动领，省下的每一分都算得清。</p><RouterLink class="back" :to="returnPath">{{ returnPath === '/' ? '回首页选餐' : '返回继续结算' }}</RouterLink></header>
    <CouponPacks :newcomer-claimed="coupons.newcomerClaimed" :daily-claimed="coupons.dailyClaimed" @claim="claim" />
    <Transition name="reward-reveal"><p v-if="received" :key="receiptId" class="claim-result" role="status">已收下 {{ received }} 张好券。下一顿，吃得更划算。</p></Transition>
    <p v-if="coupons.error" class="error" role="alert">{{ coupons.error }}</p>
    <nav class="filters" aria-label="优惠券状态"><button v-for="status in filters" :key="status" type="button" :class="{ active: filter === status }" :aria-pressed="filter === status" @click="filter = status">{{ labels[status] }} {{ coupons.wallet.filter(coupon => couponStatus(coupon, coupons.now) === status).length }}</button></nav>
    <ul v-if="items.length" class="wallet-grid"><li v-for="coupon in items" :key="coupon.id"><CouponCard :coupon="coupon" :now="coupons.now" /></li></ul>
    <EmptyState v-else :title="filter === 'available' ? '口袋还空着，先领一份好券' : '这里暂时没有优惠券'" :hint="filter === 'available' ? '上面的新人券包和每日饭票，都可以主动领取。' : '使用记录和到期的券会保留在这里。'" />
    <p class="note">券包与订单保存在当前浏览器。7 天有效期从领取时刻开始计算。</p>
  </section>
</template>
<style scoped>
.coupons-page { padding: var(--space-6) var(--space-4); }h1 { margin: 0; font-size: var(--fs-2xl); }header p, .note { color: var(--color-text-muted); line-height: var(--lh-body); }header p { margin-bottom: 0; }.back { display: inline-flex; align-items: center; min-height: 44px; margin-bottom: var(--space-4); color: var(--color-accent-text); }
.filters { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-block: var(--space-6) var(--space-4); }.filters button { min-height: 44px; padding-inline: var(--space-4); border: 1px solid var(--color-border); border-radius: var(--radius-full); background: var(--color-surface); color: var(--color-text-muted); }.filters .active { color: var(--color-accent-text); border-color: var(--color-accent-text); background: var(--color-accent-soft); }
.wallet-grid { display: grid; gap: var(--space-4); margin: 0; padding: 0; list-style: none; }.wallet-grid li { min-width: 0; }.claim-result { padding: var(--space-4); border-radius: var(--radius-md); background: var(--sage-50); color: var(--color-success); font-weight: var(--fw-semibold); }.error { color: var(--color-destructive); }.note { margin-top: var(--space-6); font-size: var(--fs-sm); }
@media (min-width: 768px) { .wallet-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
</style>
