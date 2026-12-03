import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/orders/:orderId', name: 'order-detail', component: () => import('@/pages/OrderDetailPage.vue'), meta: { title: '订单详情' } },
  { path: '/coupons', name: 'coupons', component: () => import('@/pages/CouponsPage.vue'), meta: { title: '优惠券' } },
  {
    path: '/design-system',
    name: 'design-system',
    component: () => import('@/pages/DesignSystemPage.vue'),
    meta: { title: 'Design System' },
  },
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
    meta: { title: '首页', tabBar: true },
  },
  {
    path: '/search',
    name: 'search',
    component: () => import('@/pages/SearchPage.vue'),
    meta: { title: '搜索' },
  },
  {
    path: '/category/:id',
    name: 'category',
    component: () => import('@/pages/CategoryPage.vue'),
    meta: { title: '分类' },
  },
  {
    path: '/restaurant/:id',
    name: 'restaurant',
    component: () => import('@/pages/RestaurantPage.vue'),
    meta: { title: '餐厅' },
  },
  {
    path: '/food/:id',
    name: 'food',
    component: () => import('@/pages/FoodPage.vue'),
    meta: { title: '食物详情' },
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/pages/CartPage.vue'),
    meta: { title: '购物车', tabBar: true },
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('@/pages/CheckoutPage.vue'),
    meta: { title: '结算' },
  },
  {
    path: '/track/:orderId',
    name: 'track',
    component: () => import('@/pages/TrackingPage.vue'),
    meta: { title: '配送中' },
  },
  {
    path: '/arrived/:orderId',
    name: 'arrived',
    component: () => import('@/pages/ArrivedPage.vue'),
    meta: { title: '已送达' },
  },
  {
    path: '/orders',
    name: 'orders',
    component: () => import('@/pages/OrdersPage.vue'),
    meta: { title: '订单', tabBar: true },
  },
  {
    path: '/recipes',
    name: 'recipes',
    component: () => import('@/pages/RecipesPage.vue'),
    meta: { title: '食谱' },
  },
  {
    path: '/recipes/:id',
    name: 'recipe',
    component: () => import('@/pages/RecipePage.vue'),
    meta: { title: '食谱详情' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/pages/AboutPage.vue'),
    meta: { title: '关于' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const base = import.meta.env.VITE_APP_TITLE || 'FoodDeliverySimulator'
  document.title = to.meta.title ? `${to.meta.title} · ${base}` : base
})

export default router
