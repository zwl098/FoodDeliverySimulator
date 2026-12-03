<script setup lang="ts">
import AppIcon, { type IconName } from '@/components/ui/AppIcon.vue'

withDefaults(
  defineProps<{
    name: IconName
    label: string
    variant?: 'ghost' | 'soft' | 'solid' | 'ink'
    size?: 'sm' | 'md'
    disabled?: boolean
  }>(),
  {
    variant: 'ghost',
    size: 'md',
    disabled: false,
  },
)
</script>

<template>
  <button
    class="app-icon-btn"
    :class="[`is-${variant}`, `is-${size}`]"
    type="button"
    :aria-label="label"
    :disabled="disabled"
  >
    <AppIcon :name="name" :size="size === 'sm' ? 18 : 22" />
  </button>
</template>

<style scoped>
.app-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--icon-btn-size);
  height: var(--icon-btn-size);
  border: none;
  border-radius: var(--radius-md);
  color: var(--color-foreground);
  transition:
    transform var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.app-icon-btn.is-sm {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
}

.app-icon-btn.is-ghost {
  background: transparent;
}

.app-icon-btn.is-ghost:hover:not(:disabled) {
  background: var(--color-hover);
}

.app-icon-btn.is-soft {
  background: var(--color-accent-soft);
  color: var(--tomato-700);
}

.app-icon-btn.is-soft:hover:not(:disabled) {
  background: var(--tomato-100);
}

.app-icon-btn.is-solid {
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.app-icon-btn.is-solid:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.app-icon-btn.is-ink {
  background: var(--ink-900);
  color: var(--paper-0);
}

.app-icon-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.app-icon-btn:active:not(:disabled) {
  transform: scale(0.96);
}

.app-icon-btn:disabled {
  opacity: 0.4;
}
</style>
