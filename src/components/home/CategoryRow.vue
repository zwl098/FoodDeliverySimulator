<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CategoryIcon from '@/components/home/CategoryIcon.vue'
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
      <span class="category-icon"><CategoryIcon :category-id="item.id" /></span>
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
  gap: var(--space-2);
  min-height: 44px;
  color: var(--color-text);
  text-decoration: none;
}

.category-icon {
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
  font-size: var(--fs-sm);
}

@media (min-width: 768px) { .row { grid-template-columns: repeat(7, minmax(0, 1fr)); padding-block: var(--space-6); gap: var(--space-4); }.category-icon { width: 56px; height: 56px; } }
.category-icon { color: var(--color-accent-text); box-shadow: none; border: 1px solid var(--color-border); }
.item:hover .category-icon { border-color: var(--color-accent-text); background: var(--color-accent-soft); }

</style>
