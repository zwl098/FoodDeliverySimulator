<script setup lang="ts">
import Price from '@/components/common/Price.vue'
import type { OptionGroup } from '@/types'

const props = defineProps<{
  group: OptionGroup
  selectedIds: string[]
}>()

const emit = defineEmits<{
  'update:selectedIds': [ids: string[]]
}>()

function toggle(choiceId: string): void {
  if (props.group.max <= 1) {
    emit('update:selectedIds', props.group.min === 0 && props.selectedIds.includes(choiceId) ? [] : [choiceId])
    return
  }
  const has = props.selectedIds.includes(choiceId)
  if (has) {
    emit('update:selectedIds', props.selectedIds.filter((id) => id !== choiceId))
    return
  }
  if (props.selectedIds.length >= props.group.max) return
  emit('update:selectedIds', [...props.selectedIds, choiceId])
}
</script>

<template>
  <fieldset class="group">
    <legend>
      {{ group.name }}
      <span class="hint">
        {{ group.required ? '必选' : '可选' }}
        · {{ group.max <= 1 ? '选 1 项' : `最多 ${group.max} 项` }}
      </span>
    </legend>
    <div class="choices">
      <button
        v-for="choice in group.choices"
        :key="choice.id"
        type="button"
        class="choice"
        :class="{ 'is-on': selectedIds.includes(choice.id) }"
        :aria-pressed="selectedIds.includes(choice.id)"
        :disabled="group.max > 1 && selectedIds.length >= group.max && !selectedIds.includes(choice.id)"
        @click="toggle(choice.id)"
      >
        <span>{{ choice.name }}</span>
        <span v-if="choice.extraFen > 0" class="extra">+<Price :fen="choice.extraFen" compact /></span>
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
.group {
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  padding: 0 0 var(--space-3);
  font-size: 15px;
  font-weight: 700;
}

.hint {
  margin-left: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
  font-weight: 400;
}

.choices {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.choice {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
  font-size: 13px;
}

.choice.is-on {
  border-color: var(--color-accent-text);
  background: var(--color-accent-soft);
  color: var(--color-accent-text);
  font-weight: 600;
}

.extra {
  font-size: var(--fs-sm);
}
</style>
