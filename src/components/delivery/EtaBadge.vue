<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <p class="badge">{{ label }}</p>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  margin: 0;
  padding: 0 var(--space-3);
  border-radius: 999px;
  background: var(--color-accent-soft);
  color: var(--color-accent-text);
  font-size: 13px;
  font-weight: 700;
}
</style>
