<script setup lang="ts">
import RecipeCard from '@/components/food/RecipeCard.vue'
import { recipes } from '@/data'
</script>
<template>
  <section class="recipes-page"><h1>也可以，自己做一顿</h1><p class="intro">从熟悉的味道开始，把喜欢的一餐搬回自家餐桌。</p><ul class="restaurant-grid"><li v-for="recipe in recipes" :key="recipe.id"><RecipeCard :recipe="recipe" /></li></ul></section>
</template>
<style scoped>
.recipes-page { padding: var(--space-6) var(--space-4); }
h1 { margin: 0; font-size: var(--fs-2xl); }
.intro { margin: var(--space-3) 0 var(--space-6); color: var(--color-text-muted); }
</style>
