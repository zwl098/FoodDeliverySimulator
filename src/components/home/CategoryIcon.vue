<script setup lang="ts">
defineProps<{ categoryId: string }>()
const paths: Record<string, string> = {
  cat_noodle: 'M3 12h18c-1 6-4 8-9 8s-8-2-9-8Zm3-7 11 5M8 2l11 6M8 12V8m4 4V9m4 3v-2',
  cat_chinese: 'M3 16c0-6 4-11 9-11s9 5 9 11c-5 5-13 5-18 0Zm3-4 3 2m0-6 2 4m3-4-1 4m5-2-3 4',
  cat_grill: 'm5 21 14-18M6 13l5 4m-1-9 5 4m-1-9 5 4M4 14l4-5 6 5-4 5Z',
  cat_sushi: 'M4 10c0-4 16-4 16 0v7c0 4-16 4-16 0Zm0 0c0 4 16 4 16 0m-10 3v7m4-7v7M8 9h8',
  cat_sweet: 'M7 7h10l2 11c-4 3-10 3-14 0L7 7Zm0 3h10M12 7V3m-2 1h4',
  cat_burger: 'M4 10c0-8 16-8 16 0ZM3 13h18M4 16h16l-1 4H5l-1-4Zm4-9h1m3-2h1m2 2h1',
  cat_drink: 'M6 8h12l-2 13H8L6 8Zm-1 0h14M12 8l3-6h4M9 16h.1m3 2h.1m2-4h.1',
}
</script>
<template><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[categoryId] ?? paths.cat_chinese" /></svg></template>
