<script setup lang="ts">
defineProps<{
  title: string
  hint?: string
}>()
</script>

<template>
  <div class="empty">
    <div class="empty-art" aria-hidden="true">
      <svg viewBox="0 0 88 72" fill="none">
        <ellipse cx="44" cy="48" rx="28" ry="10" stroke="currentColor" stroke-width="1.8" />
        <circle cx="44" cy="40" r="22" stroke="currentColor" stroke-width="1.8" />
        <circle cx="44" cy="40" r="13" stroke="currentColor" stroke-width="1.4" opacity="0.45" />
        <path
          d="M32 18c2.2-8 7-13 12-13s9.8 5 12 13"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        />
        <path
          d="M40 8.5c.4-3 2-5 4-5s3.6 2 4 5"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          opacity="0.5"
        />
      </svg>
    </div>
    <p class="empty-title">{{ title }}</p>
    <p v-if="hint" class="empty-hint">{{ hint }}</p>
    <div v-if="$slots.action" class="empty-action">
      <slot name="action" />
    </div>
  </div>
</template>

<style scoped>
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-8) var(--space-4);
  text-align: center;
}

.empty-art {
  display: grid;
  place-items: center;
  width: 88px;
  height: 72px;
  margin-bottom: var(--space-4);
  color: var(--tomato-500);
}

.empty-art svg {
  width: 88px;
  height: 72px;
}

.empty-title {
  margin: 0;
  font-family: var(--font-heading);
  font-size: var(--fs-xl);
  font-weight: var(--fw-semibold);
  letter-spacing: var(--tracking-tight);
}

.empty-hint {
  max-width: 280px;
  margin: var(--space-2) 0 0;
  color: var(--color-muted-foreground);
  font-size: var(--fs-sm);
  line-height: var(--lh-body);
}

.empty-action {
  margin-top: var(--space-5);
}
</style>
