<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ink' | 'soft' | 'outline' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    block?: boolean
    loading?: boolean
    disabled?: boolean
    type?: 'button' | 'submit'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    block: false,
    loading: false,
    disabled: false,
    type: 'button',
  },
)
</script>

<template>
  <button
    class="app-btn"
    :class="[`is-${variant}`, `is-${size}`, { 'is-block': block, 'is-loading': loading }]"
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
  >
    <span v-if="loading" class="app-btn-spin" aria-hidden="true" />
    <span class="app-btn-inner">
      <slot />
    </span>
  </button>
</template>

<style scoped>
.app-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--button-h-md);
  padding: 0 var(--button-px-md);
  border: 1px solid transparent;
  border-radius: var(--button-radius);
  font-family: var(--font-sans);
  font-size: var(--fs-md);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.01em;
  line-height: 1;
  transition:
    transform var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.app-btn.is-sm {
  min-height: var(--button-h-sm);
  padding: 0 var(--button-px-sm);
  font-size: var(--fs-sm);
}

.app-btn.is-lg {
  min-height: var(--button-h-lg);
  padding: 0 var(--button-px-lg);
  font-size: var(--fs-lg);
}

.app-btn.is-block {
  width: 100%;
}

.app-btn.is-primary {
  background: var(--button-bg);
  color: var(--button-fg);
  box-shadow: var(--shadow-xs);
}

.app-btn.is-primary:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.app-btn.is-secondary {
  background: var(--color-secondary);
  color: var(--color-on-secondary);
}

.app-btn.is-secondary:hover:not(:disabled) {
  background: var(--color-secondary-hover);
}

.app-btn.is-ink {
  background: var(--ink-900);
  color: var(--paper-0);
}

.app-btn.is-ink:hover:not(:disabled) {
  background: var(--ink-800);
}

.app-btn.is-soft {
  background: var(--color-accent-soft);
  color: var(--tomato-700);
}

.app-btn.is-soft:hover:not(:disabled) {
  background: var(--tomato-100);
}

.app-btn.is-outline {
  background: transparent;
  border-color: var(--color-border-strong);
  color: var(--color-foreground);
}

.app-btn.is-outline:hover:not(:disabled) {
  background: var(--color-surface);
  border-color: var(--ink-400);
}

.app-btn.is-ghost {
  background: transparent;
  color: var(--color-foreground);
}

.app-btn.is-ghost:hover:not(:disabled) {
  background: var(--color-hover);
}

.app-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.app-btn:active:not(:disabled) {
  transform: translateY(0) scale(0.98);
}

.app-btn:disabled {
  background: var(--color-disabled-bg);
  color: var(--color-disabled-text);
  border-color: var(--color-disabled-border);
  box-shadow: none;
}

.app-btn-inner {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.app-btn.is-loading .app-btn-inner {
  opacity: 0;
}

.app-btn-spin {
  position: absolute;
  width: 18px;
  height: 18px;
  border: 2px solid var(--color-spinner-track);
  border-top-color: currentColor;
  border-radius: 999px;
  animation: fds-spin 0.7s linear infinite;
}

.app-btn.is-soft .app-btn-spin,
.app-btn.is-outline .app-btn-spin,
.app-btn.is-ghost .app-btn-spin {
  border-color: var(--color-marker-halo);
  border-top-color: var(--color-primary);
}
</style>
