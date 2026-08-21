<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <RouterLink to="/recipes" class="hero">
    <p class="kicker">今日想自己做？</p>
    <p class="title">去看三道模拟食谱</p>
  </RouterLink>
</template>

<style scoped>
.hero {
  display: block;
  margin: var(--space-4);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background: var(--color-accent-soft);
  color: inherit;
  text-decoration: none;
}

.kicker {
  margin: 0;
  color: var(--color-accent);
  font-size: 12px;
  font-weight: 600;
}

.title {
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 700;
}
</style>
