<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Category } from '@/types'

defineProps<{
  categories: Category[]
}>()
</script>

<template>
  <nav class="row" aria-label="分类">
    <RouterLink
      v-for="item in categories"
      :key="item.id"
      class="item"
      :to="{ name: 'category', params: { id: item.id } }"
    >
      <span class="emoji" aria-hidden="true">{{ item.emoji }}</span>
      <span class="name">{{ item.name }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-3) var(--space-2);
  padding: var(--space-5) var(--space-4) var(--space-2);
}

.item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  color: var(--color-text);
  text-decoration: none;
}

.emoji {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  font-size: 22px;
}

.name {
  font-size: 12px;
}
</style>
