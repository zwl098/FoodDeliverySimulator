<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    src?: string
    name: string
    size?: 'sm' | 'md' | 'lg'
    alt?: string
  }>(),
  { size: 'md' },
)

const initial = computed(() => {
  const trimmed = props.name.trim()
  return trimmed ? trimmed.slice(0, 1) : '?'
})
</script>

<template>
  <span class="app-avatar" :class="`size-${size}`" :title="name">
    <img v-if="src" class="app-avatar-img" :src="src" :alt="alt ?? name">
    <span v-else class="app-avatar-fallback" aria-hidden="true">{{ initial }}</span>
  </span>
</template>

<style scoped>
.app-avatar {
  display: inline-flex;
  overflow: hidden;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: var(--avatar-ring) solid var(--paper-0);
  border-radius: var(--radius-full);
  background: var(--ink-900);
  box-shadow: var(--shadow-xs);
  color: var(--paper-0);
  font-family: var(--font-display);
  font-weight: var(--fw-semibold);
  line-height: 1;
}

.size-sm {
  width: 32px;
  height: 32px;
  font-size: 13px;
}

.size-md {
  width: 40px;
  height: 40px;
  font-size: 16px;
}

.size-lg {
  width: 56px;
  height: 56px;
  font-size: 22px;
}

.app-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
