import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useCouponStore } from '@/stores/coupon'
import type { PricingInput } from '@/types'

/** One source of cart pricing for the dock, cart and checkout. */
export function usePricing() {
  const cart = useCartStore()
  const coupons = useCouponStore()
  const input = computed<PricingInput>(() => ({
    restaurantId: cart.restaurantId ?? '', subtotalFen: cart.subtotalFen,
    deliveryFeeFen: cart.deliveryFeeFen, packingFeeFen: cart.packingFeeFen, minOrderFen: cart.restaurant?.minOrderFen ?? 0,
  }))
  const quote = computed(() => coupons.quote(input.value))
  return { input, quote }
}
