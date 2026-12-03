<script setup lang="ts">
import CoverImage from '@/components/common/CoverImage.vue'
import type { Recipe } from '@/types'
defineProps<{ recipe: Recipe }>()
</script>
<template>
  <div class="recipe-layout">
    <div class="cover"><CoverImage :image-id="recipe.imageId" :alt="recipe.title" priority /></div>
    <div class="recipe-copy"><h1>{{ recipe.title }}</h1><p class="summary">{{ recipe.summary }}</p><p class="time">参考用时 {{ recipe.minutes }} 分钟</p><section><h2>准备食材</h2><ul><li v-for="ingredient in recipe.ingredients" :key="ingredient">{{ ingredient }}</li></ul></section><section><h2>参考做法</h2><ol><li v-for="step in recipe.steps" :key="step">{{ step }}</li></ol></section></div>
  </div>
</template>
<style scoped>
.cover { height: 260px; overflow: hidden; border-radius: var(--radius-lg); }
.recipe-copy { min-width: 0; }
h1 { margin: var(--space-5) 0 var(--space-3); font-size: var(--fs-2xl); }
.summary, .time { color: var(--color-text-muted); line-height: var(--lh-body); }
.time { font-size: var(--fs-sm); }
section { margin-top: var(--space-6); }
h2 { margin: 0 0 var(--space-3); font-size: var(--fs-lg); }
ul, ol { margin: 0; padding-left: var(--space-5); }
li { padding-left: var(--space-1); margin-block: var(--space-2); line-height: var(--lh-loose); }
@media (min-width: 768px) { .recipe-layout { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 1fr); gap: var(--space-8); align-items: start; }.cover { height: 460px; position: sticky; top: calc(var(--header-h) + var(--space-5)); }h1 { margin-top: 0; } }
</style>
