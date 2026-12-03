import type { CouponDefinition, CouponSelection, WalletCoupon } from '@/types'
import { isRecord } from './storage'

function integer(value: unknown): value is number { return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 }
export function isCouponDefinition(value: unknown): value is CouponDefinition {
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.name !== 'string' || !integer(value.minSpendFen)) return false
  if (value.restaurantId !== undefined && typeof value.restaurantId !== 'string') return false
  if (value.kind === 'fixed') return integer(value.amountFen) && value.amountFen > 0
  if (value.kind === 'percent') return integer(value.rateBps) && value.rateBps > 0 && value.rateBps < 10000 && integer(value.capFen)
  return (value.kind === 'delivery' || value.kind === 'waiver') && integer(value.capFen) && value.capFen > 0
}
export function isWalletCoupon(value: unknown): value is WalletCoupon {
  return isRecord(value) && typeof value.id === 'string' && isCouponDefinition(value.definition)
    && integer(value.claimedAt) && integer(value.expiresAt) && value.expiresAt > value.claimedAt
    && (value.usedAt === null || integer(value.usedAt)) && (value.usedByOrderId === null || typeof value.usedByOrderId === 'string')
}
export function isCouponSelection(value: unknown): value is CouponSelection {
  return isRecord(value) && (value.mode === 'auto' || value.mode === 'manual' || value.mode === 'none')
    && (value.productCouponId === null || typeof value.productCouponId === 'string')
    && (value.deliveryCouponId === null || typeof value.deliveryCouponId === 'string')
    && (value.waiverCouponId === null || typeof value.waiverCouponId === 'string')
}
export function localDayKey(now: number): string {
  const date = new Date(now)
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-')
}
export function couponStatus(coupon: WalletCoupon, now: number): 'available' | 'used' | 'expired' {
  return coupon.usedByOrderId ? 'used' : coupon.expiresAt <= now ? 'expired' : 'available'
}
export function couponValue(definition: CouponDefinition): string {
  if (definition.kind === 'percent') return String(definition.rateBps / 1000) + '折'
  return '¥' + ((definition.kind === 'fixed' ? definition.amountFen : definition.capFen) / 100).toString()
}
export function couponTerms(definition: CouponDefinition): string {
  const threshold = definition.minSpendFen ? '商品满 ¥' + definition.minSpendFen / 100 + ' 可用' : '无商品金额门槛'
  if (definition.kind === 'waiver') return '整单最高抵 ¥' + definition.capFen / 100 + '，含配送与打包，不与其他券叠加'
  if (definition.kind === 'delivery') return threshold + '，仅抵配送费，最高 ¥' + definition.capFen / 100
  if (definition.kind === 'percent') return threshold + '，最高减 ¥' + definition.capFen / 100
  return threshold + '，可叠加店铺满减'
}
