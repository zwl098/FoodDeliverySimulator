<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'text' | 'title' | 'avatar' | 'media' | 'card'
    width?: string
    lines?: number
  }>(),
  {
    variant: 'text',
    lines: 1,
  },
)
</script>

<template>
  <div
    v-if="variant === 'card'"
    class="sk-card"
    aria-hidden="true"
  >
    <span class="sk sk-media" />
    <span class="sk sk-title" />
    <span class="sk sk-text" />
    <span class="sk sk-text is-short" />
  </div>
  <div
    v-else-if="variant === 'text' && lines > 1"
    class="sk-stack"
    aria-hidden="true"
  >
    <span v-for="n in lines" :key="n" class="sk sk-text" :class="{ 'is-short': n === lines }" />
  </div>
  <span
    v-else
    class="sk"
    :class="`sk-${variant}`"
    :style="width ? { width } : undefined"
    aria-hidden="true"
  />
</template>

<style scoped>
.sk {
  display: block;
  overflow: hidden;
  background: linear-gradient(
    90deg,
    var(--paper-100) 0%,
    var(--paper-0) 45%,
    var(--paper-100) 90%
  );
  background-size: 200% 100%;
  animation: fds-shimmer 1.4s var(--ease-in-out) infinite;
}

.sk-text {
  height: 12px;
  border-radius: var(--radius-full);
}

.sk-title {
  height: 18px;
  width: 56%;
  border-radius: var(--radius-full);
}

.sk-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
}

.sk-media {
  aspect-ratio: 4 / 3;
  width: 100%;
  border-radius: var(--radius-lg);
}

.sk-card {
  display: grid;
  gap: var(--space-3);
}

.sk-card .sk-title,
.sk-card .sk-text {
  width: 70%;
}

.sk-card .is-short,
.sk-stack .is-short {
  width: 42%;
}

.sk-stack {
  display: grid;
  gap: 8px;
}
</style>
