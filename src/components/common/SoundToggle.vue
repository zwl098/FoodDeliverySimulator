<script setup lang="ts">
defineProps<{ enabled: boolean }>()
const emit = defineEmits<{ toggle: [] }>()
</script>
<template><button type="button" class="sound-toggle" :aria-pressed="enabled" :aria-label="enabled ? '关闭提示音' : '开启提示音'" @click="emit('toggle')"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4Z" /><path v-if="enabled" d="M16 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14" /><path v-else d="m17 9 5 6m0-6-5 6" /></svg>提示音{{ enabled ? '已开启' : '已关闭' }}</button></template>
<style scoped>
.sound-toggle { display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); min-height: 44px; padding: var(--space-2) var(--space-3); border: 1px solid var(--color-border); border-radius: var(--radius-full); color: var(--color-text-muted); background: var(--color-surface); font-size: var(--fs-sm); }.sound-toggle[aria-pressed=true] { color: var(--color-accent-text); border-color: var(--color-accent-text); }
</style>
