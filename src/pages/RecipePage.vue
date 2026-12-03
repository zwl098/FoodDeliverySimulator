<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import RecipeContent from '@/components/food/RecipeContent.vue'
import FoodResultCard from '@/components/food/FoodResultCard.vue'
import { getRecipe, foodsForRecipe, getRestaurant } from '@/data'
const route = useRoute()
const recipe = computed(() => getRecipe(String(route.params.id)))
const relatedFoods = computed(() => recipe.value ? foodsForRecipe(recipe.value.id) : [])
</script>
<template>
  <article class="recipe-page">
    <RouterLink class="back" to="/recipes">返回食谱</RouterLink>
    <EmptyState v-if="!recipe" title="没有找到这份食谱" hint="从食谱列表重新选一道吧。" />
    <template v-else><RecipeContent :recipe="recipe" /><section v-if="relatedFoods.length" class="related"><h2>也可以直接点</h2><ul class="restaurant-grid"><li v-for="food in relatedFoods" :key="food.id"><FoodResultCard :food="food" :restaurant-name="getRestaurant(food.restaurantId)?.name ?? ''" /></li></ul></section></template>
  </article>
</template>
<style scoped>
.recipe-page { padding: var(--space-5) var(--space-4) var(--space-8); }
.back { display: inline-flex; align-items: center; min-height: 44px; margin-bottom: var(--space-4); color: var(--color-accent-text); }
.related { margin-top: var(--space-8); }
h2 { font-size: var(--fs-lg); margin: 0 0 var(--space-4); }
</style>
