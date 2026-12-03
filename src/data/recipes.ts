import type { Recipe } from '@/types'

export const recipes: Recipe[] = [
  {
    id: 'rcp_ramen',
    title: '在家复刻豚骨拉面',
    summary: '一碗浓汤，配叉烧、时蔬与溏心蛋。',
    imageId: 'recipe-noodle',
    minutes: 180,
    foodIds: ['f_ramen', 'f_dandan'],
    ingredients: ['拉面', '猪骨高汤或现成拉面汤底', '熟叉烧、鸡蛋', '青菜、海苔、葱花', '酱油、盐'],
    steps: ['将高汤加热，以酱油和盐调整咸淡。自制高汤可提前炖煮备用。', '鸡蛋煮熟后剥壳切半，青菜洗净烫熟，叉烧充分加热。', '另起一锅水煮面，煮熟后捞出沥水。', '碗中倒入热汤，放入面条，再铺上叉烧、鸡蛋和青菜。撒葱花，配上海苔。'],
  },
  {
    id: 'rcp_bao',
    title: '生煎包的锅气从哪来',
    summary: '薄油煎底，少量水焖熟，最后收出焦脆。',
    imageId: 'recipe-bao',
    minutes: 45,
    foodIds: ['f_shengjian', 'f_soup_dum'],
    ingredients: ['适合煎制的生包子', '食用油', '清水', '葱花、白芝麻', '香醋'],
    steps: ['平底锅中倒少量油，将包子留出间隔摆入锅内。', '煎至底部定型，沿锅边加入适量清水，加盖焖制。', '确保包子内馅完全熟透，开盖让水分蒸发，再将底部煎至金黄。', '撒上葱花和芝麻，趁热盛出，搭配香醋。'],
  },
  {
    id: 'rcp_rice',
    title: '一碗粒粒分明的炒饭',
    summary: '米饭先打散，配料分开炒，最后合锅调味。',
    imageId: 'recipe-rice',
    minutes: 20,
    foodIds: ['f_rice_grill'],
    ingredients: ['熟米饭', '鸡蛋', '胡萝卜、豌豆、葱花', '食用油', '酱油、盐'],
    steps: ['将妥善冷藏的熟米饭打散，蔬菜切成小粒，鸡蛋打散。', '热锅加油，将蛋液炒至凝固后盛出。', '蔬菜炒熟，倒入米饭翻炒至充分热透、颗粒分明。', '加入鸡蛋、酱油与少量盐翻匀，撒上葱花即可。'],
  },
]
