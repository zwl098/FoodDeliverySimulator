import assert from 'node:assert/strict'
import test from 'node:test'
import { autoSelection, calculatePricing, couponUnavailableReason, quoteSignature } from '../src/utils/pricing.ts'
import type { CouponDefinition, CouponSelection, MerchantPromotion, PricingInput, WalletCoupon } from '../src/types/domain.ts'

const now = 100000
const input: PricingInput = { restaurantId: 'shop', subtotalFen: 5000, deliveryFeeFen: 500, packingFeeFen: 200, minOrderFen: 2000 }
const promotions: MerchantPromotion[] = [{ id: 'm', restaurantId: 'shop', minSpendFen: 4000, amountFen: 800, label: '满40减8' }]
function wallet(id: string, definition: CouponDefinition, expiresAt = now + 1000): WalletCoupon {
  return { id, definition, claimedAt: 0, expiresAt, usedAt: null, usedByOrderId: null }
}
const fixed = wallet('fixed', { id: 'f', name: '满30减12', kind: 'fixed', minSpendFen: 3000, amountFen: 1200 })
const percent = wallet('percent', { id: 'p', name: '7折', kind: 'percent', minSpendFen: 2000, rateBps: 7000, capFen: 2000 })
const shipping = wallet('shipping', { id: 's', name: '免配送', kind: 'delivery', minSpendFen: 0, capFen: 500 })
const waiver = wallet('waiver', { id: 'w', name: '整单抵100', kind: 'waiver', minSpendFen: 0, capFen: 10000 })
function manual(product: string | null = null, delivery: string | null = null, full: string | null = null): CouponSelection {
  return { mode: 'manual', productCouponId: product, deliveryCouponId: delivery, waiverCouponId: full }
}
test('merchant, product and delivery discount reconcile exactly', () => {
  const q = calculatePricing(input, [fixed, shipping], promotions, manual('fixed', 'shipping'), now)
  assert.equal(q.totalFen, 3200)
  assert.equal(q.totalDiscountFen, 2500)
  assert.equal(q.totalFen + q.totalDiscountFen, 5700)
})
test('discount coupon means pay 70 percent after merchant reduction', () => {
  assert.equal(calculatePricing(input, [percent], promotions, manual('percent'), now).totalFen, 3640)
})
test('automatic search compares real payable amounts', () => {
  const q = calculatePricing(input, [fixed, percent, shipping], promotions, autoSelection(), now)
  assert.equal(q.totalFen, 3140)
  assert.deepEqual(q.selectedCouponIds, ['percent', 'shipping'])
})
test('waiver can cover goods, packing and shipping for a zero order', () => {
  const q = calculatePricing(input, [fixed, shipping, waiver], promotions, autoSelection(), now)
  assert.equal(q.totalFen, 0)
  assert.equal(q.totalDiscountFen, 5700)
  assert.deepEqual(q.selectedCouponIds, ['waiver'])
})
test('waiver has a real cap', () => {
  assert.equal(calculatePricing({ ...input, subtotalFen: 15000 }, [waiver], promotions, autoSelection(), now).totalFen, 4900)
})
test('mixed waiver and ordinary coupons are invalid', () => {
  assert.equal(calculatePricing(input, [fixed, waiver], promotions, manual('fixed', null, 'waiver'), now).eligible, false)
})
test('one fen below coupon threshold is ineligible', () => {
  assert.ok(couponUnavailableReason(fixed, { ...input, subtotalFen: 2999 }, now))
})
test('coupon becomes available exactly at threshold', () => {
  assert.equal(couponUnavailableReason(fixed, { ...input, subtotalFen: 3000 }, now), null)
})
test('fees do not help meet minimum order', () => {
  assert.equal(calculatePricing({ ...input, subtotalFen: 1999 }, [waiver], [], autoSelection(), now).eligible, false)
})
test('coupons do not invalidate an order that met gross minimum', () => {
  assert.equal(calculatePricing({ ...input, subtotalFen: 2000 }, [waiver], [], autoSelection(), now).eligible, true)
})
test('expiry boundary is exclusive', () => {
  assert.ok(couponUnavailableReason({ ...fixed, expiresAt: now }, input, now))
})
test('used and future coupons are unavailable', () => {
  assert.ok(couponUnavailableReason({ ...fixed, usedByOrderId: 'old' }, input, now))
  assert.ok(couponUnavailableReason({ ...fixed, claimedAt: now + 1 }, input, now))
})
test('restaurant scope is enforced', () => {
  assert.ok(couponUnavailableReason({ ...fixed, definition: { ...fixed.definition, restaurantId: 'elsewhere' } }, input, now))
})
test('manual expired choice fails instead of silently replacing it', () => {
  const q = calculatePricing(input, [{ ...fixed, expiresAt: now }, percent], promotions, manual('fixed'), now)
  assert.equal(q.eligible, false)
  assert.deepEqual(q.selectedCouponIds, [])
})
test('shipping coupon cannot offset packing fee', () => {
  const q = calculatePricing({ ...input, subtotalFen: 2000, deliveryFeeFen: 300 }, [wallet('all', { id: 'all', name: '抵商品', kind: 'fixed', minSpendFen: 0, amountFen: 20000 }), shipping], [], manual('all', 'shipping'), now)
  assert.equal(q.totalFen, 200)
})
test('rounding is to integer fen', () => {
  const q = calculatePricing({ ...input, subtotalFen: 1999, minOrderFen: 1000 }, [wallet('p', { id: 'p', name: '7折', kind: 'percent', rateBps: 7000, capFen: 2000, minSpendFen: 0 })], [], manual('p'), now)
  assert.equal(q.totalFen, 2099)
  assert.ok(Number.isInteger(q.totalDiscountFen))
})
test('percent reduction respects its cap', () => {
  assert.equal(calculatePricing({ ...input, subtotalFen: 20000 }, [percent], [], manual('percent'), now).totalDiscountFen, 2000)
})
test('ties use fewer coupons and do not burn a useless coupon', () => {
  const q = calculatePricing({ ...input, deliveryFeeFen: 0 }, [fixed, shipping], [], autoSelection(), now)
  assert.deepEqual(q.selectedCouponIds, ['fixed'])
})
test('equal-value coupons prefer earlier expiry', () => {
  const early = { ...fixed, id: 'z-early', expiresAt: now + 10 }
  assert.deepEqual(calculatePricing(input, [fixed, early], [], autoSelection(), now).selectedCouponIds, ['z-early'])
})
test('none mode keeps merchant promotion but consumes no coupons', () => {
  const q = calculatePricing(input, [waiver], promotions, { ...autoSelection(), mode: 'none' }, now)
  assert.equal(q.totalFen, 4900)
  assert.deepEqual(q.selectedCouponIds, [])
})
test('negative and non-integer money are rejected', () => {
  assert.equal(calculatePricing({ ...input, subtotalFen: -1 }, [], [], autoSelection(), now).eligible, false)
  assert.equal(calculatePricing({ ...input, subtotalFen: 100.5 }, [], [], autoSelection(), now).eligible, false)
})
test('quote fingerprint changes with discount selection', () => {
  assert.notEqual(quoteSignature(calculatePricing(input, [fixed], [], manual('fixed'), now)), quoteSignature(calculatePricing(input, [fixed], [], { ...autoSelection(), mode: 'none' }, now)))
})
