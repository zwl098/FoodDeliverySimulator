<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Price from '@/components/common/Price.vue'

defineProps<{
  itemCount: number
  totalFen: number
  restaurantName: string
  minOrderMet: boolean
  offsetTab: boolean
}>()
</script>

<template>
  <RouterLink class="dock" :class="{ 'offset-tab': offsetTab }" to="/cart">
    <span class="count">{{ itemCount }}</span>
    <span class="copy">
      <span class="name">{{ restaurantName }}</span>
      <span class="hint">{{ minOrderMet ? '去购物车结算' : '未满起送价' }}</span>
    </span>
    <span class="total"><Price :fen="totalFen" compact /></span>
  </RouterLink>
</template>

<style scoped>
.dock {
  position: fixed;
  right: 12px;
  bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  left: 12px;
  z-index: var(--z-dock);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--dock-h);
  padding: 0 var(--space-4);
  border-radius: 999px;
  background: var(--ink-900);
  color: var(--paper-0);
  text-decoration: none;
  box-shadow: var(--shadow-float);
}

.dock.offset-tab {
  bottom: calc(var(--tab-h) + 8px + env(safe-area-inset-bottom, 0px));
}

@media (min-width: 768px) {
  .dock {
    display: none;
  }
}

.count {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: var(--color-accent);
  font-size: 13px;
  font-weight: 700;
}

.copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.name {
  overflow: hidden;
  font-size: 14px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hint {
  color: var(--color-on-dark-muted);
  font-size: 11px;
}

.total {
  font-size: 16px;
  font-weight: 700;
}
</style>
