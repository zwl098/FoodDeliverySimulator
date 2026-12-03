import type { CouponDefinition } from '@/types'

export const COUPON_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000
export const NEWCOMER_COUPONS: readonly CouponDefinition[] = [
  { id: 'welcome-waiver', name: '整单体验券', kind: 'waiver', minSpendFen: 0, capFen: 10000 },
  { id: 'welcome-30', name: '好好吃饭券', kind: 'fixed', minSpendFen: 3000, amountFen: 1200 },
  { id: 'welcome-50', name: '丰盛一餐券', kind: 'fixed', minSpendFen: 5000, amountFen: 2000 },
  { id: 'welcome-18', name: '小满足券', kind: 'fixed', minSpendFen: 1800, amountFen: 800 },
  { id: 'welcome-percent', name: '七折尝鲜券', kind: 'percent', minSpendFen: 2000, rateBps: 7000, capFen: 2000 },
  { id: 'welcome-delivery', name: '配送费抵扣券', kind: 'delivery', minSpendFen: 0, capFen: 500 },
]
export const DAILY_COUPONS: readonly CouponDefinition[] = [
  { id: 'daily-25', name: '今日饭票', kind: 'fixed', minSpendFen: 2500, amountFen: 1000 },
  { id: 'daily-percent', name: '八折好食光', kind: 'percent', minSpendFen: 2000, rateBps: 8000, capFen: 1500 },
  { id: 'daily-delivery', name: '今日配送券', kind: 'delivery', minSpendFen: 0, capFen: 500 },
]
