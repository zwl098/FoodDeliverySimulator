<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <RouterLink to="/search" class="search-entry">
    搜索餐厅、美食
  </RouterLink>
</template>

<style scoped>
.search-entry {
  display: flex;
  align-items: center;
  min-height: 44px;
  margin: 0 var(--space-4);
  padding: 0 var(--space-4);
  border-radius: 999px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  color: var(--color-text-muted);
  font-size: 14px;
  text-decoration: none;
}
</style>
