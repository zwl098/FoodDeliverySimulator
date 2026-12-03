<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import CartDock from '@/components/layout/CartDock.vue'
import TabBar from '@/components/layout/TabBar.vue'
import { useCartStore } from '@/stores/cart'
import { usePricing } from '@/composables/usePricing'
import CartFeedback from '@/components/cart/CartFeedback.vue'
import SoundToggle from '@/components/common/SoundToggle.vue'
import { useUiStore } from '@/stores/ui'
import { useUserStore } from '@/stores/user'
import { unlockSound } from '@/utils/sound'

const route = useRoute()
const cart = useCartStore()
const { quote } = usePricing()
const ui = useUiStore()
const user = useUserStore()
function toggleSound(): void { user.setSoundEnabled(!user.preferences.soundEnabled); if (user.preferences.soundEnabled) unlockSound() }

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
    <footer class="app-footer"><RouterLink to="/about">关于与体验说明</RouterLink><RouterLink to="/coupons">我的优惠券</RouterLink><SoundToggle :enabled="user.preferences.soundEnabled" @toggle="toggleSound" /></footer><CartFeedback :feedback="ui.cartFeedback" @done="ui.clearCartFeedback" /><p class="sr-only" role="status" aria-live="polite">{{ ui.cartFeedback ? '已加入购物车，当前共 ' + cart.itemCount + ' 件' : '' }}</p>
    <CartDock
      v-if="showDock"
      :item-count="cart.itemCount"
      :total-fen="quote.totalFen"
      :restaurant-name="cart.restaurant?.name ?? '购物车'"
      :min-order-met="cart.minOrderMet"
      :offset-tab="showTabBar"
    />
    <TabBar v-if="showTabBar" />
  </div>
</template>
