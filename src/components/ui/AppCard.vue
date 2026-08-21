<script setup lang="ts">
withDefaults(
  defineProps<{
    padding?: 'none' | 'sm' | 'md'
    interactive?: boolean
  }>(),
  { padding: 'md', interactive: false },
)
</script>

<template>
  <article
    class="app-card"
    :class="[`pad-${padding}`, { 'is-interactive': interactive }]"
  >
    <div v-if="$slots.media" class="app-card-media">
      <slot name="media" />
    </div>
    <div v-if="$slots.default" class="app-card-body">
      <slot />
    </div>
  </article>
</template>

<style scoped>
.app-card {
  overflow: hidden;
  background: var(--card-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
}

.app-card.is-interactive {
  cursor: pointer;
  transition:
    transform var(--duration-med) var(--ease-out),
    box-shadow var(--duration-med) var(--ease-out);
}

.app-card.is-interactive:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.app-card.is-interactive:active {
  transform: translateY(-1px) scale(0.995);
}

.app-card-media {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--ink-100);
}

.app-card-media :deep(img) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.app-card-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.pad-none .app-card-body {
  padding: 0;
}

.pad-sm .app-card-body {
  padding: var(--space-3);
}

.pad-md .app-card-body {
  padding: var(--card-padding);
}
</style>
