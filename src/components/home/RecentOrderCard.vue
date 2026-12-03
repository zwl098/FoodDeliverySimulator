<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  orderId: string
  restaurantName: string
  stageLabel: string
}>()
</script>

<template>
  <RouterLink class="recent" :to="{ name: 'track', params: { orderId } }">
    <span class="dot" aria-hidden="true" />
    <span class="copy">
      <span class="stage">{{ stageLabel }}</span>
      <span class="name">{{ restaurantName }}</span>
    </span>
    <span class="go">看配送</span>
  </RouterLink>
</template>

<style scoped>
.recent {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin: 0 var(--space-4) var(--space-3);
  padding: var(--space-3);
  min-height: 52px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  color: inherit;
  text-decoration: none;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--color-accent);
}

.copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.stage {
  font-size: 13px;
  font-weight: 700;
}

.name {
  overflow: hidden;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.go {
  color: var(--color-accent-text);
  font-size: var(--fs-sm);
  font-weight: 600;
}
</style>
