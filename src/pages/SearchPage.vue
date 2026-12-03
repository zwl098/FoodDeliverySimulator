<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import SearchForm from '@/components/common/SearchForm.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import FoodResultCard from '@/components/food/FoodResultCard.vue'
import RestaurantCard from '@/components/home/RestaurantCard.vue'
import { foods, restaurants, getRestaurant } from '@/data'

const route = useRoute()
const router = useRouter()
const query = computed(() => typeof route.query.q === 'string' ? route.query.q : '')
const term = computed(() => query.value.trim().toLocaleLowerCase())
function matches(value: string): boolean { return value.toLocaleLowerCase().includes(term.value) }
const foodResults = computed(() => term.value ? foods.filter(food => matches(food.name + ' ' + food.description + ' ' + (getRestaurant(food.restaurantId)?.name ?? ''))) : [])
const restaurantResults = computed(() => restaurants.filter(restaurant => !term.value || matches(restaurant.name + ' ' + restaurant.tags.join(' ')) || foodResults.value.some(food => food.restaurantId === restaurant.id)))
function search(value: string): void { void router.push({ name: 'search', query: { q: value.trim() || undefined } }) }
</script>
<template>
  <section class="search-page">
    <h1>找到今天想吃的</h1>
    <SearchForm :query="query" @search="search" />
    <p class="result-count" role="status">{{ term ? '找到 ' + restaurantResults.length + ' 家餐厅、' + foodResults.length + ' 道菜品' : '浏览全部餐厅，或输入菜名开始搜索。' }}</p>
    <EmptyState v-if="term && !restaurantResults.length && !foodResults.length" title="暂时没有找到" hint="换个菜名，或者试试餐厅名称。"><template #action><button class="text-action" @click="search('')">查看全部餐厅</button></template></EmptyState>
    <section v-if="restaurantResults.length" class="results"><h2>{{ term ? '相关餐厅' : '全部餐厅' }}</h2><ul class="restaurant-grid"><li v-for="restaurant in restaurantResults" :key="restaurant.id"><RestaurantCard :restaurant="restaurant" /></li></ul></section>
    <section v-if="foodResults.length" class="results"><h2>相关菜品</h2><ul class="restaurant-grid"><li v-for="food in foodResults" :key="food.id"><FoodResultCard :food="food" :restaurant-name="getRestaurant(food.restaurantId)?.name ?? ''" /></li></ul></section>
    <RouterLink class="text-action" to="/">返回首页</RouterLink>
  </section>
</template>
<style scoped>
.search-page { padding: var(--space-6) var(--space-4); }
h1 { margin: 0 0 var(--space-5); font-size: var(--fs-2xl); }
h2 { margin: 0 0 var(--space-4); font-size: var(--fs-lg); }
.result-count { margin-block: var(--space-4); color: var(--color-text-muted); font-size: var(--fs-sm); }
.results { margin-top: var(--space-6); }
.text-action { display: inline-flex; align-items: center; min-height: 44px; margin-top: var(--space-4); padding: 0 var(--space-2); border: 0; background: transparent; color: var(--color-accent-text); }
</style>
