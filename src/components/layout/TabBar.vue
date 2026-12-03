<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import AppIcon, { type IconName } from '@/components/ui/AppIcon.vue'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const cart = useCartStore()

const tabs: ReadonlyArray<{ name: string; to: string; label: string; icon: IconName }> = [
  { name: 'home', to: '/', label: '首页', icon: 'home' },
  { name: 'orders', to: '/orders', label: '订单', icon: 'orders' },
  { name: 'cart', to: '/cart', label: '购物车', icon: 'bag' },
]
</script>

<template>
  <nav class="tab-bar" aria-label="主导航">
    <RouterLink
      v-for="tab in tabs"
      :key="tab.name"
      :to="tab.to"
      class="tab-item"
      :class="{ 'is-active': route.name === tab.name }"
    >
      <span class="tab-icon">
        <AppIcon :name="tab.icon" :size="20" />
        <span v-if="tab.name === 'cart' && cart.itemCount > 0" class="tab-dot">
          {{ cart.itemCount > 9 ? '9+' : cart.itemCount }}
        </span>
      </span>
      <span class="tab-label">{{ tab.label }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.tab-bar {
  position: fixed;
  right: var(--nav-inset);
  bottom: calc(var(--nav-inset) + env(safe-area-inset-bottom, 0px));
  left: var(--nav-inset);
  z-index: var(--z-nav);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  height: var(--nav-h);
  padding: var(--space-2);
  border: 1px solid var(--color-tab-border);
  border-radius: var(--nav-radius);
  background: var(--color-tab-background);
  box-shadow: var(--shadow-nav);
  backdrop-filter: blur(18px);
}

@media (min-width: 768px) {
  .tab-bar {
    display: none;
  }
}

.tab-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 44px;
  border-radius: var(--radius-xl);
  color: var(--color-muted-foreground);
  text-decoration: none;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.tab-item.is-active {
  color: var(--tomato-700);
  background: var(--tomato-50);
}

.tab-icon {
  position: relative;
  display: grid;
  place-items: center;
}

.tab-dot {
  position: absolute;
  top: -6px;
  right: -10px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-size: 10px;
  font-weight: 700;
  line-height: 16px;
  text-align: center;
}

.tab-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: normal;
}
</style>
