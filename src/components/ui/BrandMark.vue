<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
  }>(),
  { size: 40 },
)
</script>

<template>
  <svg
    class="brand-mark"
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="14" fill="var(--ink-900)" />
    <circle cx="20" cy="23" r="10" fill="var(--paper-0)" />
    <circle cx="20" cy="23" r="7.5" stroke="var(--tomato-500)" stroke-width="1.6" />
    <path
      d="M13.5 15c.8-4 2.8-6.5 6.5-6.5s5.7 2.5 6.5 6.5"
      stroke="var(--paper-50)"
      stroke-width="1.8"
      stroke-linecap="round"
    />
    <circle cx="24.5" cy="20.5" r="2.6" fill="var(--tomato-500)" />
  </svg>
</template>

<style scoped>
.brand-mark {
  display: block;
  flex-shrink: 0;
}
</style>
