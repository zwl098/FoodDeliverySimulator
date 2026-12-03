<script setup lang="ts">
import Price from '@/components/common/Price.vue'
import QtyStepper from '@/components/common/QtyStepper.vue'

defineProps<{
  name: string
  summary: string
  unitFen: number
  quantity: number
}>()

const emit = defineEmits<{
  'update:quantity': [value: number]
  remove: []
}>()
</script>

<template>
  <article class="line">
    <div class="copy">
      <h3>{{ name }}</h3>
      <p v-if="summary" class="summary">{{ summary }}</p>
      <p class="price"><Price :fen="unitFen * quantity" compact /></p>
    </div>
    <div class="ops">
      <QtyStepper :model-value="quantity" :min="0" @update:model-value="emit('update:quantity', $event)" />
      <button type="button" class="remove" @click="emit('remove')">删除</button>
    </div>
  </article>
</template>

<style scoped>
.line {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-border);
}

.copy {
  min-width: 0;
  flex: 1;
}

.copy h3 {
  margin: 0;
  font-size: 15px;
}

.summary {
  margin: 4px 0 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.price {
  margin: 8px 0 0;
  color: var(--color-accent-text);
  font-weight: 700;
}

.ops {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.remove {
  margin-top: 4px;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.remove { min-width: 44px; padding-inline: var(--space-2); }

</style>
