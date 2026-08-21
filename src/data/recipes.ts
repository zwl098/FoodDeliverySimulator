import type { Recipe } from '@/types'

export const recipes: Recipe[] = [
  {
    id: 'rcp_ramen',
    title: '在家复刻豚骨拉面（情绪版）',
    summary: '高汤需要一整天。本模拟器里，它只需要一次点击。',
    imageId: 'recipe-noodle',
    minutes: 180,
    foodIds: ['f_ramen', 'f_dandan'],
  },
  {
    id: 'rcp_bao',
    title: '生煎包的锅气从哪来',
    summary: '油、水、盖。外卖盒里通常只剩下水。',
    imageId: 'recipe-bao',
    minutes: 45,
    foodIds: ['f_shengjian', 'f_soup_dum'],
  },
  {
    id: 'rcp_rice',
    title: '隔夜米饭炒饭守则',
    summary: '冷饭、热锅、少翻。配送员不会帮你颠勺。',
    imageId: 'recipe-rice',
    minutes: 20,
    foodIds: ['f_rice_grill'],
  },
]
