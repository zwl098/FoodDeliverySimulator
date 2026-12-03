<script setup lang="ts">
import { STAGE_SEQUENCE } from '@/data'
import type { DeliveryStatus } from '@/types'
import { stageConfig, stageIndex } from '@/utils/delivery'

defineProps<{
  stage: DeliveryStatus
}>()
</script>

<template>
  <ol class="timeline">
    <li
      v-for="item in STAGE_SEQUENCE"
      :key="item"
      :class="{
        'is-done': stageIndex(item) < stageIndex(stage),
        'is-now': item === stage,
      }"
    >
      <span class="dot" />
      <span>{{ stageConfig(item).label }}</span>
    </li>
  </ol>
</template>

<style scoped>
.timeline {
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline li {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 36px;
  color: var(--color-text-muted);
  font-size: 13px;
}

.timeline li.is-done {
  color: var(--color-text);
}

.timeline li.is-now {
  color: var(--color-accent-text);
  font-weight: 700;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--color-border);
}

.is-done .dot {
  background: var(--color-text);
}

.is-now .dot {
  background: var(--color-accent);
}
</style>
