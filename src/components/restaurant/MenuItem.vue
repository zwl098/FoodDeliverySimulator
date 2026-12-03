<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CoverImage from '@/components/common/CoverImage.vue'
import Price from '@/components/common/Price.vue'
import type { Food } from '@/types'

defineProps<{
  food: Food
}>()

const emit = defineEmits<{
  add: [event: MouseEvent]
}>()
</script>

<template>
  <div class="item">
    <RouterLink class="main" :to="{ name: 'food', params: { id: food.id } }">
      <div class="thumb">
        <CoverImage :image-id="food.imageId" :alt="food.name" :width="320" />
      </div>
      <div class="body">
        <h3>{{ food.name }}</h3>
        <p class="desc">{{ food.description }}</p>
        <p class="meta">月售{{ food.monthlySales }}</p>
        <p class="price">
          <Price :fen="food.priceFen" compact />
          <span v-if="food.originalPriceFen" class="origin">
            <Price :fen="food.originalPriceFen" compact />
          </span>
        </p>
      </div>
    </RouterLink>
    <button type="button" class="add" aria-label="加入购物车" @click="emit('add', $event)">+</button>
  </div>
</template>

<style scoped>
.item {
  display: flex;
  align-items: stretch;
  gap: var(--space-2);
  padding: var(--space-3) 0;
}

.main {
  display: flex;
  min-width: 0;
  flex: 1;
  gap: var(--space-3);
  color: inherit;
  text-decoration: none;
}

.thumb {
  flex: none;
  width: 84px;
  height: 84px;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: var(--color-border);
}

.body h3 {
  margin: 0;
  font-size: 15px;
}

.desc {
  display: -webkit-box;
  margin: 4px 0 0;
  overflow: hidden;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.meta {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.price {
  margin: var(--space-2) 0 0;
  color: var(--color-accent-text);
  font-size: 15px;
  font-weight: 700;
}

.origin {
  margin-left: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
  font-weight: 400;
  text-decoration: line-through;
}

.add {
  align-self: flex-end;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 999px;
  background: var(--color-accent);
  color: var(--color-on-primary);
  font-size: 22px;
  line-height: 1;
}
</style>
