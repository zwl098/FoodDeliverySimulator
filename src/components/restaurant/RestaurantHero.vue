<script setup lang="ts">
import CoverImage from '@/components/common/CoverImage.vue'
import Price from '@/components/common/Price.vue'
import type { Restaurant } from '@/types'
import { promotionLabel } from '@/data/promotions'

defineProps<{
  restaurant: Restaurant
}>()

const emit = defineEmits<{
  back: []
}>()
</script>

<template>
  <header class="hero">
    <div class="cover">
      <CoverImage :image-id="restaurant.coverImageId" :alt="restaurant.name" :width="900" />
    </div>
    <button type="button" class="back" @click="emit('back')">返回</button>
    <div class="panel">
      <h1>{{ restaurant.name }}</h1>
      <p class="meta">
        <span class="rating">{{ restaurant.rating.toFixed(1) }}</span>
        <span>月售{{ restaurant.monthlySales }}</span>
        <span>{{ restaurant.etaMin }}–{{ restaurant.etaMax }}分钟</span>
      </p>
      <p class="meta">
        起送 <Price :fen="restaurant.minOrderFen" compact />
        · 配送 <Price :fen="restaurant.deliveryFeeFen" compact />
      </p>
      <p v-if="promotionLabel(restaurant.id)" class="promotion">{{ promotionLabel(restaurant.id) }}</p>
      <p v-if="restaurant.tags.length" class="tags">{{ restaurant.tags.join(' · ') }}</p>
    </div>
  </header>
</template>

<style scoped>
.hero {
  position: relative;
}

.cover {
  height: 180px;
  background: var(--color-border);
}

.back {
  position: absolute;
  top: var(--space-3);
  left: var(--space-3);
  z-index: 1;
  min-height: 44px;
  padding: 0 var(--space-3);
  border: 0;
  border-radius: 999px;
  background: var(--color-on-image);
  font-size: 14px;
  font-weight: 600;
}

.panel {
  margin: -20px var(--space-4) 0;
  position: relative;
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.panel h1 {
  margin: 0;
  font-size: 20px;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 8px 0 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.rating {
  color: var(--color-accent-text);
  font-weight: 700;
}

.tags {
  margin: 8px 0 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}
.promotion { margin: var(--space-2) 0 0; color: var(--color-accent-text); font-size: var(--fs-sm); font-weight: var(--fw-semibold); }
</style>
