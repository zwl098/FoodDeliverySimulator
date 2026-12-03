<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CoverImage from '@/components/common/CoverImage.vue'
import Price from '@/components/common/Price.vue'
import type { Food } from '@/types'
defineProps<{ food: Food; restaurantName: string }>()
</script>
<template>
  <RouterLink class="food-result" :to="{ name: 'food', params: { id: food.id } }">
    <div class="thumb"><CoverImage :image-id="food.imageId" :alt="food.name" :width="320" /></div>
    <div class="copy"><h3>{{ food.name }}</h3><p>{{ restaurantName }}</p><Price :fen="food.priceFen" compact /></div>
  </RouterLink>
</template>
<style scoped>
.food-result { display: flex; gap: var(--space-4); min-height: 112px; padding: var(--space-4); border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); color: inherit; text-decoration: none; }
.thumb { width: 80px; height: 80px; flex: none; overflow: hidden; border-radius: var(--radius-sm); }
.copy { min-width: 0; }
h3 { margin: 0 0 var(--space-1); font-size: var(--fs-md); }
p { margin: 0 0 var(--space-2); color: var(--color-text-muted); font-size: var(--fs-sm); }
.price { color: var(--color-accent-text); font-weight: var(--fw-semibold); }
.food-result:hover { border-color: var(--color-border-strong); }
</style>
