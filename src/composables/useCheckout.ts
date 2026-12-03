import { ref, shallowRef } from 'vue'
import { useOrderStore } from '@/stores/order'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { useCouponStore } from '@/stores/coupon'
import { useUiStore } from '@/stores/ui'
import type { Order, PricingQuote, VirtualPayMethod } from '@/types'
import { quoteSignature } from '@/utils/pricing'
import { usePricing } from './usePricing'

export function useCheckout() {
  const { input, quote } = usePricing()
  const cart = useCartStore()
  const orders = useOrderStore()
  const user = useUserStore()
  const coupons = useCouponStore()
  const ui = useUiStore()
  const note = ref('')
  const error = ref('')
  const paymentQuote = shallowRef<PricingQuote | null>(null)
  const paymentContext = ref('')
  function contextSignature(): string { return JSON.stringify([cart.snapshotLines(), user.profile.addressId]) }
  function openPayment(): void {
    error.value = ''
    coupons.refresh()
    const latest = coupons.quote(input.value, Date.now())
    if (!cart.lines.length || !user.address || !latest.eligible) { error.value = latest.error ?? '请先选择收货地址'; return }
    paymentContext.value = contextSignature()
    paymentQuote.value = latest
    ui.openPaySheet()
  }
  function confirm(method: VirtualPayMethod): Order | null {
    if (!paymentQuote.value) { error.value = '请重新确认本次订单'; return null }
    if (paymentContext.value !== contextSignature()) { error.value = '餐品或收货地址已变化，请重新确认；尚未下单，也未消耗优惠券'; return null }
    const order = orders.placeOrder(note.value, method, quoteSignature(paymentQuote.value))
    if (!order) error.value = orders.lastCheckoutError
    return order
  }
  return { input, quote, note, error, paymentQuote, openPayment, confirm }
}
