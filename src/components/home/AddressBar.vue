<script setup lang="ts">
defineProps<{
  label: string
  detail: string
}>()

const emit = defineEmits<{
  open: []
}>()
</script>

<template>
  <button type="button" class="address-bar" @click="emit('open')">
    <span class="badge">模拟</span>
    <span class="copy">
      <span class="label">{{ label }}</span>
      <span class="detail">{{ detail }}</span>
    </span>
    <span class="chevron" aria-hidden="true">切换</span>
  </button>
</template>

<style scoped>
.address-bar {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  min-height: 44px;
  padding: var(--space-3) var(--space-4);
  border: 0;
  background: transparent;
  text-align: left;
}

.badge {
  flex: none;
  padding: var(--space-1) var(--space-2);
  border-radius: 999px;
  background: var(--color-accent-soft);
  color: var(--color-accent-text);
  font-size: 11px;
  font-weight: 600;
}

.copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.label {
  font-size: 16px;
  font-weight: 700;
}

.detail {
  overflow: hidden;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chevron {
  flex: none;
  color: var(--color-accent-text);
  font-size: var(--fs-sm);
  font-weight: 600;
}
</style>
