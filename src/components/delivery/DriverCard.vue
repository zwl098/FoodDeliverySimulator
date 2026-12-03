<script setup lang="ts">
import CoverImage from '@/components/common/CoverImage.vue'
import type { Driver } from '@/types'

defineProps<{
  driver: Driver | null
}>()
</script>

<template>
  <article class="card">
    <template v-if="driver">
      <div class="avatar">
        <CoverImage :image-id="driver.avatarImageId" :alt="driver.name" :width="120" />
      </div>
      <div>
        <h3>{{ driver.name }}</h3>
        <p>{{ driver.vehicle }} · {{ driver.rating.toFixed(1) }}</p>
      </div>
    </template>
    <p v-else class="wait">正在匹配骑手…</p>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 72px;
  padding: var(--space-3);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.avatar {
  width: 44px;
  height: 44px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--color-border);
}

.card h3 {
  margin: 0;
  font-size: 15px;
}

.card p {
  margin: 4px 0 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.wait {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 13px;
}
</style>
