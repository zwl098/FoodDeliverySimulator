<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import AppAvatar from '@/components/ui/AppAvatar.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const cart = useCartStore()
const user = useUserStore()

const links = [
  { name: 'home', to: '/', label: '首页' },
  { name: 'orders', to: '/orders', label: '订单' },
  { name: 'cart', to: '/cart', label: '购物车' },
  { name: 'recipes', to: '/recipes', label: '食谱' },
] as const
</script>

<template>
  <header class="app-header">
    <div class="app-header-inner">
      <RouterLink class="brand" to="/" aria-label="FoodDeliverySimulator 首页">
        <BrandMark :size="36" />
        <span class="brand-name">FoodDeliverySimulator</span>
      </RouterLink>

      <nav class="app-header-nav" aria-label="主导航">
        <RouterLink
          v-for="link in links"
          :key="link.name"
          :to="link.to"
          class="app-header-link"
          :class="{ 'is-active': route.name === link.name }"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="app-header-actions">
        <RouterLink class="icon-hit" to="/search" aria-label="搜索">
          <AppIcon name="search" :size="20" />
        </RouterLink>
        <RouterLink class="icon-hit is-soft" data-cart-target to="/cart" aria-label="购物车">
          <AppIcon name="bag" :size="20" />
          <span v-if="cart.itemCount > 0" :key="cart.itemCount" class="cart-count">
            {{ cart.itemCount > 9 ? '9+' : cart.itemCount }}
          </span>
        </RouterLink>
        <AppAvatar :name="user.profile.displayName" size="sm" />
      </div>
    </div>
  </header>
</template>


<style scoped>
.app-header {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: var(--z-nav);
  height: var(--header-h);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-header);
  backdrop-filter: blur(18px);
}

.app-header-inner {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  height: 100%;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 0 var(--spacing-page);
}

.brand {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: var(--space-3);
  color: inherit;
  text-decoration: none;
}

.brand-name {
  overflow: hidden;
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.03em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.app-header-nav {
  display: none;
  flex: 1;
  justify-content: center;
  gap: 4px;
}

.app-header-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-full);
  color: var(--color-muted-foreground);
  font-size: var(--fs-sm);
  font-weight: 600;
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-out), background-color var(--duration-fast) var(--ease-out);
}

.app-header-link:hover,
.app-header-link.is-active {
  color: var(--ink-900);
  background: var(--paper-0);
}

.app-header-link.is-active {
  color: var(--tomato-700);
}

.app-header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}

.icon-hit {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  color: var(--color-foreground);
  text-decoration: none;
}

.icon-hit.is-soft {
  background: var(--color-accent-soft);
  color: var(--tomato-700);
}

.cart-count {
  position: absolute;
  top: 4px;
  right: 4px;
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

@media (min-width: 768px) {
  .brand-name {
    font-size: 18px;
  }

  .app-header-nav {
    display: flex;
  }
}

@media (min-width: 1440px) {
  .app-header-inner {
    max-width: var(--page-max);
  }
}
</style>
