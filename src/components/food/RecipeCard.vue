<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CoverImage from '@/components/common/CoverImage.vue'
import type { Recipe } from '@/types'
defineProps<{ recipe: Recipe }>()
</script>
<template>
  <RouterLink class="recipe-card" :to="{ name: 'recipe', params: { id: recipe.id } }">
    <div class="cover"><CoverImage :image-id="recipe.imageId" :alt="recipe.title" :width="640" /></div>
    <div class="copy"><p class="time">参考用时 {{ recipe.minutes }} 分钟</p><h2>{{ recipe.title }}</h2><p>{{ recipe.summary }}</p><span class="read">查看做法</span></div>
  </RouterLink>
</template>
<style scoped>
.recipe-card { display: block; height: 100%; overflow: hidden; border: 1px solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-surface); color: inherit; text-decoration: none; }
.cover { height: 210px; }
.copy { padding: var(--space-5); }
h2 { margin: var(--space-2) 0; font-size: var(--fs-xl); }
p { margin: 0; color: var(--color-text-muted); line-height: var(--lh-body); }
.time { font-size: var(--fs-sm); }
.read { display: inline-block; margin-top: var(--space-4); color: var(--color-accent-text); font-weight: var(--fw-semibold); }
.recipe-card:hover { border-color: var(--color-border-strong); }
</style>
