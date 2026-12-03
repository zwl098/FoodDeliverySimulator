<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import CartDock from '@/components/layout/CartDock.vue'
import TabBar from '@/components/layout/TabBar.vue'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const cart = useCartStore()

const showTabBar = computed(() => route.meta.tabBar === true)
const showDock = computed(() =>
  cart.itemCount > 0
  && route.name !== 'cart'
  && route.name !== 'checkout'
  && route.name !== 'food'
  && route.name !== 'track'
  && route.name !== 'arrived'
  && route.name !== 'design-system',
)
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <main class="app-main" :class="{ 'has-tab': showTabBar, 'has-dock': showDock }">
      <RouterView />
    </main>
    <footer class="app-footer"><RouterLink to="/about">关于与体验说明</RouterLink></footer>
    <CartDock
      v-if="showDock"
      :item-count="cart.itemCount"
      :total-fen="cart.totalFen"
      :restaurant-name="cart.restaurant?.name ?? '购物车'"
      :min-order-met="cart.minOrderMet"
      :offset-tab="showTabBar"
    />
    <TabBar v-if="showTabBar" />
  </div>
</template>
