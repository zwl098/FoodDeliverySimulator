import type { Address } from '@/types'

export const addresses: Address[] = [
  {
    id: 'addr_home',
    label: '家',
    detail: '模拟路 12 号 · 云栖公寓 7 栋 1203',
    point: { lat: 31.2308, lng: 121.4737 },
  },
  {
    id: 'addr_office',
    label: '公司',
    detail: '虚拟大道 88 号 · 配送体验中心 A 座',
    point: { lat: 31.2352, lng: 121.4801 },
  },
  {
    id: 'addr_park',
    label: '公园',
    detail: '示例街 3 号 · 永不送达广场东门',
    point: { lat: 31.2264, lng: 121.4692 },
  },
]
