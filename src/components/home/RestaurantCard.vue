<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CoverImage from '@/components/common/CoverImage.vue'
import Price from '@/components/common/Price.vue'
import type { Restaurant } from '@/types'

defineProps<{
  restaurant: Restaurant
}>()
</script>

<template>
  <RouterLink class="card" :to="{ name: 'restaurant', params: { id: restaurant.id } }">
    <div class="thumb">
      <CoverImage :image-id="restaurant.coverImageId" :alt="restaurant.name" :width="400" />
    </div>
    <div class="body">
      <h3 class="name">{{ restaurant.name }}</h3>
      <p class="meta">
        <span class="rating">{{ restaurant.rating.toFixed(1) }}</span>
        <span>月售{{ restaurant.monthlySales }}</span>
      </p>
      <p class="meta">
        <span>起送 <Price :fen="restaurant.minOrderFen" compact /></span>
        <span>配送 <Price :fen="restaurant.deliveryFeeFen" compact /></span>
        <span>{{ restaurant.etaMin }}–{{ restaurant.etaMax }}分钟</span>
      </p>
      <p v-if="restaurant.tags.length" class="tags">{{ restaurant.tags.join(' · ') }}</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  color: inherit;
  text-decoration: none;
}

.thumb {
  flex: none;
  width: 88px;
  height: 88px;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: var(--color-border);
}

.body {
  min-width: 0;
  flex: 1;
}

.name {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 6px 0 0;
  color: var(--color-text-muted);
  font-size: 12px;
}

.rating {
  color: var(--color-accent);
  font-weight: 700;
}

.tags {
  margin: 6px 0 0;
  overflow: hidden;
  color: var(--color-text-muted);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
