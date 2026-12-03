import type { CouponSelection, DiscountSnapshot, MerchantPromotion, PricingInput, PricingQuote, WalletCoupon } from '@/types'

export function autoSelection(): CouponSelection {
  return { mode: 'auto', productCouponId: null, deliveryCouponId: null, waiverCouponId: null }
}
function money(value: number): boolean { return Number.isSafeInteger(value) && value >= 0 }
export function couponUnavailableReason(coupon: WalletCoupon, input: PricingInput, now: number): string | null {
  if (coupon.usedByOrderId) return '这张券已经使用'
  if (coupon.expiresAt <= now) return '这张券已过期'
  if (coupon.claimedAt > now) return '这张券尚未生效'
  if (coupon.definition.restaurantId && coupon.definition.restaurantId !== input.restaurantId) return '仅限指定餐厅'
  if (input.subtotalFen < coupon.definition.minSpendFen) return '还差 ¥' + ((coupon.definition.minSpendFen - input.subtotalFen) / 100).toFixed(2) + ' 可用'
  if (coupon.definition.kind === 'delivery' && input.deliveryFeeFen <= 0) return '本单无需配送费'
  return null
}
function explicitQuote(input: PricingInput, wallet: readonly WalletCoupon[], promotions: readonly MerchantPromotion[], selected: CouponSelection, now: number): PricingQuote {
  const valid = [input.subtotalFen, input.deliveryFeeFen, input.packingFeeFen, input.minOrderFen].every(money)
  const subtotal = valid ? input.subtotalFen : 0
  const delivery = valid ? input.deliveryFeeFen : 0
  const packing = valid ? input.packingFeeFen : 0
  let error: string | null = !valid ? '金额数据异常，请重新选餐' : !input.restaurantId || subtotal <= 0 ? '购物车为空' : subtotal < input.minOrderFen ? '还未达到起送价' : null
  const discounts: DiscountSnapshot[] = []
  const selectedCouponIds: string[] = []
  const merchant = [...promotions].filter(item => item.restaurantId === input.restaurantId && subtotal >= item.minSpendFen).sort((a, b) => b.amountFen - a.amountFen || a.id.localeCompare(b.id))[0]
  let goods = subtotal
  if (merchant) {
    const amountFen = Math.min(goods, merchant.amountFen)
    if (amountFen > 0) discounts.push({ id: merchant.id, label: merchant.label, kind: 'merchant', amountFen, couponId: null })
    goods -= amountFen
  }
  let shipping = delivery
  let whole = goods + shipping + packing
  if (selected.waiverCouponId && (selected.productCouponId || selected.deliveryCouponId)) error = '整单体验券不能与其他券叠加'
  const slots = [
    { id: selected.productCouponId, slot: 'product' },
    { id: selected.deliveryCouponId, slot: 'delivery' },
    { id: selected.waiverCouponId, slot: 'waiver' },
  ]
  const seen = new Set<string>()
  for (const slot of slots) {
    if (!slot.id) continue
    const coupon = wallet.find(item => item.id === slot.id)
    if (!coupon || seen.has(slot.id)) { error = '所选优惠券不存在或重复'; continue }
    seen.add(slot.id)
    const reason = couponUnavailableReason(coupon, input, now)
    if (reason) { error = reason; continue }
    const definition = coupon.definition
    const matches = slot.slot === 'product' ? definition.kind === 'fixed' || definition.kind === 'percent' : definition.kind === slot.slot
    if (!matches) { error = '优惠券类型不匹配'; continue }
    let amountFen = 0
    if (definition.kind === 'fixed') amountFen = Math.min(goods, definition.amountFen)
    else if (definition.kind === 'percent') amountFen = Math.min(definition.capFen, goods - Math.round(goods * definition.rateBps / 10000))
    else if (definition.kind === 'delivery') amountFen = Math.min(shipping, definition.capFen)
    else amountFen = Math.min(whole, definition.capFen)
    if (amountFen <= 0) { error = '本单没有这张券可抵扣的金额'; continue }
    if (definition.kind === 'fixed' || definition.kind === 'percent') goods -= amountFen
    else if (definition.kind === 'delivery') shipping -= amountFen
    whole -= amountFen
    discounts.push({ id: definition.id, label: definition.name, kind: definition.kind, amountFen, couponId: coupon.id })
    selectedCouponIds.push(coupon.id)
  }
  const totalDiscountFen = discounts.reduce((sum, item) => sum + item.amountFen, 0)
  return { subtotalFen: subtotal, deliveryFeeFen: delivery, packingFeeFen: packing, discounts, totalDiscountFen, totalFen: Math.max(0, subtotal + delivery + packing - totalDiscountFen), selectedCouponIds, eligible: error === null, error }
}
function expiryOrder(quote: PricingQuote, wallet: readonly WalletCoupon[]): number[] {
  return quote.selectedCouponIds.map(id => wallet.find(coupon => coupon.id === id)?.expiresAt ?? Infinity).sort((a, b) => a - b)
}
function isBetter(candidate: PricingQuote, best: PricingQuote, wallet: readonly WalletCoupon[]): boolean {
  if (candidate.totalFen !== best.totalFen) return candidate.totalFen < best.totalFen
  if (candidate.selectedCouponIds.length !== best.selectedCouponIds.length) return candidate.selectedCouponIds.length < best.selectedCouponIds.length
  const a = expiryOrder(candidate, wallet)
  const b = expiryOrder(best, wallet)
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return (a[i] ?? Infinity) < (b[i] ?? Infinity)
  return candidate.selectedCouponIds.join(',') < best.selectedCouponIds.join(',')
}
export function calculatePricing(input: PricingInput, wallet: readonly WalletCoupon[], promotions: readonly MerchantPromotion[], selection: CouponSelection, now: number): PricingQuote {
  if (selection.mode !== 'auto') return explicitQuote(input, wallet, promotions, selection.mode === 'none' ? { ...autoSelection(), mode: 'none' } : selection, now)
  let best = explicitQuote(input, wallet, promotions, autoSelection(), now)
  const available = wallet.filter(coupon => !couponUnavailableReason(coupon, input, now))
  const products = available.filter(coupon => coupon.definition.kind === 'fixed' || coupon.definition.kind === 'percent')
  const deliveries = available.filter(coupon => coupon.definition.kind === 'delivery')
  for (const product of [null, ...products]) for (const delivery of [null, ...deliveries]) {
    const candidate = explicitQuote(input, wallet, promotions, { mode: 'manual', productCouponId: product?.id ?? null, deliveryCouponId: delivery?.id ?? null, waiverCouponId: null }, now)
    if (!candidate.error && isBetter(candidate, best, wallet)) best = candidate
  }
  for (const waiver of available.filter(coupon => coupon.definition.kind === 'waiver')) {
    const candidate = explicitQuote(input, wallet, promotions, { mode: 'manual', productCouponId: null, deliveryCouponId: null, waiverCouponId: waiver.id }, now)
    if (!candidate.error && isBetter(candidate, best, wallet)) best = candidate
  }
  return best
}
export function quoteSignature(quote: PricingQuote): string {
  return JSON.stringify([quote.subtotalFen, quote.deliveryFeeFen, quote.packingFeeFen, quote.totalFen, quote.discounts.map(item => [item.id, item.couponId, item.amountFen])])
}
