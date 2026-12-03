import { ref } from 'vue'
import { getFood } from '@/data'
import { useCartStore, type AddLineInput } from '@/stores/cart'
import { useCouponStore } from '@/stores/coupon'
import { areOptionsValid } from '@/utils/options'
import { autoSelection } from '@/utils/pricing'
import type { Order } from '@/types'

/** Validate the whole historic order before changing the current cart. */
export function useReorder() {
  const cart = useCartStore()
  const coupons = useCouponStore()
  const pendingOrder = ref<Order | null>(null)
  const error = ref('')
  function inputs(order: Order): AddLineInput[] | null {
    const result: AddLineInput[] = []
    for (const item of order.items) {
      const food = getFood(item.foodId)
      if (!food || food.restaurantId !== order.restaurantId || !areOptionsValid(food, item.selectedOptions)) {
        error.value = '「' + item.foodName + '」或原规格已不可用，请回餐厅重新选择。购物车尚未更改。'
        return null
      }
      result.push({ food, quantity: item.quantity, selectedOptions: item.selectedOptions.map(option => ({ ...option, choiceIds: [...option.choiceIds] })) })
    }
    return result
  }
  function apply(order: Order, replace: boolean): boolean {
    const lines = inputs(order)
    if (!lines?.length) return false
    if (replace) cart.clear()
    for (const line of lines) cart.addLine(line)
    coupons.setSelection(autoSelection())
    pendingOrder.value = null
    return true
  }
  function request(order: Order): boolean {
    error.value = ''
    if (!inputs(order)) return false
    if (cart.restaurantId && cart.restaurantId !== order.restaurantId) { pendingOrder.value = order; return false }
    return apply(order, false)
  }
  function confirm(): boolean { return pendingOrder.value ? apply(pendingOrder.value, true) : false }
  function cancel(): void { pendingOrder.value = null }
  return { pendingOrder, error, request, confirm, cancel }
}
