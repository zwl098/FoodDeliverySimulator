import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { COUPON_LIFETIME_MS, DAILY_COUPONS, NEWCOMER_COUPONS } from '@/data/coupons'
import { MERCHANT_PROMOTIONS } from '@/data/promotions'
import type { CouponSelection, Order, PricingInput, PricingQuote, WalletCoupon } from '@/types'
import { createId } from '@/utils/id'
import { isRecord, readJson, writeJson } from '@/utils/storage'
import { couponStatus, isCouponSelection, isWalletCoupon, localDayKey } from '@/utils/coupon'
import { autoSelection, calculatePricing } from '@/utils/pricing'

function loadWallet() {
  const raw = readJson('coupons')
  return {
    wallet: isRecord(raw) && Array.isArray(raw.wallet) ? raw.wallet.filter(isWalletCoupon) : [],
    newcomerClaimed: isRecord(raw) && raw.newcomerClaimed === true,
    dailyClaimDate: isRecord(raw) && typeof raw.dailyClaimDate === 'string' ? raw.dailyClaimDate : null,
    selection: isRecord(raw) && isCouponSelection(raw.selection) ? raw.selection : autoSelection(),
  }
}
export const useCouponStore = defineStore('coupon', () => {
  const loaded = loadWallet()
  const wallet = ref<WalletCoupon[]>(loaded.wallet)
  const newcomerClaimed = ref(loaded.newcomerClaimed)
  const dailyClaimDate = ref<string | null>(loaded.dailyClaimDate)
  const selection = ref<CouponSelection>(loaded.selection)
  const now = ref(Date.now())
  const error = ref('')
  const unusedCount = computed(() => wallet.value.filter(coupon => couponStatus(coupon, now.value) === 'available').length)
  const dailyClaimed = computed(() => dailyClaimDate.value === localDayKey(now.value))
  function persist(): boolean {
    return writeJson('coupons', { version: 1, wallet: wallet.value, newcomerClaimed: newcomerClaimed.value, dailyClaimDate: dailyClaimDate.value, selection: selection.value })
  }
  function tick(value: number): void { now.value = value }
  function refresh(): void {
    const state = loadWallet()
    wallet.value = state.wallet
    newcomerClaimed.value = state.newcomerClaimed
    dailyClaimDate.value = state.dailyClaimDate
    now.value = Date.now()
  }
  function claimPack(kind: 'newcomer' | 'daily'): string[] {
    refresh()
    error.value = ''
    if (kind === 'newcomer' ? newcomerClaimed.value : dailyClaimed.value) { error.value = '这份券包已经领取过了'; return [] }
    const claimedAt = now.value
    const added: WalletCoupon[] = (kind === 'newcomer' ? NEWCOMER_COUPONS : DAILY_COUPONS).map(definition => ({
      id: createId('coupon'), definition: { ...definition }, claimedAt, expiresAt: claimedAt + COUPON_LIFETIME_MS, usedAt: null, usedByOrderId: null,
    }))
    const nextNewcomer = newcomerClaimed.value || kind === 'newcomer'
    const nextDaily = kind === 'daily' ? localDayKey(claimedAt) : dailyClaimDate.value
    if (!writeJson('coupons', { version: 1, wallet: [...added, ...wallet.value], newcomerClaimed: nextNewcomer, dailyClaimDate: nextDaily, selection: selection.value })) {
      error.value = '暂时无法保存优惠券，请检查浏览器存储空间后重试'
      return []
    }
    wallet.value = [...added, ...wallet.value]
    newcomerClaimed.value = nextNewcomer
    dailyClaimDate.value = nextDaily
    return added.map(coupon => coupon.id)
  }
  function setSelection(next: CouponSelection): void { selection.value = { ...next }; persist() }
  function quote(input: PricingInput, at = now.value): PricingQuote {
    return calculatePricing(input, wallet.value, MERCHANT_PROMOTIONS, selection.value, at)
  }
  function markUsed(ids: readonly string[], orderId: string, usedAt: number): void {
    for (const coupon of wallet.value) if (ids.includes(coupon.id)) { coupon.usedByOrderId = orderId; coupon.usedAt = usedAt }
    selection.value = autoSelection()
    persist()
  }
  function reconcile(orders: readonly Order[]): void {
    for (const coupon of wallet.value) {
      const order = orders.find(item => item.discounts.some(discount => discount.couponId === coupon.id))
      coupon.usedByOrderId = order?.id ?? null
      coupon.usedAt = order?.placedAt ?? null
    }
    persist()
  }
  return { wallet, newcomerClaimed, dailyClaimDate, dailyClaimed, selection, now, error, unusedCount, tick, refresh, claimPack, setSelection, quote, markUsed, reconcile, persist }
})
