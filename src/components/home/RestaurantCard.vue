<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CoverImage from '@/components/common/CoverImage.vue'
import Price from '@/components/common/Price.vue'
import type { Restaurant } from '@/types'
import { promotionLabel } from '@/data/promotions'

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
      <p v-if="promotionLabel(restaurant.id)" class="promotion">{{ promotionLabel(restaurant.id) }}</p>
      <p v-if="restaurant.tags.length" class="tags">{{ restaurant.tags.join(' / ') }}</p>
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
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.rating {
  color: var(--color-accent-text);
  font-weight: 700;
}

.tags {
  margin: var(--space-2) 0 0;
  overflow: hidden;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card { height: 100%; border: 1px solid var(--color-border); box-shadow: none; transition: border-color var(--duration-fast) var(--ease-out); }
.card:hover { border-color: var(--color-border-strong); }

.promotion { margin: var(--space-2) 0 0; color: var(--color-accent-text); font-size: var(--fs-sm); font-weight: var(--fw-semibold); }
</style>
