<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import RestaurantCard from '@/components/home/RestaurantCard.vue'
import { getCategory, restaurantsByCategory } from '@/data'

const route = useRoute()

const categoryId = computed(() => String(route.params.id))
const category = computed(() => getCategory(categoryId.value))
const list = computed(() => restaurantsByCategory(categoryId.value))
</script>

<template>
  <section class="page">
    <header class="head">
      <RouterLink to="/" class="back">返回首页</RouterLink>
      <h1>{{ category?.name ?? '分类' }}</h1>
      <p v-if="category">附近可点的店</p>
    </header>
    <EmptyState
      v-if="!category"
      title="没有这个分类"
      hint="从首页重新选一个分类试试。"
    />
    <EmptyState
      v-else-if="list.length === 0"
      title="暂时没有餐厅"
      hint="这个分类还没有入驻的店。"
    />
    <ul v-else class="list restaurant-grid">
      <li v-for="item in list" :key="item.id">
        <RestaurantCard :restaurant="item" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-5) var(--space-4) var(--space-6);
}

.head h1 {
  margin: var(--space-3) 0 0;
  font-size: 22px;
}

.back {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-accent-text);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.head p {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: 13px;
}

.list {
  display: grid;
  gap: var(--space-3);
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
}

.list { grid-template-columns: inherit; }
@media (min-width: 768px) { .list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .list { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

</style>
