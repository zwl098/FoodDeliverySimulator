<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    overlay?: boolean
  }>(),
  {
    label: '正在摆盘…',
    overlay: false,
  },
)
</script>

<template>
  <div class="app-loading" :class="{ 'is-overlay': overlay }" role="status" aria-live="polite">
    <span class="plate" aria-hidden="true">
      <span class="rim" />
      <span class="well" />
      <span class="wedge" />
    </span>
    <p class="copy">{{ label }}</p>
  </div>
</template>

<style scoped>
.app-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  padding: var(--space-6);
}

.app-loading.is-overlay {
  position: absolute;
  inset: 0;
  z-index: var(--z-sheet);
  background: var(--color-loading-overlay);
  backdrop-filter: blur(8px);
}

.plate {
  position: relative;
  width: 56px;
  height: 56px;
  animation: fds-plate 2.4s var(--ease-in-out) infinite;
}

.rim,
.well,
.wedge {
  position: absolute;
  inset: 0;
  border-radius: 999px;
}

.rim {
  border: 3px solid var(--ink-900);
}

.well {
  inset: 10px;
  border: 2px solid var(--ink-300);
}

.wedge {
  inset: 16px;
  background: conic-gradient(from 210deg, var(--tomato-500) 0 70deg, transparent 70deg);
  animation: fds-spin 1.1s linear infinite;
}

.copy {
  margin: 0;
  color: var(--color-muted-foreground);
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  letter-spacing: normal;
}
</style>
