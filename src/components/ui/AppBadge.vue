<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'tomato' | 'sage' | 'honey' | 'ink' | 'cream'
    size?: 'sm' | 'md'
  }>(),
  { tone: 'tomato', size: 'sm' },
)
</script>

<template>
  <span class="app-badge" :class="[`tone-${tone}`, `size-${size}`]">
    <slot />
  </span>
</template>

<style scoped>
.app-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: var(--badge-radius);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.02em;
  line-height: 1;
  white-space: nowrap;
}

.size-sm {
  min-height: 22px;
  padding: 0 8px;
  font-size: var(--fs-xs);
}

.size-md {
  min-height: 26px;
  padding: 0 10px;
  font-size: var(--fs-sm);
}

.tone-tomato {
  background: var(--tomato-50);
  color: var(--tomato-700);
}

.tone-sage {
  background: var(--sage-50);
  color: var(--sage-700);
}

.tone-honey {
  background: var(--honey-50);
  color: var(--honey-600);
}

.tone-ink {
  background: var(--ink-900);
  color: var(--paper-0);
}

.tone-cream {
  background: var(--paper-100);
  color: var(--ink-700);
}
</style>
