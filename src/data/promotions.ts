import type { MerchantPromotion } from '@/types'

export const MERCHANT_PROMOTIONS: readonly MerchantPromotion[] = [
  { id: 'promo-noodle', restaurantId: 'r_nongqiao', minSpendFen: 4000, amountFen: 800, label: '店铺满 40 减 8' },
  { id: 'promo-bao', restaurantId: 'r_bao', minSpendFen: 3000, amountFen: 600, label: '店铺满 30 减 6' },
  { id: 'promo-grill', restaurantId: 'r_grill', minSpendFen: 5000, amountFen: 1200, label: '店铺满 50 减 12' },
  { id: 'promo-sushi', restaurantId: 'r_sushi', minSpendFen: 6000, amountFen: 1500, label: '店铺满 60 减 15' },
  { id: 'promo-sweet', restaurantId: 'r_sweet', minSpendFen: 2500, amountFen: 600, label: '店铺满 25 减 6' },
  { id: 'promo-burger', restaurantId: 'r_burger', minSpendFen: 3500, amountFen: 1000, label: '店铺满 35 减 10' },
]
export function promotionLabel(restaurantId: string): string {
  return MERCHANT_PROMOTIONS.find(item => item.restaurantId === restaurantId)?.label ?? ''
}
